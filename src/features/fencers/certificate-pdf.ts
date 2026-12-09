// A single-page PDF containing the rendered certificate, with no server request.
export function createCertificatePdf(
  jpeg: Uint8Array,
  imageWidth: number,
  imageHeight: number,
): Blob {
  if (
    !Number.isFinite(imageWidth) ||
    !Number.isFinite(imageHeight) ||
    imageWidth <= 0 ||
    imageHeight <= 0 ||
    jpeg[0] !== 0xff ||
    jpeg[1] !== 0xd8
  ) {
    throw new Error("Invalid certificate image.");
  }

  const pageWidth = 841.89;
  const pageHeight = 595.28;
  const margin = 20;
  const width = Math.min(
    pageWidth - margin * 2,
    ((pageHeight - margin * 2) * imageWidth) / imageHeight,
  );
  const height = (width * imageHeight) / imageWidth;
  const x = (pageWidth - width) / 2;
  const y = (pageHeight - height) / 2;
  const encoder = new TextEncoder();
  const parts: BlobPart[] = [];
  const offsets: number[] = [0];
  let length = 0;
  const append = (value: string | Uint8Array) => {
    const bytes =
      typeof value === "string" ? encoder.encode(value) : new Uint8Array(value);
    parts.push(bytes.buffer);
    length += bytes.byteLength;
  };
  const object = (number: number, body: string) => {
    offsets[number] = length;
    append(`${number} 0 obj\n${body}\nendobj\n`);
  };

  append("%PDF-1.4\n");
  append(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));
  object(1, "<< /Type /Catalog /Pages 2 0 R >>");
  object(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  object(
    3,
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /XObject << /Certificate 4 0 R >> >> /Contents 5 0 R >>`,
  );
  offsets[4] = length;
  append(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imageWidth} /Height ${imageHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.byteLength} >>\nstream\n`,
  );
  append(jpeg);
  append("\nendstream\nendobj\n");
  const content = `q\n${width.toFixed(4)} 0 0 ${height.toFixed(4)} ${x.toFixed(4)} ${y.toFixed(4)} cm\n/Certificate Do\nQ\n`;
  object(
    5,
    `<< /Length ${encoder.encode(content).byteLength} >>\nstream\n${content}endstream`,
  );
  const xref = length;
  append("xref\n0 6\n0000000000 65535 f \n");
  for (const offset of offsets.slice(1))
    append(`${String(offset).padStart(10, "0")} 00000 n \n`);
  append(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(parts, { type: "application/pdf" });
}

export async function downloadCertificatePdf(
  svg: SVGSVGElement,
  username: string,
): Promise<void> {
  await document.fonts.ready;
  const width = 3000;
  const height = 2100;
  const copy = svg.cloneNode(true) as SVGSVGElement;
  copy.setAttribute("width", String(width));
  copy.setAttribute("height", String(height));
  copy.removeAttribute("class");
  const svgUrl = URL.createObjectURL(
    new Blob([new XMLSerializer().serializeToString(copy)], {
      type: "image/svg+xml;charset=utf-8",
    }),
  );

  try {
    const image = new Image();
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();
      image.onerror = () =>
        reject(new Error("Could not render the certificate."));
      image.src = svgUrl;
    });
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not prepare the certificate image.");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    const jpeg = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) =>
          blob
            ? resolve(blob)
            : reject(new Error("Could not export the certificate image.")),
        "image/jpeg",
        0.98,
      );
    });
    const pdf = createCertificatePdf(
      new Uint8Array(await jpeg.arrayBuffer()),
      width,
      height,
    );
    const downloadUrl = URL.createObjectURL(pdf);
    try {
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `${username.replace(/[^a-zA-Z0-9_-]/g, "_")}-certificate.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } finally {
      setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    }
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}

import { Dialog } from "@base-ui/react/dialog";
import { useRef, useState } from "react";
import { Download, FileBadge2, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import type { Fencer } from "../fencers.types";
import { FencerCertificate } from "./fencer-certificate";
import { downloadCertificatePdf } from "../certificate-pdf";

interface FencerCertificateModalProps {
  fencer: Fencer | null;
  onClose: () => void;
}

export function FencerCertificateModal({
  fencer,
  onClose,
}: FencerCertificateModalProps) {
  const certificateRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState("");

  const handleDownload = async () => {
    if (!fencer || isDownloading) return;
    setDownloadError("");
    setIsDownloading(true);
    try {
      const svg = certificateRef.current?.querySelector("svg");
      if (!svg) throw new Error("Certificate preview is not ready.");
      await downloadCertificatePdf(svg, fencer.username);
    } catch {
      setDownloadError("Could not download the certificate. Please try again.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Dialog.Root
      open={Boolean(fencer)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-50 flex max-h-[95dvh] w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-2xl outline-none">
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border px-4 py-4 sm:px-6">
            <div className="min-w-0">
              <Dialog.Title className="flex items-center gap-2 text-base font-bold font-heading">
                <FileBadge2 className="h-5 w-5 shrink-0 text-amber-600" />{" "}
                Fencer Certificate
              </Dialog.Title>
              <Dialog.Description className="mt-1 truncate text-xs text-muted-foreground">
                Certificate of Appreciation for {fencer?.name}
              </Dialog.Description>
            </div>
            <Dialog.Close
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Close certificate"
                />
              }
            >
              <X className="h-4 w-4" />
            </Dialog.Close>
          </div>
          <div
            ref={certificateRef}
            className="min-h-0 overflow-y-auto bg-muted/30 p-3 sm:p-6"
          >
            {fencer && (
              <FencerCertificate
                fencer={fencer}
                issuedOn={formatDate(new Date())}
              />
            )}
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-border px-4 py-3 sm:px-6">
            {downloadError && (
              <p role="alert" className="mr-auto text-xs text-destructive">
                {downloadError}
              </p>
            )}
            <Button
              type="button"
              onClick={handleDownload}
              disabled={!fencer || isDownloading}
              aria-busy={isDownloading}
            >
              {isDownloading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              {isDownloading ? "Downloading..." : "Download PDF"}
            </Button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

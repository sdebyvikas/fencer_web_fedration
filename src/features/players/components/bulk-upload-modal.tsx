import { useState } from "react";
import { X, Upload, FileSpreadsheet, Download, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBulkAddAthletes } from "../use-players";
import { AddAthleteRequest } from "../players.types";
import { toast } from "sonner";

interface BulkUploadModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function BulkUploadModal({ isOpen, onClose }: BulkUploadModalProps) {
    const [parsedRows, setParsedRows] = useState<AddAthleteRequest[]>([]);
    const [fileName, setFileName] = useState("");
    const [isParsing, setIsParsing] = useState(false);

    const bulkAddMutation = useBulkAddAthletes();

    if (!isOpen) return null;

    // 📥 Download CSV Template
    const handleDownloadTemplate = () => {
        const csvContent =
            "data:text/csv;charset=utf-8," +
            "firstName,lastName,email,password,gender,dob,city,aadhaarNumber,notes\n" +
            "Ana,Rao,ana.rao@example.com,PlayPass123,FEMALE,2005-04-12,Bengaluru,123456789012,District Gold Medalist\n" +
            "Kiran,Kumar,kiran.k@example.com,PlayPass123,MALE,2004-08-22,Mysuru,987654321098,Battery Test Passed";

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "athletes_bulk_template.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // 📄 Parse CSV File
    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setFileName(file.name);
        setIsParsing(true);

        const reader = new FileReader();
        reader.onload = (evt) => {
            const text = evt.target?.result as string;
            const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);

            if (lines.length < 2) {
                toast.error("File is empty or contains only header.");
                setIsParsing(false);
                return;
            }

            const rows: AddAthleteRequest[] = [];
            // Skip header (i = 1)
            for (let i = 1; i < lines.length; i++) {
                const cols = lines[i].split(",").map((c) => c.trim());
                if (cols.length >= 3 && cols[2]) {
                    rows.push({
                        newPlayer: {
                            firstName: cols[0] || "Player",
                            lastName: cols[1] || "",
                            email: cols[2],
                            password: cols[3] || "PlayPass123",
                            gender: (cols[4] as any) || "MALE",
                            dob: cols[5] || "2005-01-01",
                            city: cols[6] || "",
                            aadhaarNumber: cols[7] || "",
                        },
                        source: "BATTERY_TEST",
                        notes: cols[8] || "Bulk imported",
                    });
                }
            }

            setParsedRows(rows);
            setIsParsing(false);
            toast.success(`Successfully parsed ${rows.length} rows from ${file.name}`);
        };

        reader.readAsText(file);
    };

    // 🚀 Submit Bulk Add API
    const handleBulkSubmit = async () => {
        if (parsedRows.length === 0) {
            toast.error("No valid rows to upload.");
            return;
        }

        try {
            const res = await bulkAddMutation.mutateAsync({ rows: parsedRows });
            toast.success(`Bulk upload complete! Created: ${res.created?.length || parsedRows.length} athletes.`);
            setParsedRows([]);
            setFileName("");
            onClose();
        } catch (err: any) {
            toast.error(err?.response?.data?.message || err?.message || "Failed to bulk upload athletes.");
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
            <div
                className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-border px-6 py-4 bg-slate-50/50 dark:bg-muted/20">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                            <FileSpreadsheet className="h-5 w-5" />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-slate-900 dark:text-foreground">
                                Bulk Upload Athletes (CSV / Excel)
                            </h2>
                            <p className="text-xs text-slate-500">
                                Import up to 200 certified athletes in one batch
                            </p>
                        </div>
                    </div>
                    <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer">
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-5">
                    {/* Step 1: Template Download Banner */}
                    <div className="flex items-center justify-between p-4 rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-100 dark:border-sky-900/40">
                        <div className="space-y-0.5">
                            <p className="text-xs font-bold text-sky-900 dark:text-sky-300">
                                Need the standard template format?
                            </p>
                            <p className="text-[11px] text-sky-700/80 dark:text-sky-400">
                                Download pre-formatted .csv columns matching backend schema.
                            </p>
                        </div>
                        <Button
                            type="button"
                            onClick={handleDownloadTemplate}
                            variant="outline"
                            className="h-8 px-3 text-xs font-bold rounded-xl border-sky-200 text-sky-700 bg-white hover:bg-sky-100 cursor-pointer gap-1.5"
                        >
                            <Download className="h-3.5 w-3.5" />
                            <span>Download Template</span>
                        </Button>
                    </div>

                    {/* Step 2: Upload Box */}
                    <label className="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border-2 border-dashed border-slate-200 dark:border-border hover:border-sky-500 bg-slate-50/50 dark:bg-muted/10 cursor-pointer transition-colors">
                        <Upload className="h-8 w-8 text-slate-400" />
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                            {fileName ? fileName : "Click or drag & drop athletes CSV file here"}
                        </span>
                        <span className="text-[11px] text-slate-400">
                            Supports .csv files (Comma separated values)
                        </span>
                        <input
                            type="file"
                            accept=".csv, text/csv"
                            onChange={handleFileUpload}
                            className="hidden"
                        />
                    </label>

                    {/* Step 3: Preview Table */}
                    {parsedRows.length > 0 && (
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                                    Parsed Athletes Preview ({parsedRows.length} records ready)
                                </span>
                                <span className="text-[11px] text-emerald-600 font-bold">
                                    ✓ Ready for batch import
                                </span>
                            </div>

                            <div className="max-h-48 overflow-y-auto rounded-xl border border-slate-200 dark:border-border text-xs">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 dark:bg-muted/50 border-b text-[11px] font-bold text-slate-500">
                                        <tr>
                                            <th className="p-2">Name</th>
                                            <th className="p-2">Email</th>
                                            <th className="p-2">Gender</th>
                                            <th className="p-2">City</th>
                                            <th className="p-2">Notes</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 dark:divide-border">
                                        {parsedRows.slice(0, 10).map((row, idx) => (
                                            <tr key={idx} className="hover:bg-slate-50/50">
                                                <td className="p-2 font-medium">{row.newPlayer?.firstName} {row.newPlayer?.lastName}</td>
                                                <td className="p-2 font-mono text-[11px]">{row.newPlayer?.email}</td>
                                                <td className="p-2">{row.newPlayer?.gender}</td>
                                                <td className="p-2">{row.newPlayer?.city || "-"}</td>
                                                <td className="p-2 text-slate-500">{row.notes}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            {parsedRows.length > 10 && (
                                <p className="text-[11px] text-slate-400 text-right">
                                    ...and {parsedRows.length - 10} more rows
                                </p>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-slate-100 dark:border-border px-6 py-3.5 bg-slate-50/50 dark:bg-muted/20">
                    <Button type="button" variant="outline" onClick={onClose} className="h-9 rounded-xl text-xs">
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        onClick={handleBulkSubmit}
                        disabled={bulkAddMutation.isPending || parsedRows.length === 0}
                        className="h-9 px-5 text-xs font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl gap-1.5 cursor-pointer"
                    >
                        {bulkAddMutation.isPending ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                        )}
                        <span>Confirm & Import ({parsedRows.length}) Athletes</span>
                    </Button>
                </div>
            </div>
        </div>
    );
}

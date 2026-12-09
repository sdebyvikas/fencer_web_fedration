import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    X,
    Trophy,
    Tag,
    FileText,
    CheckCircle2,
    Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { addSportSchema, type AddSportFormValues } from "../sports.schema";
import type { Sport } from "../sports.types";

interface AddSportModalProps {
    isOpen: boolean;
    onClose: () => void;
    sportToEdit?: Sport | null; // 👈 Sport type use karein
    onSubmitSuccess: (data: AddSportFormValues, id?: string) => void;
}

export function AddSportModal({
    isOpen,
    onClose,
    sportToEdit,
    onSubmitSuccess,
}: AddSportModalProps) {
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<AddSportFormValues>({
        resolver: zodResolver(addSportSchema),
        defaultValues: {
            name: "",
            shortName: "",
            image: "",
            description: "",
            isActive: true,
        },
    });

    // Jab Edit Mode me open ho to values fill karein
    useEffect(() => {
        if (sportToEdit) {
            reset({
                name: sportToEdit.name,
                shortName: sportToEdit.shortName,
                image: sportToEdit.image || "",
                description: sportToEdit.description || "",
                isActive: sportToEdit.isActive,
            });
            setImagePreview(sportToEdit.image || null);
        } else {
            reset({
                name: "",
                shortName: "",
                image: "",
                description: "",
                isActive: true,
            });
            setImagePreview(null);
        }
    }, [sportToEdit, isOpen, reset]);

    if (!isOpen) return null;

    // 🖼️ Image upload preview handler
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                setImagePreview(result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = () => {
        setImagePreview(null);
        setValue("image", "");
    };

    const handleFormSubmit = (data: AddSportFormValues) => {
        let finalImageUrl = data.image;

        if (imagePreview && imagePreview.startsWith("data:")) {
            const cleanCode = (data.shortName || "sport").toLowerCase().trim();
            finalImageUrl = `https://cdn.axeplay.com/sports/${cleanCode}.png`;
        }

        const id = sportToEdit?._id || sportToEdit?.id;
        onSubmitSuccess({ ...data, image: finalImageUrl }, id);
        reset();
        setImagePreview(null);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
            <div className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-border px-6 py-4 bg-slate-50/50 dark:bg-muted/30">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400">
                            <Trophy className="h-4.5 w-4.5" />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-slate-900 dark:text-foreground">
                                {sportToEdit ? "Edit Sport" : "Add New Sport"}
                            </h2>
                            <p className="text-xs text-slate-500">
                                {sportToEdit
                                    ? "Update master sport configurations"
                                    : "Register a master sport in platform catalog"}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-muted transition-colors cursor-pointer"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-4">
                    {/* Sport Name */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                            Sport Name <span className="text-rose-500">*</span>
                        </label>
                        <Input
                            {...register("name")}
                            placeholder="e.g. Chess, Badminton, Athletics, Football"
                            className="h-10 text-xs rounded-xl"
                        />
                        {errors.name && (
                            <p className="text-[11px] text-rose-500 font-medium">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    {/* Short Code */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                            Short Code (Unique ID) <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                            <Input
                                {...register("shortName")}
                                placeholder="e.g. CHS, BAD, ATH, FTB"
                                className="pl-9 h-10 text-xs rounded-xl uppercase font-mono"
                                maxLength={10}
                            />
                        </div>
                        {errors.shortName && (
                            <p className="text-[11px] text-rose-500 font-medium">
                                {errors.shortName.message}
                            </p>
                        )}
                    </div>

                    {/* Image / Logo Upload */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                            Sport Icon / Cover Image (Optional)
                        </label>

                        {imagePreview ? (
                            <div className="relative flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-border bg-slate-50 dark:bg-muted/30">
                                <img
                                    src={imagePreview}
                                    alt="Preview"
                                    className="h-12 w-12 rounded-lg object-contain bg-white border border-slate-200 p-1"
                                />
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                                        Sport Image Selected
                                    </p>
                                    <p className="text-[11px] text-emerald-600 font-semibold">
                                        Ready to save
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleRemoveImage}
                                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        ) : (
                            <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-200 dark:border-border hover:border-sky-500 rounded-xl cursor-pointer bg-slate-50/50 dark:bg-muted/20 transition-all">
                                <Upload className="h-5 w-5 text-slate-400 mb-1" />
                                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                                    Click to upload logo / icon
                                </span>
                                <span className="text-[10px] text-slate-400 mt-0.5">
                                    PNG, JPG, SVG up to 2MB
                                </span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    className="hidden"
                                />
                            </label>
                        )}
                    </div>

                    {/* Description */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                            Description (Optional)
                        </label>
                        <div className="relative">
                            <FileText className="absolute left-3 top-3 h-3.5 w-3.5 text-slate-400" />
                            <textarea
                                {...register("description")}
                                rows={3}
                                placeholder="Brief summary of the sport, governing guidelines, etc."
                                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                            />
                        </div>
                    </div>

                    {/* Active Status */}
                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-muted/30 border border-slate-100 dark:border-border">
                        <div>
                            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                Active Status
                            </p>
                            <p className="text-[11px] text-slate-500">
                                Enable this sport for tournaments & events
                            </p>
                        </div>
                        <input
                            type="checkbox"
                            {...register("isActive")}
                            className="h-4 w-4 rounded accent-sky-600 cursor-pointer"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-2.5 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            className="h-10 px-4 text-xs font-bold rounded-xl cursor-pointer"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="h-10 px-5 text-xs font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl gap-1.5 cursor-pointer shadow-xs"
                        >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>{sportToEdit ? "Update Sport" : "Save Sport"}</span>
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

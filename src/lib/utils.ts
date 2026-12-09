import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * 📅 Reusable Date Formatter
 * Formats raw ISO strings (e.g. "2005-01-01T00:00:00.000Z") into clean formats:
 * - "medium": "01 Jan 2005" (Default)
 * - "short": "01/01/2005"
 * - "long": "01 January 2005"
 * - "input": "2005-01-01" (for HTML input[type="date"])
 */
export function formatDate(
  dateInput?: string | number | Date | null,
  format: "short" | "medium" | "long" | "input" = "medium"
): string {
  if (!dateInput) return "-";

  const date = typeof dateInput === "string" || typeof dateInput === "number"
    ? new Date(dateInput)
    : dateInput;

  if (isNaN(date.getTime())) return "-";

  if (format === "input") {
    return date.toISOString().split("T")[0];
  }

  if (format === "short") {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
  }

  if (format === "long") {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(date);
  }

  // Default "medium"
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

/**
 * ⏰ Date & Time Formatter
 * e.g. "01 Jan 2005, 05:30 PM"
 */
export function formatDateTime(dateInput?: string | number | Date | null): string {
  if (!dateInput) return "-";

  const date = typeof dateInput === "string" || typeof dateInput === "number"
    ? new Date(dateInput)
    : dateInput;

  if (isNaN(date.getTime())) return "-";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

/**
 * 🎂 Calculate Detailed Age ({ years, months, days }) from DOB
 */
export function calculateDetailedAge(
  dobInput?: string | Date | null
): { years: number; months: number; days: number } | null {
  if (!dobInput) return null;
  const dob = typeof dobInput === "string" ? new Date(dobInput) : dobInput;
  if (isNaN(dob.getTime())) return null;

  const today = new Date();
  if (dob > today) return null;

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    // Get days in previous month
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  if (years < 0) return null;

  return { years, months, days };
}

/**
 * 🎂 Simple Age in Years
 */
export function calculateAge(dobInput?: string | Date | null): number | null {
  const detailed = calculateDetailedAge(dobInput);
  return detailed ? detailed.years : null;
}

/**
 * 🏷️ Formatted DOB with Years and Months:
 * e.g. "01 Jan 2005 (21 yrs 8 mos)"
 */
export function formatDobWithAge(dobInput?: string | Date | null): string {
  if (!dobInput) return "-";
  const formatted = formatDate(dobInput, "medium");
  if (formatted === "-") return "-";

  const age = calculateDetailedAge(dobInput);
  if (!age) return formatted;

  const parts: string[] = [];
  if (age.years > 0) {
    parts.push(`${age.years} ${age.years === 1 ? "yr" : "yrs"}`);
  }
  if (age.months > 0) {
    parts.push(`${age.months} ${age.months === 1 ? "mo" : "mos"}`);
  }

  // Agar 0 years aur 0 months ho (baby)
  if (parts.length === 0) {
    parts.push(`${age.days} ${age.days === 1 ? "day" : "days"}`);
  }

  return `${formatted} (${parts.join(" ")})`;
}

import type { Fencer, FencerGender, FencerStatus } from "./fencers.types";

const sampleNames: [string, FencerGender][] = [
  ["Aarav Mehra", "MALE"],
  ["Ananya Rao", "FEMALE"],
  ["Kabir Sethi", "MALE"],
  ["Diya Kapoor", "FEMALE"],
  ["Arjun Nair", "MALE"],
  ["Ishita Sen", "FEMALE"],
  ["Vihaan Joshi", "MALE"],
  ["Meera Shah", "FEMALE"],
  ["Reyansh Bhat", "MALE"],
  ["Tara Menon", "FEMALE"],
  ["Aditya Suri", "MALE"],
  ["Kavya Iyer", "FEMALE"],
  ["Rohan Dutta", "MALE"],
  ["Sana Khanna", "FEMALE"],
  ["Dev Malhotra", "MALE"],
  ["Riya Desai", "FEMALE"],
  ["Neil Verma", "MALE"],
  ["Aditi Bose", "FEMALE"],
  ["Yash Anand", "MALE"],
  ["Nisha Pillai", "FEMALE"],
  ["Dhruv Bansal", "MALE"],
  ["Avni Saxena", "FEMALE"],
  ["Kunal Arora", "MALE"],
  ["Siya Kulkarni", "FEMALE"],
  ["Ishaan Roy", "MALE"],
  ["Pihu Mathur", "FEMALE"],
  ["Samar Gill", "MALE"],
  ["Navya Bedi", "FEMALE"],
  ["Ved Sharma", "MALE"],
  ["Myra Patil", "FEMALE"],
  ["Aryan Das", "MALE"],
  ["Anika Jain", "FEMALE"],
  ["Vivaan Kohli", "MALE"],
  ["Esha Reddy", "FEMALE"],
  ["Atharv Singh", "MALE"],
  ["Zoya Sinha", "FEMALE"],
];

const associations = [
  "Delhi Fencing Association",
  "Maharashtra Fencing Association",
  "Haryana Fencing Association",
  "Karnataka Fencing Association",
  "Tamil Nadu Fencing Association",
  "Punjab Fencing Association",
];

const statuses: FencerStatus[] = [
  "PENDING",
  "VERIFIED",
  "REJECTED",
  "APPROVED",
  "BLOCKED",
  "MIGRATED",
];

// Fictional, deterministic records for the static listing. No persistence or API.
export const MOCK_FENCERS: Fencer[] = sampleNames.map(
  ([name, gender], index) => {
    const sequence = String(index + 1).padStart(4, "0");
    const group = index % 6;
    return {
      id: `fencer-${sequence}`,
      name,
      email: `${name.toLowerCase().replace(/ /g, ".")}@example.com`,
      phone: `+91 00000 ${String(index + 1).padStart(5, "0")}`,
      username: `FAI2026${sequence}`,
      gender,
      status: statuses[group],
      association:
        associations[(index + Math.floor(index / 6)) % associations.length],
      registeredAt: `2026-${String((index % 12) + 1).padStart(2, "0")}-${String((index % 27) + 1).padStart(2, "0")}`,
      verificationStatus:
        group === 0 ? "PENDING" : group === 2 ? "REJECTED" : "VERIFIED",
      approvalStatus:
        group === 0 || group === 1
          ? "PENDING"
          : group === 2
            ? "REJECTED"
            : "APPROVED",
      isBlocked: group === 4,
      isMigrated: group === 5,
    };
  },
);

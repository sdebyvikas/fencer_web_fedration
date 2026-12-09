// src/pages/students/students-page.tsx
import { useState } from "react";
import {
  Users,
  Search,
  Plus,
  ShieldCheck,
  Award,
  FileCheck,
  HeartPulse,
  UserCheck,
  X,
  Trophy,
  Loader2,
  Trash2,
  Edit2,
  Check,
  AlertCircle,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useAuthStore } from "@/features/auth/store/auth.store";
import {
  useStudentsList,
  useCreateStudent,
  useUpdateStudent,
  useDeleteStudent,
  useSchoolProfile,
  type StudentItem,
  type StudentAgeGroup,
  type StudentGender,
  type MedicalStatus,
  type ConsentStatus,
} from "@/features/schools";

export default function StudentsPage() {
  const user = useAuthStore((state) => state.user);
  const isSchoolAdmin = user?.role === "SCHOOL_ADMIN";

  const { data: schoolProfile } = useSchoolProfile(isSchoolAdmin);

  const [search, setSearch] = useState("");
  const [ageFilter, setAgeFilter] = useState<string>("ALL");

  const { data: studentsData, isLoading: isLoadingStudents } = useStudentsList({
    search: search || undefined,
    ageGroup: ageFilter === "ALL" ? undefined : ageFilter,
  });

  const createStudentMutation = useCreateStudent();
  const updateStudentMutation = useUpdateStudent();
  const deleteStudentMutation = useDeleteStudent();

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<StudentItem | null>(null);

  // New Student Form State
  const [newName, setNewName] = useState("");
  const [newGrade, setNewGrade] = useState("");
  const [newAge, setNewAge] = useState<StudentAgeGroup>("U16");
  const [newSport, setNewSport] = useState("Badminton");
  const [newGender, setNewGender] = useState<StudentGender>("MALE");
  const [newMedical, setNewMedical] = useState<MedicalStatus>("CLEARED");
  const [newConsent, setNewConsent] = useState<ConsentStatus>("SIGNED");
  const [newCustomId, setNewCustomId] = useState("");

  // Edit Student Form State
  const [editName, setEditName] = useState("");
  const [editGrade, setEditGrade] = useState("");
  const [editAge, setEditAge] = useState<StudentAgeGroup>("U16");
  const [editSport, setEditSport] = useState("");
  const [editGender, setEditGender] = useState<StudentGender>("MALE");
  const [editMedical, setEditMedical] = useState<MedicalStatus>("CLEARED");
  const [editConsent, setEditConsent] = useState<ConsentStatus>("SIGNED");

  const students: StudentItem[] = studentsData?.students || [];

  const totalCleared = students.filter(
    (s) => s.medicalStatus === "CLEARED"
  ).length;
  const totalConsent = students.filter(
    (s) => s.consentStatus === "SIGNED"
  ).length;

  const schoolName =
    schoolProfile?.name || user?.name || "School Sports Department";

  // -------------------------------------------------------------
  // Add Student Handler
  // -------------------------------------------------------------
  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newGrade.trim() || !newSport.trim()) {
      toast.error("Please fill in student name, grade, and sport.");
      return;
    }

    try {
      await createStudentMutation.mutateAsync({
        studentId:
          newCustomId.trim() ||
          `STU-${Math.floor(1000 + Math.random() * 9000)}`,
        name: newName.trim(),
        grade: newGrade.trim(),
        ageGroup: newAge,
        sport: newSport.trim(),
        gender: newGender,
        medicalStatus: newMedical,
        consentStatus: newConsent,
      });

      toast.success(`Registered student athlete: ${newName}!`);
      setIsAddModalOpen(false);

      // Reset form
      setNewName("");
      setNewGrade("");
      setNewCustomId("");
    } catch (err: any) {
      toast.error(err?.message || "Failed to register student athlete");
    }
  };

  // -------------------------------------------------------------
  // Edit Student Handler
  // -------------------------------------------------------------
  const handleOpenEdit = (student: StudentItem) => {
    setEditingStudent(student);
    setEditName(student.name);
    setEditGrade(student.grade);
    setEditAge(student.ageGroup);
    setEditSport(student.sport);
    setEditGender(student.gender);
    setEditMedical(student.medicalStatus);
    setEditConsent(student.consentStatus);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStudent) return;
    const studentId = editingStudent._id || editingStudent.id || "";

    try {
      await updateStudentMutation.mutateAsync({
        id: studentId,
        data: {
          name: editName.trim(),
          grade: editGrade.trim(),
          ageGroup: editAge,
          sport: editSport.trim(),
          gender: editGender,
          medicalStatus: editMedical,
          consentStatus: editConsent,
        },
      });

      toast.success("Student athlete record updated!");
      setEditingStudent(null);
    } catch (err: any) {
      toast.error(err?.message || "Failed to update student athlete");
    }
  };

  // -------------------------------------------------------------
  // Delete Student Handler
  // -------------------------------------------------------------
  const handleDeleteStudent = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to remove "${name}" from the roster?`)) {
      return;
    }
    try {
      await deleteStudentMutation.mutateAsync(id);
      toast.success(`Removed athlete: ${name}`);
    } catch (err: any) {
      toast.error(err?.message || "Failed to delete student athlete");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading flex items-center gap-2.5">
            <Users className="h-7 w-7 text-primary" />
            <span>Student Athletes Registry</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            {schoolName} &bull; Manage student roster, parent consent forms, and tournament entries.
          </p>
        </div>

        <Button
          onClick={() => setIsAddModalOpen(true)}
          className="rounded-xl h-10 gap-2 font-bold shadow-xs cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Register Student Athlete</span>
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Total Student Athletes</p>
              <h3 className="text-xl font-extrabold text-foreground">{students.length}</h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 font-bold">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Medical Clearance</p>
              <h3 className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                {totalCleared} / {students.length}
              </h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 font-bold">
              <FileCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Parent Consents</p>
              <h3 className="text-xl font-extrabold text-blue-600 dark:text-blue-400">
                {totalConsent} / {students.length}
              </h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 font-bold">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Competitions</p>
              <h3 className="text-xl font-extrabold text-amber-600 dark:text-amber-400">
                State Pipeline
              </h3>
            </div>
          </div>
        </Card>
      </div>

      {/* Search & Age Filter */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative flex-1 max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search student name, ID, class, or sport..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-10 rounded-xl text-xs"
          />
        </div>

        <div className="flex items-center gap-1.5 self-start sm:self-auto bg-muted/60 p-1 rounded-xl border border-border/60">
          {[
            { id: "ALL", label: "All Ages" },
            { id: "U14", label: "Under 14 (U14)" },
            { id: "U16", label: "Under 16 (U16)" },
            { id: "U19", label: "Under 19 (U19)" },
          ].map((age) => (
            <button
              key={age.id}
              onClick={() => setAgeFilter(age.id)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                ageFilter === age.id
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {age.label}
            </button>
          ))}
        </div>
      </div>

      {/* Loading state */}
      {isLoadingStudents && (
        <div className="flex h-48 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      )}

      {/* Empty state */}
      {!isLoadingStudents && students.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center rounded-3xl border border-dashed border-border p-8 bg-card/50">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-4">
            <Users className="h-7 w-7" />
          </div>
          <h3 className="text-lg font-bold text-foreground">No Student Athletes Enrolled</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-md">
            Start adding student athletes from your institution to track medical clearances and enter competitions.
          </p>
          <Button
            onClick={() => setIsAddModalOpen(true)}
            className="mt-4 rounded-xl gap-2 font-bold"
          >
            <Plus className="h-4 w-4" />
            <span>Register First Athlete</span>
          </Button>
        </div>
      )}

      {/* Student Athletes Cards Grid */}
      {!isLoadingStudents && students.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {students.map((student) => {
            const studentId = student._id || student.id || "";
            return (
              <Card
                key={studentId}
                className="rounded-3xl border border-border/80 bg-card p-5 shadow-xs hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-base font-extrabold text-primary border border-primary/20">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-extrabold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                            {student.ageGroup}
                          </span>
                          <span className="text-[10px] font-semibold text-muted-foreground">
                            {student.gender}
                          </span>
                        </div>
                        <h3 className="font-extrabold text-sm text-foreground mt-0.5">
                          {student.name}
                        </h3>
                        <p className="text-[11px] text-muted-foreground font-mono">
                          {student.studentId}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-bold text-foreground">
                        {student.grade}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleOpenEdit(student)}
                        className="h-7 w-7 text-muted-foreground hover:text-foreground rounded-lg cursor-pointer"
                        title="Edit Athlete"
                      >
                        <Edit2 className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteStudent(studentId, student.name)}
                        className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg cursor-pointer"
                        title="Remove Athlete"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border/60 bg-muted/30 p-3 space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Sport Discipline:</span>
                      <span className="font-bold text-foreground">{student.sport}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Medical Status:</span>
                      <span
                        className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                          student.medicalStatus === "CLEARED"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                        }`}
                      >
                        {student.medicalStatus === "CLEARED" ? "Cleared" : "Pending Check"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Parent Consent:</span>
                      <span
                        className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                          student.consentStatus === "SIGNED"
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-destructive/10 text-destructive"
                        }`}
                      >
                        {student.consentStatus === "SIGNED" ? "Signed" : "Pending"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-primary" />
                    Trial Matches:
                  </span>
                  <span className="font-extrabold text-foreground text-sm">
                    {student.tournamentsCount || 0} Participated
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Register Student Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-extrabold text-lg text-foreground flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                <span>Register Student Athlete</span>
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsAddModalOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <form onSubmit={handleAddStudent} className="space-y-3.5">
              <div>
                <Label className="text-xs font-bold text-foreground">
                  Student Full Name *
                </Label>
                <Input
                  required
                  placeholder="e.g. Rahul Sen"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="mt-1 h-10 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-bold text-foreground">Class / Grade *</Label>
                  <Input
                    required
                    placeholder="e.g. Class 9-B"
                    value={newGrade}
                    onChange={(e) => setNewGrade(e.target.value)}
                    className="mt-1 h-10 rounded-xl"
                  />
                </div>
                <div>
                  <Label className="text-xs font-bold text-foreground">Age Category</Label>
                  <select
                    value={newAge}
                    onChange={(e) => setNewAge(e.target.value as StudentAgeGroup)}
                    className="mt-1 w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground"
                  >
                    <option value="U14">Under 14 (U14)</option>
                    <option value="U16">Under 16 (U16)</option>
                    <option value="U19">Under 19 (U19)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-bold text-foreground">Sport Event *</Label>
                  <Input
                    required
                    placeholder="e.g. Badminton"
                    value={newSport}
                    onChange={(e) => setNewSport(e.target.value)}
                    className="mt-1 h-10 rounded-xl"
                  />
                </div>
                <div>
                  <Label className="text-xs font-bold text-foreground">Gender</Label>
                  <select
                    value={newGender}
                    onChange={(e) => setNewGender(e.target.value as StudentGender)}
                    className="mt-1 w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground"
                  >
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-bold text-foreground">Medical Clearance</Label>
                  <select
                    value={newMedical}
                    onChange={(e) => setNewMedical(e.target.value as MedicalStatus)}
                    className="mt-1 w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground"
                  >
                    <option value="CLEARED">Cleared</option>
                    <option value="PENDING_CHECK">Pending Check</option>
                  </select>
                </div>
                <div>
                  <Label className="text-xs font-bold text-foreground">Parent Consent</Label>
                  <select
                    value={newConsent}
                    onChange={(e) => setNewConsent(e.target.value as ConsentStatus)}
                    className="mt-1 w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground"
                  >
                    <option value="SIGNED">Signed</option>
                    <option value="PENDING">Pending</option>
                  </select>
                </div>
              </div>

              <div>
                <Label className="text-xs font-bold text-foreground">Custom Student ID (Optional)</Label>
                <Input
                  placeholder="e.g. SCH-2026-001"
                  value={newCustomId}
                  onChange={(e) => setNewCustomId(e.target.value)}
                  className="mt-1 h-10 rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddModalOpen(false)}
                  className="rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={createStudentMutation.isPending}
                  className="rounded-xl font-bold gap-2"
                >
                  {createStudentMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Check className="h-4 w-4" />
                  )}
                  <span>Register Athlete</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-extrabold text-lg text-foreground flex items-center gap-2">
                <Edit2 className="h-5 w-5 text-primary" />
                <span>Edit Student Athlete</span>
              </h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setEditingStudent(null)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-3.5">
              <div>
                <Label className="text-xs font-bold text-foreground">Student Name</Label>
                <Input
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="mt-1 h-10 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-bold text-foreground">Class / Grade</Label>
                  <Input
                    required
                    value={editGrade}
                    onChange={(e) => setEditGrade(e.target.value)}
                    className="mt-1 h-10 rounded-xl"
                  />
                </div>
                <div>
                  <Label className="text-xs font-bold text-foreground">Age Category</Label>
                  <select
                    value={editAge}
                    onChange={(e) => setEditAge(e.target.value as StudentAgeGroup)}
                    className="mt-1 w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground"
                  >
                    <option value="U14">Under 14 (U14)</option>
                    <option value="U16">Under 16 (U16)</option>
                    <option value="U19">Under 19 (U19)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-bold text-foreground">Sport Event</Label>
                  <Input
                    required
                    value={editSport}
                    onChange={(e) => setEditSport(e.target.value)}
                    className="mt-1 h-10 rounded-xl"
                  />
                </div>
                <div>
                  <Label className="text-xs font-bold text-foreground">Gender</Label>
                  <select
                    value={editGender}
                    onChange={(e) => setEditGender(e.target.value as StudentGender)}
                    className="mt-1 w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground"
                  >
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs font-bold text-foreground">Medical Clearance</Label>
                  <select
                    value={editMedical}
                    onChange={(e) => setEditMedical(e.target.value as MedicalStatus)}
                    className="mt-1 w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground"
                  >
                    <option value="CLEARED">Cleared</option>
                    <option value="PENDING_CHECK">Pending Check</option>
                  </select>
                </div>
                <div>
                  <Label className="text-xs font-bold text-foreground">Parent Consent</Label>
                  <select
                    value={editConsent}
                    onChange={(e) => setEditConsent(e.target.value as ConsentStatus)}
                    className="mt-1 w-full h-10 rounded-xl border border-border bg-card px-3 text-xs font-semibold text-foreground"
                  >
                    <option value="SIGNED">Signed</option>
                    <option value="PENDING">Pending</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setEditingStudent(null)}
                  className="rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={updateStudentMutation.isPending}
                  className="rounded-xl font-bold gap-2"
                >
                  {updateStudentMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Check className="h-4 w-4" />
                  )}
                  <span>Save Changes</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

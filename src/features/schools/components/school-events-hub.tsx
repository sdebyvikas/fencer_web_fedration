// src/features/schools/components/school-events-hub.tsx
import { useState } from "react";
import {
  Trophy,
  Calendar,
  MapPin,
  Users,
  Award,
  Swords,
  Search,
  CheckCircle2,
  Clock,
  ChevronRight,
  Eye,
  FileText,
  Building2,
  School,
  X,
  Sparkles,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { cn, formatDate } from "@/lib/utils";

interface EventParticipant {
  studentId: string;
  studentName: string;
  grade: string;
  ageCategory: string;
  eventDiscipline: string;
  result: string;
  medal?: "GOLD" | "SILVER" | "BRONZE";
  pointsScored: string;
}

interface SchoolEvent {
  id: string;
  name: string;
  category: "INTER_SCHOOL" | "DISTRICT_MEET" | "STATE_CHAMPIONSHIP" | "ZONAL_CUP";
  sport: string;
  venue: string;
  city: string;
  startDate: string;
  endDate: string;
  status: "UPCOMING" | "ONGOING" | "COMPLETED";
  summary: string;
  competingSchoolsCount: number;
  schoolStudentsCount: number;
  participants: EventParticipant[];
  medalSummary?: {
    gold: number;
    silver: number;
    bronze: number;
  };
  highlights: string[];
}

const SCHOOL_EVENTS_DATA: SchoolEvent[] = [
  {
    id: "evt-01",
    name: "Karnataka Inter-School Badminton Grand Prix 2026",
    category: "INTER_SCHOOL",
    sport: "Badminton 🏸",
    venue: "Kanteerava Indoor Stadium",
    city: "Bengaluru",
    startDate: "2026-09-08",
    endDate: "2026-09-12",
    status: "COMPLETED",
    summary: "Annual state-level inter-school championship featuring 32 top CBSE & ICSE schools across Karnataka.",
    competingSchoolsCount: 32,
    schoolStudentsCount: 8,
    medalSummary: { gold: 2, silver: 1, bronze: 1 },
    highlights: [
      "Aarav Sharma won the U-16 Boys Singles Final against DPS South (21-18, 21-19).",
      "Girls Doubles pair clinched Gold in a thrilling 3-set decider against St. Joseph's.",
      "Overall School Standing: 2nd Place in Karnataka State Medals Tally.",
    ],
    participants: [
      {
        studentId: "GW-2026-081",
        studentName: "Aarav Sharma",
        grade: "Class 10-A",
        ageCategory: "U-16 Boys",
        eventDiscipline: "Singles",
        result: "Champion (1st Place)",
        medal: "GOLD",
        pointsScored: "5-0 Win Record",
      },
      {
        studentId: "GW-2026-202",
        studentName: "Ananya Patil & Riya Sen",
        grade: "Class 8-A / 8-B",
        ageCategory: "U-14 Girls",
        eventDiscipline: "Doubles",
        result: "Champion (1st Place)",
        medal: "GOLD",
        pointsScored: "4-0 Win Record",
      },
      {
        studentId: "GW-2026-145",
        studentName: "Devansh Hegde",
        grade: "Class 11-C",
        ageCategory: "U-19 Boys",
        eventDiscipline: "Singles",
        result: "Runner Up (2nd Place)",
        medal: "SILVER",
        pointsScored: "Finalist (4-1)",
      },
      {
        studentId: "GW-2026-099",
        studentName: "Tanvi Kulkarni",
        grade: "Class 9-B",
        ageCategory: "U-16 Girls",
        eventDiscipline: "Singles",
        result: "Semi-Finalist (3rd Place)",
        medal: "BRONZE",
        pointsScored: "3-1 Record",
      },
    ],
  },
  {
    id: "evt-02",
    name: "Bengaluru South District Schools Chess Championship",
    category: "DISTRICT_MEET",
    sport: "Chess ♟️",
    venue: "National College Auditorium",
    city: "Bengaluru",
    startDate: "2026-09-14",
    endDate: "2026-09-15",
    status: "COMPLETED",
    summary: "FIDE rated rapid and classical inter-school tournament organized by District Sports Office.",
    competingSchoolsCount: 24,
    schoolStudentsCount: 6,
    medalSummary: { gold: 1, silver: 1, bronze: 0 },
    highlights: [
      "Diya Nandakumar scored an unbeaten 6.5/7 in Rapid U-14 to claim the District Gold Trophy.",
      "School Chess Squad qualified for the Karnataka State Schools Chess Championship.",
    ],
    participants: [
      {
        studentId: "GW-2026-114",
        studentName: "Diya Nandakumar",
        grade: "Class 9-C",
        ageCategory: "U-14 Girls",
        eventDiscipline: "Rapid Chess",
        result: "Champion (1st Place)",
        medal: "GOLD",
        pointsScored: "6.5 / 7.0 Points",
      },
      {
        studentId: "GW-2026-118",
        studentName: "Aditya Mohan",
        grade: "Class 10-B",
        ageCategory: "U-16 Open",
        eventDiscipline: "Classical Chess",
        result: "2nd Place",
        medal: "SILVER",
        pointsScored: "5.5 / 7.0 Points",
      },
    ],
  },
  {
    id: "evt-03",
    name: "Inter-School Sub-Junior Football League 2026",
    category: "INTER_SCHOOL",
    sport: "Football ⚽",
    venue: "Bangalore Football Stadium",
    city: "Bengaluru",
    startDate: "2026-09-18",
    endDate: "2026-09-28",
    status: "ONGOING",
    summary: "League matches underway with 16 schools competing in round-robin group stages.",
    competingSchoolsCount: 16,
    schoolStudentsCount: 16,
    highlights: [
      "Match 1: Greenwood High defeated Bishop Cotton 3-1 (Goals by Rohan Varma 2, Kabir 1).",
      "Match 2: Greenwood High drew 2-2 with DPS South.",
      "Next Fixture: Quarter-Final vs St. Joseph's on Friday 03:00 PM.",
    ],
    participants: [
      {
        studentId: "GW-2026-049",
        studentName: "Rohan Varma (Captain)",
        grade: "Class 11-B",
        ageCategory: "U-19 Boys",
        eventDiscipline: "Football XI",
        result: "Quarter-Finalist",
        pointsScored: "3 Goals in 2 Matches",
      },
      {
        studentId: "GW-2026-052",
        studentName: "Kabir Khan (Goalkeeper)",
        grade: "Class 11-A",
        ageCategory: "U-19 Boys",
        eventDiscipline: "Football XI",
        result: "Quarter-Finalist",
        pointsScored: "7 Saves Recorded",
      },
    ],
  },
  {
    id: "evt-04",
    name: "All India CBSE National Athletics Meet 2026",
    category: "STATE_CHAMPIONSHIP",
    sport: "Athletics 🏃",
    venue: "Mysuru Sports Club Grounds",
    city: "Mysuru",
    startDate: "2026-10-14",
    endDate: "2026-10-18",
    status: "UPCOMING",
    summary: "National championship trials for 100m, 400m, Long Jump, and 4x100m Relays.",
    competingSchoolsCount: 45,
    schoolStudentsCount: 12,
    highlights: [
      "School Delegation: 12 student athletes registered and verified with medical clearances.",
      "Reporting Date: Oct 13, 2026 (04:00 PM).",
      "Official Coach In-charge: Sunita Rao (Sports Director).",
    ],
    participants: [
      {
        studentId: "GW-2026-081",
        studentName: "Aarav Sharma",
        grade: "Class 10-A",
        ageCategory: "U-16 Boys",
        eventDiscipline: "100m Sprint & Long Jump",
        result: "Registered",
        pointsScored: "Trial Entry Confirmed",
      },
      {
        studentId: "GW-2026-193",
        studentName: "Karan Johar",
        grade: "Class 12-Sci",
        ageCategory: "U-19 Boys",
        eventDiscipline: "400m Race",
        result: "Registered",
        pointsScored: "Trial Entry Confirmed",
      },
    ],
  },
  {
    id: "evt-05",
    name: "State Junior Shuttlers Winter Cup",
    category: "ZONAL_CUP",
    sport: "Badminton 🏸",
    venue: "Padukone-Dravid Centre for Sports Excellence",
    city: "Bengaluru",
    startDate: "2026-11-05",
    endDate: "2026-11-09",
    status: "UPCOMING",
    summary: "State ranking and seed championship for school athletes and academy trainees.",
    competingSchoolsCount: 28,
    schoolStudentsCount: 8,
    highlights: [
      "Registration Deadline: October 28, 2026.",
      "Eligible categories: U-14, U-16 Boys & Girls Singles.",
      "Parental consent forms collection in progress.",
    ],
    participants: [],
  },
];

export function SchoolEventsHub() {
  const user = useAuthStore((state) => state.user);
  const [activeTab, setActiveTab] = useState<"ALL_EVENTS" | "RESULTS_BOARD" | "PARTICIPANTS">("ALL_EVENTS");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selectedEvent, setSelectedEvent] = useState<SchoolEvent | null>(null);

  const schoolName = user?.name || "School Sports Department";

  const filteredEvents = SCHOOL_EVENTS_DATA.filter((evt) => {
    const matchesSearch =
      evt.name.toLowerCase().includes(search.toLowerCase()) ||
      evt.sport.toLowerCase().includes(search.toLowerCase()) ||
      evt.venue.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || evt.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const completedEvents = SCHOOL_EVENTS_DATA.filter((e) => e.status === "COMPLETED");
  const upcomingEvents = SCHOOL_EVENTS_DATA.filter((e) => e.status === "UPCOMING");
  const ongoingEvents = SCHOOL_EVENTS_DATA.filter((e) => e.status === "ONGOING");

  const totalMedals = completedEvents.reduce(
    (acc, curr) => ({
      gold: acc.gold + (curr.medalSummary?.gold || 0),
      silver: acc.silver + (curr.medalSummary?.silver || 0),
      bronze: acc.bronze + (curr.medalSummary?.bronze || 0),
    }),
    { gold: 0, silver: 0, bronze: 0 }
  );

  return (
    <div className="space-y-6 font-sans">
      {/* 1. Header Banner */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-500/10 text-amber-600 font-bold text-xs">
              🏫 {schoolName}
            </span>
            <span className="text-xs text-muted-foreground">Sports Department &bull; View-Only Hub</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading tracking-tight mt-1 flex items-center gap-2.5">
            <Trophy className="h-7 w-7 text-primary" />
            <span>School Events, Matches & Results</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Track all inter-school competitions, match scorecards, participant rosters, and upcoming tournament fixtures.
          </p>
        </div>

        {/* Read-Only Status Indicator */}
        <div className="flex items-center gap-2 rounded-2xl border border-primary/20 bg-primary/5 px-3.5 py-2 text-xs text-primary font-bold self-start sm:self-auto">
          <Sparkles className="h-4 w-4" />
          <span>Live Inter-School Feeds</span>
        </div>
      </div>

      {/* 2. KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Total Events Recorded</p>
              <h3 className="text-xl font-extrabold text-foreground">{SCHOOL_EVENTS_DATA.length}</h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 font-bold">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Medals Won by School</p>
              <h3 className="text-xl font-extrabold text-amber-600 dark:text-amber-400">
                🥇 {totalMedals.gold} &bull; 🥈 {totalMedals.silver} &bull; 🥉 {totalMedals.bronze}
              </h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 font-bold">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Next Upcoming Events</p>
              <h3 className="text-xl font-extrabold text-blue-600 dark:text-blue-400">{upcomingEvents.length} Meets</h3>
            </div>
          </div>
        </Card>

        <Card className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 font-bold">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Active Student Squad</p>
              <h3 className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">42 Students</h3>
            </div>
          </div>
        </Card>
      </div>

      {/* 3. Navigation Tabs */}
      <div className="flex border-b border-border gap-6">
        <button
          onClick={() => setActiveTab("ALL_EVENTS")}
          className={cn(
            "pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 cursor-pointer",
            activeTab === "ALL_EVENTS"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          <Trophy className="h-4 w-4" />
          <span>All Tournaments & Events ({SCHOOL_EVENTS_DATA.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("RESULTS_BOARD")}
          className={cn(
            "pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 cursor-pointer",
            activeTab === "RESULTS_BOARD"
              ? "border-amber-500 text-amber-600 dark:text-amber-400"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          <Award className="h-4 w-4" />
          <span>Event Results & Medals ({completedEvents.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("PARTICIPANTS")}
          className={cn(
            "pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 cursor-pointer",
            activeTab === "PARTICIPANTS"
              ? "border-blue-500 text-blue-600 dark:text-blue-400"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          <Users className="h-4 w-4" />
          <span>Participating Student Athletes</span>
        </button>
      </div>

      {/* 4. Tab 1: All Tournaments & Events */}
      {activeTab === "ALL_EVENTS" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            <div className="relative flex-1 max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search event name, sport, or venue..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-10 rounded-xl text-xs"
              />
            </div>

            <div className="flex items-center gap-1.5 self-start sm:self-auto bg-muted/60 p-1 rounded-xl border border-border/60">
              {["ALL", "UPCOMING", "ONGOING", "COMPLETED"].map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    statusFilter === s
                      ? "bg-card text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredEvents.map((evt) => {
              const isOngoing = evt.status === "ONGOING";
              const isCompleted = evt.status === "COMPLETED";
              const isUpcoming = evt.status === "UPCOMING";

              return (
                <Card
                  key={evt.id}
                  className="rounded-3xl border border-border/80 bg-card p-5 shadow-xs hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-muted text-foreground">
                          {evt.category.replace("_", " ")}
                        </span>
                        <h3 className="font-extrabold text-base text-foreground mt-1.5 line-clamp-1">
                          {evt.name}
                        </h3>
                        <p className="text-xs font-semibold text-primary mt-0.5">{evt.sport}</p>
                      </div>

                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase",
                          isOngoing && "bg-blue-500/15 text-blue-600 border border-blue-300/40 animate-pulse",
                          isCompleted && "bg-emerald-500/15 text-emerald-600 border border-emerald-300/40",
                          isUpcoming && "bg-amber-500/15 text-amber-600 border border-amber-300/40"
                        )}
                      >
                        ● {evt.status}
                      </span>
                    </div>

                    <p className="text-xs text-muted-foreground line-clamp-2">{evt.summary}</p>

                    <div className="rounded-2xl border border-border/60 bg-muted/30 p-3 space-y-1.5 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span className="truncate text-foreground font-medium">
                          {evt.venue}, {evt.city}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span>
                          {formatDate(evt.startDate)} – {formatDate(evt.endDate)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span className="text-foreground font-semibold">
                          {evt.schoolStudentsCount > 0 ? `${evt.schoolStudentsCount} School Students Entered` : "Entries Pending"}
                        </span>
                        <span>&bull; {evt.competingSchoolsCount} Competing Schools</span>
                      </div>
                    </div>

                    {/* Highlights / Medals preview */}
                    {evt.medalSummary && (
                      <div className="flex items-center gap-2 pt-1">
                        <span className="text-xs font-bold text-foreground">Results:</span>
                        <span className="text-xs bg-amber-500/10 text-amber-600 font-bold px-2 py-0.5 rounded-md">
                          🥇 {evt.medalSummary.gold} Gold &bull; 🥈 {evt.medalSummary.silver} Silver
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between">
                    <span className="text-[11px] text-muted-foreground">Official Interschool Record</span>
                    <Button
                      size="sm"
                      onClick={() => setSelectedEvent(evt)}
                      className="rounded-xl h-8 text-xs font-bold gap-1 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View Event Report</span>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. Tab 2: Results & Medals Board */}
      {activeTab === "RESULTS_BOARD" && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-xs text-amber-950 dark:text-amber-200 flex items-center gap-3">
            <Award className="h-6 w-6 text-amber-600 shrink-0" />
            <div>
              <p className="font-bold text-sm">School Sports Honor Roll & Medal Standings</p>
              <p className="text-muted-foreground mt-0.5">
                Official results of completed tournaments, match scores, podium medals won by our student athletes.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {completedEvents.map((evt) => (
              <Card key={evt.id} className="rounded-3xl border border-border/80 bg-card p-6 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                        {evt.sport}
                      </span>
                      <h3 className="font-extrabold text-base text-foreground">{evt.name}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Venue: {evt.venue}, {evt.city} &bull; Concluded on {formatDate(evt.endDate)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold bg-amber-500/10 text-amber-600 px-3 py-1 rounded-xl border border-amber-500/20">
                      🥇 {evt.medalSummary?.gold} Gold &bull; 🥈 {evt.medalSummary?.silver} Silver
                    </span>
                  </div>
                </div>

                {/* Match Highlights / What Happened */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Event Highlights & What Happened:
                  </h4>
                  <ul className="space-y-1 text-xs text-foreground">
                    {evt.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-emerald-500 font-bold">✓</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Participants & Results Table */}
                <div>
                  <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                    Participating Students & Results:
                  </h4>
                  <div className="overflow-x-auto rounded-2xl border border-border/70">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-muted/50 text-muted-foreground uppercase font-semibold">
                        <tr>
                          <th className="p-3">Student Athlete</th>
                          <th className="p-3">Class</th>
                          <th className="p-3">Category</th>
                          <th className="p-3">Discipline</th>
                          <th className="p-3">Result / Standing</th>
                          <th className="p-3 text-right">Performance / Medal</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {evt.participants.map((p) => (
                          <tr key={p.studentId} className="hover:bg-muted/20">
                            <td className="p-3 font-bold text-foreground">{p.studentName}</td>
                            <td className="p-3 text-muted-foreground">{p.grade}</td>
                            <td className="p-3 font-medium text-primary">{p.ageCategory}</td>
                            <td className="p-3 text-foreground">{p.eventDiscipline}</td>
                            <td className="p-3 font-semibold text-foreground">{p.result}</td>
                            <td className="p-3 text-right">
                              {p.medal === "GOLD" && (
                                <span className="inline-block bg-amber-500/20 text-amber-700 dark:text-amber-300 font-bold px-2 py-0.5 rounded text-[11px]">
                                  🥇 Gold Medal
                                </span>
                              )}
                              {p.medal === "SILVER" && (
                                <span className="inline-block bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold px-2 py-0.5 rounded text-[11px]">
                                  🥈 Silver Medal
                                </span>
                              )}
                              {p.medal === "BRONZE" && (
                                <span className="inline-block bg-amber-800/10 text-amber-800 dark:text-amber-500 font-bold px-2 py-0.5 rounded text-[11px]">
                                  🥉 Bronze Medal
                                </span>
                              )}
                              {!p.medal && (
                                <span className="text-muted-foreground font-mono">{p.pointsScored}</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* 6. Tab 3: Participating Student Athletes */}
      {activeTab === "PARTICIPANTS" && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/20 text-xs text-blue-950 dark:text-blue-200 flex items-center gap-3">
            <Users className="h-6 w-6 text-blue-600 shrink-0" />
            <div>
              <p className="font-bold text-sm">School Athletes Participating Across Competitions</p>
              <p className="text-muted-foreground mt-0.5">
                Roster of students who represented the school in district, state, and inter-school tournaments.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SCHOOL_EVENTS_DATA.flatMap((e) =>
              e.participants.map((p) => ({ ...p, eventName: e.name, eventStatus: e.status }))
            ).map((p, idx) => (
              <Card key={idx} className="p-4 rounded-2xl border border-border/80 bg-card shadow-xs space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-xs">
                      {p.studentName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-foreground">{p.studentName}</h4>
                      <p className="text-[11px] text-muted-foreground">{p.grade} &bull; {p.ageCategory}</p>
                    </div>
                  </div>

                  {p.medal && (
                    <span className="text-base">{p.medal === "GOLD" ? "🥇" : p.medal === "SILVER" ? "🥈" : "🥉"}</span>
                  )}
                </div>

                <div className="rounded-xl bg-muted/40 p-2.5 space-y-1 text-xs">
                  <p className="font-semibold text-primary truncate">{p.eventName}</p>
                  <p className="text-muted-foreground">Discipline: <strong className="text-foreground">{p.eventDiscipline}</strong></p>
                  <p className="text-muted-foreground">Standing: <strong className="text-foreground">{p.result}</strong></p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl rounded-3xl border border-border bg-card p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-border pb-3">
              <div>
                <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-primary/10 text-primary">
                  {selectedEvent.sport} &bull; {selectedEvent.category.replace("_", " ")}
                </span>
                <h3 className="font-extrabold text-lg text-foreground mt-1">{selectedEvent.name}</h3>
                <p className="text-xs text-muted-foreground">{selectedEvent.venue}, {selectedEvent.city}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSelectedEvent(null)}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-muted-foreground uppercase">Event Overview</h4>
              <p className="text-xs text-foreground leading-relaxed">{selectedEvent.summary}</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-muted-foreground uppercase">Key Highlights & What Happened:</h4>
              <ul className="space-y-1.5 text-xs text-foreground">
                {selectedEvent.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selectedEvent.participants.length > 0 && (
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold text-muted-foreground uppercase">School Participants & Scores:</h4>
                <div className="space-y-2">
                  {selectedEvent.participants.map((p) => (
                    <div key={p.studentId} className="p-3 rounded-xl border border-border/70 bg-muted/20 flex justify-between items-center text-xs">
                      <div>
                        <p className="font-bold text-foreground">{p.studentName} ({p.grade})</p>
                        <p className="text-muted-foreground">{p.ageCategory} &bull; {p.eventDiscipline}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">{p.result}</p>
                        <p className="text-[11px] text-muted-foreground font-mono">{p.pointsScored}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-end pt-2 border-t border-border">
              <Button onClick={() => setSelectedEvent(null)} className="rounded-xl">
                Close Report
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

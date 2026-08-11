import { useEffect, useMemo, useState } from "react";
import { signOut } from "firebase/auth";

import { auth } from "../firebase";
import { COURSE_CONFIG, UNIT_TITLES } from "../config/courseConfig";
import {
  getCourseProgressRecords,
  getCourseStudents,
} from "../services/progressService";

const COURSE_ORDER = [
  "unit1",
  "unit2",
  "unit3",
  "review1",
  "unit4",
  "unit5",
  "unit6",
  "review2",
];

function timestampValue(value) {
  if (!value) return 0;
  if (typeof value.seconds === "number") return value.seconds * 1000;
  if (typeof value.toDate === "function") return value.toDate().getTime();
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

function formatDate(value) {
  const time = timestampValue(value);
  if (!time) return "No activity yet";
  return new Date(time).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function StudentProgressCard({ student, records }) {
  const [open, setOpen] = useState(false);
  const studentRecords = records.filter((record) => record.uid === student.uid);
  const completedRecords = studentRecords.filter((record) => record.completed);
  const scoredRecords = studentRecords.filter((record) => record.scoreAvailable);
  const averageScore = scoredRecords.length
    ? Math.round(
        scoredRecords.reduce(
          (sum, record) => sum + (Number(record.bestScore) || 0),
          0
        ) / scoredRecords.length
      )
    : null;
  const bestScore = scoredRecords.length
    ? Math.max(...scoredRecords.map((record) => Number(record.bestScore) || 0))
    : null;
  const latestRecord = [...studentRecords].sort(
    (a, b) => timestampValue(b.lastStudiedAt) - timestampValue(a.lastStudiedAt)
  )[0];

  return (
    <article className="rounded-[26px] border border-[#D6E1DA] bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#EAF4EF] text-2xl">
            👩‍🎓
          </div>
          <div>
            <h3 className="text-xl font-black text-[#315D4E]">
              {student.fullName || "Student"}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#72847C]">
              {student.email || "No email"}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-[#EDF4EF] px-3 py-1 text-xs font-black text-[#456D60]">
                Class {student.studentClass || "—"}
              </span>
              <span className="rounded-full bg-[#F4F1EA] px-3 py-1 text-xs font-black text-[#826B50]">
                {completedRecords.length} completed
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 lg:min-w-[330px]">
          <div className="rounded-2xl bg-[#F4F7F3] p-3 text-center">
            <p className="text-xs font-black uppercase tracking-[0.1em] text-[#83928C]">
              Average
            </p>
            <p className="mt-2 text-2xl font-black text-[#315D4E]">
              {averageScore === null ? "—" : `${averageScore}%`}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F4F7F3] p-3 text-center">
            <p className="text-xs font-black uppercase tracking-[0.1em] text-[#83928C]">
              Best
            </p>
            <p className="mt-2 text-2xl font-black text-[#315D4E]">
              {bestScore === null ? "—" : `${bestScore}%`}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F4F7F3] p-3 text-center">
            <p className="text-xs font-black uppercase tracking-[0.1em] text-[#83928C]">
              Records
            </p>
            <p className="mt-2 text-2xl font-black text-[#315D4E]">
              {studentRecords.length}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-[#E3E9E4] pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-semibold text-[#7A8B84]">
          Last studied: {formatDate(latestRecord?.lastStudiedAt)}
        </p>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="w-fit rounded-xl bg-[#456D60] px-4 py-2.5 text-sm font-black text-white"
        >
          {open ? "Hide details" : "View details"}
        </button>
      </div>

      {open && (
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {COURSE_ORDER.map((unitId) => {
            const unitRecords = studentRecords.filter((record) => record.unitId === unitId);
            const unitCompleted = unitRecords.filter((record) => record.completed).length;
            const unitBest = unitRecords
              .filter((record) => record.scoreAvailable)
              .reduce((best, record) => Math.max(best, Number(record.bestScore) || 0), 0);

            return (
              <div key={unitId} className="rounded-2xl border border-[#DCE4DF] bg-[#FAFBF9] p-4">
                <p className="font-black text-[#3B574D]">{UNIT_TITLES[unitId]}</p>
                <p className="mt-2 text-sm font-bold text-[#74867E]">
                  {unitCompleted} activities completed
                </p>
                <p className="mt-1 text-sm font-black text-[#5B8F7B]">
                  {unitBest ? `Best score: ${unitBest}%` : "No score yet"}
                </p>
                {unitRecords.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {unitRecords
                      .sort((a, b) => (a.activityName || a.activityId).localeCompare(b.activityName || b.activityId))
                      .map((record) => (
                        <div key={record.id} className="rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#667970]">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate">{record.activityName || record.activityId}</span>
                            <span className={record.completed ? "text-emerald-700" : "text-amber-700"}>
                              {record.scoreAvailable
                                ? `${record.bestScore}%`
                                : record.completed
                                  ? "Done"
                                  : "Started"}
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </article>
  );
}

export default function TeacherDashboard({
  teacherInformation,
  onSignedOut,
}) {
  const [students, setStudents] = useState([]);
  const [records, setRecords] = useState([]);
  const [selectedClass, setSelectedClass] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    Promise.all([getCourseStudents(), getCourseProgressRecords()])
      .then(([studentList, progressList]) => {
        if (!mounted) return;
        setStudents(
          studentList.sort((a, b) =>
            (a.fullName || "").localeCompare(b.fullName || "")
          )
        );
        setRecords(progressList);
      })
      .catch((firebaseError) => {
        console.error("Unable to load Teacher Dashboard:", firebaseError);
        if (mounted) setError("Unable to load English 8 student data.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const classes = useMemo(
    () =>
      [...new Set(students.map((student) => student.studentClass).filter(Boolean))].sort(),
    [students]
  );

  const visibleStudents = useMemo(() => {
    const keyword = searchText.trim().toLowerCase();
    return students.filter((student) => {
      const matchesClass = selectedClass === "all" || student.studentClass === selectedClass;
      const matchesSearch =
        !keyword ||
        (student.fullName || "").toLowerCase().includes(keyword) ||
        (student.email || "").toLowerCase().includes(keyword);
      return matchesClass && matchesSearch;
    });
  }, [students, selectedClass, searchText]);

  const completedRecords = records.filter((record) => record.completed);
  const scoredRecords = records.filter((record) => record.scoreAvailable);
  const courseAverage = scoredRecords.length
    ? Math.round(
        scoredRecords.reduce(
          (sum, record) => sum + (Number(record.bestScore) || 0),
          0
        ) / scoredRecords.length
      )
    : 0;

  const handleSignOut = async () => {
    await signOut(auth);
    onSignedOut?.();
  };

  return (
    <main className="min-h-screen bg-[#F2F5EF] px-4 py-6 text-[#29443B] sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <header className="rounded-[32px] bg-[#315D4E] p-6 text-white shadow-[0_18px_44px_rgba(49,93,78,0.24)] sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.16em] text-[#CFE1D8]">
                Teacher Dashboard · English 8
              </p>
              <h1 className="mt-2 text-3xl font-black sm:text-5xl">
                Welcome, {teacherInformation?.fullName || "Teacher"}
              </h1>
              <p className="mt-2 font-semibold text-white/75">
                {COURSE_CONFIG.programName} · Semester I · {teacherInformation?.email || auth.currentUser?.email}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-black">
                {COURSE_CONFIG.authorLabel}
              </span>
              <button type="button" onClick={handleSignOut} className="rounded-full bg-white px-5 py-2.5 font-black text-[#315D4E]">
                Sign Out
              </button>
            </div>
          </div>
        </header>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ["Students", students.length, "👩‍🎓"],
            ["Classes", classes.length, "🏫"],
            ["Completed records", completedRecords.length, "✅"],
            ["Average score", `${courseAverage}%`, "📊"],
          ].map(([label, value, icon]) => (
            <article key={label} className="rounded-[24px] border border-[#D6E1DA] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-black uppercase tracking-[0.12em] text-[#7A8B84]">{label}</p>
                <span className="text-2xl">{icon}</span>
              </div>
              <p className="mt-3 text-4xl font-black text-[#315D4E]">{value}</p>
            </article>
          ))}
        </section>

        <section className="mt-6 rounded-[28px] border border-[#D6E1DA] bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.14em] text-[#75956C]">Student progress</p>
              <h2 className="mt-1 text-3xl font-black text-[#315D4E]">Grade 8 · Semester I</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:min-w-[560px]">
              <label className="flex flex-col gap-2">
                <span className="text-xs font-black uppercase tracking-[0.12em] text-[#7A8B84]">Class</span>
                <select value={selectedClass} onChange={(event) => setSelectedClass(event.target.value)} className="rounded-xl border border-[#C9D6CF] bg-white px-4 py-3 font-bold text-[#36564B]">
                  <option value="all">All classes</option>
                  {classes.map((className) => (
                    <option key={className} value={className}>Class {className}</option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-xs font-black uppercase tracking-[0.12em] text-[#7A8B84]">Search student</span>
                <input value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder="Name or email" className="rounded-xl border border-[#C9D6CF] px-4 py-3 font-semibold outline-none focus:border-[#5B8F7B]" />
              </label>
            </div>
          </div>
        </section>

        {loading && (
          <div className="mt-6 rounded-[28px] border border-[#D6E1DA] bg-white p-8 text-center font-black text-[#456D60]">Loading student progress...</div>
        )}

        {!loading && error && (
          <div className="mt-6 rounded-[28px] border border-rose-200 bg-rose-50 p-8 text-center font-black text-rose-700">{error}</div>
        )}

        {!loading && !error && (
          <section className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <p className="font-black text-[#315D4E]">Students shown: {visibleStudents.length}</p>
              <p className="text-sm font-semibold text-[#7A8B84]">Data: {COURSE_CONFIG.courseId}</p>
            </div>
            {visibleStudents.length === 0 ? (
              <div className="rounded-[28px] border border-dashed border-[#C9D6CF] bg-white p-8 text-center font-bold text-[#71847B]">No students found.</div>
            ) : (
              visibleStudents.map((student) => (
                <StudentProgressCard key={student.id} student={student} records={records} />
              ))
            )}
          </section>
        )}
      </section>
    </main>
  );
}

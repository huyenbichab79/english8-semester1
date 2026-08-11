import { useEffect, useMemo, useState } from "react";
import { signOut } from "firebase/auth";

import { auth } from "../firebase";
import { getStudentCourseProgress } from "../services/progressService";

import TopNavigation from "../components/home/TopNavigation";
import StudentProfileCard from "../components/home/StudentProfileCard";
import HeroBanner from "../components/home/HeroBanner";
import ProgressOverview from "../components/home/ProgressOverview";
import UnitCard from "../components/home/UnitCard";
import ReviewCard from "../components/home/ReviewCard";
import TeacherCard from "../components/home/TeacherCard";
import StudyTip from "../components/home/StudyTip";

import "../styles/home.css";

const units = [
  {
    id: "unit1",
    label: "Unit 1",
    title: "Leisure Activities",
    locked: false,
  },
  {
    id: "unit2",
    label: "Unit 2",
    title: "Life in the Countryside",
    locked: true,
  },
  {
    id: "unit3",
    label: "Unit 3",
    title: "Teenagers",
    locked: true,
  },
  {
    id: "unit4",
    label: "Unit 4",
    title: "Ethnic Groups of Viet Nam",
    locked: true,
  },
  {
    id: "unit5",
    label: "Unit 5",
    title: "Our Customs and Traditions",
    locked: true,
  },
  {
    id: "unit6",
    label: "Unit 6",
    title: "Lifestyles",
    locked: true,
  },
];

const reviews = [
  {
    id: "review1",
    label: "Review 1",
    title: "Units 1 – 3",
    locked: true,
  },
  {
    id: "review2",
    label: "Review 2",
    title: "Units 4 – 6",
    locked: true,
  },
];

const learningOrder = [
  units[0],
  units[1],
  units[2],
  reviews[0],
  units[3],
  units[4],
  units[5],
  reviews[1],
];

const expectedActivitiesPerSection = 6;

/* =========================================================
   DATE HELPERS
========================================================= */

function toDate(timestamp) {
  if (!timestamp) return null;

  const date = timestamp?.toDate
    ? timestamp.toDate()
    : new Date(timestamp);

  return Number.isNaN(date.getTime()) ? null : date;
}

/* =========================================================
   ACTIVITY HELPERS
========================================================= */

function normalizeActivity(record) {
  return `
    ${record.activityType || ""}
    ${record.activityId || ""}
    ${record.activityName || ""}
  `.toLowerCase();
}

function matchesSkill(record, skill) {
  const text = normalizeActivity(record);

  const aliases = {
    Vocabulary: ["vocabulary", "vocab"],

    Grammar: ["grammar"],

    Reading: ["reading", "read"],

    Writing: ["writing", "write"],

    Listening: [
      "listening",
      "listen",
      "audio",
      "pronunciation",
      "speech",
    ],
  };

  return aliases[skill].some((alias) =>
    text.includes(alias)
  );
}

/* =========================================================
   STREAK
========================================================= */

function calculateStreak(records) {
  const uniqueDates = [
    ...new Set(
      records
        .map((record) =>
          toDate(record.lastStudiedAt)
        )
        .filter(Boolean)
        .map((date) => {
          const copy = new Date(date);

          copy.setHours(0, 0, 0, 0);

          return copy.getTime();
        })
    ),
  ].sort((a, b) => b - a);

  if (!uniqueDates.length) {
    return 0;
  }

  let streak = 1;

  for (
    let i = 1;
    i < uniqueDates.length;
    i += 1
  ) {
    const diff = Math.round(
      (uniqueDates[i - 1] - uniqueDates[i]) /
        86400000
    );

    if (diff === 1) {
      streak += 1;
    } else {
      break;
    }
  }

  return streak;
}

/* =========================================================
   PAGE
========================================================= */

export default function Grade8HomePage({
  studentInformation,
  onOpenPage,
  onSignedOut,
}) {
  const [progressRecords, setProgressRecords] =
    useState([]);

  const [loading, setLoading] = useState(true);

  /* =======================================================
     LOAD STUDENT PROGRESS
  ======================================================= */

  useEffect(() => {
    let mounted = true;

    getStudentCourseProgress()
      .then((records) => {
        if (mounted) {
          setProgressRecords(
            Array.isArray(records) ? records : []
          );
        }
      })
      .catch((error) => {
        console.error(
          "Unable to load progress:",
          error
        );
      })
      .finally(() => {
        if (mounted) {
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  /* =======================================================
     PROGRESS FOR EACH UNIT / REVIEW
  ======================================================= */

  const progressFor = (itemId) => {
    const records = progressRecords.filter(
      (record) => record.unitId === itemId
    );

    const completed = records.filter(
      (record) => record.completed
    ).length;

    const best = records
      .filter((record) => record.scoreAvailable)
      .reduce(
        (max, record) =>
          Math.max(
            max,
            Number(record.bestScore) || 0
          ),
        0
      );

    const percent = Math.min(
      100,
      Math.round(
        (completed /
          expectedActivitiesPerSection) *
          100
      )
    );

    return {
      completed,
      best,
      percent,
    };
  };

  /* =======================================================
     DASHBOARD DATA
  ======================================================= */

  const dashboardData = useMemo(() => {
    const completedRecords =
      progressRecords.filter(
        (record) => record.completed
      );

    const totalExpectedActivities =
      learningOrder.length *
      expectedActivitiesPerSection;

    const overallProgress = Math.min(
      100,
      Math.round(
        (completedRecords.length /
          totalExpectedActivities) *
          100
      )
    );

    const skills = [
      "Vocabulary",
      "Grammar",
      "Reading",
      "Writing",
      "Listening",
    ];

    const skillProgress = Object.fromEntries(
      skills.map((skill) => {
        const matching =
          progressRecords.filter((record) =>
            matchesSkill(record, skill)
          );

        if (!matching.length) {
          return [skill, 0];
        }

        const completed = matching.filter(
          (record) => record.completed
        ).length;

        return [
          skill,
          Math.min(
            100,
            Math.round(
              (completed / matching.length) *
                100
            )
          ),
        ];
      })
    );

    const points = completedRecords.reduce(
      (total, record) => {
        const score = record.scoreAvailable
          ? Number(record.bestScore) || 0
          : 0;

        return total + score + 100;
      },
      0
    );

    return {
      overallProgress,
      skillProgress,
      points,
      streak: calculateStreak(
        progressRecords
      ),
    };
  }, [progressRecords]);

  /* =======================================================
     NEXT LESSON
  ======================================================= */

  const firstIncomplete =
    learningOrder.find((item) => {
      const progress = progressFor(item.id);

      return (
        progress.percent < 100 &&
        !item.locked
      );
    }) || units[0];

  /* =======================================================
     SIGN OUT
  ======================================================= */

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error(
        "Unable to sign out:",
        error
      );
    } finally {
      onSignedOut?.();
    }
  };

  /* =======================================================
     OPEN PAGE
  ======================================================= */

  const handleOpenPage = (item) => {
    if (!item || item.locked) {
      return;
    }

    onOpenPage?.(item.id);
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div className="grade8-home-page">
      <TopNavigation />

      <main className="home-main">
        <StudentProfileCard
          studentInformation={
            studentInformation
          }
          points={dashboardData.points}
          streak={dashboardData.streak}
          onSignOut={handleSignOut}
        />

        <HeroBanner
          nextItem={firstIncomplete}
          onContinue={() =>
            handleOpenPage(firstIncomplete)
          }
        />

        <ProgressOverview
          loading={loading}
          overallProgress={
            dashboardData.overallProgress
          }
          skillProgress={
            dashboardData.skillProgress
          }
        />

        <section className="home-units-section">
          <div className="home-section-heading">
            <div>
              <span className="home-section-eyebrow">
                YOUR COURSE
              </span>

              <h2>Start your English journey</h2>

              <p>
                Complete each unit to unlock the
                next learning adventure.
              </p>
            </div>
          </div>

          <div className="home-unit-grid">
            {units.map((unit) => (
              <UnitCard
                key={unit.id}
                item={unit}
                progress={progressFor(
                  unit.id
                )}
                onOpen={() =>
                  handleOpenPage(unit)
                }
              />
            ))}
          </div>
        </section>

        <section className="home-bottom-grid-section">
          <div className="home-bottom-grid">
            {reviews.map((review) => (
              <ReviewCard
                key={review.id}
                item={review}
                progress={progressFor(review.id)}
                onOpen={() =>
                  handleOpenPage(review)
                }
              />
            ))}
            <TeacherCard
              onTeacherAccess={handleSignOut}
            />
          </div>
        </section>

        <StudyTip />
      </main>
    </div>
  );
}

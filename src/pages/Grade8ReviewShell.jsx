import {
  useMemo,
  useState,
} from "react";

import { saveActivityProgress } from "../services/progressService";
import Grade8ReviewActivityPage from "./Grade8ReviewActivityPage";

function ReviewIllustration({
  reviewNumber,
  accent,
  accentSoft,
}) {
  return (
    <svg
      viewBox="0 0 420 260"
      className="h-full w-full"
      role="img"
      aria-label={`Review ${reviewNumber}`}
    >
      <rect
        width="420"
        height="260"
        rx="34"
        fill="#F8F9F6"
      />

      <circle
        cx="345"
        cy="54"
        r="31"
        fill={accentSoft}
      />

      <path
        d="M345 31L352 47L369 49L356 60L360 77L345 68L330 77L334 60L321 49L338 47Z"
        fill={accent}
        opacity="0.75"
      />

      <rect
        x="95"
        y="42"
        width="205"
        height="166"
        rx="24"
        fill="#FFFFFF"
        stroke={accent}
        strokeWidth="8"
      />

      <rect
        x="145"
        y="28"
        width="104"
        height="35"
        rx="16"
        fill="#B77952"
      />

      {[87, 124, 161].map(
        (y) => (
          <g key={y}>
            <rect
              x="124"
              y={y}
              width="28"
              height="28"
              rx="7"
              fill={accentSoft}
              stroke={accent}
              strokeWidth="3"
            />

            <path
              d={`M132 ${y + 14}L141 ${y + 22}L153 ${y + 7}`}
              fill="none"
              stroke="#5F8A74"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            <rect
              x="169"
              y={y + 4}
              width="92"
              height="8"
              rx="4"
              fill="#D8E1DC"
            />

            <rect
              x="169"
              y={y + 17}
              width="68"
              height="7"
              rx="3.5"
              fill="#E9EEEA"
            />
          </g>
        )
      )}

      <g
        transform="translate(276 140) rotate(28)"
      >
        <rect
          width="23"
          height="81"
          rx="10"
          fill="#B77952"
        />

        <path
          d="M0 66H23L11.5 91Z"
          fill="#E7C4A9"
        />

        <path
          d="M7 86H16L11.5 95Z"
          fill="#314642"
        />

        <rect
          width="23"
          height="15"
          rx="7"
          fill={accent}
        />
      </g>

      <circle
        cx="59"
        cy="77"
        r="31"
        fill={accent}
      />

      <text
        x="59"
        y="88"
        textAnchor="middle"
        fontSize="33"
        fontWeight="900"
        fill="#FFFFFF"
      >
        {reviewNumber}
      </text>

      <path
        d="M20 218C78 184 126 199 171 183C231 162 294 187 400 151V260H20Z"
        fill={accentSoft}
      />
    </svg>
  );
}

export default function Grade8ReviewShell({
  reviewNumber,
  units,
  title,
  summary,
  activities,
  accent,
  accentDark,
  accentSoft,
  studentInformation,
  onBack,
}) {
  const [activeTab, setActiveTab] =
    useState("dashboard");
  const [
    activeActivityId,
    setActiveActivityId,
  ] = useState(null);

  const activeActivity =
    activities.find(
      (activity) =>
        activity.id ===
        activeActivityId
    );

  const selectedActivity =
    activeTab === "dashboard"
      ? null
      : activities.find(
          (activity) =>
            activity.id ===
            activeTab
        );


  const saveReviewProgress = async (payload) => {
    return saveActivityProgress({
      unitId: `review${reviewNumber}`,
      activityId: payload.activityId,
      activityType: payload.activityType || payload.activityId,
      activityName: activities.find((item) => item.id === payload.activityId)?.title || payload.activityId,
      correctAnswers: payload.correctAnswers,
      totalQuestions: payload.totalQuestions,
    });
  };

  const totalQuestions = useMemo(
    () =>
      activities.reduce(
        (sum, activity) =>
          sum +
          activity.questions.length,
        0
      ),
    [activities]
  );

  if (activeActivity) {
    return (
      <Grade8ReviewActivityPage
        reviewNumber={reviewNumber}
        activity={activeActivity}
        accent={accent}
        accentDark={accentDark}
        accentSoft={accentSoft}
        onBack={() =>
          setActiveActivityId(null)
        }
        onComplete={saveReviewProgress}
      />
    );
  }

  const tabs = [
    {
      id: "dashboard",
      icon: "▦",
      label: "Dashboard",
    },
    ...activities.map(
      (activity) => ({
        id: activity.id,
        icon: activity.icon,
        label:
          activity.shortLabel,
      })
    ),
  ];

  const selectTab = (tabId) => {
    setActiveTab(tabId);
    setActiveActivityId(null);

    window.requestAnimationFrame(
      () => {
        const target =
          document.getElementById(
            tabId === "dashboard"
              ? `review-${reviewNumber}-dashboard`
              : `review-${reviewNumber}-activity`
          );

        target?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    );
  };

  return (
    <main className="semester1-review-page min-h-screen bg-[#F6F7F4] text-[#314642]">
      <header className="sticky top-0 z-30 border-b-2 border-[#7FA49A] bg-white/95 px-4 py-4 shadow-[0_10px_28px_rgba(49,70,66,0.14)] backdrop-blur sm:px-6">
        <div className="mx-auto max-w-[1450px]">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-[#7FA49A] bg-[#EAF3EF] text-3xl shadow-sm">
                📚
              </div>

              <div className="leading-tight">
                <p className="whitespace-nowrap text-xl font-black uppercase tracking-[0.12em] text-[#17201D] sm:text-2xl">
                  ENGLISH 8
                </p>

                <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="whitespace-nowrap text-xl font-black uppercase tracking-[0.1em] text-[#17201D] sm:text-2xl">
                    REVIEW{" "}
                    {reviewNumber}
                  </span>

                  <span
                    className="text-xl font-black uppercase tracking-[0.06em] sm:text-2xl"
                    style={{
                      color: "#26332E",
                    }}
                  >
                    {units}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border-2 border-[#9AB6AE] bg-[#EEF5F2] px-4 py-2 text-base font-black text-[#17201D]">
              Menu → Activity Card →
              Start
            </div>
          </div>

          <nav className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  selectTab(tab.id)
                }
                className={`min-h-[56px] rounded-xl border-2 px-3 py-3 text-[17px] font-black text-[#17201D] shadow-sm transition hover:-translate-y-0.5 sm:text-lg ${
                  activeTab === tab.id
                    ? ""
                    : "border-[#D9E2DD] bg-white hover:bg-[#F4F8F6]"
                }`}
                style={
                  activeTab === tab.id
                    ? {
                        backgroundColor: accentSoft,
                        borderColor: accent,
                        boxShadow: `0 7px 18px ${accent}30`,
                      }
                    : undefined
                }
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <section
        id={`review-${reviewNumber}-dashboard`}
        className="scroll-mt-28"
      >
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <section
            className="overflow-hidden rounded-[34px] border p-5 shadow-[0_20px_46px_rgba(62,93,90,0.10)] sm:p-8"
            style={{
              borderColor: accent,
              backgroundColor:
                accentSoft,
            }}
          >
            <div className="rounded-[26px] border border-[#6E8580] bg-[#3E5D5A] p-5 shadow-[0_15px_34px_rgba(49,70,66,0.18)]">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.16em] text-[#D9E4DE]">
                    Global Success ·
                    Semester I
                  </p>

                  <p className="mt-1 text-xl font-black text-white">
                    {studentInformation?.fullName || "Grade 8 Student"} · Review Route
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex w-fit items-center gap-3 rounded-2xl border-2 bg-white px-6 py-3 text-base font-black text-[#3E5D5A] shadow-[0_9px_22px_rgba(0,0,0,0.22)] transition hover:-translate-y-1"
                  style={{
                    borderColor: accent,
                  }}
                >
                  <span className="text-2xl">
                    ←
                  </span>
                  Back to Home
                </button>
              </div>
            </div>

            <div className="mt-7 grid gap-6 lg:grid-cols-[0.8fr_1.3fr] lg:items-center">
              <div className="h-[270px] overflow-hidden rounded-[28px] border border-[#D0DAD4] bg-white shadow-sm">
                <ReviewIllustration
                  reviewNumber={
                    reviewNumber
                  }
                  accent={accent}
                  accentSoft={
                    accentSoft
                  }
                />
              </div>

              <div>
                <p
                  className="font-black uppercase tracking-[0.18em]"
                  style={{
                    color: accentDark,
                  }}
                >
                  English 8 · Review{" "}
                  {reviewNumber}
                </p>

                <h1 className="mt-3 text-4xl font-black leading-tight text-[#3E5D5A] sm:text-5xl lg:text-6xl">
                  {title}
                </h1>

                <p className="mt-4 max-w-3xl text-base font-medium leading-7 text-[#63756F] sm:text-lg">
                  {summary}
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <article className="rounded-[20px] border border-[#D4DDD7] bg-white p-4 text-center">
                    <p className="text-xs font-black uppercase tracking-[0.12em] text-[#7A8C86]">
                      Activities
                    </p>

                    <p
                      className="mt-2 text-3xl font-black"
                      style={{
                        color:
                          accentDark,
                      }}
                    >
                      {activities.length}
                    </p>
                  </article>

                  <article className="rounded-[20px] border border-[#D4DDD7] bg-white p-4 text-center">
                    <p className="text-xs font-black uppercase tracking-[0.12em] text-[#7A8C86]">
                      Questions
                    </p>

                    <p className="mt-2 text-3xl font-black text-[#3E5D5A]">
                      {totalQuestions}
                    </p>
                  </article>

                  <article
                    className="rounded-[20px] border bg-white p-4 text-center"
                    style={{
                      borderColor:
                        accent,
                    }}
                  >
                    <p className="text-xs font-black uppercase tracking-[0.12em] text-[#7A8C86]">
                      Available
                    </p>

                    <p
                      className="mt-2 text-3xl font-black"
                      style={{
                        color: accent,
                      }}
                    >
                      6/6
                    </p>
                  </article>
                </div>
              </div>
            </div>
          </section>

          <section
            id={`review-${reviewNumber}-activity`}
            className="mt-9 scroll-mt-32"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p
                  className="font-black uppercase tracking-[0.16em]"
                  style={{
                    color: accentDark,
                  }}
                >
                  {selectedActivity
                    ? `Activity ${selectedActivity.number}`
                    : `Review ${reviewNumber} route`}
                </p>

                <h2 className="mt-2 text-3xl font-black text-[#3E5D5A] sm:text-4xl">
                  {selectedActivity
                    ? selectedActivity.title
                    : "Choose an Activity"}
                </h2>

                <p className="mt-3 max-w-3xl font-medium leading-7 text-[#657772]">
                  {selectedActivity
                    ? "Review the activity information below, then press Start Activity."
                    : "Select an activity from the menu above."}
                </p>
              </div>

              <div className="rounded-full border border-[#D4DDD7] bg-white px-4 py-2 text-sm font-black text-[#63756F] shadow-sm">
                {selectedActivity
                  ? selectedActivity.detail
                  : "6 activities ready"}
              </div>
            </div>

            {selectedActivity ? (
              <div className="mx-auto mt-7 max-w-3xl">
                <article
                  className="relative overflow-hidden rounded-[30px] border-2 bg-white p-6 shadow-[0_12px_28px_rgba(62,93,90,0.10)] sm:p-8"
                  style={{
                    borderColor:
                      accent,
                  }}
                >
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full"
                    style={{
                      backgroundColor:
                        accentSoft,
                    }}
                  />

                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className="flex h-16 w-16 items-center justify-center rounded-2xl text-3xl shadow-sm"
                        style={{
                          backgroundColor:
                            accentSoft,
                        }}
                      >
                        {
                          selectedActivity.icon
                        }
                      </div>

                      <span
                        className="rounded-full px-3 py-1 text-xs font-black"
                        style={{
                          backgroundColor:
                            accentSoft,
                          color:
                            accentDark,
                        }}
                      >
                        Ready
                      </span>
                    </div>

                    <p
                      className="mt-5 text-sm font-black uppercase tracking-[0.15em]"
                      style={{
                        color:
                          accentDark,
                      }}
                    >
                      Activity{" "}
                      {
                        selectedActivity.number
                      }
                    </p>

                    <h3 className="mt-3 text-3xl font-black text-[#3E5D5A]">
                      {
                        selectedActivity.title
                      }
                    </h3>

                    <p className="mt-4 font-medium leading-8 text-[#657772]">
                      {
                        selectedActivity.description
                      }
                    </p>

                    <div className="mt-5 inline-flex rounded-full border border-[#D4DDD7] bg-[#F7F8F5] px-4 py-2 text-sm font-black text-[#63756F]">
                      {
                        selectedActivity.detail
                      }
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setActiveActivityId(
                          selectedActivity.id
                        )
                      }
                      className="mx-auto mt-6 block w-[220px] rounded-2xl px-5 py-3.5 text-center font-black text-white shadow-md transition hover:-translate-y-0.5 hover:brightness-95"
                      style={{
                        backgroundColor:
                          accent,
                      }}
                    >
                      Start Activity
                    </button>
                  </div>
                </article>
              </div>
            ) : (
              <div className="mt-7 rounded-[30px] border border-dashed border-[#C8D3CC] bg-white p-8 text-center shadow-sm">
                <div className="text-5xl">
                  📚
                </div>

                <h3 className="mt-4 text-2xl font-black text-[#3E5D5A]">
                  Select an activity from
                  the top menu
                </h3>

                <p className="mx-auto mt-3 max-w-2xl font-medium leading-7 text-[#657772]">
                  Only the selected
                  Review {reviewNumber}{" "}
                  activity card will
                  appear here.
                </p>
              </div>
            )}
          </section>

          <footer className="py-8 text-center text-sm font-medium text-[#7A8C86]">
            Review {reviewNumber} ·{" "}
            {units} · Grade 8 English
          </footer>
        </div>
      </section>
    </main>
  );
}

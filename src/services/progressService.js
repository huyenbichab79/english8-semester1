import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { auth, db } from "../firebase";
import { COURSE_CONFIG } from "../config/courseConfig";

function requireCurrentUser() {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error("Please sign in before saving progress.");
  }
  return currentUser;
}

function getCourseProfileId(uid) {
  return `${uid}__${COURSE_CONFIG.courseId}`;
}

async function getCurrentCourseProfile() {
  const currentUser = requireCurrentUser();
  const profileReference = doc(
    db,
    "courseProfiles",
    getCourseProfileId(currentUser.uid)
  );
  const snapshot = await getDoc(profileReference);

  if (!snapshot.exists()) {
    throw new Error("English 8 student profile was not found.");
  }

  return {
    currentUser,
    profile: snapshot.data(),
  };
}

function makeProgressId(uid, unitId, activityId) {
  return [uid, COURSE_CONFIG.courseId, unitId, activityId].join("__");
}

function commonProgressData(currentUser, profile, payload) {
  return {
    uid: currentUser.uid,
    fullName: profile.fullName || "Student",
    classCode: profile.studentClass || "",
    studentClass: profile.studentClass || "",
    email: currentUser.email || profile.email || "",
    gradeLevel: COURSE_CONFIG.gradeLevel,
    semester: COURSE_CONFIG.semester,
    courseId: COURSE_CONFIG.courseId,
    unitId: payload.unitId,
    activityId: payload.activityId,
    activityType: payload.activityType || "practice",
    activityName: payload.activityName || payload.activityId,
    lastStudiedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
}

export async function markActivityStarted({
  unitId,
  activityId,
  activityType = "practice",
  activityName = activityId,
}) {
  if (!unitId || !activityId) {
    throw new Error("Missing activity information.");
  }

  const { currentUser, profile } = await getCurrentCourseProfile();
  const progressReference = doc(
    db,
    "progress",
    makeProgressId(currentUser.uid, unitId, activityId)
  );

  await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(progressReference);
    const previous = snapshot.exists() ? snapshot.data() : {};
    const wasCompleted = previous.completed === true;

    transaction.set(
      progressReference,
      {
        ...commonProgressData(currentUser, profile, {
          unitId,
          activityId,
          activityType,
          activityName,
        }),
        status: wasCompleted ? "completed" : "started",
        started: true,
        completed: wasCompleted,
        scoreAvailable: Boolean(previous.scoreAvailable),
        startedAt: serverTimestamp(),
        createdAt: previous.createdAt || serverTimestamp(),
      },
      { merge: true }
    );
  });
}

export async function markActivityCompleted({
  unitId,
  activityId,
  activityType = "practice",
  activityName = activityId,
}) {
  if (!unitId || !activityId) {
    throw new Error("Missing activity information.");
  }

  const { currentUser, profile } = await getCurrentCourseProfile();
  const progressReference = doc(
    db,
    "progress",
    makeProgressId(currentUser.uid, unitId, activityId)
  );

  await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(progressReference);
    const previous = snapshot.exists() ? snapshot.data() : {};

    transaction.set(
      progressReference,
      {
        ...commonProgressData(currentUser, profile, {
          unitId,
          activityId,
          activityType,
          activityName,
        }),
        status: "completed",
        started: true,
        completed: true,
        scoreAvailable: Boolean(previous.scoreAvailable),
        completionCount: (Number(previous.completionCount) || 0) + 1,
        createdAt: previous.createdAt || serverTimestamp(),
      },
      { merge: true }
    );
  });
}

export async function saveActivityProgress({
  unitId,
  activityId,
  activityType = "practice",
  activityName = activityId,
  correctAnswers,
  totalQuestions,
}) {
  if (!unitId || !activityId) {
    throw new Error("Missing activity information.");
  }

  if (
    !Number.isFinite(correctAnswers) ||
    !Number.isFinite(totalQuestions) ||
    totalQuestions <= 0
  ) {
    throw new Error("Invalid score information.");
  }

  const { currentUser, profile } = await getCurrentCourseProfile();
  const scorePercent = Math.round((correctAnswers / totalQuestions) * 100);
  const progressReference = doc(
    db,
    "progress",
    makeProgressId(currentUser.uid, unitId, activityId)
  );
  const attemptReference = doc(collection(db, "attempts"));

  await runTransaction(db, async (transaction) => {
    const progressSnapshot = await transaction.get(progressReference);
    const previous = progressSnapshot.exists() ? progressSnapshot.data() : {};

    const shared = commonProgressData(currentUser, profile, {
      unitId,
      activityId,
      activityType,
      activityName,
    });

    transaction.set(
      progressReference,
      {
        ...shared,
        status: "completed",
        started: true,
        completed: true,
        scoreAvailable: true,
        correctAnswers,
        totalQuestions,
        latestScore: scorePercent,
        bestScore: Math.max(Number(previous.bestScore) || 0, scorePercent),
        attempts: (Number(previous.attempts) || 0) + 1,
        completionCount: (Number(previous.completionCount) || 0) + 1,
        createdAt: previous.createdAt || serverTimestamp(),
      },
      { merge: true }
    );

    transaction.set(attemptReference, {
      ...shared,
      correctAnswers,
      totalQuestions,
      score: scorePercent,
      submittedAt: serverTimestamp(),
    });
  });

  return {
    scorePercent,
    correctAnswers,
    totalQuestions,
  };
}

export async function getStudentCourseProgress(uid = auth.currentUser?.uid) {
  if (!uid) return [];

  const snapshot = await getDocs(
    query(collection(db, "progress"), where("uid", "==", uid))
  );

  return snapshot.docs
    .map((progressDocument) => ({
      id: progressDocument.id,
      ...progressDocument.data(),
    }))
    .filter((record) => record.courseId === COURSE_CONFIG.courseId);
}

export async function getCourseStudents() {
  const snapshot = await getDocs(
    query(
      collection(db, "courseProfiles"),
      where("courseId", "==", COURSE_CONFIG.courseId)
    )
  );

  return snapshot.docs.map((profileDocument) => ({
    id: profileDocument.id,
    ...profileDocument.data(),
  }));
}

export async function getCourseProgressRecords() {
  const snapshot = await getDocs(
    query(
      collection(db, "progress"),
      where("courseId", "==", COURSE_CONFIG.courseId)
    )
  );

  return snapshot.docs.map((progressDocument) => ({
    id: progressDocument.id,
    ...progressDocument.data(),
  }));
}

import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

import { auth, db } from "../firebase";
import { COURSE_CONFIG } from "../config/courseConfig";

const GRADE_8_CLASSES = [
  "8.1",
  "8.6",
  "8.8",
];

function courseProfileId(uid) {
  return `${uid}__${COURSE_CONFIG.courseId}`;
}

function friendlyError(error) {
  const code = error?.code || "";

  if (code === "auth/email-already-in-use") return "This email already has an account. Please sign in.";
  if (["auth/invalid-credential", "auth/wrong-password", "auth/user-not-found"].includes(code)) return "The email or password is incorrect.";
  if (code === "auth/weak-password") return "The password must contain at least 6 characters.";
  if (code === "auth/invalid-email") return "Please enter a valid email address.";
  if (code === "auth/popup-closed-by-user") return "The Google sign-in window was closed.";
  if (code === "auth/popup-blocked") return "The browser blocked the Google sign-in window.";
  if (code === "auth/too-many-requests") return "Too many attempts. Please wait and try again.";
  if (code === "permission-denied" || code === "firestore/permission-denied") {
    return "Firebase has not allowed this English 8 profile yet. Publish the updated Firestore Rules, then try again.";
  }
  return error?.message || "Something went wrong. Please try again.";
}

export default function StudentStartPage({ onStart, onTeacher }) {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [needsProfile, setNeedsProfile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const openAccount = async (user) => {
    const teacherSnapshot = await getDoc(doc(db, "teachers", user.uid));

    if (teacherSnapshot.exists() && teacherSnapshot.data().active === true) {
      onTeacher({
        uid: user.uid,
        email: user.email,
        ...teacherSnapshot.data(),
      });
      return;
    }

    const profileSnapshot = await getDoc(
      doc(db, "courseProfiles", courseProfileId(user.uid))
    );

    if (profileSnapshot.exists()) {
      onStart(profileSnapshot.data());
      return;
    }

    setFullName(user.displayName || "");
    setStudentClass("");
    setNeedsProfile(true);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setError("");
      setMessage("");
      setNeedsProfile(false);
      setCurrentUser(user);

      if (!user) {
        setLoading(false);
        return;
      }

      if (!user.emailVerified) {
        setLoading(false);
        return;
      }

      try {
        await openAccount(user);
      } catch (firebaseError) {
        console.error("Unable to open account:", firebaseError);
        setError("Unable to load your English 8 profile.");
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const authenticateEmail = async (event) => {
    event.preventDefault();

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setBusy(true);
      setError("");
      setMessage("");

      if (mode === "register") {
        const credential = await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
        await sendEmailVerification(credential.user);
        setMessage("A verification email has been sent. Verify your account, then return here.");
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (firebaseError) {
      setError(friendlyError(firebaseError));
    } finally {
      setBusy(false);
    }
  };

  const signInWithGoogle = async () => {
    try {
      setBusy(true);
      setError("");
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await signInWithPopup(auth, provider);
    } catch (firebaseError) {
      setError(friendlyError(firebaseError));
    } finally {
      setBusy(false);
    }
  };

  const resendVerification = async () => {
    if (!currentUser) return;
    try {
      setBusy(true);
      await sendEmailVerification(currentUser);
      setMessage("A new verification email has been sent.");
    } catch (firebaseError) {
      setError(friendlyError(firebaseError));
    } finally {
      setBusy(false);
    }
  };

  const checkVerification = async () => {
    if (!currentUser) return;
    try {
      setBusy(true);
      await currentUser.reload();
      const refreshedUser = auth.currentUser;
      setCurrentUser(refreshedUser);

      if (refreshedUser?.emailVerified) {
        await openAccount(refreshedUser);
      } else {
        setMessage("Your email has not been verified yet.");
      }
    } catch (firebaseError) {
      setError(friendlyError(firebaseError));
    } finally {
      setBusy(false);
    }
  };

  const saveProfile = async (event) => {
    event.preventDefault();

    if (!currentUser || !fullName.trim() || !studentClass.trim()) {
      setError("Please enter your full name and class.");
      return;
    }

    const normalisedClass = studentClass.trim().toUpperCase();

    if (!GRADE_8_CLASSES.includes(normalisedClass)) {
      setError("Please choose class 8.1, 8.2, 8.3, or 8.4.");
      return;
    }

    const profile = {
      uid: currentUser.uid,
      fullName: fullName.trim(),
      studentClass: normalisedClass,
      email: currentUser.email || "",
      role: "student",
      gradeLevel: COURSE_CONFIG.gradeLevel,
      semester: COURSE_CONFIG.semester,
      courseId: COURSE_CONFIG.courseId,
      updatedAt: serverTimestamp(),
    };

    try {
      setBusy(true);
      setError("");
      await setDoc(
        doc(db, "courseProfiles", courseProfileId(currentUser.uid)),
        {
          ...profile,
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );
      onStart(profile);
    } catch (firebaseError) {
      console.error("Unable to save English 8 profile:", {
        code: firebaseError?.code,
        message: firebaseError?.message,
        error: firebaseError,
      });
      setError(friendlyError(firebaseError));
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    await signOut(auth);
    setNeedsProfile(false);
    setMessage("");
    setError("");
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-500 via-orange-400 to-amber-300 px-4">
        <div className="rounded-3xl border border-[#D7E2DB] bg-white p-8 text-center shadow-lg">
          <div className="text-5xl">📘</div>
          <p className="mt-4 font-black text-[#355F52]">Loading English 8...</p>
        </div>
      </main>
    );
  }

  if (currentUser && !currentUser.emailVerified) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-orange-500 via-orange-400 to-amber-300 px-4 py-10 text-[#314A42]">
        <section className="mx-auto max-w-lg rounded-[32px] border border-[#D3DED7] bg-white p-7 text-center shadow-xl">
          <div className="text-5xl">✉️</div>
          <h1 className="mt-4 text-3xl font-black">Verify your email</h1>
          <p className="mt-3 font-medium leading-7 text-[#6A7D75]">Open the verification email sent to {currentUser.email}, then return and check again.</p>
          {message && <p className="mt-4 rounded-xl bg-[#EDF4EF] p-3 font-bold text-[#456D60]">{message}</p>}
          {error && <p className="mt-4 rounded-xl bg-rose-50 p-3 font-bold text-rose-700">{error}</p>}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button type="button" onClick={resendVerification} disabled={busy} className="rounded-xl border border-[#BFD0C7] bg-white px-4 py-3 font-black text-[#456D60]">Resend Email</button>
            <button type="button" onClick={checkVerification} disabled={busy} className="rounded-xl bg-[#456D60] px-4 py-3 font-black text-white">Check Verification</button>
          </div>
          <button type="button" onClick={logout} className="mt-4 text-sm font-bold text-[#8A6A58]">Use another account</button>
        </section>
      </main>
    );
  }

  if (currentUser && needsProfile) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-orange-500 via-orange-400 to-amber-300 px-4 py-10 text-[#314A42]">
        <section className="mx-auto max-w-xl rounded-[32px] border border-[#D3DED7] bg-white p-7 shadow-xl">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-[#5B8F7B]">English 8 profile</p>
          <h1 className="mt-2 text-3xl font-black">Welcome to Semester I</h1>
          <p className="mt-3 font-medium leading-7 text-[#6A7D75]">Create a separate English 8 profile. Your Grade 9 data will remain unchanged.</p>
          <form onSubmit={saveProfile} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-black">Full name</span>
              <input value={fullName} onChange={(event) => setFullName(event.target.value)} className="mt-2 w-full rounded-xl border border-[#C9D6CF] px-4 py-3 outline-none focus:border-[#5B8F7B]" />
            </label>
            <div className="block">
              <span className="text-sm font-black">Choose your class</span>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {GRADE_8_CLASSES.map((className) => (
                  <button
                    type="button"
                    key={className}
                    onClick={() => setStudentClass(className)}
                    className={`rounded-2xl border-2 px-4 py-4 font-black transition ${
                      studentClass === className
                        ? "border-orange-600 bg-orange-500 text-white shadow-lg"
                        : "border-orange-200 bg-orange-50 text-orange-700 hover:border-orange-400"
                    }`}
                  >
                    {studentClass === className ? "✓ " : ""}Class {className}
                  </button>
                ))}
              </div>
            </div>
            {error && <p className="rounded-xl bg-rose-50 p-3 font-bold text-rose-700">{error}</p>}
            <button type="submit" disabled={busy} className="w-full rounded-2xl bg-[#456D60] px-5 py-3.5 font-black text-white shadow-md disabled:opacity-50">{busy ? "Saving profile..." : "Enter English 8"}</button>
          </form>
          <button type="button" onClick={logout} className="mt-4 w-full text-sm font-bold text-[#8A6A58]">Sign out</button>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#EFF4EE] px-4 py-8 text-[#314A42] sm:py-12">
      <section className="mx-auto grid max-w-6xl overflow-hidden rounded-[36px] border border-[#D2DED6] bg-white shadow-[0_24px_60px_rgba(49,74,66,0.16)] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative overflow-hidden bg-[#355F52] p-8 text-white sm:p-12">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/5" />
          <div className="relative">
            <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-black">{COURSE_CONFIG.authorLabel}</div>
            <p className="mt-8 text-sm font-black uppercase tracking-[0.18em] text-[#CDE1D7]">Global Success · Semester I</p>
            <h1 className="mt-3 text-5xl font-black sm:text-6xl">English 8</h1>
            <p className="mt-5 max-w-xl text-lg font-medium leading-8 text-white/80">A calm, interactive learning space with vocabulary practice, natural English audio, progress tracking, and teacher support.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Vocabulary priority", "Natural reading audio", "Teacher Dashboard", "Separate Grade 8 data"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/15 bg-white/10 p-4 font-bold">✓ {item}</div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-7 sm:p-10">
          <div className="flex rounded-2xl bg-[#F1F5F1] p-1.5">
            {[
              ["signin", "Sign In"],
              ["register", "Create Account"],
            ].map(([id, label]) => (
              <button key={id} type="button" onClick={() => { setMode(id); setError(""); setMessage(""); }} className={`flex-1 rounded-xl px-4 py-3 font-black ${mode === id ? "bg-white text-[#355F52] shadow-sm" : "text-[#6C7E77]"}`}>{label}</button>
            ))}
          </div>

          <h2 className="mt-7 text-3xl font-black">{mode === "signin" ? "Welcome back" : "Create your account"}</h2>
          <p className="mt-2 font-medium text-[#6A7D75]">Students and teachers use the same secure sign-in page.</p>

          <form onSubmit={authenticateEmail} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-black">Email</span>
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-xl border border-[#C9D6CF] px-4 py-3 outline-none focus:border-[#5B8F7B]" />
            </label>
            <label className="block">
              <span className="text-sm font-black">Password</span>
              <div className="mt-2 flex rounded-xl border border-[#C9D6CF] focus-within:border-[#5B8F7B]">
                <input type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} className="min-w-0 flex-1 rounded-l-xl px-4 py-3 outline-none" />
                <button type="button" onClick={() => setShowPassword((value) => !value)} className="px-4 font-bold text-[#5B8F7B]">{showPassword ? "Hide" : "Show"}</button>
              </div>
            </label>

            {message && <p className="rounded-xl bg-[#EDF4EF] p-3 font-bold text-[#456D60]">{message}</p>}
            {error && <p className="rounded-xl bg-rose-50 p-3 font-bold text-rose-700">{error}</p>}

            <button type="submit" disabled={busy} className="w-full rounded-2xl bg-[#456D60] px-5 py-3.5 font-black text-white shadow-md disabled:opacity-50">{busy ? "Please wait..." : mode === "signin" ? "Sign In" : "Create Account"}</button>
          </form>

          <div className="my-5 flex items-center gap-3 text-sm font-bold text-[#91A099]"><span className="h-px flex-1 bg-[#D7E1DB]" />OR<span className="h-px flex-1 bg-[#D7E1DB]" /></div>
          <button type="button" onClick={signInWithGoogle} disabled={busy} className="w-full rounded-2xl border border-[#C9D6CF] bg-white px-5 py-3.5 font-black text-[#456D60] shadow-sm disabled:opacity-50">Continue with Google</button>
        </div>
      </section>
    </main>
  );
}

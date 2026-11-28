"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { verifyStaffAnswers } from "@/lib/auth";

const questions = [
  { label: "ENTER THE PASSWORD", placeholder: "Enter your staff password", type: "text" },
  { label: "WHAT IS YOUR CODE", placeholder: "Enter your staff code", type: "text" },
  { label: "DIRECTING MANAGER", placeholder: "Enter the manager's name", type: "text" },
];

export default function StaffLogin() {
  const router = useRouter();
  const [answers, setAnswers] = useState(["", "", ""]);
  const [visible, setVisible] = useState([false, false, false]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [complete, setComplete] = useState(false);
  const [attempts, setAttempts] = useState(0);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (answers.some((answer) => !answer.trim())) {
      setError("Please complete all three fields before continuing.");
      return;
    }
    setBusy(true);
    try {
      const valid = await verifyStaffAnswers(answers, attempts);
      if (!valid) {
        setAttempts((value) => value + 1);
        setError("We couldn't verify those details. Please check your entries and try again.");
        setBusy(false);
        return;
      }
      sessionStorage.setItem("ts-swift-staff-session", "verified");
      setComplete(true);
      window.setTimeout(() => router.replace("/staff"), 750);
    } catch {
      setError("Secure verification is unavailable in this browser. Please try again in a secure tab.");
      setBusy(false);
    }
  }

  function updateAnswer(index: number, value: string) {
    setAnswers((current) => current.map((answer, item) => item === index ? value : answer));
  }

  function toggleVisible(index: number) {
    setVisible((current) => current.map((item, position) => position === index ? !item : item));
  }

  return (
    <div className="staff-page">
      <header className="staff-topbar">
        <Link className="brand" href="/" aria-label="T&S Swift home">
          <span className="brand-symbol" aria-hidden="true"><span>T</span><i>&amp;</i><span>S</span></span>
          <span className="brand-copy"><strong>T&amp;S SWIFT</strong><small>CAR WASH SERVICES</small></span>
        </Link>
        <div className="staff-top-actions"><Link className="staff-back" href="/"><ArrowLeft size={15} /> Back to website</Link></div>
      </header>
      <main className="staff-auth-shell">
        <section className="staff-auth-art" aria-label="T&S Swift staff portal">
          <Image src="/images/car-wash.webp" alt="Freshly cleaned vehicle at a car wash" fill sizes="50vw" priority unoptimized />
          <div className="staff-auth-art-content">
            <span className="section-eyebrow"><span /> T&amp;S SWIFT CAR WASH</span>
            <h1>Every detail<br /><em>matters.</em></h1>
            <p>Welcome to the reception desk. Keep today’s service records clear and accurate.</p>
            <span>YOUR CAR, OUR PRIORITY.</span>
          </div>
        </section>
        <section className="staff-auth-panel">
          <motion.div className="staff-login-card" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>
            <span className="section-eyebrow"><span /> SECURE STAFF AREA</span>
            <h2>Staff Access Portal</h2>
            <p>Authorized staff members only. Please verify your identity to continue.</p>
            <form className="staff-form" onSubmit={handleSubmit}>
              {questions.map((question, index) => (
                <div className="field-group" key={question.label}>
                  <label htmlFor={`answer-${index}`}>{question.label}</label>
                  <div className="field-input-wrap">
                    <input
                      className="field-input"
                      id={`answer-${index}`}
                      autoComplete="off"
                      type={visible[index] ? "text" : question.type === "text" ? "password" : question.type}
                      placeholder={question.placeholder}
                      value={answers[index]}
                      onChange={(event) => updateAnswer(index, event.target.value)}
                      disabled={busy || complete}
                    />
                    <button className="show-answer" type="button" onClick={() => toggleVisible(index)} aria-label={visible[index] ? "Hide answer" : "Show answer"}>
                      {visible[index] ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </div>
                </div>
              ))}
              <AnimatePresence mode="wait">
                {error && <motion.p key="error" className="field-error" initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="alert">{error}</motion.p>}
                {complete && <motion.p key="success" className="field-error field-success" initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} role="status">Identity verified. Opening your dashboard…</motion.p>}
              </AnimatePresence>
              <button className="staff-submit" type="submit" disabled={busy || complete}>
                {busy ? <><span className="staff-loader" /> VERIFYING DETAILS</> : complete ? <>ACCESS GRANTED <ArrowRight size={16} /></> : <>VERIFY &amp; CONTINUE <ArrowRight size={16} /></>}
              </button>
            </form>
            <div className="staff-security-note"><ShieldCheck size={17} /><span>Your responses are checked securely in this browser. They are not saved to your records.</span></div>
          </motion.div>
        </section>
      </main>
    </div>
  );
}



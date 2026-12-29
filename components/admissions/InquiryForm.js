"use client";

import { useEffect, useRef, useState } from "react";
import { checkInquiry, inquiry, MAX, studentTypes } from "@/data/admissions";
import { levels, schools } from "@/data/programs";
import { links, site } from "@/data/site";

const programs = schools.flatMap((s) => s.programs);
const groups = levels.filter((l) => l.plural).map((l) => ({ ...l, programs: programs.filter((p) => p.level === l.id) }));
const box = "placeholder:text-slate w-full rounded-lg border bg-mist px-4 text-navy transition-colors hover:border-blue focus:border-blue focus:bg-white focus:outline-3 focus:outline-offset-0 focus:outline-blue/25";
const edge = (error) => (error ? "border-alert" : "border-field");

function Problem({ id, children }) {
  return children ? <p id={id} className="mt-1.5 text-sm font-semibold text-alert">{children}</p> : null;
}

function Field({ name, label, error, onEdit, ...input }) {
  return (
    <div>
      <label htmlFor={`ask-${name}`} className="font-semibold">{label}</label>
      <input id={`ask-${name}`} name={name} maxLength={MAX[name]} required aria-invalid={Boolean(error)} aria-describedby={error ? `ask-${name}-error` : undefined} onChange={() => onEdit(name)} className={`mt-1.5 h-13 ${box} ${edge(error)}`} {...input} />
      <Problem id={`ask-${name}-error`}>{error}</Problem>
    </div>
  );
}

function Sent({ person, onAgain }) {
  const ref = useRef(null);
  useEffect(() => ref.current?.focus(), []);
  const type = studentTypes.find((t) => t.id === person.studentType);
  return (
    <div className="flex flex-col justify-center py-6 lg:min-h-[45.5rem]">
      <span aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-gold"><svg viewBox="0 0 24 24" className="size-8 fill-none stroke-navy stroke-[2.5]"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg></span>
      <h3 ref={ref} tabIndex={-1} className="display mt-6 text-3xl focus:outline-none">Thank you, {person.firstName}</h3>
      <p className="mt-3 max-w-[40ch] text-lg leading-relaxed text-slate">Your request is with admissions. They will reply to <span className="break-words font-semibold text-navy">{person.email}</span>.</p>
      <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
        <a href={type.href} className="inline-flex min-h-13 items-center rounded-lg bg-blue px-7 font-semibold text-white transition-colors hover:bg-primary-hover">{type.id === "global" ? "Visit Global Campus" : "See what you need to apply"}</a>
        <button type="button" onClick={onAgain} className="link py-1 font-semibold">Send another request</button>
      </div>
    </div>
  );
}

/** Sends to app/api/inquiry. It only says "Thank you" when the request was really passed on. */
export default function InquiryForm() {
  const [status, setStatus] = useState("idle"); // idle, sending, failed, sent
  const [errors, setErrors] = useState({});
  const [type, setType] = useState("");
  const [program, setProgram] = useState("");
  const [person, setPerson] = useState(null);
  const form = useRef(null);

  const clear = (name) => errors[name] && setErrors(({ [name]: _, ...rest }) => rest);
  const show = (found) => {
    setErrors(found);
    form.current.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus();
  };

  async function submit(e) {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    const values = Object.fromEntries([...data].map(([k, v]) => [k, v.trim()]));
    const found = checkInquiry(values, programs.map((p) => p.code));
    if (Object.keys(found).length) return show(found);
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiry", { method: "POST", body: data });
      const answer = await res.json();
      if (answer.errors) { setStatus("idle"); return show(answer.errors); }
      if (!answer.ok) throw new Error(answer.error);
      setPerson(values);
      setStatus("sent");
    } catch { setStatus("failed"); }
  }

  if (status === "sent") return <Sent person={person} onAgain={() => { setType(""); setProgram(""); setStatus("idle"); }} />;

  const chosen = programs.find((p) => p.code === program);
  const closed = type === "international" && chosen?.f1Closed;
  const field = (name) => ({ name, error: errors[name], onEdit: clear });

  return (
    <form ref={form} action="/api/inquiry" method="post" noValidate onSubmit={submit} aria-labelledby="ask-title">
      <h3 id="ask-title" className="display text-3xl">Request information</h3>
      <div className="mt-6 grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <Field {...field("firstName")} label="First name" autoComplete="given-name" />
        <Field {...field("lastName")} label="Last name" autoComplete="family-name" />
        <Field {...field("email")} label="Email" type="email" autoComplete="email" />
        <Field {...field("phone")} label="Phone" placeholder="With country code" type="tel" autoComplete="tel" />

        <fieldset className="sm:col-span-2" aria-describedby={errors.studentType ? "ask-type-error" : undefined}>
          <legend className="font-semibold">I am a</legend>
          <div className="mt-1.5 grid gap-2 sm:grid-cols-3">
            {studentTypes.map((t) => (
              <label key={t.id} className="cursor-pointer">
                <input type="radio" name="studentType" value={t.id} required checked={type === t.id} onChange={() => { setType(t.id); clear("studentType"); }} className="peer sr-only" />
                <span className={`flex h-full flex-col justify-center rounded-lg border px-3.5 py-2.5 leading-snug transition-colors hover:border-blue peer-checked:border-blue peer-checked:bg-blue peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue [&>small]:text-slate peer-checked:[&>small]:text-white ${edge(errors.studentType)}`}>
                  <span className="text-[0.9375rem] font-semibold">{t.label}</span>
                  {t.note && <small className="text-[0.8125rem]">{t.note}</small>}
                </span>
              </label>
            ))}
          </div>
          <Problem id="ask-type-error">{errors.studentType}</Problem>
        </fieldset>

        <div className="sm:col-span-2">
          <label htmlFor="ask-program" className="font-semibold">Program</label>
          <select id="ask-program" name="program" required value={program} onChange={(e) => { setProgram(e.target.value); clear("program"); }} aria-invalid={Boolean(errors.program)} aria-describedby={`ask-program-note${errors.program ? " ask-program-error" : ""}`} className={`ask-select mt-1.5 h-13 cursor-pointer appearance-none truncate pr-11 ${box} ${edge(errors.program)} ${program ? "" : "text-slate"}`}>
            <option value="" disabled>Choose a program</option>
            {groups.map((g) => <optgroup key={g.id} label={g.plural}>{g.programs.map((p) => <option key={p.code} value={p.code}>{p.name}</option>)}</optgroup>)}
          </select>
          <Problem id="ask-program-error">{errors.program}</Problem>
          <p id="ask-program-note" aria-live="polite" className={closed ? "mt-2 rounded-lg bg-gold/20 px-4 py-2.5 text-[0.9375rem] leading-snug" : "sr-only"}>{closed ? "This program is not open to F‑1 students right now. You can still ask us about it." : ""}</p>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="ask-message" className="font-semibold">Your question <span className="font-normal text-slate">(optional)</span></label>
          <textarea id="ask-message" name="message" rows={3} maxLength={MAX.message} className={`mt-1.5 block min-h-24 resize-y py-3 ${box} border-field`} />
        </div>
        <div className="hidden" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      </div>

      <div role="alert">
        {status === "failed" && (
          <p className="mt-5 rounded-lg border border-alert px-4 py-3 leading-snug">
            Your request was not sent. Please use <a href={links.requestInfo} className="link font-semibold">our other form</a>, email <a href={`mailto:${inquiry.email}`} className="link font-semibold">{inquiry.email}</a> or call <a href={site.phone.href} className="link whitespace-nowrap font-semibold">{site.phone.label}</a>.
          </p>
        )}
      </div>
      <button type="submit" aria-disabled={status === "sending"} className="mt-6 min-h-13 w-full rounded-lg bg-blue px-7 font-semibold text-white transition-colors hover:bg-primary-hover aria-disabled:cursor-default aria-disabled:bg-slate">{status === "sending" ? "Sending your request" : "Send my request"}</button>
      <p className="mt-3 text-center text-sm text-slate">Read how WUST handles your details in the <a href={inquiry.privacy} className="link">privacy policy</a>.</p>
    </form>
  );
}

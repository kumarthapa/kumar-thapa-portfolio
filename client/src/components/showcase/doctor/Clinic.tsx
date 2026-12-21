import Link from "next/link";
import Image from "next/image";
import { visuals } from "@/content/visuals";
import s from "./clinic.module.css";
import Appointment from "./Appointment";

const root = "/showcase/doctor";
const bio = [
  ["2004", "MBBS · Medical training"],
  ["2009", "MD · Internal medicine"],
  ["2013", "DM · Cardiology"],
  ["2014 – Present", "Consultant cardiologist · Bengaluru"]
];
const questions = [
  ["How much time should I set aside?", "The sample schedule allows 40 minutes for a first consultation and 20 minutes for a follow-up. Arriving ten minutes early leaves time for check-in."],
  ["Can I bring someone with me?", "Yes. A family member or friend can join you, help take notes and ask questions. You can also speak with Dr Rao privately for part of the visit."],
  ["What if my reports are on my phone?", "Digital copies are welcome. Save them offline and sort them by date so you can find the latest report easily. This demo does not accept uploads."],
  ["Which languages are available?", "The sample clinic offers consultations in English, Kannada and Hindi. You can choose the language you feel most comfortable speaking."],
  ["Does the appointment form reserve a time?", "This portfolio demo shows what a request would look like. It never sends your details or reserves a clinic slot."]
];

const services = [

  ["Preventive care", "Review your family history, lifestyle and heart health goals."],
  ["Blood pressure", "Discuss home readings and build a plan for follow-up visits."],
  ["Heart rhythm", "Talk through palpitations, ECG findings and monitoring options."],
  ["Cholesterol review", "Bring current and older lab reports to compare results and discuss your questions."],
  ["Second opinions", "Walk through a previous recommendation and explore the questions you still have."],
  ["Ongoing care", "Revisit your goals, talk about changes since your last appointment and agree on next steps."]
];

export default function Clinic({ profile = false }: { profile?: boolean }) {
  const details = root + "/profile";
  return (
    <div className={s.site}>
      <header>
        <Link href={root} className={s.brand}>
          <svg width="42" height="34" viewBox="0 0 42 34" aria-hidden="true">
            <path d="M1 18H11L16 4L23 30L29 12L32 18H41" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round"/>
          </svg>Dr Mira Rao
        </Link>
        <nav aria-label="Cardiology demo">
          <Link href={root} aria-current={!profile ? "page" : undefined}>Home</Link>
          <Link href={details} aria-current={profile ? "page" : undefined}>Profile</Link>
        </nav>
        <Link className={s.button} href={details + "#visit"}>Appointments ↗</Link>
      </header>
      <section className={s.hero}>
        <div>
          <small>Cardiology · Bengaluru</small>
          <h1>{profile ? <>Meet <em>Dr Mira Rao</em></> : <>Heart care <em>at your pace.</em></>}</h1>
          <p>{profile ? "I work with adults managing high blood pressure and heart rhythm concerns. I start by listening, then we review your results and decide on the next steps together." : "From your first heart check to ongoing care, Dr Mira Rao takes time to explain your options and answer your questions."}</p>
          <Link className={s.button} href={profile ? "#visit" : details}>{profile ? "Plan a visit" : "Meet Dr Rao"} →</Link>
          <a className={s.more} href="#care">{profile ? "View credentials" : "Explore services"} ↓</a>
        </div>
        <figure>
          <Image src={visuals.doctor.src} width={1122} height={1402} alt="Portrait of fictional cardiologist Dr Mira Rao" priority sizes="(max-width: 760px) 90vw, 480px"/>
          <figcaption>Dr Mira Rao · MD, DM (Cardiology)</figcaption>
        </figure>
      </section>
      <section className={s.lower} id="care">
        <small>{profile ? "Professional background" : "Areas of care"}</small>
        <h2>{profile ? "Training & experience" : "How I can help"}</h2>
        {profile ? <>
          <div className={s.timeline}>{bio.map(([year, degree]) => <p key={year}><strong>{year}</strong>{degree}</p>)}</div>
          <div className={s.band}>
            <div><small>In Dr Rao’s words</small><h2>What matters to you?</h2>
            <p>“One person wants to get back to weekend hikes. Another wants to understand a report before talking to their family. That’s why I always ask what you hope to take away from our time together.”</p></div>
            <div><h3>Before you leave</h3><p>We write down the main points together. You leave with a summary of what we discussed, any open questions and when we’ll speak again.</p></div>
          </div>
          <h2>Choose your visit</h2>
          <div className={s.cards}>
            <article><small>40 minutes</small><h3>First consultation</h3><p>Tell your story, review your history and set priorities for the visit.</p></article>
            <article><small>20 minutes</small><h3>Follow-up</h3><p>Compare notes from last time and discuss how the plan fits into daily life.</p></article>
            <article><small>30 minutes</small><h3>Report review</h3><p>Bring a specific report and work through the sections you want explained.</p></article>
          </div>
          <h2 id="prepare">What to bring</h2>
          <p>Tick each item as you pack. Your checklist resets when you reload.</p>
          <div className={s.list}>
            {["Previous reports or discharge summaries, if available", "A current list of medicines and doses", "Any home readings you already track", "Questions you want to cover"].map(item => <label key={item}><input type="checkbox" /> {item}</label>)}
          </div>
          <div id="visit" className={s.visit}>
            <div><small>Sample clinic</small><h2>Plan a visit</h2>Indiranagar, Bengaluru<br/>Monday – Friday · 9 am – 5 pm IST<br/>English · Kannada · Hindi<p>Try the appointment preview. No booking will be made.</p></div>
            <Appointment />
          </div>
        </> : <div className={s.cards}>
          {services.map(([title, text], i) => <article key={title}>
            <small>0{i+1}</small><h3>{title}</h3><p>{text}</p>
          </article>)}
        </div>}
      </section>
      {!profile && <>
        <section className={s.band}>
          <div><small>Your first visit</small><h2>From check-in to follow-up</h2>
            <Link className={s.button} href={details + "#prepare"}>Open visit checklist →</Link></div>
          <div>
            <h3>01 · Start with your story</h3><p>Tell Dr Rao what brought you in and what you most want to understand.</p>
            <h3>02 · Review together</h3><p>Look through your records together, pause for questions and ask for unfamiliar terms to be explained.</p>
            <h3>03 · Take a plan home</h3><p>Leave with a written summary and a clear idea of what to discuss at your next visit.</p>
          </div>
        </section>
        <section className={s.faq}>
          <div><small>Clinic information</small><h2>Common questions</h2></div>
          <div>{questions.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>
        <section className={s.visit}>
          <div><small>Indiranagar · Bengaluru</small><h2>Plan your visit</h2>Monday to Friday, 9 am to 5 pm IST</div>
          <Link className={s.button} href={details + "#visit"}>Preview an appointment →</Link>
        </section>
      </>}
      <footer>Portfolio demo · Fictional doctor and clinic · No live bookings</footer>
    </div>
  );
}

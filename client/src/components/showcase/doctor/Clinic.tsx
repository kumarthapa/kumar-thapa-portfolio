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
const services = [
  ["Preventive care", "Review your family history, lifestyle and heart health goals."],
  ["Blood pressure", "Discuss home readings and build a plan for follow-up visits."],
  ["Heart rhythm", "Talk through palpitations, ECG findings and monitoring options."]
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
        </div>
        <figure>
          <Image src={visuals.doctor.src} width={1122} height={1402} alt="Portrait of fictional cardiologist Dr Mira Rao" priority sizes="(max-width: 760px) 90vw, 480px"/>
          <figcaption>Dr Mira Rao · MD, DM (Cardiology)</figcaption>
        </figure>
      </section>
      <section className={s.lower}>
        <h2>{profile ? "Training & experience" : "How I can help"}</h2>
        {profile ? <>
          {bio.map(([year, degree]) => <p key={year}><strong>{year}</strong>{degree}</p>)}
          <div id="visit" className={s.visit}>
            <div><small>Sample clinic</small><h2>Plan a visit</h2>Indiranagar, Bengaluru<br/>Monday – Friday · 9 am – 5 pm IST</div>
            <Appointment />
          </div>
        </> : <div className={s.cards}>
          {services.map(([title, text], i) => <article key={title}>
            <small>0{i+1}</small><h3>{title}</h3><p>{text}</p>
          </article>)}
        </div>}
      </section>
      <footer>Portfolio demo · Fictional doctor and clinic · No live bookings</footer>
    </div>
  );
}

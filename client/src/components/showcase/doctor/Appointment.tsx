"use client";

import { useState } from "react";
import s from "./clinic.module.css";

export default function Appointment() {
  const [preview, setPreview] = useState("");
  return (
    <form onChange={() => setPreview("")} onSubmit={event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      setPreview("Sample request for " + data.get("day") + " at " + data.get("time") + " IST. Nothing was sent or booked.");
    }}>
      <label>Preferred weekday
        <select name="day">{["Monday","Tuesday","Wednesday","Thursday","Friday"].map(day => <option key={day}>{day}</option>)}</select>
      </label>
      <label>Preferred time
        <select name="time">{["9:30 am","11:00 am","2:30 pm","4:00 pm"].map(time => <option key={time}>{time}</option>)}</select>
      </label>
      <button className={s.button} type="submit">Preview request →</button>
      <output aria-live="polite">{preview}</output>
    </form>
  );
}

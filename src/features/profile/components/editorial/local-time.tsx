"use client";

import { useEffect, useState } from "react";

import { USER } from "../../data/user";

export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: USER.timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = setInterval(update, 60000);
    return () => clearInterval(interval);
  }, []);
  return (
    <span
      className="local-time"
      aria-label={
        time
          ? `Local time in Belgaum: ${time} Indian Standard Time`
          : "Indian Standard Time"
      }
    >
      {time ?? "--:--"} IST
    </span>
  );
}

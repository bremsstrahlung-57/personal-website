"use client";

import { useEffect, useState } from "react";

const format = (date: Date) =>
  new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "medium",
  }).format(date);

export default function CurrentDateTime() {
  const [date, setDate] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setDate(new Date());

    update();
    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <time dateTime={date?.toISOString()}>
      {date ? format(date) : "loading date and time..."}
    </time>
  );
}


"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { eventsData, type FestiveEvent } from "@/data/eventsData";
import styles from "./EventPopup.module.css";

const SESSION_KEY = "mbs-festive-popup-shown";

function getIndiaDate(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function getActiveEvent(): FestiveEvent | undefined {
  const today = getIndiaDate();
  const monthDay = today.slice(5); // MM-DD

  return eventsData.find((event) => {
    // Normal date range, e.g. 08-15 to 08-15
    if (event.startDate <= event.endDate) {
      return (
        monthDay >= event.startDate &&
        monthDay <= event.endDate
      );
    }

    // Year-crossing range, e.g. 12-31 to 01-02
    return (
      monthDay >= event.startDate ||
      monthDay <= event.endDate
    );
  });
}

export default function EventPopup() {
  const [event, setEvent] = useState<FestiveEvent | null>(null);

  useEffect(() => {
    // Do not show more than one event popup in this visit/session.
    if (sessionStorage.getItem(SESSION_KEY)) return;

    const activeEvent = getActiveEvent();

    if (activeEvent) {
      setEvent(activeEvent);
    }
  }, []);

  function closePopup() {
    sessionStorage.setItem(SESSION_KEY, "true");
    setEvent(null);
  }

  if (!event) return null;

  return (
    <div
      className={styles.overlay}
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closePopup();
      }}
    >
      <section
        className={styles.popup}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mbs-event-heading"
      >
        <button
          type="button"
          className={styles.closeButton}
          onClick={closePopup}
          aria-label="Close festive greeting"
        >
          ×
        </button>

        <div className={styles.topLine} />

        <div className={styles.content}>
          <div className={styles.logo}>
            <Image
              src="/images/logo.png"
              alt="MBS Constructions"
              width={150}
              height={65}
              priority
              className={styles.logoImage}
            />
          </div>

          {event.image ? (
            <div className={styles.eventImage}>
              <Image
                src={event.image}
                alt={event.name}
                fill
                sizes="(max-width: 600px) 90vw, 480px"
                className={styles.image}
                priority
              />
            </div>
          ) : (
            <div className={styles.artwork}>
              <span>✦</span>
              <span>✧</span>
              <span>✦</span>
            </div>
          )}

          <p className={styles.eventName}>{event.name}</p>

          <h2 id="mbs-event-heading" className={styles.heading}>
            {event.heading}
          </h2>

          <p className={styles.message}>{event.message}</p>

          <p className={styles.greeting}>{event.greeting}</p>

          <div className={styles.divider} />

          <p className={styles.brand}>
            MBS CONSTRUCTIONS
          </p>
          <p className={styles.tagline}>
            Building Trust. Creating Excellence.
          </p>

          {event.ctaText && event.ctaLink && (
            <a
              href={event.ctaLink}
              className={styles.cta}
              onClick={closePopup}
            >
              {event.ctaText}
            </a>
          )}
        </div>

        <div className={styles.bottomLine} />
      </section>
    </div>
  );
}

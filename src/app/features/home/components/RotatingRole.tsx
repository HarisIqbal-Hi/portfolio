"use client";

import { useEffect, useState } from "react";

import styles from "@/app/page.module.scss";

const roles = [
  "Front-End Engineer",
  "Backend Engineer",
  "Full Stack Engineer",
  "Software Engineer",
];

type Phase = "typing" | "holding" | "deleting";

export function RotatingRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<Phase>("typing");

  useEffect(() => {
    const role = roles[roleIndex];
    let delay = 58;

    if (phase === "typing" && text === role) {
      delay = 2000;
    } else if (phase === "holding") {
      delay = 36;
    } else if (phase === "deleting" && text === "") {
      delay = 240;
    }

    const timeout = window.setTimeout(() => {
      if (phase === "typing") {
        if (text === role) {
          setPhase("holding");
        } else {
          setText(role.slice(0, text.length + 1));
        }
        return;
      }

      if (phase === "holding") {
        setPhase("deleting");
        return;
      }

      if (text.length > 0) {
        setText(text.slice(0, -1));
      } else {
        setRoleIndex((current) => (current + 1) % roles.length);
        setPhase("typing");
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [phase, roleIndex, text]);

  return (
    <span
      className={styles.rotatingRole}
      aria-label="Front-End Engineer, Backend Engineer, Full Stack Engineer, and Software Engineer"
    >
      <span className={styles.animatedRole} aria-hidden="true">{text}</span>
      <span className={styles.roleFallback} aria-hidden="true">Full Stack Engineer</span>
    </span>
  );
}

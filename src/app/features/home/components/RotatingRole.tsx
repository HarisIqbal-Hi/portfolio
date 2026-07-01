"use client";

import { useEffect, useState } from "react";

import styles from "@/app/page.module.scss";

const roles = ["Software Engineer", "Web Engineer"];
const holdDelay = 2600;
const transitionDelay = 260;

export function RotatingRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isSwitching, setIsSwitching] = useState(false);
  const role = roles[roleIndex];

  useEffect(() => {
    const holdTimeout = window.setTimeout(() => {
      setIsSwitching(true);

      const switchTimeout = window.setTimeout(() => {
        setRoleIndex((current) => (current + 1) % roles.length);
        setIsSwitching(false);
      }, transitionDelay);

      return () => window.clearTimeout(switchTimeout);
    }, holdDelay);

    return () => window.clearTimeout(holdTimeout);
  }, [roleIndex]);

  return (
    <span
      className={styles.rotatingRole}
      aria-label="Software Engineer and Web Engineer"
    >
      <span
        className={`${styles.animatedRole} ${isSwitching ? styles.roleIsSwitching : ""}`}
        aria-hidden="true"
      >
        {role}
      </span>
      <span className={styles.roleFallback} aria-hidden="true">Software Engineer</span>
    </span>
  );
}

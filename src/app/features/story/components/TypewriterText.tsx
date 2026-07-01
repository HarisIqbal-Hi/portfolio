"use client";

import { useEffect, useRef, useState } from "react";

import styles from "@/app/page.module.scss";

type TypewriterTextProps = {
  lines: string[];
  speed?: number;
  linePause?: number;
  onComplete?: () => void;
  onSkip?: () => void;
  reducedMotion?: boolean;
};

export function TypewriterText({
  lines,
  speed = 160,
  linePause = 520,
  onComplete,
  onSkip,
  reducedMotion = false,
}: TypewriterTextProps) {
  // Split every line into words once — stable across renders
  const wordLines = useRef(lines.map((line) => line.split(" ")));

  // revealedLines[i] = number of words revealed on line i
  const [revealedLines, setRevealedLines] = useState<number[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Reduced motion: instantly reveal everything
  useEffect(() => {
    if (reducedMotion) {
      setRevealedLines(wordLines.current.map((w) => w.length));
      setIsDone(true);
      onCompleteRef.current?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  // Word-by-word engine
  useEffect(() => {
    if (reducedMotion || isDone) return;

    const words = wordLines.current[currentLineIndex];
    if (!words) return;

    if (currentWordIndex < words.length) {
      const timer = setTimeout(() => {
        setRevealedLines((prev) => {
          const next = [...prev];
          next[currentLineIndex] = currentWordIndex + 1;
          return next;
        });
        setCurrentWordIndex((w) => w + 1);
      }, speed);
      return () => clearTimeout(timer);
    }

    // Line finished — pause then start next line
    if (currentLineIndex < lines.length - 1) {
      const timer = setTimeout(() => {
        setCurrentLineIndex((i) => i + 1);
        setCurrentWordIndex(0);
      }, linePause);
      return () => clearTimeout(timer);
    }

    // All lines done
    if (!isDone) {
      const timer = setTimeout(() => {
        setIsDone(true);
        onCompleteRef.current?.();
      }, linePause);
      return () => clearTimeout(timer);
    }
  }, [reducedMotion, isDone, currentLineIndex, currentWordIndex, lines, speed, linePause]);

  const handleSkip = () => {
    setRevealedLines(wordLines.current.map((w) => w.length));
    setCurrentLineIndex(lines.length - 1);
    setCurrentWordIndex(wordLines.current[lines.length - 1]?.length ?? 0);
    setIsDone(true);
    onCompleteRef.current?.();
    onSkip?.();
  };

  return (
    <div className={styles.typewriterBlock} aria-live="polite" aria-atomic="false">
      {wordLines.current.map((words, lineIdx) => {
        const count = revealedLines[lineIdx] ?? 0;
        if (count === 0 && lineIdx !== 0 && !revealedLines[lineIdx - 1]) return null;
        if (count === 0 && lineIdx > currentLineIndex) return null;

        return (
          <p key={lineIdx} className={styles.typewriterLine}>
            {words.slice(0, count).map((word, wordIdx) => (
              <span
                key={wordIdx}
                className={styles.typewriterWord}
                // Unique key per appearance so React always animates new words
                aria-hidden={false}
              >
                {word}
                {wordIdx < count - 1 ? "\u00a0" : ""}
              </span>
            ))}
            {lineIdx === currentLineIndex && !isDone && (
              <span className={styles.typewriterCursor} aria-hidden="true" />
            )}
          </p>
        );
      })}

      {!isDone && !reducedMotion && (
        <button
          type="button"
          className={styles.skipTypingButton}
          onClick={handleSkip}
          aria-label="Skip typing animation"
        >
          Skip
        </button>
      )}
    </div>
  );
}

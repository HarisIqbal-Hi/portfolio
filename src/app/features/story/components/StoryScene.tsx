"use client";

import { useEffect, useRef, useState } from "react";

import type { ProjectRoom, StoryChoice, StoryScene as StorySceneType, WorkingStyle } from "@/app/types/story";
import styles from "@/app/page.module.scss";

import { ContactEnding } from "./ContactEnding";
import { ProjectRoomCard } from "./ProjectRoomCard";
import { StoryChoiceCard } from "./StoryChoiceCard";
import { TypewriterText } from "./TypewriterText";
import { WorkingStyleCard } from "./WorkingStyleCard";

type StorySceneProps = {
  scene: StorySceneType;
  choices: StoryChoice[];
  projectRooms: ProjectRoom[];
  selectedProjectRoom?: ProjectRoom;
  workingStyles: WorkingStyle[];
  isTransitioning: boolean;
  reducedMotion: boolean;
  onChoose: (choice: StoryChoice) => void;
  onSelectProjectRoom: (roomId: string) => void;
  onCloseProjectRoom: () => void;
  onContinueFromProjectRoom: () => void;
};

const foundationItems = ["Frontend", "Backend", "Testing", "Deployment", "Architecture"];
const productSignals = ["Onboarding", "Dashboards", "APIs", "Data states", "Testing", "Release quality"];

export function StoryScene({
  scene,
  choices,
  projectRooms,
  selectedProjectRoom,
  workingStyles,
  isTransitioning,
  reducedMotion,
  onChoose,
  onSelectProjectRoom,
  onCloseProjectRoom,
  onContinueFromProjectRoom,
}: StorySceneProps) {
  const [choicesVisible, setChoicesVisible] = useState(reducedMotion);
  const firstChoiceRef = useRef<HTMLButtonElement>(null);

  // When choices appear, focus the first choice for accessibility
  useEffect(() => {
    if (choicesVisible && firstChoiceRef.current) {
      // Small delay so the transition has started
      const timer = setTimeout(() => firstChoiceRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [choicesVisible]);

  // Reset choices visibility when scene changes
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setChoicesVisible(reducedMotion);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [scene.id, reducedMotion]);

  const handleTypingComplete = () => {
    setChoicesVisible(true);
  };

  return (
    <section
      className={`${styles.storySceneContent} ${isTransitioning ? styles.storySceneExiting : ""}`}
      aria-labelledby="story-scene-title"
    >
      {/* Chapter eyebrow */}
      <div className={styles.sceneEyebrow}>
        <span className={styles.sceneEyebrowAccent}>{scene.eyebrow ?? scene.chapterTitle}</span>
        <span className={styles.sceneChapterLabel}>{scene.chapterTitle}</span>
      </div>

      {/* Scene title */}
      <h1 id="story-scene-title" className={styles.sceneTitle}>
        {scene.title}
      </h1>

      {/* Typewriter body */}
      <TypewriterText
        key={scene.id}
        lines={scene.body}
        onComplete={handleTypingComplete}
        reducedMotion={reducedMotion}
      />

      {/* Visual supplements — only visible after typing or in reduced motion */}
      {choicesVisible && scene.visualType === "foundation" && (
        <div className={styles.sceneSignalGrid} aria-label="Technical foundation">
          {foundationItems.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      )}

      {choicesVisible && scene.visualType === "products" && (
        <div className={styles.sceneSignalGrid} aria-label="Professional product signals">
          {productSignals.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      )}

      {choicesVisible && scene.visualType === "projects" && (
        <div className={styles.projectRoomsGrid} aria-label="Project rooms">
          {projectRooms.map((room, index) => (
            <ProjectRoomCard
              key={room.id}
              room={room}
              index={index}
              isSelected={selectedProjectRoom?.id === room.id}
              onSelect={onSelectProjectRoom}
            />
          ))}
        </div>
      )}

      {choicesVisible && selectedProjectRoom && (
        <article className={styles.projectRoomDetail} aria-live="polite">
          <div>
            <p>{selectedProjectRoom.subtitle}</p>
            <h2>{selectedProjectRoom.title}</h2>
            {selectedProjectRoom.body.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
          <dl>
            <div>
              <dt>Problem</dt>
              <dd>{selectedProjectRoom.problem}</dd>
            </div>
            <div>
              <dt>Action</dt>
              <dd>{selectedProjectRoom.action}</dd>
            </div>
            <div>
              <dt>Result</dt>
              <dd>{selectedProjectRoom.result}</dd>
            </div>
          </dl>
          <div className={styles.storyTagList}>
            {selectedProjectRoom.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className={styles.projectRoomActions}>
            <button type="button" onClick={onCloseProjectRoom}>
              Back to Project Rooms
            </button>
            <button type="button" onClick={onContinueFromProjectRoom}>
              Continue the story
            </button>
          </div>
        </article>
      )}

      {choicesVisible && scene.visualType === "working-style" && (
        <div className={styles.workingStyleGrid} aria-label="Working style">
          {workingStyles.map((style) => (
            <WorkingStyleCard key={style.title} style={style} />
          ))}
        </div>
      )}

      {choicesVisible && scene.visualType === "contact" && <ContactEnding />}

      {/* Cinematic choice cards — revealed after typing completes */}
      {choices.length > 0 && (
        <section
          className={`${styles.storyChoicesArea} ${choicesVisible ? styles.storyChoicesVisible : ""}`}
          aria-label="Story choices"
          aria-live="polite"
        >
          {choices.map((choice, index) => (
            <StoryChoiceCard
              key={choice.label}
              choice={choice}
              index={index}
              onChoose={onChoose}
            />
          ))}
        </section>
      )}
    </section>
  );
}

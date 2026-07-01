"use client";

import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";

import {
  finalStorySceneId,
  initialStorySceneId,
  projectRooms,
  projectRoomsSceneId,
  storyProgressSteps,
  storyScenes,
  workingStyles,
} from "@/app/data/story";
import type { StoryChoice, StoryMode } from "@/app/types/story";

import { SceneBackground } from "./SceneBackground";
import { StoryAvatarPlaceholder } from "./StoryAvatarPlaceholder";
import { StoryControls } from "./StoryControls";
import { StoryProgressPath } from "./StoryProgressPath";
import { StoryScene } from "./StoryScene";
import { StoryStage } from "./StoryStage";

const sceneStorageKey = "haris-story-current-scene";
const modeStorageKey = "haris-story-mode";
const TRANSITION_DURATION = 350;

export function StoryJourney() {
  const [currentSceneId, setCurrentSceneId] = useState(initialStorySceneId);
  const [history, setHistory] = useState<string[]>([]);
  const [mode, setMode] = useState<StoryMode | undefined>(() => {
    if (typeof window === "undefined") return undefined;
    const storedMode = window.localStorage.getItem(modeStorageKey);
    return storedMode === "recruiter" || storedMode === "story" ? storedMode : undefined;
  });
  const [savedSceneId, setSavedSceneId] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    const storedSceneId = window.localStorage.getItem(sceneStorageKey);
    return storedSceneId && storedSceneId !== initialStorySceneId && storyScenes[storedSceneId]
      ? storedSceneId
      : null;
  });
  const [selectedProjectRoomId, setSelectedProjectRoomId] = useState<string>();
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Detect reduced motion preference
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const currentScene = storyScenes[currentSceneId];
  const selectedProjectRoom = useMemo(
    () => projectRooms.find((room) => room.id === selectedProjectRoomId),
    [selectedProjectRoomId],
  );
  const visibleChoices = useMemo(
    () => (currentSceneId === projectRoomsSceneId && selectedProjectRoom ? [] : currentScene?.choices ?? []),
    [currentScene, currentSceneId, selectedProjectRoom],
  );

  useEffect(() => {
    window.localStorage.setItem(sceneStorageKey, currentSceneId);
    if (mode) {
      window.localStorage.setItem(modeStorageKey, mode);
    }
  }, [currentSceneId, mode]);

  const goToScene = useCallback(
    (nextSceneId: string, nextMode?: StoryMode) => {
      if (!storyScenes[nextSceneId]) {
        setCurrentSceneId("__missing");
        return;
      }

      if (reducedMotion) {
        // Skip transition animation
        setHistory((items) => [...items, currentSceneId]);
        setCurrentSceneId(nextSceneId);
        setSelectedProjectRoomId(undefined);
        setSavedSceneId(null);
        if (nextMode) setMode(nextMode);
        return;
      }

      setIsTransitioning(true);
      setTimeout(() => {
        setHistory((items) => [...items, currentSceneId]);
        setCurrentSceneId(nextSceneId);
        setSelectedProjectRoomId(undefined);
        setSavedSceneId(null);
        if (nextMode) setMode(nextMode);
        setIsTransitioning(false);
      }, TRANSITION_DURATION);
    },
    [currentSceneId, reducedMotion],
  );

  const handleChoice = useCallback(
    (choice: StoryChoice) => {
      goToScene(choice.nextSceneId, choice.mode);
    },
    [goToScene],
  );

  const goBack = useCallback(() => {
    setHistory((items) => {
      const previousSceneId = items.at(-1);
      if (!previousSceneId) return items;

      if (reducedMotion) {
        setCurrentSceneId(previousSceneId);
        setSelectedProjectRoomId(undefined);
      } else {
        setIsTransitioning(true);
        setTimeout(() => {
          setCurrentSceneId(previousSceneId);
          setSelectedProjectRoomId(undefined);
          setIsTransitioning(false);
        }, TRANSITION_DURATION);
      }

      return items.slice(0, -1);
    });
  }, [reducedMotion]);

  const restartStory = useCallback(() => {
    setCurrentSceneId(initialStorySceneId);
    setHistory([]);
    setMode(undefined);
    setSavedSceneId(null);
    setSelectedProjectRoomId(undefined);
    setIsTransitioning(false);
    window.localStorage.removeItem(sceneStorageKey);
    window.localStorage.removeItem(modeStorageKey);
  }, []);

  const continueSavedPath = useCallback(() => {
    if (!savedSceneId) return;
    setHistory([initialStorySceneId]);
    setCurrentSceneId(savedSceneId);
    setSavedSceneId(null);
  }, [savedSceneId]);

  // Keyboard controls
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (event.key === "1" && visibleChoices[0]) {
        handleChoice(visibleChoices[0]);
      }
      if (event.key === "2" && visibleChoices[1]) {
        handleChoice(visibleChoices[1]);
      }
      if (event.key === "Enter" && visibleChoices.length === 1) {
        handleChoice(visibleChoices[0]);
      }
      if (event.key === "Escape" && history.length > 0) {
        goBack();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goBack, handleChoice, history.length, visibleChoices]);

  // Missing scene fallback
  if (!currentScene) {
    return (
      <StoryStage>
        <SceneBackground variant="gate" />
        <StoryControls
          canGoBack={history.length > 0}
          onBack={goBack}
          onRestart={restartStory}
          onSkipToContact={() => goToScene(finalStorySceneId)}
        />
        <div className="storyContentColumn">
          <p>This path seems lost.</p>
          <h1>Unknown scene.</h1>
          <button type="button" onClick={restartStory}>
            Restart Story
          </button>
        </div>
      </StoryStage>
    );
  }

  return (
    <StoryStage>
      {/* Cinematic background — shifts per scene */}
      <SceneBackground variant={currentScene.backgroundVariant} />

      {/* Top controls (fixed overlay) */}
      <StoryControls
        canGoBack={history.length > 0}
        onBack={goBack}
        onRestart={restartStory}
        onSkipToContact={() => goToScene(finalStorySceneId)}
      />

      {/* Story progress path (slim dots at top) */}
      <StoryProgressPath currentSceneId={currentScene.id} steps={storyProgressSteps} />

      {/* Continue saved path banner */}
      {savedSceneId && currentSceneId === initialStorySceneId && (
        <div className="storySavedBanner">
          <span>You left the story before. Continue where you stopped?</span>
          <button type="button" onClick={continueSavedPath}>
            Continue
          </button>
          <button type="button" onClick={restartStory}>
            Restart
          </button>
        </div>
      )}

      {/* Main story content */}
      <div className="storyContentColumn">
        <StoryScene
          key={currentScene.id}
          scene={currentScene}
          choices={visibleChoices}
          projectRooms={projectRooms}
          selectedProjectRoom={selectedProjectRoom}
          workingStyles={workingStyles}
          isTransitioning={isTransitioning}
          reducedMotion={reducedMotion}
          onChoose={handleChoice}
          onSelectProjectRoom={setSelectedProjectRoomId}
          onCloseProjectRoom={() => setSelectedProjectRoomId(undefined)}
          onContinueFromProjectRoom={() => goToScene("workingStyle")}
        />
      </div>

      {/* Decorative avatar placeholder */}
      <StoryAvatarPlaceholder />
    </StoryStage>
  );
}

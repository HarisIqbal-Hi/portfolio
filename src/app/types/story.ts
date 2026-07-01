export type StoryMode = "recruiter" | "story";

export type StoryVisualType =
  | "intro"
  | "foundation"
  | "products"
  | "projects"
  | "working-style"
  | "contact";

export type StoryBackgroundVariant =
  | "gate"
  | "curiosity"
  | "foundation"
  | "products"
  | "projects"
  | "working-style"
  | "contact";

export type StoryChoice = {
  label: string;
  description?: string;
  nextSceneId: string;
  variant?: "primary" | "secondary";
  mode?: StoryMode;
};

export type StoryScene = {
  id: string;
  chapterNumber: number;
  chapterTitle: string;
  eyebrow?: string;
  title: string;
  body: string[];
  choices: StoryChoice[];
  visualType?: StoryVisualType;
  progressLabel: string;
  backgroundVariant?: StoryBackgroundVariant;
};

export type ProjectRoom = {
  id: string;
  title: string;
  subtitle: string;
  body: string[];
  problem: string;
  action: string;
  result: string;
  tags: string[];
};

export type WorkingStyle = {
  title: string;
  description: string;
};

export type StoryProgressStep = {
  id: string;
  label: string;
  sceneIds: string[];
};

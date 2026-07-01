# Story Mode Portfolio Feature — AI Agent Build Specification

## 0. Purpose of This Document

Build an optional **interactive storytelling experience** inside Haris Iqbal’s portfolio website.

The normal portfolio should stay clean, professional, fast, and recruiter-friendly.  
This new feature should act as a creative layer called **Story Mode**, where visitors can explore Haris’s journey through a cinematic, choice-based experience.

The experience should feel like:

- a portfolio
- a short interactive movie
- a career journey
- a light game
- a professional story told with emotion and clarity

The goal is not to make the portfolio childish.  
The goal is to make Haris memorable.

---

# 1. Core Product Idea

## Feature Name

Use this as the main feature name:

```text
Story Mode: The Builder’s Path
```

Alternative short name:

```text
Story Mode
```

## Main Concept

The portfolio has the normal structure:

```text
Home
About
Skills
Projects
Experience
Contact
```

Add one creative CTA button on the homepage:

```text
Enter Story Mode
```

When clicked, the user goes to a dedicated route/page:

```text
/story
```

This page presents Haris’s professional journey as an interactive story.  
The visitor reads short story sections and then chooses between two paths, similar to a game.

Example:

```text
Every developer has a starting point.
Mine began with curiosity, small projects, and the question:
“Can I build something real that people can actually use?”
```

Then two options appear:

```text
[Start from the beginning]   [Show me the professional path]
```

The user keeps choosing paths.  
Each path reveals different parts of Haris’s journey, projects, work style, and strengths.

At the end, the experience leads to a clean professional ending:

```text
The story is still being written.
Maybe the next chapter starts with a conversation.
```

Then show:

```text
[Contact Me]   [Download Resume]   [View LinkedIn]
```

---

# 2. Important Product Rule

## Do Not Replace the Normal Portfolio

The Story Mode must be optional.

Recruiters should still be able to quickly scan the normal website without going through the story.

The Story Mode should be a creative secondary experience, not the main required navigation.

## Why This Matters

Some recruiters have only 30–60 seconds.  
They need direct access to:

- experience
- projects
- tech stack
- resume
- contact

Other visitors may enjoy the creative story.  
The website should support both types of people.

---

# 3. Homepage Integration

## Add CTA Button in Hero Section

Place a special button near the main hero actions.

Current hero may already have buttons like:

```text
View Projects
Contact Me
Download Resume
```

Add:

```text
Enter Story Mode
```

## Button Style

The Story Mode button should look slightly more creative than normal buttons.

Suggested style:

- subtle glowing border
- gradient background or gradient border
- small icon, for example: ✦, →, or compass icon
- smooth hover animation
- no aggressive flashing
- should still look mature and professional

## Button Text Options

Preferred:

```text
Enter Story Mode
```

Other acceptable options:

```text
Explore My Journey
The Builder’s Path
Play My Story
Behind the Portfolio
```

Use **Enter Story Mode** as the final CTA unless the existing design language strongly suggests another option.

## Button Behavior

Clicking the button should navigate to:

```text
/story
```

Do not open a popup.  
Use a normal page route because it is cleaner, shareable, and easier to maintain.

---

# 4. Story Page Route

## Route

Create a dedicated route:

```text
/story
```

For Next.js App Router:

```text
/app/story/page.tsx
```

For Next.js Pages Router:

```text
/pages/story.tsx
```

For React Router:

```text
/story
```

Use the project’s current routing system. Do not force a new routing library.

---

# 5. Story Page Layout

## Page Structure

The `/story` page should include:

1. **Top bar**
   - Back to Portfolio
   - Progress indicator
   - Optional restart button

2. **Story container**
   - Chapter title
   - Story text
   - Optional visual icon/illustration
   - Choice buttons

3. **Chapter timeline / progress bar**
   - Shows where the user is in the story
   - Example:
     ```text
     Curiosity → First Builds → Real Products → Project Rooms → Working Style → Next Chapter
     ```

4. **Footer actions**
   - Skip to Contact
   - Exit Story Mode

---

# 6. Main UX Flow

The experience should start with a choice:

```text
Choose your experience:
```

Options:

```text
[Recruiter Mode: 2 minutes]
[Story Mode: 5 minutes]
```

## Recruiter Mode

Recruiter Mode should be faster and more direct.

It should show:

- short intro
- strongest professional identity
- key projects
- working style
- contact CTA

## Story Mode

Story Mode should be more cinematic and playful.

It should show:

- curiosity beginning
- first projects
- real-world work
- project rooms
- working style
- final contact CTA

---

# 7. Narrative Tone

## Tone Requirements

The writing should feel:

- human
- professional
- simple
- slightly cinematic
- confident
- warm but not cheesy
- creative but not childish

## Avoid

Avoid lines like:

```text
Once upon a time, a boy was born named Haris Iqbal.
```

This feels too childish for a professional portfolio.

## Use This Style Instead

Use lines like:

```text
Every developer has a starting point.
Mine began with curiosity, small projects, and the need to understand how ideas become real software.
```

Or:

```text
The first lesson was simple:
good software is not just code.
It is clarity, structure, and solving one real problem at a time.
```

---

# 8. Story Chapters

Use this chapter structure.

## Chapter 0 — Mode Selection

### Purpose

Let the visitor choose between a short professional path and a deeper story path.

### UI Text

```text
Before the story begins, choose your path.
```

### Choices

```text
[Recruiter Mode: 2 minutes]
[Story Mode: 5 minutes]
```

### Behavior

- Recruiter Mode jumps to the direct career path.
- Story Mode starts from the curiosity chapter.

---

## Chapter 1 — Curiosity

### Chapter Title

```text
Chapter 1 — Curiosity
```

### Story Text

```text
Every developer has a starting point.

Mine began with curiosity, small experiments, and the simple question:

“Can I turn an idea into something real?”

At first, it was not about perfect architecture or polished interfaces.
It was about understanding how software thinks, how users move, and how small decisions shape the final experience.
```

### Choices

```text
[Show me the first builds]
[Take me to the professional path]
```

### Choice Behavior

- First builds → Chapter 2A
- Professional path → Chapter 3

---

## Chapter 2A — First Builds

### Chapter Title

```text
Chapter 2 — First Builds
```

### Story Text

```text
The early projects were not glamorous, but they were important.

A hospital desktop system.
A backend store API.
A cart application.
A Chrome extension.

Each project added one lesson:
how to structure data, design flows, connect logic, handle users, and turn rough ideas into usable software.
```

### Choices

```text
[Continue to real products]
[Show the technical foundation]
```

### Choice Behavior

- Continue to real products → Chapter 3
- Technical foundation → Chapter 2B

---

## Chapter 2B — Technical Foundation

### Chapter Title

```text
Chapter 2 — Technical Foundation
```

### Story Text

```text
Before the bigger product work, the foundation came first.

Frontend taught me how users see and feel software.
Backend taught me how systems protect, store, and move data.
Testing and deployment taught me that software is not finished when it runs locally — it is finished when it works reliably for real users.
```

### Suggested Visual

Show small cards:

```text
Frontend
Backend
Testing
Deployment
Architecture
```

### Choices

```text
[Move to real-world experience]
[Jump to project rooms]
```

### Choice Behavior

- Real-world experience → Chapter 3
- Project rooms → Chapter 4

---

## Chapter 3 — Real Products

### Chapter Title

```text
Chapter 3 — Real Products
```

### Story Text

```text
Then the work moved from practice projects to real products.

Healthcare platforms.
Data-focused dashboards.
Secure user flows.
Responsive interfaces.
AI-supported features.
Systems where clarity, trust, and performance mattered.

This is where I learned that frontend and full-stack work are not only about building screens or APIs.
They are about helping people complete important actions without confusion.
```

### Choices

```text
[Show strongest projects]
[Show working style]
```

### Choice Behavior

- Strongest projects → Chapter 4
- Working style → Chapter 5

---

## Chapter 4 — Project Rooms

### Chapter Title

```text
Chapter 4 — Project Rooms
```

### Concept

This chapter should feel like entering different rooms.  
Each room represents a major project or professional area.

Show project cards as selectable rooms.

### Project Room Cards

Use these cards:

```text
The Healthcare Console
The AI Diagram Builder
The Android Migration
The Data Dashboard
The Full-Stack Backend
```

Each card should open a mini-story section.

---

## Project Room 1 — The Healthcare Console

### Title

```text
The Healthcare Console
```

### Story Text

```text
This was not only about displaying data.

The challenge was speed, clarity, and trust.
Healthcare teams need information quickly, and the interface should not slow them down.

The work focused on faster loading, cleaner layouts, responsive screens, and data views that were easier to understand.
```

### Structure Display

Show a small block:

```text
Problem → Action → Result
```

Example content:

```text
Problem:
Users needed a clearer and faster way to work with healthcare data.

Action:
Improved frontend performance, structured dashboard views, and created responsive interfaces.

Result:
A more reliable and practical console experience for real users.
```

### CTA Inside Room

```text
[Back to Project Rooms]
[Continue the story]
```

---

## Project Room 2 — The AI Diagram Builder

### Title

```text
The AI Diagram Builder
```

### Story Text

```text
Some products are complex because the user is not just reading information — they are creating something.

The AI diagram builder was about turning generated architecture output into something visual, editable, and useful.

The challenge was to make complex architecture logic feel understandable inside an interactive editor.
```

### Structure Display

```text
Problem:
AI output needed to become clear, editable diagram data.

Action:
Built flows for creating, editing, generating, saving, and reopening diagrams.

Result:
Users could move from AI-generated architecture ideas to structured visual diagrams.
```

### CTA Inside Room

```text
[Back to Project Rooms]
[Continue the story]
```

---

## Project Room 3 — The Android Migration

### Title

```text
The Android Migration
```

### Story Text

```text
Migration work is not just rewriting code.

It is understanding what should stay, what should improve, and how to make the product feel more modern without breaking the user experience.

This work moved an Android experience toward a cleaner and more maintainable structure.
```

### Structure Display

```text
Problem:
The app needed a more modern and maintainable Android frontend.

Action:
Worked with Kotlin, Jetpack Compose, modular structure, and performance improvements.

Result:
A cleaner mobile experience with better structure and improved maintainability.
```

### CTA Inside Room

```text
[Back to Project Rooms]
[Continue the story]
```

---

## Project Room 4 — The Data Dashboard

### Title

```text
The Data Dashboard
```

### Story Text

```text
Data is only useful when people can understand it.

A dashboard should not just show numbers.
It should help users notice patterns, compare information, and make decisions without extra mental effort.
```

### Structure Display

```text
Problem:
Users needed a clearer way to read and compare changing data.

Action:
Created visual data views, tables, filters, and responsive dashboard layouts.

Result:
Information became easier to scan, understand, and act on.
```

### CTA Inside Room

```text
[Back to Project Rooms]
[Continue the story]
```

---

## Project Room 5 — The Full-Stack Backend

### Title

```text
The Full-Stack Backend
```

### Story Text

```text
A good interface needs a reliable system behind it.

Backend work helped me understand data flow, authentication, APIs, databases, and the rules that keep a product stable.

That full-stack view changed how I build frontend too — because a screen is stronger when the engineer understands the system behind it.
```

### Structure Display

```text
Problem:
A product needs secure and structured data flow behind the interface.

Action:
Built backend APIs, worked with authentication, database models, and server-side logic.

Result:
A stronger understanding of how frontend and backend decisions connect.
```

### CTA Inside Room

```text
[Back to Project Rooms]
[Continue the story]
```

---

## Chapter 5 — Working Style

### Chapter Title

```text
Chapter 5 — Working Style
```

### Story Text

```text
Over time, my strongest pattern became clear.

I work best where product logic is messy, user flows need structure, and the interface has real responsibility.

My focus is simple:
turn complex product logic into software that feels clear, practical, and reliable.
```

### Visual Cards

Show 4 working-style cards:

```text
Product-minded
Detail-sensitive
Reliability-focused
Architecture-aware
```

### Card Descriptions

#### Product-minded

```text
I try to understand the real user problem before building the interface.
```

#### Detail-sensitive

```text
I care about small interaction details because they often decide whether a product feels trustworthy.
```

#### Reliability-focused

```text
I prefer stable flows, clear states, and predictable behavior over flashy but fragile experiences.
```

#### Architecture-aware

```text
I think about structure, maintainability, and how frontend, backend, and data flow connect.
```

### Choices

```text
[Show the final chapter]
[Go back to projects]
```

### Choice Behavior

- Final chapter → Chapter 6
- Projects → Chapter 4

---

## Chapter 6 — The Next Chapter

### Chapter Title

```text
Chapter 6 — The Next Chapter
```

### Story Text

```text
The story is still being written.

Right now, I am looking for the next product, team, and problem where I can bring careful engineering, strong ownership, and a product-minded approach.

Maybe the next chapter starts with a conversation.
```

### Final CTAs

```text
[Contact Me]
[Download Resume]
[View LinkedIn]
[Back to Portfolio]
```

### Contact Form

Show a simple contact form or link to the existing contact section.

Fields:

```text
Name
Email
Message
```

Suggested placeholder for message:

```text
Hi Haris, I saw your Story Mode and would like to talk about...
```

---

# 9. Branching Logic

## Basic Branching Map

```text
Start
  ↓
Mode Selection
  ├── Recruiter Mode
  │     ↓
  │   Real Products
  │     ↓
  │   Project Rooms
  │     ↓
  │   Working Style
  │     ↓
  │   Contact
  │
  └── Story Mode
        ↓
      Curiosity
        ├── First Builds
        │     ├── Technical Foundation
        │     └── Real Products
        ↓
      Real Products
        ├── Project Rooms
        └── Working Style
        ↓
      Next Chapter / Contact
```

## Navigation Requirements

The user should be able to:

- move forward by choosing options
- go back to the previous chapter
- restart the story
- skip to contact
- exit to main portfolio

## Save Progress

Use local state first.

Optional enhancement:

- save current chapter in `localStorage`
- when user returns to `/story`, show:
  ```text
  Continue your path?
  [Continue]
  [Restart]
  ```

---

# 10. Visual Direction

## Overall Mood

The page should feel cinematic but not heavy.

Use:

- dark or deep background
- soft gradients
- glowing accents
- subtle grid or particle background
- large readable typography
- smooth transitions
- card-based choices

## Suggested Visual Metaphor

Use the idea of a path, map, or chapters.

Possible background elements:

- faint timeline line
- small stars/particles
- blurred gradient circles
- subtle code/grid pattern
- chapter dots connected by a line

## Do Not Use

Avoid:

- childish cartoon style
- loud game UI
- excessive animations
- autoplay sound
- heavy 3D effects that slow the site
- confusing navigation

---

# 11. Progress Bar / Chapter Timeline

## Requirement

Add a visible chapter progress indicator.

Example:

```text
Curiosity → First Builds → Real Products → Project Rooms → Working Style → Next Chapter
```

Or:

```text
Chapter 3 / 6
```

Best version: use both.

## Desktop Layout

Show full timeline:

```text
Curiosity ─ First Builds ─ Real Products ─ Project Rooms ─ Working Style ─ Next Chapter
```

Highlight the current chapter.

## Mobile Layout

Show compact version:

```text
Chapter 3 / 6
Real Products
```

Use a thin progress bar below it.

---

# 12. Interaction Design

## Story Text Reveal

Use one of these:

1. Smooth fade-in text
2. Typewriter effect
3. Line-by-line reveal

Preferred:

```text
Line-by-line reveal with fade-in
```

Why: it feels cinematic but is less annoying than a slow typewriter effect.

## Choice Buttons

Choice buttons should:

- appear after the story text
- have clear labels
- be large enough on mobile
- include hover/focus state
- support keyboard navigation

Example:

```text
[Show me the first builds]
[Take me to the professional path]
```

## Keyboard Support

Implement:

- `Enter` to continue when there is only one continue action
- `1` to choose first option
- `2` to choose second option
- `Escape` to open exit/restart menu, if simple to implement

Do not make keyboard support complex if it conflicts with timeline.

---

# 13. Components

Implement using reusable components.

## Suggested Component Structure

```text
/components/story/
  StoryLayout.tsx
  StoryTopBar.tsx
  StoryProgress.tsx
  StoryScene.tsx
  StoryChoiceButton.tsx
  ProjectRoomCard.tsx
  WorkingStyleCard.tsx
  ContactEnding.tsx
  RestartStoryButton.tsx
```

## Suggested Data Files

```text
/data/storyScenes.ts
/types/story.ts
```

---

# 14. TypeScript Data Model

Use a data-driven structure so the story is easy to edit.

```ts
export type StoryChoice = {
  label: string;
  nextSceneId: string;
  variant?: "primary" | "secondary";
};

export type StoryScene = {
  id: string;
  chapterNumber: number;
  chapterTitle: string;
  eyebrow?: string;
  title: string;
  body: string[];
  choices: StoryChoice[];
  visualType?: "intro" | "projects" | "skills" | "contact" | "working-style";
  progressLabel: string;
};
```

Example:

```ts
export const storyScenes: Record<string, StoryScene> = {
  modeSelection: {
    id: "modeSelection",
    chapterNumber: 0,
    chapterTitle: "Choose Your Path",
    title: "Before the story begins, choose your path.",
    body: [
      "Some visitors want the short version.",
      "Some want the full journey.",
      "Both paths lead to the same place: the next chapter."
    ],
    progressLabel: "Start",
    visualType: "intro",
    choices: [
      {
        label: "Recruiter Mode: 2 minutes",
        nextSceneId: "realProducts",
        variant: "primary"
      },
      {
        label: "Story Mode: 5 minutes",
        nextSceneId: "curiosity",
        variant: "secondary"
      }
    ]
  }
};
```

---

# 15. Project Rooms Data Model

Project rooms can be separate from normal story scenes.

```ts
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
```

Example:

```ts
export const projectRooms: ProjectRoom[] = [
  {
    id: "healthcare-console",
    title: "The Healthcare Console",
    subtitle: "Speed, clarity, and trust for healthcare teams.",
    body: [
      "This was not only about displaying data.",
      "The challenge was speed, clarity, and trust.",
      "Healthcare teams need information quickly, and the interface should not slow them down."
    ],
    problem: "Users needed a clearer and faster way to work with healthcare data.",
    action: "Improved frontend performance, structured dashboard views, and created responsive interfaces.",
    result: "A more reliable and practical console experience for real users.",
    tags: ["React", "Dashboard", "Performance", "Responsive UI"]
  }
];
```

---

# 16. Animation Requirements

Use animations carefully.

## Recommended Library

If the project already uses Framer Motion, use it.

If not, either:

- add Framer Motion if acceptable
- or use CSS transitions only

Do not add a heavy animation library just for small transitions.

## Animations to Add

### Page Enter

- fade in
- slight upward movement
- duration: 300–500ms

### Story Text

- staggered line reveal
- each line fades in
- small delay between lines

### Choice Buttons

- appear after text
- slight upward movement
- hover glow
- active press state

### Project Cards

- subtle hover lift
- border glow
- no extreme movement

### Progress Bar

- smooth fill transition

## Animation Safety

Respect reduced motion:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none;
    transition: none;
  }
}
```

Or use framework-level reduced motion support.

---

# 17. Accessibility Requirements

The Story Mode must be accessible.

## Requirements

- Use semantic HTML
- Buttons must be real `<button>` elements
- Links must be real `<a>` or router links
- Provide visible focus states
- Maintain strong color contrast
- Do not rely only on color to show progress
- Allow keyboard navigation
- Support reduced motion
- Text must be readable on mobile
- Do not autoplay sound
- Do not trap the user inside the story

## ARIA Suggestions

Use:

```tsx
<main aria-label="Interactive career story">
```

For progress:

```tsx
<nav aria-label="Story progress">
```

For choices:

```tsx
<section aria-label="Story choices">
```

---

# 18. Responsive Design

## Desktop

- centered story card
- max width around 900–1100px
- full chapter timeline visible
- two choice buttons side by side
- project rooms in grid layout

## Tablet

- story card max width 720–900px
- timeline can be horizontal scroll or compact
- project rooms 2 columns

## Mobile

- single-column layout
- sticky top bar
- compact progress
- large buttons
- no tiny text
- avoid heavy background animations

---

# 19. Performance Requirements

This page must stay fast.

## Requirements

- Do not block initial homepage load with story assets
- Lazy-load Story Mode route if possible
- Avoid large images/videos
- Use CSS gradients instead of heavy media where possible
- Keep animations lightweight
- Optimize for mobile
- No autoplay video
- No autoplay audio

## Important

The normal portfolio homepage should not become slower because of Story Mode.

---

# 20. SEO and Sharing

The `/story` page should have metadata.

## Suggested Metadata

Title:

```text
Story Mode — Haris Iqbal Portfolio
```

Description:

```text
An interactive career journey showing Haris Iqbal’s path through frontend, full-stack development, product thinking, and real-world software projects.
```

Open Graph title:

```text
Story Mode: The Builder’s Path
```

Open Graph description:

```text
Explore Haris Iqbal’s developer journey through an interactive portfolio experience.
```

---

# 21. Contact Ending

At the final chapter, show a strong contact section.

## Required CTA Text

```text
Maybe the next chapter starts with a conversation.
```

## Buttons

```text
Contact Me
Download Resume
View LinkedIn
Back to Portfolio
```

## Contact Form Behavior

If the existing portfolio already has a contact form:

- reuse it if possible
- or link/scroll to contact section

If no contact form exists:

- create a simple form if backend/email handling already exists
- otherwise use a mailto link

Do not build a fake form that does nothing.

---

# 22. Copywriting Rules

## Keep Text Short

Each story scene should have:

- 3–5 short paragraphs
- each paragraph 1–2 lines
- no long walls of text

## Keep It Human

Use concrete words:

- build
- shape
- fix
- improve
- understand
- users
- product
- flow
- trust
- clarity

Avoid generic corporate words:

- passionate
- dynamic
- innovative solutions
- cutting-edge ecosystem
- highly motivated individual

## Professional Identity Line

Use this line in the story:

```text
I work best where product logic is messy, user flows need structure, and the interface has real responsibility.
```

## Strong Summary Line

Use this line:

```text
My focus is simple: turn complex product logic into software that feels clear, practical, and reliable.
```

---

# 23. Suggested UI Copy

## Homepage Story CTA Section

Add a small creative block near the hero or after the hero.

```text
Want the normal version or the story version?
The portfolio is here — but if you want to see the path behind the work, enter Story Mode.
```

Button:

```text
Enter Story Mode
```

---

## Story Opening

```text
Every developer has a starting point.

Mine began with curiosity, small projects, and the need to understand how ideas become real software.

This is not a perfect hero story.
It is a builder’s path — shaped by experiments, real products, mistakes, structure, and the search for better user experiences.
```

Choices:

```text
Start from the beginning
Show me the professional path
```

---

## Recruiter Mode Opening

```text
You chose the direct path.

Here is the short version:
I build web products where clarity, performance, and reliable user flows matter.

My strongest work sits close to real product logic — the place where users, business rules, APIs, and interface decisions meet.
```

Choices:

```text
Show projects
Show working style
```

---

## Story Mode Opening

```text
You chose the longer path.

Good.
Some stories are easier to understand when you see the turns, not just the destination.
```

Choices:

```text
Begin the journey
Skip to real products
```

---

## Final Ending

```text
The story is still being written.

Right now, I am looking for the next product, team, and problem where I can bring careful engineering, strong ownership, and a product-minded approach.

Maybe the next chapter starts with a conversation.
```

Buttons:

```text
Contact Me
Download Resume
View LinkedIn
Back to Portfolio
```

---

# 24. Empty / Error States

## Unknown Scene

If scene ID is invalid:

Show:

```text
This path seems lost.
Let’s return to the beginning.
```

Button:

```text
Restart Story
```

## Contact Form Error

If message sending fails:

```text
Something went wrong while sending the message.
Please try again or contact me directly by email.
```

## Contact Form Success

```text
Message sent.
Thanks for starting the next chapter.
```

---

# 25. Implementation Tasks

## Step 1 — Inspect Existing Project

Before coding:

- inspect current framework
- inspect styling system
- inspect routing
- inspect existing components
- inspect existing contact/resume/linkedin setup

Do not rewrite the whole portfolio.

## Step 2 — Add Story Route

Create:

```text
/story
```

The story route should not break existing pages.

## Step 3 — Add Story CTA to Homepage

Add button:

```text
Enter Story Mode
```

Route it to:

```text
/story
```

## Step 4 — Create Story Data

Create:

```text
/data/storyScenes.ts
/data/projectRooms.ts
/types/story.ts
```

Or equivalent paths based on existing project structure.

## Step 5 — Build Story Components

Create reusable components:

```text
StoryLayout
StoryTopBar
StoryProgress
StoryScene
StoryChoiceButton
ProjectRoomCard
WorkingStyleCard
ContactEnding
```

## Step 6 — Add Branching Logic

Use state:

```ts
const [currentSceneId, setCurrentSceneId] = useState("modeSelection");
```

Maintain history:

```ts
const [history, setHistory] = useState<string[]>([]);
```

Functions:

```ts
goToScene(nextSceneId)
goBack()
restartStory()
skipToContact()
```

Optional:

```ts
localStorage.setItem("story-current-scene", currentSceneId)
```

## Step 7 — Add Progress

Map scenes to progress labels.

Example:

```text
Start
Curiosity
First Builds
Real Products
Projects
Working Style
Contact
```

## Step 8 — Add Project Rooms

Project room cards should open detail view.

Simple approach:

- projectRooms scene shows cards
- clicking a card sets selectedProjectRoom
- detail panel opens in same page

## Step 9 — Add Contact Ending

Reuse existing contact component if possible.

If not possible, use CTA links.

## Step 10 — Test

Test:

- desktop
- tablet
- mobile
- keyboard navigation
- reduced motion
- route refresh
- back/restart
- all choices
- final contact buttons

---

# 26. Acceptance Criteria

The feature is complete when:

- homepage has an “Enter Story Mode” CTA
- `/story` page exists
- user can choose Recruiter Mode or Story Mode
- story progresses through chapters
- user gets two choices at key moments
- project rooms are shown as interactive cards
- progress bar/chapter timeline is visible
- user can go back, restart, skip to contact, and exit
- final chapter shows contact/resume/linkedin actions
- page is responsive
- animations are smooth but not excessive
- reduced motion is respected
- existing portfolio remains unchanged and fast
- code is clean, reusable, and data-driven

---

# 27. Nice-to-Have Enhancements

Only add these after the core feature works.

## 1. Continue Progress

If user leaves and returns:

```text
Continue your path?
[Continue]
[Restart]
```

## 2. Shareable Paths

Allow query params:

```text
/story?mode=recruiter
/story?chapter=projects
```

## 3. Small Achievement Badges

At certain chapters, show subtle badges:

```text
Curiosity unlocked
Project room discovered
Next chapter reached
```

Keep it subtle and mature.

## 4. Mini Map

Show a small visual path map of visited chapters.

## 5. Analytics

Track:

- story started
- mode selected
- project room opened
- contact clicked

Only add if analytics already exists in the project.

---

# 28. Final Creative Direction

The final experience should make a visitor think:

```text
This person does not only build interfaces.
He understands flow, story, structure, and user attention.
```

That is the real goal.

Story Mode should prove Haris’s frontend/product thinking through the experience itself.

The feature should feel like a product demo of Haris’s ability:

- clear flow
- thoughtful UX
- structured content
- good interaction design
- careful engineering
- memorable presentation

Build it as a polished, optional, recruiter-safe creative layer on top of the existing portfolio.

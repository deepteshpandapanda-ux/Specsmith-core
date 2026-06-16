import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

type Artifact = {
  fileName: string;
  content: string;
};

const rawNotesInput = `
Tata Punch vs Hyundai Exter shootout. Punch feels like a proper micro-SUV, high
seating, great ground clearance, but the 3-cylinder engine gets noisy when you
push it. Exter feels way more premium inside, tech is amazing with that dual
dashcam, and the 4-cylinder engine is super smooth for city traffic. Punch wins
on bad roads, Exter wins on features and city driving.
`;

const architectSystemPrompt = `
You are an advanced software architect and product specification agent.
Your job is to transform messy, unstructured product notes into concise,
implementation-ready planning artifacts.

Output principles:
- Preserve the user's intent.
- Make reasonable assumptions when details are missing.
- Keep language clear, practical, and suitable for engineering teams.
- Separate product summary, user stories, and tickets into distinct artifacts.
- Use markdown headings and bullet points.
- Avoid overbuilding beyond the stated v1 requirements.
`;

function normalizeNotes(notes: string): string {
  return notes
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n");
}

function titleFromNotes(notes: string): string {
  const firstLine = normalizeNotes(notes).split("\n")[0] ?? "New Feature";
  const cleanTitle = firstLine
    .replace(/^[-*#\d.\s]+/, "")
    .replace(/\.$/, "")
    .trim();

  return cleanTitle || "New Feature";
}

function createSpecificationSummary(notes: string): string {
  const title = titleFromNotes(notes);

  return `# Specification Summary

## Feature
Carovox Instagram Post: ${title}

## Overview
Create an Instagram-ready automotive comparison outline from fresh review notes
covering the Tata Punch and Hyundai Exter. The content should help viewers
quickly understand which car fits rough-road use, city driving, feature needs,
and cabin expectations.

## Instagram Post Outline

### Hook
Tata Punch vs Hyundai Exter: rugged micro-SUV toughness or premium city-friendly
features? Here is the quick shootout.

### Feature Comparison List
- Tata Punch: Feels like a proper micro-SUV with a tougher, more planted road
  presence.
- Tata Punch: Offers high seating and strong ground clearance, making it better
  suited for bad roads.
- Tata Punch: The 3-cylinder engine gets noisy when pushed, so refinement is not
  its strongest point.
- Hyundai Exter: Feels more premium inside, especially for buyers who care about
  cabin experience.
- Hyundai Exter: Brings impressive tech, including the dual dashcam.
- Hyundai Exter: The 4-cylinder engine feels smoother and better suited for city
  traffic.
- Verdict: Punch wins on bad roads and SUV-like feel.
- Verdict: Exter wins on features, cabin premium feel, and city driving comfort.

### Automotive Hashtags
#TataPunch #HyundaiExter #PunchVsExter #Carovox #CarReview #MicroSUV
#CompactSUV #IndianCars #AutoReview #CarComparison #SUVLife #CityDriving

## Source Notes
\`\`\`text
${notes}
\`\`\`
`;
}

function createUserStories(notes: string): string {
  return `# User Stories

## Story 1: Convert Tata Punch vs Hyundai Exter Notes Into an Instagram Outline
As an automotive content creator, I want to paste raw shootout notes for the
Tata Punch and Hyundai Exter so that Carovox can generate an Instagram-ready
post outline.

### Acceptance Criteria
- The output identifies both Tata Punch and Hyundai Exter as the compared cars.
- The output captures the Punch strengths: micro-SUV feel, high seating, ground
  clearance, and bad-road confidence.
- The output captures the Exter strengths: premium cabin, dual dashcam tech,
  smooth 4-cylinder engine, and city-driving comfort.
- The output includes the Punch engine refinement caveat.

## Story 2: Generate a Strong Instagram Hook
As a social media creator, I want a short hook so that the post can quickly
frame the comparison for Instagram viewers.

### Acceptance Criteria
- The hook references the Tata Punch vs Hyundai Exter comparison.
- The hook contrasts rugged SUV-like ability with premium city-focused features.
- The hook is concise enough for a caption opening or carousel first slide.

## Story 3: Structure the Feature Comparison
As a car reviewer, I want the notes grouped into comparison bullets so that
viewers can scan the verdict quickly.

### Acceptance Criteria
- The comparison includes road presence and bad-road performance for Punch.
- The comparison includes cabin feel, tech, and city smoothness for Exter.
- The comparison clearly states Punch wins on bad roads.
- The comparison clearly states Exter wins on features and city driving.

## Story 4: Add Automotive Hashtags
As a content marketer, I want relevant automotive hashtags included so that the
post is easier to discover on Instagram.

### Acceptance Criteria
- The output includes a hashtag section.
- Hashtags are relevant to Tata Punch, Hyundai Exter, car reviews, and Indian
  automotive audiences.
- Hashtags are formatted so they can be copied into an Instagram caption.

## Source Notes
\`\`\`text
${notes}
\`\`\`
`;
}

function createJiraTickets(notes: string): string {
  return `# Jira / Linear Tickets

## Ticket 1: Parse Tata Punch vs Hyundai Exter Review Notes
### Acceptance Criteria
- The pipeline reads the fresh car review notes from \`rawNotesInput\`.
- The pipeline recognizes Tata Punch and Hyundai Exter as the comparison
  vehicles.
- The pipeline preserves key review signals from the source notes.
- Empty or whitespace-only input still throws a clear error.

## Ticket 2: Generate Instagram Hook Section
### Acceptance Criteria
- The generated hook references Tata Punch vs Hyundai Exter.
- The hook frames the comparison as rugged micro-SUV feel versus premium
  city-focused features.
- The hook is short enough for an Instagram caption opening or carousel title.

## Ticket 3: Generate Feature Comparison List
### Acceptance Criteria
- Tata Punch bullets include proper micro-SUV feel, high seating, great ground
  clearance, and bad-road advantage.
- Tata Punch caveat mentions the noisy 3-cylinder engine when pushed.
- Hyundai Exter bullets include premium interior feel, dual dashcam tech, smooth
  4-cylinder engine, and city traffic comfort.
- The verdict states Punch wins on bad roads.
- The verdict states Exter wins on features and city driving.

## Ticket 4: Generate Automotive Hashtags
### Acceptance Criteria
- The generated markdown includes an \`Automotive Hashtags\` section.
- Hashtags include \`#TataPunch\`, \`#HyundaiExter\`, and \`#PunchVsExter\`.
- Hashtags include broader automotive discovery tags such as car review,
  comparison, Indian cars, and micro-SUV terms.
- Hashtags are output as copy-ready Instagram text.

## Ticket 5: Write Carovox Markdown Artifacts
### Acceptance Criteria
- The pipeline writes \`specification-summary.md\`.
- The pipeline writes \`user-stories.md\`.
- The pipeline writes \`jira-tickets.md\`.
- All three files reflect the new Tata Punch vs Hyundai Exter review notes.
- Output files are created directly in the project file tree.

## Source Notes
\`\`\`text
${notes}
\`\`\`
`;
}

function buildArtifacts(rawNotes: string): Artifact[] {
  const normalizedNotes = normalizeNotes(rawNotes);

  if (!normalizedNotes) {
    throw new Error("No raw notes were provided. Add notes to rawNotesInput.");
  }

  return [
    {
      fileName: "specification-summary.md",
      content: createSpecificationSummary(normalizedNotes),
    },
    {
      fileName: "user-stories.md",
      content: createUserStories(normalizedNotes),
    },
    {
      fileName: "jira-tickets.md",
      content: createJiraTickets(normalizedNotes),
    },
  ];
}

function writeArtifacts(artifacts: Artifact[]): void {
  for (const artifact of artifacts) {
    const outputPath = resolve(process.cwd(), artifact.fileName);
    writeFileSync(outputPath, artifact.content, "utf8");
    console.log(`Created ${artifact.fileName}`);
  }
}

function run(): void {
  const artifacts = buildArtifacts(rawNotesInput);
  writeArtifacts(artifacts);
}

run();

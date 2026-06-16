import { StrictMode, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

type OutputFormat = "feature-specs" | "user-stories" | "jira-tickets";

const formatLabels: Record<OutputFormat, string> = {
  "feature-specs": "Feature Specs",
  "user-stories": "User Stories",
  "jira-tickets": "Jira Tickets",
};

const sampleNotes =
  "Paste raw product notes here, then choose the format you want Specsmith to forge.";

function cleanNotes(notes: string) {
  return notes
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function summarizeNotes(notes: string) {
  const lines = cleanNotes(notes);
  const firstLine = lines[0] ?? "The submitted product notes";
  const compactSummary = firstLine.replace(/^[-*#\d.\s]+/, "");

  return compactSummary.length > 160
    ? `${compactSummary.slice(0, 157).trim()}...`
    : compactSummary;
}

function generateFeatureSpecs(notes: string) {
  const summary = summarizeNotes(notes);

  return `# Feature Specification

## Summary
${summary}

## Goals
- Transform messy product or UX notes into a clear implementation-ready specification.
- Help developers and designers quickly understand the intended feature behavior.
- Produce structured markdown that can be copied into planning tools or documentation.

## Proposed Behavior
- User enters raw notes into the Specsmith dashboard.
- User selects the desired output format before generating.
- Specsmith returns a structured markdown artifact based on the submitted notes.
- The output remains editable outside Specsmith after copying.

## Acceptance Criteria
- User can submit non-empty raw notes.
- User can choose a target output format before generation.
- Generated content is shown in a readable markdown output panel.
- Generated markdown preserves headings, bullets, and spacing.
- User can copy the generated result to the clipboard.`;
}

function generateUserStories(notes: string) {
  const summary = summarizeNotes(notes);

  return `# User Stories

## Story 1: Generate Structured Specs
As a product builder, I want to paste messy notes into Specsmith so that I can turn early ideas into a structured feature specification.

### Acceptance Criteria
- User can enter multi-line raw notes.
- Empty notes cannot be submitted.
- Generated output includes a clear summary and implementation-ready sections.

## Story 2: Choose Output Format
As a designer or developer, I want to select the type of artifact I need so that the generated markdown matches my workflow.

### Acceptance Criteria
- User can select Feature Specs, User Stories, or Jira Tickets.
- The selected format is visible before generation.
- The generated output changes based on the selected format.

## Story 3: Copy Generated Markdown
As a user, I want to copy the generated markdown so that I can move it into docs, Jira, Linear, or another planning tool.

### Acceptance Criteria
- Copy Code is available after successful generation.
- Clipboard receives the complete generated markdown.
- User receives brief feedback when copying succeeds.

## Source Notes Summary
${summary}`;
}

function generateJiraTickets(notes: string) {
  const summary = summarizeNotes(notes);

  return `# Jira / Linear Tickets

## Ticket 1: Build Specsmith Dashboard Layout
### Acceptance Criteria
- Dashboard includes a clean modern layout wrapper.
- Dashboard includes a raw notes input area, format selector, generate action, and output panel.
- Desktop layout is easy to scan and use.
- Styling is implemented with Tailwind CSS utility classes.

## Ticket 2: Add Raw Notes Input
### Acceptance Criteria
- User can paste and edit long-form notes.
- Textarea supports multi-line content.
- Generate action validates that notes are not empty.
- Validation feedback is shown when required input is missing.

## Ticket 3: Add Output Format Selection
### Acceptance Criteria
- User can select Feature Specs, User Stories, or Jira Tickets.
- A default format is selected on page load.
- Selected format controls the generated markdown structure.
- Selector is keyboard accessible through the native select control.

## Ticket 5: Display and Copy Markdown Output
### Acceptance Criteria
- Output panel shows an empty state before generation.
- Output panel shows a loading state while forging.
- Generated markdown preserves headings, bullets, and spacing.
- Copy Code button copies the full generated result.
- Copy button gives temporary success feedback.

## Source Notes Summary
${summary}`;
}

function generateMarkdown(notes: string, format: OutputFormat) {
  if (format === "feature-specs") {
    return generateFeatureSpecs(notes);
  }

  if (format === "user-stories") {
    return generateUserStories(notes);
  }

  return generateJiraTickets(notes);
}

function App() {
  const [rawNotes, setRawNotes] = useState("");
  const [format, setFormat] = useState<OutputFormat>("feature-specs");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedLabel = useMemo(() => formatLabels[format], [format]);
  const canCopy = output.length > 0 && !isLoading;

  function handleForge() {
    const trimmedNotes = rawNotes.trim();

    setCopied(false);

    if (!trimmedNotes) {
      setError("Add raw notes before forging a spec.");
      setOutput("");
      return;
    }

    setError("");
    setIsLoading(true);
    setOutput("");

    window.setTimeout(() => {
      setOutput(generateMarkdown(trimmedNotes, format));
      setIsLoading(false);
    }, 700);
  }

  async function handleCopy() {
    if (!canCopy) {
      return;
    }

    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      setError("Copy failed. Select the output text and copy it manually.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-8 lg:px-8">
        <header className="mb-8 flex flex-col gap-6 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
              Specsmith
            </p>
            <h1 className="text-4xl font-semibold tracking-normal text-white sm:text-5xl">
              Forge messy notes into build-ready specs.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Paste product thoughts, UX notes, or implementation ideas. Choose
              a target format and generate structured markdown for your next
              planning pass.
            </p>
          </div>

          <div className="rounded-lg border border-cyan-300/30 bg-cyan-300/10 px-4 py-3 text-sm text-cyan-100">
            Local v1 generator
          </div>
        </header>

        <div className="grid flex-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(380px,0.9fr)]">
          <section className="flex min-h-[620px] flex-col rounded-lg border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-black/20">
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Raw Notes</h2>
                <p className="mt-1 text-sm text-slate-400">
                  Capture the unstructured version first.
                </p>
              </div>

              <label className="flex flex-col gap-2 text-sm font-medium text-slate-200">
                Output format
                <select
                  value={format}
                  onChange={(event) =>
                    setFormat(event.target.value as OutputFormat)
                  }
                  className="h-11 rounded-md border border-white/10 bg-slate-900 px-3 text-sm text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
                >
                  <option value="feature-specs">Feature Specs</option>
                  <option value="user-stories">User Stories</option>
                  <option value="jira-tickets">Jira Tickets</option>
                </select>
              </label>
            </div>

            <textarea
              value={rawNotes}
              onChange={(event) => {
                setRawNotes(event.target.value);
                if (error) {
                  setError("");
                }
              }}
              placeholder={sampleNotes}
              className="min-h-[420px] flex-1 resize-none rounded-lg border border-white/10 bg-slate-900/80 p-4 text-base leading-7 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/30"
            />

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-400">
                Selected output:{" "}
                <span className="font-medium text-cyan-200">{selectedLabel}</span>
              </p>

              <button
                type="button"
                onClick={handleForge}
                disabled={isLoading}
                className="inline-flex h-11 items-center justify-center rounded-md bg-cyan-300 px-5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
              >
                {isLoading ? "Forging..." : "Forge Spec"}
              </button>
            </div>

            {error ? (
              <p className="mt-4 rounded-md border border-rose-300/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
                {error}
              </p>
            ) : null}
          </section>

          <section className="flex min-h-[620px] flex-col rounded-lg border border-white/10 bg-slate-900 p-5 shadow-2xl shadow-black/20">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  Structured Markdown
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Ready to move into docs, Jira, or Linear.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                disabled={!canCopy}
                className="inline-flex h-10 shrink-0 items-center justify-center rounded-md border border-white/10 px-4 text-sm font-semibold text-slate-100 transition hover:border-cyan-300 hover:text-cyan-200 disabled:cursor-not-allowed disabled:border-white/5 disabled:text-slate-600"
              >
                {copied ? "Copied" : "Copy Code"}
              </button>
            </div>

            <div className="flex flex-1 rounded-lg border border-white/10 bg-slate-950">
              {isLoading ? (
                <div className="m-auto flex flex-col items-center gap-4 px-6 text-center">
                  <div className="h-10 w-10 animate-spin rounded-full border-2 border-slate-700 border-t-cyan-300" />
                  <div>
                    <p className="font-medium text-white">
                      Forging your {selectedLabel.toLowerCase()}...
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Structuring notes into clean markdown.
                    </p>
                  </div>
                </div>
              ) : output ? (
                <pre className="w-full overflow-auto whitespace-pre-wrap break-words p-5 font-mono text-sm leading-6 text-slate-100">
                  {output}
                </pre>
              ) : (
                <div className="m-auto max-w-sm px-6 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-lg font-semibold text-cyan-200">
                    S
                  </div>
                  <p className="text-base font-medium text-white">
                    Your forged markdown will appear here.
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Add notes, choose a format, and generate a structured output
                    when you are ready.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

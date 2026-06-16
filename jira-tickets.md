# Jira / Linear Tickets

## Ticket 1: Parse Tata Punch vs Hyundai Exter Review Notes
### Acceptance Criteria
- The pipeline reads the fresh car review notes from `rawNotesInput`.
- The pipeline recognizes Tata Punch and Hyundai Exter as the comparison
  vehicles.
- The pipeline preserves key review signals from the source notes.
- Empty or whitespace-only input still throws a clear error.

## Ticket 2: Generate Instagram Hook
### Acceptance Criteria
- The generated hook references Tata Punch vs Hyundai Exter.
- The hook frames the comparison as rugged micro-SUV feel versus premium
  city-focused features.
- The hook is short enough for an Instagram caption opening or carousel title.

## Ticket 3: Build Feature Comparison List
### Acceptance Criteria
- Tata Punch bullets include proper micro-SUV feel, high seating, great ground
  clearance, and bad-road advantage.
- Tata Punch caveat mentions the noisy 3-cylinder engine when pushed.
- Hyundai Exter bullets include premium interior feel, dual dashcam tech, smooth
  4-cylinder engine, and city traffic comfort.
- The verdict states Punch wins on bad roads.
- The verdict states Exter wins on features and city driving.

## Ticket 4: Generate Automotive Hashtag Set
### Acceptance Criteria
- Hashtags include `#TataPunch`, `#HyundaiExter`, and `#PunchVsExter`.
- Hashtags include broader automotive discovery tags such as car review,
  comparison, Indian cars, and micro-SUV terms.
- Hashtags are output as copy-ready Instagram text.

## Ticket 5: Write Updated Markdown Artifacts
### Acceptance Criteria
- The pipeline updates `specification-summary.md`.
- The pipeline updates `user-stories.md`.
- The pipeline updates `jira-tickets.md`.
- All three files reflect the new Tata Punch vs Hyundai Exter review notes.
- Output files remain directly available in the project file tree.

## Source Notes
```text
Tata Punch vs Hyundai Exter shootout. Punch feels like a proper micro-SUV, high
seating, great ground clearance, but the 3-cylinder engine gets noisy when you
push it. Exter feels way more premium inside, tech is amazing with that dual
dashcam, and the 4-cylinder engine is super smooth for city traffic. Punch wins
on bad roads, Exter wins on features and city driving.
```

/**
 * Seed of WCAG 2.2 Level A and AA success criteria with EN 301 549 clause refs.
 * Not exhaustive of every EN annex note — enough for a usable self-assessment matrix.
 */

export type WcagCriterion = {
  number: string;
  title: string;
  level: "A" | "AA";
  en301549: string;
};

export const WCAG_22_A_AA: WcagCriterion[] = [
  { number: "1.1.1", title: "Non-text Content", level: "A", en301549: "9.1.1.1" },
  { number: "1.2.1", title: "Audio-only and Video-only (Prerecorded)", level: "A", en301549: "9.1.2.1" },
  { number: "1.2.2", title: "Captions (Prerecorded)", level: "A", en301549: "9.1.2.2" },
  { number: "1.2.3", title: "Audio Description or Media Alternative (Prerecorded)", level: "A", en301549: "9.1.2.3" },
  { number: "1.2.4", title: "Captions (Live)", level: "AA", en301549: "9.1.2.4" },
  { number: "1.2.5", title: "Audio Description (Prerecorded)", level: "AA", en301549: "9.1.2.5" },
  { number: "1.3.1", title: "Info and Relationships", level: "A", en301549: "9.1.3.1" },
  { number: "1.3.2", title: "Meaningful Sequence", level: "A", en301549: "9.1.3.2" },
  { number: "1.3.3", title: "Sensory Characteristics", level: "A", en301549: "9.1.3.3" },
  { number: "1.3.4", title: "Orientation", level: "AA", en301549: "9.1.3.4" },
  { number: "1.3.5", title: "Identify Input Purpose", level: "AA", en301549: "9.1.3.5" },
  { number: "1.4.1", title: "Use of Color", level: "A", en301549: "9.1.4.1" },
  { number: "1.4.2", title: "Audio Control", level: "A", en301549: "9.1.4.2" },
  { number: "1.4.3", title: "Contrast (Minimum)", level: "AA", en301549: "9.1.4.3" },
  { number: "1.4.4", title: "Resize Text", level: "AA", en301549: "9.1.4.4" },
  { number: "1.4.5", title: "Images of Text", level: "AA", en301549: "9.1.4.5" },
  { number: "1.4.10", title: "Reflow", level: "AA", en301549: "9.1.4.10" },
  { number: "1.4.11", title: "Non-text Contrast", level: "AA", en301549: "9.1.4.11" },
  { number: "1.4.12", title: "Text Spacing", level: "AA", en301549: "9.1.4.12" },
  { number: "1.4.13", title: "Content on Hover or Focus", level: "AA", en301549: "9.1.4.13" },
  { number: "2.1.1", title: "Keyboard", level: "A", en301549: "9.2.1.1" },
  { number: "2.1.2", title: "No Keyboard Trap", level: "A", en301549: "9.2.1.2" },
  { number: "2.1.4", title: "Character Key Shortcuts", level: "A", en301549: "9.2.1.4" },
  { number: "2.2.1", title: "Timing Adjustable", level: "A", en301549: "9.2.2.1" },
  { number: "2.2.2", title: "Pause, Stop, Hide", level: "A", en301549: "9.2.2.2" },
  { number: "2.3.1", title: "Three Flashes or Below Threshold", level: "A", en301549: "9.2.3.1" },
  { number: "2.4.1", title: "Bypass Blocks", level: "A", en301549: "9.2.4.1" },
  { number: "2.4.2", title: "Page Titled", level: "A", en301549: "9.2.4.2" },
  { number: "2.4.3", title: "Focus Order", level: "A", en301549: "9.2.4.3" },
  { number: "2.4.4", title: "Link Purpose (In Context)", level: "A", en301549: "9.2.4.4" },
  { number: "2.4.5", title: "Multiple Ways", level: "AA", en301549: "9.2.4.5" },
  { number: "2.4.6", title: "Headings and Labels", level: "AA", en301549: "9.2.4.6" },
  { number: "2.4.7", title: "Focus Visible", level: "AA", en301549: "9.2.4.7" },
  { number: "2.4.11", title: "Focus Not Obscured (Minimum)", level: "AA", en301549: "9.2.4.11" },
  { number: "2.5.1", title: "Pointer Gestures", level: "A", en301549: "9.2.5.1" },
  { number: "2.5.2", title: "Pointer Cancellation", level: "A", en301549: "9.2.5.2" },
  { number: "2.5.3", title: "Label in Name", level: "A", en301549: "9.2.5.3" },
  { number: "2.5.4", title: "Motion Actuation", level: "A", en301549: "9.2.5.4" },
  { number: "2.5.7", title: "Dragging Movements", level: "AA", en301549: "9.2.5.7" },
  { number: "2.5.8", title: "Target Size (Minimum)", level: "AA", en301549: "9.2.5.8" },
  { number: "3.1.1", title: "Language of Page", level: "A", en301549: "9.3.1.1" },
  { number: "3.1.2", title: "Language of Parts", level: "AA", en301549: "9.3.1.2" },
  { number: "3.2.1", title: "On Focus", level: "A", en301549: "9.3.2.1" },
  { number: "3.2.2", title: "On Input", level: "A", en301549: "9.3.2.2" },
  { number: "3.2.3", title: "Consistent Navigation", level: "AA", en301549: "9.3.2.3" },
  { number: "3.2.4", title: "Consistent Identification", level: "AA", en301549: "9.3.2.4" },
  { number: "3.2.6", title: "Consistent Help", level: "A", en301549: "9.3.2.6" },
  { number: "3.3.1", title: "Error Identification", level: "A", en301549: "9.3.3.1" },
  { number: "3.3.2", title: "Labels or Instructions", level: "A", en301549: "9.3.3.2" },
  { number: "3.3.3", title: "Error Suggestion", level: "AA", en301549: "9.3.3.3" },
  { number: "3.3.4", title: "Error Prevention (Legal, Financial, Data)", level: "AA", en301549: "9.3.3.4" },
  { number: "3.3.7", title: "Redundant Entry", level: "A", en301549: "9.3.3.7" },
  { number: "3.3.8", title: "Accessible Authentication (Minimum)", level: "AA", en301549: "9.3.3.8" },
  { number: "4.1.1", title: "Parsing (Obsolete and removed)", level: "A", en301549: "9.4.1.1" },
  { number: "4.1.2", title: "Name, Role, Value", level: "A", en301549: "9.4.1.2" },
  { number: "4.1.3", title: "Status Messages", level: "AA", en301549: "9.4.1.3" },
];

/** Rough axe rule id → WCAG SC suggestions for the matrix. */
export const AXE_TO_WCAG: Record<string, string[]> = {
  "image-alt": ["1.1.1"],
  "input-image-alt": ["1.1.1"],
  label: ["1.3.1", "4.1.2"],
  "button-name": ["4.1.2"],
  "link-name": ["2.4.4", "4.1.2"],
  "html-has-lang": ["3.1.1"],
  "html-lang-valid": ["3.1.1"],
  "color-contrast": ["1.4.3"],
  bypass: ["2.4.1"],
  "document-title": ["2.4.2"],
  list: ["1.3.1"],
  listitem: ["1.3.1"],
  "meta-viewport": ["1.4.4"],
};

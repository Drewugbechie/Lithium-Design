/** Anatomy drawings shared with the design canvas (public/anatomy/<id>.webp, 2x) and the parts they number. */
export type AnatomyPart = { name: string; desc: string }
export const anatomy: Record<string, { width: number; height: number; parts: AnatomyPart[] }> = {
 "accordion": {
  "width": 586,
  "height": 374,
  "parts": [
   {
    "name": "Header",
    "desc": "a button inside an h3, 52 px, 14 px medium"
   },
   {
    "name": "Question",
    "desc": "says what is inside, as a question or a noun"
   },
   {
    "name": "Chevron",
    "desc": "turns 180° when open"
   },
   {
    "name": "Panel",
    "desc": "bg.tray behind the open row, 14 px body"
   },
   {
    "name": "Divider",
    "desc": "border.subtle between rows"
   }
  ]
 },
 "action-card": {
  "width": 532,
  "height": 252,
  "parts": [
   {
    "name": "Icon tile",
    "desc": "entity colour, decorative"
   },
   {
    "name": "Title",
    "desc": "the heading; names the metric"
   },
   {
    "name": "Value",
    "desc": "28 px, tabular, with an optional unit"
   },
   {
    "name": "Context",
    "desc": "one line on why it matters, with an icon"
   },
   {
    "name": "Action",
    "desc": "one button, bottom right, names the action"
   }
  ]
 },
 "agent-card": {
  "width": 432,
  "height": 426,
  "parts": [
   {
    "name": "Mark",
    "desc": "44 px, tells agents apart"
   },
   {
    "name": "State",
    "desc": "an Agent status"
   },
   {
    "name": "Name and job",
    "desc": "one sentence"
   },
   {
    "name": "Activity",
    "desc": "what it is doing now"
   },
   {
    "name": "Facts",
    "desc": "two or three"
   },
   {
    "name": "Action",
    "desc": "step in, pause or review"
   }
  ]
 },
 "agent-flow": {
  "width": 902,
  "height": 288,
  "parts": [
   {
    "name": "Step",
    "desc": "press it for details"
   },
   {
    "name": "Mark",
    "desc": "a person or an agent"
   },
   {
    "name": "State",
    "desc": "done, running or waiting"
   },
   {
    "name": "Parallel",
    "desc": "steps that run together"
   }
  ]
 },
 "agent-plan": {
  "width": 580,
  "height": 418,
  "parts": [
   {
    "name": "Goal",
    "desc": "what the plan is for"
   },
   {
    "name": "Count",
    "desc": "announced as steps finish"
   },
   {
    "name": "Fold",
    "desc": "keeps the header"
   },
   {
    "name": "Step mark",
    "desc": "18 px, shape and colour"
   },
   {
    "name": "Step",
    "desc": "starts with a verb"
   },
   {
    "name": "Detail",
    "desc": "what it found"
   }
  ]
 },
 "agent-question": {
  "width": 580,
  "height": 418,
  "parts": [
   {
    "name": "Question",
    "desc": "one decision"
   },
   {
    "name": "Option",
    "desc": "the whole row presses it"
   },
   {
    "name": "What it means",
    "desc": "one line"
   },
   {
    "name": "Another answer",
    "desc": "in their own words"
   },
   {
    "name": "You decide",
    "desc": "lets the agent choose"
   },
   {
    "name": "Continue",
    "desc": "once something is chosen"
   }
  ]
 },
 "agent-status": {
  "width": 191,
  "height": 144,
  "parts": [
   {
    "name": "Icon",
    "desc": "a spinner while it works"
   },
   {
    "name": "Words",
    "desc": "always shown"
   }
  ]
 },
 "agent-table": {
  "width": 800,
  "height": 426,
  "parts": [
   {
    "name": "Needs you",
    "desc": "how many are waiting"
   },
   {
    "name": "Agent",
    "desc": "one tone for each"
   },
   {
    "name": "Task",
    "desc": "what it was asked to do"
   },
   {
    "name": "State",
    "desc": "an Agent status"
   },
   {
    "name": "Time and cost",
    "desc": "for every run"
   },
   {
    "name": "Action",
    "desc": "only where one is needed"
   }
  ]
 },
 "alert": {
  "width": 532,
  "height": 208,
  "parts": [
   {
    "name": "Container",
    "desc": "tone fill and border, radius.lg"
   },
   {
    "name": "Tone icon",
    "desc": "info, success, warning or danger"
   },
   {
    "name": "Title",
    "desc": "14 px medium: what happened"
   },
   {
    "name": "Body",
    "desc": "why it matters, in one or two lines"
   },
   {
    "name": "Action",
    "desc": "optional link to fix it"
   },
   {
    "name": "Dismiss",
    "desc": "optional; only for alerts that can wait"
   }
  ]
 },
 "anchor-nav": {
  "width": 340,
  "height": 286,
  "parts": [
   {
    "name": "Label",
    "desc": "On this page"
   },
   {
    "name": "Current",
    "desc": "2 px action.primary"
   },
   {
    "name": "Nested",
    "desc": "one level in"
   },
   {
    "name": "Section",
    "desc": "matches its heading"
   }
  ]
 },
 "approval-request": {
  "width": 600,
  "height": 381,
  "parts": [
   {
    "name": "Risk",
    "desc": "blue, or red for high risk"
   },
   {
    "name": "Question",
    "desc": "says exactly what will happen"
   },
   {
    "name": "Facts",
    "desc": "who, what and how much"
   },
   {
    "name": "No",
    "desc": "the same size as yes"
   },
   {
    "name": "Yes",
    "desc": "repeats the action"
   }
  ]
 },
 "artifact-panel": {
  "width": 760,
  "height": 352,
  "parts": [
   {
    "name": "Icon",
    "desc": "the kind of thing it is"
   },
   {
    "name": "Title",
    "desc": "names the panel"
   },
   {
    "name": "Views",
    "desc": "read, source or preview"
   },
   {
    "name": "Versions",
    "desc": "every one is kept"
   },
   {
    "name": "Content",
    "desc": "the work itself, it scrolls"
   }
  ]
 },
 "assistant-panel": {
  "width": 520,
  "height": 680,
  "parts": [
   {
    "name": "Name",
    "desc": "and what it can see"
   },
   {
    "name": "New chat and close",
    "desc": "the chat is kept"
   },
   {
    "name": "Conversation",
    "desc": "a Chat thread"
   },
   {
    "name": "Tool call",
    "desc": "what it looked at"
   },
   {
    "name": "Prompt box",
    "desc": "stays in place"
   }
  ]
 },
 "attachment": {
  "width": 356,
  "height": 170,
  "parts": [
   {
    "name": "Icon or thumbnail",
    "desc": "36 px"
   },
   {
    "name": "Name",
    "desc": "cut off past 240 px"
   },
   {
    "name": "Type and size",
    "desc": "or why it failed"
   },
   {
    "name": "Remove",
    "desc": "names the file"
   }
  ]
 },
 "autonomy-control": {
  "width": 640,
  "height": 230,
  "parts": [
   {
    "name": "Question",
    "desc": "names the control"
   },
   {
    "name": "Level",
    "desc": "fills from careful to free"
   },
   {
    "name": "Chosen",
    "desc": "medium weight"
   },
   {
    "name": "Meaning",
    "desc": "what it does without asking"
   }
  ]
 },
 "avatar": {
  "width": 342,
  "height": 168,
  "parts": [
   {
    "name": "Person, circle",
    "desc": "28, 40 or 48 px; a photo or tinted initials"
   },
   {
    "name": "Initials",
    "desc": "two letters from the name, tone picked from it"
   },
   {
    "name": "Entity, square",
    "desc": "radius 25%, solid entity colour, for brands and teams"
   }
  ]
 },
 "badge": {
  "width": 352,
  "height": 150,
  "parts": [
   {
    "name": "Solid pill",
    "desc": "20 px, brand fill, beside the thing it counts"
   },
   {
    "name": "Count",
    "desc": "11 px semibold, tabular; 99+ past two digits"
   },
   {
    "name": "Outline tag",
    "desc": "radius.sm, hairline border, for labels"
   }
  ]
 },
 "banner": {
  "width": 1012,
  "height": 160,
  "parts": [
   {
    "name": "Icon",
    "desc": "info by default, 16 px"
   },
   {
    "name": "Message",
    "desc": "one line: what is happening and what it means"
   },
   {
    "name": "Link",
    "desc": "optional, underlined, says where it goes"
   },
   {
    "name": "Dismiss",
    "desc": "labelled \"Dismiss\", 28 px"
   }
  ]
 },
 "bar-chart": {
  "width": 492,
  "height": 284,
  "parts": [
   {
    "name": "Bar",
    "desc": "blue 100 (action.selected.bg), 6 px radius"
   },
   {
    "name": "Current period",
    "desc": "action.primary, the latest bar"
   },
   {
    "name": "Axis label",
    "desc": "font.size.2xs, text.tertiary"
   },
   {
    "name": "Values as text",
    "desc": "each bar is a button named with its value"
   }
  ]
 },
 "breadcrumbs": {
  "width": 442,
  "height": 134,
  "parts": [
   {
    "name": "Home",
    "desc": "icon link labelled \"Home\""
   },
   {
    "name": "Parent levels",
    "desc": "links in text.secondary"
   },
   {
    "name": "Separator",
    "desc": "chevron, hidden from screen readers"
   },
   {
    "name": "Middle level",
    "desc": "each level is a link back up"
   },
   {
    "name": "Current page",
    "desc": "text.primary, medium, not a link, aria-current=\"page\""
   }
  ]
 },
 "button": {
  "width": 372,
  "height": 168,
  "parts": [
   {
    "name": "Container",
    "desc": "40 px, radius.md, one fill per variant"
   },
   {
    "name": "Leading icon",
    "desc": "16 px, optional; a spinner replaces it while loading"
   },
   {
    "name": "Label",
    "desc": "14 px medium, a verb first"
   }
  ]
 },
 "card": {
  "width": 472,
  "height": 244,
  "parts": [
   {
    "name": "Tray",
    "desc": "bg.tray, 8 px inset, holds related cards"
   },
   {
    "name": "Card",
    "desc": "surface, radius 16, raised or flat"
   },
   {
    "name": "Icon tile",
    "desc": "32 px tinted tile"
   },
   {
    "name": "Header",
    "desc": "title in 14 px medium"
   },
   {
    "name": "Body",
    "desc": "the content; here one figure"
   }
  ]
 },
 "carousel": {
  "width": 680,
  "height": 286,
  "parts": [
   {
    "name": "Slide",
    "desc": "swipe or page"
   },
   {
    "name": "Position",
    "desc": "in words"
   },
   {
    "name": "Back",
    "desc": "off at the start"
   },
   {
    "name": "Next",
    "desc": "off at the end"
   }
  ]
 },
 "chat-thread": {
  "width": 680,
  "height": 440,
  "parts": [
   {
    "name": "Person",
    "desc": "a bubble on the right"
   },
   {
    "name": "AI",
    "desc": "text on the page, on the left"
   },
   {
    "name": "Scroll area",
    "desc": "follows new text until you scroll up"
   }
  ]
 },
 "checkbox": {
  "width": 412,
  "height": 151,
  "parts": [
   {
    "name": "Box",
    "desc": "16 px, radius 5; checked, unchecked or mixed"
   },
   {
    "name": "Label",
    "desc": "13 px medium; clicking it toggles the box"
   },
   {
    "name": "Description",
    "desc": "optional, 12 px"
   }
  ]
 },
 "citation": {
  "width": 600,
  "height": 267,
  "parts": [
   {
    "name": "Mark",
    "desc": "18 px, straight after the claim"
   },
   {
    "name": "Number",
    "desc": "matches the mark"
   },
   {
    "name": "Title",
    "desc": "opens in a new tab"
   },
   {
    "name": "Site",
    "desc": "where it comes from"
   }
  ]
 },
 "code-block": {
  "width": 680,
  "height": 353,
  "parts": [
   {
    "name": "Name",
    "desc": "file or language"
   },
   {
    "name": "Copy",
    "desc": "copies without line numbers"
   },
   {
    "name": "Line number",
    "desc": "hidden from screen readers"
   },
   {
    "name": "Marked line",
    "desc": "info.bg"
   }
  ]
 },
 "color-picker": {
  "width": 352,
  "height": 232,
  "parts": [
   {
    "name": "Label",
    "desc": "what the colour is for"
   },
   {
    "name": "Swatch",
    "desc": "32 px, with a name"
   },
   {
    "name": "Chosen",
    "desc": "a tick"
   },
   {
    "name": "Custom",
    "desc": "any hex"
   }
  ]
 },
 "combobox": {
  "width": 452,
  "height": 236,
  "parts": [
   {
    "name": "Field",
    "desc": "40 px minimum; grows by a row of chips at a time"
   },
   {
    "name": "Input chip",
    "desc": "a selected value with a labelled remove button"
   },
   {
    "name": "Typed text",
    "desc": "kept after a selection so people can pick several matches"
   },
   {
    "name": "Listbox",
    "desc": "overlay shadow, checkbox per option"
   },
   {
    "name": "Count",
    "desc": "how many records each option holds"
   },
   {
    "name": "Match",
    "desc": "the typed part in semibold"
   }
  ]
 },
 "command-menu": {
  "width": 582,
  "height": 482,
  "parts": [
   {
    "name": "Search",
    "desc": "a combobox, 16 px, focused when the menu opens"
   },
   {
    "name": "Close hint",
    "desc": "Esc, shown as a key"
   },
   {
    "name": "Group label",
    "desc": "every result sits in a group"
   },
   {
    "name": "Result",
    "desc": "38 px, icon or avatar, match in semibold, highlight on bg.tray"
   },
   {
    "name": "Shortcut",
    "desc": "keys on the right"
   },
   {
    "name": "Footer",
    "desc": "the keys that work, on bg.tray"
   }
  ]
 },
 "comment": {
  "width": 560,
  "height": 287,
  "parts": [
   {
    "name": "Writer",
    "desc": "photo or initials"
   },
   {
    "name": "Name and time",
    "desc": "on one line"
   },
   {
    "name": "Text",
    "desc": "what they said"
   },
   {
    "name": "Actions",
    "desc": "reply and resolve"
   },
   {
    "name": "Replies",
    "desc": "one level deep"
   }
  ]
 },
 "connector-card": {
  "width": 600,
  "height": 228,
  "parts": [
   {
    "name": "Icon",
    "desc": "the service"
   },
   {
    "name": "Name",
    "desc": "the service’s own name"
   },
   {
    "name": "State",
    "desc": "connected or sign in again"
   },
   {
    "name": "Purpose",
    "desc": "what it is for"
   },
   {
    "name": "Access",
    "desc": "what it may do"
   },
   {
    "name": "Action",
    "desc": "connect or manage"
   }
  ]
 },
 "consent-banner": {
  "width": 568,
  "height": 274,
  "parts": [
   {
    "name": "Title",
    "desc": "says what it is about"
   },
   {
    "name": "Reason",
    "desc": "in one or two lines"
   },
   {
    "name": "Reject",
    "desc": "the same look as Accept"
   },
   {
    "name": "Accept",
    "desc": "never brighter"
   },
   {
    "name": "Choose",
    "desc": "opens the list"
   }
  ]
 },
 "context-menu": {
  "width": 556,
  "height": 311,
  "parts": [
   {
    "name": "Area",
    "desc": "right-click or press and hold"
   },
   {
    "name": "Keyboard",
    "desc": "Shift and F10"
   },
   {
    "name": "Menu",
    "desc": "opens at the pointer"
   },
   {
    "name": "Action",
    "desc": "the same as in a visible Menu"
   }
  ]
 },
 "context-meter": {
  "width": 560,
  "height": 184,
  "parts": [
   {
    "name": "Label",
    "desc": "what is measured"
   },
   {
    "name": "Used",
    "desc": "rounded numbers"
   },
   {
    "name": "Bar",
    "desc": "one colour for each part"
   },
   {
    "name": "Parts",
    "desc": "what takes the room"
   }
  ]
 },
 "conversation-list": {
  "width": 380,
  "height": 412,
  "parts": [
   {
    "name": "New chat",
    "desc": "always first"
   },
   {
    "name": "Date",
    "desc": "newest group first"
   },
   {
    "name": "Open chat",
    "desc": "bg.sunken"
   },
   {
    "name": "Running",
    "desc": "an agent is still working"
   },
   {
    "name": "Unread",
    "desc": "a reply you have not seen"
   }
  ]
 },
 "copy-button": {
  "width": 224,
  "height": 148,
  "parts": [
   {
    "name": "Icon",
    "desc": "turns into a tick for two seconds"
   },
   {
    "name": "Label",
    "desc": "says what is copied"
   }
  ]
 },
 "create-sheet": {
  "width": 532,
  "height": 736,
  "parts": [
   {
    "name": "Done",
    "desc": "disabled until a name is entered"
   },
   {
    "name": "Illustration",
    "desc": "stacked cards; the front card shows the chosen icon in the theme colour"
   },
   {
    "name": "Title and why",
    "desc": "one line on what this is for"
   },
   {
    "name": "Name",
    "desc": "the only required field, focused on open"
   },
   {
    "name": "Icon group",
    "desc": "Icon picker in a sunken group"
   },
   {
    "name": "Theme group",
    "desc": "Theme picker in a sunken group"
   }
  ]
 },
 "data-table": {
  "width": 1232,
  "height": 334,
  "parts": [
   {
    "name": "Tray",
    "desc": "bg.tray around the table; it is the header row's background"
   },
   {
    "name": "Header",
    "desc": "12 px medium, tertiary; th scope=\"col\""
   },
   {
    "name": "Sort",
    "desc": "arrow on the sorted column only; aria-sort"
   },
   {
    "name": "Row",
    "desc": "white, 56 px, hairline divider, 10 px end radius"
   },
   {
    "name": "Inline progress",
    "desc": "Progress bar with its value as text; the status cell uses the 20 px Status chip"
   },
   {
    "name": "Numbers",
    "desc": "right-aligned, tabular figures"
   },
   {
    "name": "Row action",
    "desc": "icon button labelled with the row name"
   }
  ]
 },
 "date-picker": {
  "width": 394,
  "height": 532,
  "parts": [
   {
    "name": "Field",
    "desc": "typed dates are accepted; the calendar is optional"
   },
   {
    "name": "Value",
    "desc": "day month year, tabular figures"
   },
   {
    "name": "Month nav",
    "desc": "labelled Previous and Next month"
   },
   {
    "name": "Today",
    "desc": "outlined in text.disabled"
   },
   {
    "name": "Range end",
    "desc": "solid action.primary disc"
   },
   {
    "name": "Days between",
    "desc": "info.bg (blue 50) band"
   },
   {
    "name": "Footer",
    "desc": "the length of the range and Apply"
   }
  ]
 },
 "delta": {
  "width": 362,
  "height": 143,
  "parts": [
   {
    "name": "Direction disc",
    "desc": "up or down; green when the change is good"
   },
   {
    "name": "Value",
    "desc": "12 px medium, tabular, signed by the arrow"
   },
   {
    "name": "Comparison",
    "desc": "what the change is measured against"
   }
  ]
 },
 "description-list": {
  "width": 472,
  "height": 238,
  "parts": [
   {
    "name": "Label (dt)",
    "desc": "text.tertiary, 13 px"
   },
   {
    "name": "Value (dd)",
    "desc": "text.primary, medium, right-aligned, tabular"
   },
   {
    "name": "Divider",
    "desc": "optional hairline between rows"
   }
  ]
 },
 "detail-view": {
  "width": 1012,
  "height": 672,
  "parts": [
   {
    "name": "Summary",
    "desc": "aside, 260 px, Description list"
   },
   {
    "name": "Details",
    "desc": "main: title and context"
   },
   {
    "name": "Note",
    "desc": "optional, tinted"
   },
   {
    "name": "Line items",
    "desc": "tray header, white rows, total"
   },
   {
    "name": "Floating action",
    "desc": "Split button, pinned bottom right"
   }
  ]
 },
 "dialog": {
  "width": 492,
  "height": 374,
  "parts": [
   {
    "name": "Container",
    "desc": "surface, 16 px radius, sheet shadow, over a 64% scrim"
   },
   {
    "name": "Icon tile",
    "desc": "optional; tinted with the status the dialog carries"
   },
   {
    "name": "Title",
    "desc": "names the thing and the action, 18 px semibold"
   },
   {
    "name": "Description",
    "desc": "the consequence, in one or two sentences"
   },
   {
    "name": "Footer",
    "desc": "tray fill, hairline above, actions right-aligned"
   },
   {
    "name": "Primary action",
    "desc": "repeats the verb from the title"
   }
  ]
 },
 "diff-view": {
  "width": 680,
  "height": 282,
  "parts": [
   {
    "name": "Name",
    "desc": "the file or section"
   },
   {
    "name": "Count",
    "desc": "lines added and removed"
   },
   {
    "name": "Decision",
    "desc": "undo or keep"
   },
   {
    "name": "Line number",
    "desc": "before and after"
   },
   {
    "name": "Removed",
    "desc": "minus, danger.bg"
   },
   {
    "name": "Added",
    "desc": "plus, success.bg"
   }
  ]
 },
 "divider": {
  "width": 440,
  "height": 138,
  "parts": [
   {
    "name": "Line",
    "desc": "1 px, border.default"
   }
  ]
 },
 "dot-matrix-chart": {
  "width": 350,
  "height": 228,
  "parts": [
   {
    "name": "Filled dot",
    "desc": "6 px, one series colour"
   },
   {
    "name": "Empty dot",
    "desc": "color.data.empty keeps the full grid"
   },
   {
    "name": "Date labels",
    "desc": "five, evenly spaced"
   },
   {
    "name": "Summary",
    "desc": "the range as text, in the name"
   }
  ]
 },
 "empty-state": {
  "width": 532,
  "height": 422,
  "parts": [
   {
    "name": "Illustration",
    "desc": "stacked cards, decorative; the front card shows the section's icon"
   },
   {
    "name": "Title",
    "desc": "a heading that says what is missing"
   },
   {
    "name": "Why or next",
    "desc": "one line on why it is empty or what happens next"
   },
   {
    "name": "Actions",
    "desc": "one primary next step, an optional secondary"
   }
  ]
 },
 "error-state": {
  "width": 532,
  "height": 378,
  "parts": [
   {
    "name": "Icon tile",
    "desc": "tinted by kind: danger, info or warning"
   },
   {
    "name": "Title",
    "desc": "says what happened, not whose fault it is"
   },
   {
    "name": "Reassurance",
    "desc": "says the data is safe and what usually causes it"
   },
   {
    "name": "Recovery",
    "desc": "Try again in ink, plus one way out"
   }
  ]
 },
 "event-calendar": {
  "width": 902,
  "height": 606,
  "parts": [
   {
    "name": "Month",
    "desc": "announced when it changes"
   },
   {
    "name": "Move",
    "desc": "one month at a time"
   },
   {
    "name": "Weekday",
    "desc": "starts Monday or Sunday"
   },
   {
    "name": "Today",
    "desc": "action.primary"
   },
   {
    "name": "Event",
    "desc": "a colour edge and its time"
   }
  ]
 },
 "file-upload": {
  "width": 552,
  "height": 412,
  "parts": [
   {
    "name": "Drop zone",
    "desc": "dashed border.strong on bg.tray, the whole zone accepts drops"
   },
   {
    "name": "Choose files",
    "desc": "a real button that opens the file input"
   },
   {
    "name": "Rules",
    "desc": "types and size limit, stated before people pick"
   },
   {
    "name": "File row",
    "desc": "type tile, name, progress with percent and size"
   },
   {
    "name": "Row action",
    "desc": "Cancel while uploading, Remove when done"
   },
   {
    "name": "Error row",
    "desc": "says why, in danger text, and offers a way out"
   }
  ]
 },
 "filter-chip": {
  "width": 342,
  "height": 144,
  "parts": [
   {
    "name": "Check",
    "desc": "shown only when selected, so the state never relies on colour"
   },
   {
    "name": "Label",
    "desc": "the value being filtered on, 13 px medium"
   },
   {
    "name": "Count",
    "desc": "optional, how many records match"
   },
   {
    "name": "Off",
    "desc": "surface with a hairline, text.secondary"
   },
   {
    "name": "On",
    "desc": "action.ink fill with action.inkFg"
   }
  ]
 },
 "footer": {
  "width": 902,
  "height": 353,
  "parts": [
   {
    "name": "Brand",
    "desc": "twice as wide"
   },
   {
    "name": "Group",
    "desc": "names its links"
   },
   {
    "name": "Link",
    "desc": "plain words"
   },
   {
    "name": "Legal",
    "desc": "last line"
   }
  ]
 },
 "form-layout": {
  "width": 1232,
  "height": 484,
  "parts": [
   {
    "name": "Section heading",
    "desc": "an h3 and one line of why, in a 240 px column"
   },
   {
    "name": "Field grid",
    "desc": "two columns, 18 px rows, 20 px gutter"
   },
   {
    "name": "Full-width field",
    "desc": "spans both columns for long answers"
   },
   {
    "name": "Section divider",
    "desc": "border.subtle hairline"
   },
   {
    "name": "Save state",
    "desc": "role=\"status\": saved, unsaved, saving or failed"
   },
   {
    "name": "Actions",
    "desc": "pinned in the footer, primary last"
   }
  ]
 },
 "funnel-chart": {
  "width": 560,
  "height": 450,
  "parts": [
   {
    "name": "Step",
    "desc": "in the order people take"
   },
   {
    "name": "People",
    "desc": "a full number"
   },
   {
    "name": "Bar",
    "desc": "from one left edge"
   },
   {
    "name": "Kept and lost",
    "desc": "in words"
   }
  ]
 },
 "gauge": {
  "width": 412,
  "height": 302,
  "parts": [
   {
    "name": "Track",
    "desc": "action.selected.bg, 14 px"
   },
   {
    "name": "Score",
    "desc": "44 px, tabular, with \"/100\""
   },
   {
    "name": "Caption",
    "desc": "what the score is based on"
   },
   {
    "name": "Scale",
    "desc": "0 and 100 as text"
   },
   {
    "name": "Knob",
    "desc": "marks the score on the arc"
   }
  ]
 },
 "generated-image": {
  "width": 390,
  "height": 436,
  "parts": [
   {
    "name": "Image",
    "desc": "keeps the ratio that was asked for"
   },
   {
    "name": "Prompt",
    "desc": "the caption"
   },
   {
    "name": "Action",
    "desc": "save, vary or edit"
   }
  ]
 },
 "heatmap": {
  "width": 640,
  "height": 304,
  "parts": [
   {
    "name": "Column",
    "desc": "hours or days"
   },
   {
    "name": "Row",
    "desc": "names the row"
   },
   {
    "name": "Cell",
    "desc": "four steps of data.blue"
   },
   {
    "name": "Key",
    "desc": "from less to more"
   }
  ]
 },
 "hex-mosaic": {
  "width": 424,
  "height": 220,
  "parts": [
   {
    "name": "Series hex",
    "desc": "a fixed slice of the total, coloured by series"
   },
   {
    "name": "Empty hex",
    "desc": "color.data.empty for the remainder"
   },
   {
    "name": "Order",
    "desc": "series fill in share order, largest first"
   }
  ]
 },
 "hover-card": {
  "width": 312,
  "height": 215,
  "parts": [
   {
    "name": "Link",
    "desc": "works without the preview"
   },
   {
    "name": "Preview",
    "desc": "opens after 250 ms, stays while you point at it"
   },
   {
    "name": "Picture",
    "desc": "photo or initials"
   },
   {
    "name": "Name",
    "desc": "what the link leads to"
   },
   {
    "name": "Detail",
    "desc": "one or two facts"
   }
  ]
 },
 "icon-button": {
  "width": 312,
  "height": 168,
  "parts": [
   {
    "name": "Square container",
    "desc": "40 px, radius.md, hairline border"
   },
   {
    "name": "Icon",
    "desc": "20 px, the only content; aria-label names it"
   },
   {
    "name": "Round shape",
    "desc": "radius.full with a raised shadow, for floating actions"
   }
  ]
 },
 "icon-picker": {
  "width": 504,
  "height": 194,
  "parts": [
   {
    "name": "Label",
    "desc": "names the choice"
   },
   {
    "name": "Current name",
    "desc": "the selected icon in words"
   },
   {
    "name": "Sunken group",
    "desc": "bg.sunken, radius.xl, 4 px inset"
   },
   {
    "name": "Selected tile",
    "desc": "action.selectedBg with a hairline, never a heavy outline"
   },
   {
    "name": "Tile",
    "desc": "44 px target, 20 px filled glyph, bg.surface on hover"
   }
  ]
 },
 "inline-edit": {
  "width": 281,
  "height": 156,
  "parts": [
   {
    "name": "Text",
    "desc": "reads like normal text"
   },
   {
    "name": "Pencil",
    "desc": "always shown"
   }
  ]
 },
 "input-chip": {
  "width": 252,
  "height": 144,
  "parts": [
   {
    "name": "Container",
    "desc": "bg.surface, border.default, radius.full, 32 px"
   },
   {
    "name": "Avatar",
    "desc": "24 px, optional"
   },
   {
    "name": "Value",
    "desc": "the person or thing picked, 13 px medium"
   },
   {
    "name": "Remove",
    "desc": "24 px round button on bg.tray, labelled \"Remove Sam Reyes\""
   }
  ]
 },
 "kanban-card": {
  "width": 392,
  "height": 288,
  "parts": [
   {
    "name": "Icon tile",
    "desc": "entity colour by type"
   },
   {
    "name": "Title",
    "desc": "a heading with a link to the item"
   },
   {
    "name": "ID",
    "desc": "short key, tabular"
   },
   {
    "name": "Meta block",
    "desc": "bg.tray, three rows at most"
   },
   {
    "name": "Activity",
    "desc": "comment and file counts"
   },
   {
    "name": "Owner",
    "desc": "avatar, 24 px"
   }
  ]
 },
 "keyboard-key": {
  "width": 174,
  "height": 144,
  "parts": [
   {
    "name": "Key",
    "desc": "24 px, 2 px lower edge"
   },
   {
    "name": "Together",
    "desc": "keys pressed at once"
   }
  ]
 },
 "legend-list": {
  "width": 532,
  "height": 192,
  "parts": [
   {
    "name": "Series dot",
    "desc": "the series colour, 10 px"
   },
   {
    "name": "Name",
    "desc": "text, so the series is never colour only"
   },
   {
    "name": "Share tag",
    "desc": "percent of the total"
   },
   {
    "name": "Value",
    "desc": "tabular, right-aligned"
   },
   {
    "name": "Change",
    "desc": "Delta, optional"
   }
  ]
 },
 "lightbox": {
  "width": 560,
  "height": 226,
  "parts": [
   {
    "name": "Picture",
    "desc": "4 by 3, opens large"
   },
   {
    "name": "Gap",
    "desc": "8 px"
   }
  ]
 },
 "line-chart": {
  "width": 680,
  "height": 352,
  "parts": [
   {
    "name": "Legend",
    "desc": "names each line"
   },
   {
    "name": "Lines",
    "desc": "2 px, read with the arrow keys"
   },
   {
    "name": "Labels",
    "desc": "eight at most"
   }
  ]
 },
 "link": {
  "width": 532,
  "height": 134,
  "parts": [
   {
    "name": "Inline",
    "desc": "text.link, always underlined in body text"
   },
   {
    "name": "Standalone",
    "desc": "text.primary, medium, with an arrow"
   },
   {
    "name": "Arrow",
    "desc": "says \"this goes somewhere\""
   },
   {
    "name": "External",
    "desc": "text.link with an external icon"
   },
   {
    "name": "External icon",
    "desc": "plus \"(opens in a new tab)\" for screen readers"
   }
  ]
 },
 "list": {
  "width": 560,
  "height": 316,
  "parts": [
   {
    "name": "Leading",
    "desc": "avatar or icon"
   },
   {
    "name": "Title",
    "desc": "the main words"
   },
   {
    "name": "Detail",
    "desc": "one quieter line"
   },
   {
    "name": "Trailing",
    "desc": "state or value"
   },
   {
    "name": "Chevron",
    "desc": "only if it goes somewhere"
   }
  ]
 },
 "memory-list": {
  "width": 580,
  "height": 368,
  "parts": [
   {
    "name": "Count",
    "desc": "how many it keeps"
   },
   {
    "name": "Memory",
    "desc": "a full sentence"
   },
   {
    "name": "Source",
    "desc": "where it came from"
   },
   {
    "name": "Edit",
    "desc": "correct it"
   },
   {
    "name": "Forget",
    "desc": "removes it everywhere"
   }
  ]
 },
 "menu": {
  "width": 362,
  "height": 464,
  "parts": [
   {
    "name": "Trigger",
    "desc": "icon button labelled with what it acts on"
   },
   {
    "name": "Search",
    "desc": "for menus longer than about eight items"
   },
   {
    "name": "Group label",
    "desc": "optional, 11 px overline"
   },
   {
    "name": "Item",
    "desc": "icon, label, shortcut or submenu chevron"
   },
   {
    "name": "Highlight",
    "desc": "tray fill under the pointer or keyboard"
   },
   {
    "name": "Separator",
    "desc": "hairline between groups"
   },
   {
    "name": "Destructive item",
    "desc": "last, in danger text, red tint on highlight"
   }
  ]
 },
 "message": {
  "width": 680,
  "height": 310,
  "parts": [
   {
    "name": "AI mark",
    "desc": "square, 28 px, decorative"
   },
   {
    "name": "Writer and time",
    "desc": "says who is speaking"
   },
   {
    "name": "Text",
    "desc": "no bubble, up to 70 characters a line"
   },
   {
    "name": "Citation",
    "desc": "right after the claim"
   },
   {
    "name": "Actions",
    "desc": "once the reply has finished"
   }
  ]
 },
 "message-actions": {
  "width": 326,
  "height": 148,
  "parts": [
   {
    "name": "Versions",
    "desc": "only when there is more than one"
   },
   {
    "name": "Copy",
    "desc": "copies the reply as text"
   },
   {
    "name": "Rating",
    "desc": "good or bad, one at a time"
   },
   {
    "name": "Try again",
    "desc": "keeps the old version"
   }
  ]
 },
 "metric-card": {
  "width": 412,
  "height": 242,
  "parts": [
   {
    "name": "Icon tile",
    "desc": "neutral outline for metrics"
   },
   {
    "name": "Title",
    "desc": "a heading that names the metric"
   },
   {
    "name": "Big number",
    "desc": "32 px, tabular figures"
   },
   {
    "name": "Delta",
    "desc": "signed change; colour says good or bad"
   },
   {
    "name": "Comparison",
    "desc": "what the change is measured against"
   }
  ]
 },
 "mobile-tab-bar": {
  "width": 472,
  "height": 434,
  "parts": [
   {
    "name": "Top bar",
    "desc": "56 px: back, page title, one action"
   },
   {
    "name": "Action",
    "desc": "the page's main action, as an icon button with a label"
   },
   {
    "name": "Tab",
    "desc": "icon over a label, 64 px bar"
   },
   {
    "name": "Current tab",
    "desc": "action.primary, heavier icon stroke"
   },
   {
    "name": "Badge",
    "desc": "count on the icon, danger.solid with a surface ring"
   }
  ]
 },
 "model-picker": {
  "width": 408,
  "height": 383,
  "parts": [
   {
    "name": "Model",
    "desc": "the one that will answer"
   },
   {
    "name": "Chevron",
    "desc": "opens the list"
   },
   {
    "name": "Option",
    "desc": "a plain name"
   },
   {
    "name": "Use",
    "desc": "what it does best"
   },
   {
    "name": "Chosen",
    "desc": "a tick"
   }
  ]
 },
 "notification-list": {
  "width": 608,
  "height": 532,
  "parts": [
   {
    "name": "Bell",
    "desc": "labelled with the unread count"
   },
   {
    "name": "Title",
    "desc": "Notifications"
   },
   {
    "name": "Mark all as read",
    "desc": "in the header, a link-style button"
   },
   {
    "name": "Tabs",
    "desc": "All and Unread with a count"
   },
   {
    "name": "Unread row",
    "desc": "info.bg tint, avatar, who did what, when"
   },
   {
    "name": "Unread dot",
    "desc": "plus the word \"Unread\" for screen readers"
   },
   {
    "name": "Read row",
    "desc": "bg.surface, same layout"
   }
  ]
 },
 "number-field": {
  "width": 332,
  "height": 196,
  "parts": [
   {
    "name": "Label",
    "desc": "always visible"
   },
   {
    "name": "Decrease",
    "desc": "40 px button, labelled \"Decrease\""
   },
   {
    "name": "Value",
    "desc": "centred, 15 px medium, tabular figures"
   },
   {
    "name": "Increase",
    "desc": "40 px button, labelled \"Increase\""
   },
   {
    "name": "Hint",
    "desc": "the allowed range, or the error"
   }
  ]
 },
 "page-header": {
  "width": 1112,
  "height": 242,
  "parts": [
   {
    "name": "Page icon",
    "desc": "the section's icon, text.secondary"
   },
   {
    "name": "Title",
    "desc": "the page's h1, 24 px medium"
   },
   {
    "name": "Secondary actions",
    "desc": "icon and secondary buttons"
   },
   {
    "name": "Primary action",
    "desc": "one per page, on the right"
   },
   {
    "name": "Filter bar",
    "desc": "date range and view switch in a second row"
   },
   {
    "name": "View switch",
    "desc": "a Segmented control"
   }
  ]
 },
 "pagination": {
  "width": 872,
  "height": 148,
  "parts": [
   {
    "name": "Count",
    "desc": "Showing N to M of total, tabular figures"
   },
   {
    "name": "Previous",
    "desc": "fixed 76 px, disabled on the first page"
   },
   {
    "name": "Current page",
    "desc": "action.ink fill, aria-current=\"page\""
   },
   {
    "name": "Gap",
    "desc": "an ellipsis where pages are skipped"
   },
   {
    "name": "Next",
    "desc": "fixed 76 px so the row never shifts"
   },
   {
    "name": "Rows per page",
    "desc": "a Select with 10, 25, 50 and 100"
   }
  ]
 },
 "password-field": {
  "width": 440,
  "height": 232,
  "parts": [
   {
    "name": "Label",
    "desc": "always visible"
   },
   {
    "name": "Password",
    "desc": "pasting is allowed"
   },
   {
    "name": "Show",
    "desc": "turns dots into text"
   },
   {
    "name": "Rule",
    "desc": "a tick once met"
   }
  ]
 },
 "pin-input": {
  "width": 400,
  "height": 213,
  "parts": [
   {
    "name": "Label",
    "desc": "which code"
   },
   {
    "name": "Boxes",
    "desc": "one field drawn as boxes"
   },
   {
    "name": "Help",
    "desc": "where it was sent"
   }
  ]
 },
 "popover": {
  "width": 392,
  "height": 262,
  "parts": [
   {
    "name": "Trigger",
    "desc": "a button with aria-expanded, here an info icon"
   },
   {
    "name": "Title",
    "desc": "14 px semibold, also the dialog's name"
   },
   {
    "name": "Text",
    "desc": "one or two sentences, 13 px"
   },
   {
    "name": "Link",
    "desc": "one link to more detail"
   },
   {
    "name": "Panel",
    "desc": "280 px, radius.xl, shadow.overlay"
   }
  ]
 },
 "pricing-card": {
  "width": 392,
  "height": 429,
  "parts": [
   {
    "name": "Plan",
    "desc": "a short name"
   },
   {
    "name": "Recommended",
    "desc": "one plan only"
   },
   {
    "name": "Price",
    "desc": "and what it is per"
   },
   {
    "name": "Action",
    "desc": "says the plan"
   },
   {
    "name": "What you get",
    "desc": "only what differs"
   }
  ]
 },
 "progress-bar": {
  "width": 432,
  "height": 144,
  "parts": [
   {
    "name": "Label",
    "desc": "what is filling up"
   },
   {
    "name": "Value text",
    "desc": "the numbers, tabular, read by screen readers"
   },
   {
    "name": "Track",
    "desc": "8 px, radius.full, sunken"
   },
   {
    "name": "Fill",
    "desc": "brand by default; warning and danger past thresholds"
   }
  ]
 },
 "prompt-input": {
  "width": 680,
  "height": 294,
  "parts": [
   {
    "name": "Attachment",
    "desc": "what goes with the prompt"
   },
   {
    "name": "Text",
    "desc": "grows with what is written"
   },
   {
    "name": "Tools",
    "desc": "attach and choose a model"
   },
   {
    "name": "Send",
    "desc": "action.ink, turns into Stop"
   },
   {
    "name": "Hint",
    "desc": "one quiet line"
   }
  ]
 },
 "prompt-suggestions": {
  "width": 680,
  "height": 285,
  "parts": [
   {
    "name": "Label",
    "desc": "what these are"
   },
   {
    "name": "Icon",
    "desc": "decorative"
   },
   {
    "name": "Prompt",
    "desc": "starts with a verb"
   },
   {
    "name": "Detail",
    "desc": "what it draws on"
   }
  ]
 },
 "radio-group": {
  "width": 532,
  "height": 302,
  "parts": [
   {
    "name": "Legend",
    "desc": "names the whole choice; the group is a fieldset"
   },
   {
    "name": "Radio",
    "desc": "18 px; checked is a 5 px action.primary ring"
   },
   {
    "name": "Label",
    "desc": "14 px, clicking it selects the option"
   },
   {
    "name": "Description",
    "desc": "optional second line, text.tertiary"
   },
   {
    "name": "Selected option",
    "desc": "one at a time"
   }
  ]
 },
 "rating": {
  "width": 340,
  "height": 180,
  "parts": [
   {
    "name": "Label",
    "desc": "what is rated"
   },
   {
    "name": "Star",
    "desc": "data.orange once chosen"
   },
   {
    "name": "Empty",
    "desc": "outline only"
   }
  ]
 },
 "reasoning": {
  "width": 600,
  "height": 206,
  "parts": [
   {
    "name": "Summary",
    "desc": "how long it thought, opens the rest"
   },
   {
    "name": "Chevron",
    "desc": "turns when open"
   },
   {
    "name": "Working",
    "desc": "14 px, text.secondary"
   }
  ]
 },
 "response-compare": {
  "width": 760,
  "height": 322,
  "parts": [
   {
    "name": "Question",
    "desc": "what to judge"
   },
   {
    "name": "Choice",
    "desc": "the whole header presses it"
   },
   {
    "name": "Facts",
    "desc": "time or cost, never the model"
   },
   {
    "name": "Reply",
    "desc": "as people would see it"
   },
   {
    "name": "Tie",
    "desc": "they are about the same"
   }
  ]
 },
 "ring-chart": {
  "width": 442,
  "height": 272,
  "parts": [
   {
    "name": "Outer ring",
    "desc": "first value, 14 px stroke, rounded ends"
   },
   {
    "name": "Inner ring",
    "desc": "optional second value"
   },
   {
    "name": "Start",
    "desc": "12 o'clock, clockwise"
   },
   {
    "name": "Values",
    "desc": "as text next to the rings"
   }
  ]
 },
 "run-trace": {
  "width": 800,
  "height": 371,
  "parts": [
   {
    "name": "Total",
    "desc": "time for the whole run"
   },
   {
    "name": "Step",
    "desc": "indented under what started it"
   },
   {
    "name": "Kind",
    "desc": "agent, model or tool"
   },
   {
    "name": "Bar",
    "desc": "when it ran on a shared axis"
   },
   {
    "name": "Time",
    "desc": "right-aligned numbers"
   }
  ]
 },
 "scroll-area": {
  "width": 440,
  "height": 300,
  "parts": [
   {
    "name": "Content",
    "desc": "anything taller than the box"
   },
   {
    "name": "Edge",
    "desc": "shows there is more"
   }
  ]
 },
 "search-field": {
  "width": 440,
  "height": 183,
  "parts": [
   {
    "name": "Icon",
    "desc": "first, decorative"
   },
   {
    "name": "Text",
    "desc": "what to find"
   },
   {
    "name": "Clear",
    "desc": "only with text"
   },
   {
    "name": "Count",
    "desc": "announced"
   }
  ]
 },
 "segmented-control": {
  "width": 392,
  "height": 164,
  "parts": [
   {
    "name": "Track",
    "desc": "sunken fill, 3 px inset, radius.lg"
   },
   {
    "name": "Selected segment",
    "desc": "surface fill and raised shadow"
   },
   {
    "name": "Option",
    "desc": "13 px medium; two to four options"
   }
  ]
 },
 "select": {
  "width": 392,
  "height": 342,
  "parts": [
   {
    "name": "Label",
    "desc": "names the field; always visible"
   },
   {
    "name": "Trigger",
    "desc": "40 px, shows the current value"
   },
   {
    "name": "Chevron",
    "desc": "rotates while open"
   },
   {
    "name": "Listbox",
    "desc": "overlay shadow, 12 px radius, 4 px inset"
   },
   {
    "name": "Option",
    "desc": "36 px, highlighted with the tray fill"
   },
   {
    "name": "Selected mark",
    "desc": "blue check, value in medium weight"
   }
  ]
 },
 "selection-card": {
  "width": 352,
  "height": 230,
  "parts": [
   {
    "name": "Card",
    "desc": "the whole card is the label; selected gets a 2 px action.primary edge and info.bg fill"
   },
   {
    "name": "Title",
    "desc": "15 px medium"
   },
   {
    "name": "Radio",
    "desc": "a native radio, top right"
   },
   {
    "name": "Description",
    "desc": "what the choice means"
   },
   {
    "name": "Price",
    "desc": "optional, tabular figures"
   }
  ]
 },
 "settings-list": {
  "width": 640,
  "height": 354,
  "parts": [
   {
    "name": "Title",
    "desc": "what is being set"
   },
   {
    "name": "Setting",
    "desc": "name and reason"
   },
   {
    "name": "Control",
    "desc": "saves at once"
   },
   {
    "name": "Danger",
    "desc": "last, danger.fg"
   }
  ]
 },
 "sheet": {
  "width": 512,
  "height": 582,
  "parts": [
   {
    "name": "Cancel",
    "desc": "closes without saving"
   },
   {
    "name": "Title",
    "desc": "names the sheet; also its accessible name"
   },
   {
    "name": "Done",
    "desc": "the one primary action stays in the header"
   },
   {
    "name": "Group",
    "desc": "one sunken group per choice: bg.tray, border.subtle, 14 px radius"
   },
   {
    "name": "Group label",
    "desc": "13 px medium, text.secondary"
   },
   {
    "name": "Panel",
    "desc": "440 px, radius.3xl (20), shadow.sheet, centred on the screen"
   }
  ]
 },
 "sidebar": {
  "width": 376,
  "height": 712,
  "parts": [
   {
    "name": "Workspace switcher",
    "desc": "name, type and a collapse button"
   },
   {
    "name": "Search",
    "desc": "bg.sunken, \"/\" focuses it"
   },
   {
    "name": "Active item",
    "desc": "lifts into bg.surface with shadow.raised"
   },
   {
    "name": "Badge",
    "desc": "Badge for new things"
   },
   {
    "name": "Section header",
    "desc": "collapsible, 12 px text.tertiary"
   },
   {
    "name": "Count",
    "desc": "outlined count for totals"
   },
   {
    "name": "Setup card",
    "desc": "one card, only while setup is unfinished"
   },
   {
    "name": "User row",
    "desc": "avatar, name, plan and an account menu"
   }
  ]
 },
 "sign-in-form": {
  "width": 504,
  "height": 596,
  "parts": [
   {
    "name": "Title",
    "desc": "and one line"
   },
   {
    "name": "Provider",
    "desc": "first when there is one"
   },
   {
    "name": "Or",
    "desc": "splits the two ways"
   },
   {
    "name": "Email",
    "desc": "kept after an error"
   },
   {
    "name": "Password",
    "desc": "can be shown"
   },
   {
    "name": "Forgot",
    "desc": "right beside it"
   },
   {
    "name": "Sign in",
    "desc": "full width"
   }
  ]
 },
 "skeleton": {
  "width": 432,
  "height": 226,
  "parts": [
   {
    "name": "Circle",
    "desc": "stands in for an avatar or icon"
   },
   {
    "name": "Text line",
    "desc": "10 px bars at the widths of real text"
   },
   {
    "name": "Block",
    "desc": "stands in for media or a card, same radius as the real thing"
   }
  ]
 },
 "slider": {
  "width": 432,
  "height": 226,
  "parts": [
   {
    "name": "Label",
    "desc": "names the value"
   },
   {
    "name": "Value",
    "desc": "always visible next to the label, tabular figures"
   },
   {
    "name": "Track",
    "desc": "4 px, border.default"
   },
   {
    "name": "Fill",
    "desc": "action.primary between the ends"
   },
   {
    "name": "Bubble",
    "desc": "shows the exact value while dragging or focused"
   },
   {
    "name": "Scale",
    "desc": "optional ends of the range"
   }
  ]
 },
 "sparkline": {
  "width": 216,
  "height": 148,
  "parts": [
   {
    "name": "Line",
    "desc": "96 by 28 px, dot at the latest"
   }
  ]
 },
 "spinner": {
  "width": 312,
  "height": 152,
  "parts": [
   {
    "name": "Track",
    "desc": "border.default ring, 16, 24 or 32 px"
   },
   {
    "name": "Arc",
    "desc": "brand quarter, turns once every 900 ms"
   },
   {
    "name": "Label",
    "desc": "visible or for screen readers only"
   }
  ]
 },
 "split-button": {
  "width": 308,
  "height": 156,
  "parts": [
   {
    "name": "Pill",
    "desc": "action.ink, radius.full, floating shadow, 44 px"
   },
   {
    "name": "Icon",
    "desc": "optional, says what the main action does"
   },
   {
    "name": "Main action",
    "desc": "the one thing people came to do"
   },
   {
    "name": "Divider",
    "desc": "hairline, inset 10 px top and bottom"
   },
   {
    "name": "Menu button",
    "desc": "labelled \"More post actions\"; opens a Menu above the pill"
   }
  ]
 },
 "split-view": {
  "width": 902,
  "height": 340,
  "parts": [
   {
    "name": "Start",
    "desc": "the list"
   },
   {
    "name": "Divider",
    "desc": "drag or use the arrow keys"
   },
   {
    "name": "End",
    "desc": "the detail"
   }
  ]
 },
 "stacked-bar-chart": {
  "width": 552,
  "height": 318,
  "parts": [
   {
    "name": "Series 1",
    "desc": "color.data.blue, bottom"
   },
   {
    "name": "Series 2",
    "desc": "color.data.teal, on top, 2 px gap"
   },
   {
    "name": "Selected column",
    "desc": "bg.tray tint behind the day"
   },
   {
    "name": "Legend",
    "desc": "series names as text"
   },
   {
    "name": "Day label",
    "desc": "medium when selected"
   }
  ]
 },
 "status-chip": {
  "width": 332,
  "height": 156,
  "parts": [
   {
    "name": "Container",
    "desc": "28 px md, 24 px sm, 20 px xs; outline, solid or soft"
   },
   {
    "name": "Status glyph",
    "desc": "shape and colour together, never colour alone"
   },
   {
    "name": "Label",
    "desc": "one or two words, the status in plain language"
   }
  ]
 },
 "stepper": {
  "width": 586,
  "height": 188,
  "parts": [
   {
    "name": "Done step",
    "desc": "action.primary disc with a check; clickable"
   },
   {
    "name": "Current step",
    "desc": "outlined disc with an action.selectedBg halo, aria-current=\"step\""
   },
   {
    "name": "Connector",
    "desc": "action.primary behind you, border.default ahead"
   },
   {
    "name": "Step name",
    "desc": "14 px medium; upcoming in text.tertiary"
   },
   {
    "name": "Status",
    "desc": "Done, In progress or Not started, in words"
   }
  ]
 },
 "suggestion-chip": {
  "width": 312,
  "height": 144,
  "parts": [
   {
    "name": "Container",
    "desc": "info.bg fill, info.border hairline, radius.full, 32 px"
   },
   {
    "name": "Sparkle",
    "desc": "marks a suggested action, action.primary"
   },
   {
    "name": "Label",
    "desc": "a verb and its object, 13 px medium, at most about four words"
   }
  ]
 },
 "switch": {
  "width": 432,
  "height": 151,
  "parts": [
   {
    "name": "Label",
    "desc": "names the setting, not the action"
   },
   {
    "name": "Description",
    "desc": "what turning it on does"
   },
   {
    "name": "Track",
    "desc": "36 × 20, brand when on"
   },
   {
    "name": "Thumb",
    "desc": "16 px, slides with motion.fast"
   }
  ]
 },
 "tabs": {
  "width": 452,
  "height": 193,
  "parts": [
   {
    "name": "Tab list",
    "desc": "hairline rule under the row, 24 px apart"
   },
   {
    "name": "Selected tab",
    "desc": "medium weight, 2 px brand underline, optional count"
   },
   {
    "name": "Tab",
    "desc": "44 px tall, 14 px regular"
   },
   {
    "name": "Panel",
    "desc": "the view the selected tab shows"
   }
  ]
 },
 "tag-input": {
  "width": 500,
  "height": 209,
  "parts": [
   {
    "name": "Label",
    "desc": "what the tags are"
   },
   {
    "name": "Tag",
    "desc": "one short value"
   },
   {
    "name": "Remove",
    "desc": "names the tag"
   },
   {
    "name": "Text",
    "desc": "Enter or comma adds"
   },
   {
    "name": "Help",
    "desc": "and the limit"
   }
  ]
 },
 "terminal": {
  "width": 680,
  "height": 290,
  "parts": [
   {
    "name": "Folder",
    "desc": "where it ran"
   },
   {
    "name": "Result",
    "desc": "in words, with the exit code"
   },
   {
    "name": "Copy",
    "desc": "copies the command"
   },
   {
    "name": "Command",
    "desc": "darker than its output"
   }
  ]
 },
 "text-field": {
  "width": 412,
  "height": 197,
  "parts": [
   {
    "name": "Label",
    "desc": "13 px medium, always visible"
   },
   {
    "name": "Field",
    "desc": "40 px, radius.md, hairline border"
   },
   {
    "name": "Leading slot",
    "desc": "an icon or prefix such as $"
   },
   {
    "name": "Value",
    "desc": "14 px regular"
   },
   {
    "name": "Description",
    "desc": "12 px, swapped for the error when invalid"
   }
  ]
 },
 "textarea": {
  "width": 412,
  "height": 253,
  "parts": [
   {
    "name": "Label",
    "desc": "13 px medium"
   },
   {
    "name": "Area",
    "desc": "at least three lines, resizes vertically"
   },
   {
    "name": "Description",
    "desc": "or the error, below the area"
   },
   {
    "name": "Counter",
    "desc": "tabular; turns red past the limit"
   }
  ]
 },
 "theme-picker": {
  "width": 552,
  "height": 222,
  "parts": [
   {
    "name": "Legend",
    "desc": "names the choice"
   },
   {
    "name": "Selected orb",
    "desc": "ring of 2 px surface then 2 px action.primary"
   },
   {
    "name": "Name",
    "desc": "every orb has its name in text"
   },
   {
    "name": "Orb",
    "desc": "48 px, radial gradient with a soft inner shade"
   }
  ]
 },
 "thinking-indicator": {
  "width": 436,
  "height": 164,
  "parts": [
   {
    "name": "Step",
    "desc": "what it is doing now"
   },
   {
    "name": "Time",
    "desc": "after about five seconds"
   },
   {
    "name": "Detail",
    "desc": "the file or page in hand"
   }
  ]
 },
 "tick-progress": {
  "width": 332,
  "height": 196,
  "parts": [
   {
    "name": "Label",
    "desc": "what is being counted"
   },
   {
    "name": "Count",
    "desc": "value / total, tabular"
   },
   {
    "name": "Change",
    "desc": "optional Delta"
   },
   {
    "name": "Ticks",
    "desc": "4 px wide, 3 px gaps; filled then empty"
   }
  ]
 },
 "time-picker": {
  "width": 360,
  "height": 414,
  "parts": [
   {
    "name": "Label",
    "desc": "always visible"
   },
   {
    "name": "Time",
    "desc": "24 or 12 hour"
   },
   {
    "name": "Icon",
    "desc": "opens the list"
   },
   {
    "name": "Time in the list",
    "desc": "every 30 minutes unless you set it"
   },
   {
    "name": "Chosen",
    "desc": "scrolled into view"
   }
  ]
 },
 "timeline": {
  "width": 560,
  "height": 275,
  "parts": [
   {
    "name": "Mark",
    "desc": "24 px, or a dot"
   },
   {
    "name": "Event",
    "desc": "what happened"
   },
   {
    "name": "Time",
    "desc": "as text"
   },
   {
    "name": "Detail",
    "desc": "only if it helps"
   }
  ]
 },
 "toast": {
  "width": 492,
  "height": 160,
  "parts": [
   {
    "name": "Container",
    "desc": "bg.inverse, 12 px radius, floating shadow"
   },
   {
    "name": "Icon",
    "desc": "optional: success, error, info or progress"
   },
   {
    "name": "Message",
    "desc": "what happened, in past tense, one line"
   },
   {
    "name": "Action",
    "desc": "one, optional; keeps the toast until dismissed"
   },
   {
    "name": "Dismiss",
    "desc": "labelled; always present on toasts with an action"
   }
  ]
 },
 "toggle-button": {
  "width": 230,
  "height": 156,
  "parts": [
   {
    "name": "Icon",
    "desc": "18 px, decorative"
   },
   {
    "name": "Label",
    "desc": "the same on and off"
   }
  ]
 },
 "tool-call": {
  "width": 640,
  "height": 366,
  "parts": [
   {
    "name": "Icon",
    "desc": "the service or a tool"
   },
   {
    "name": "Sentence",
    "desc": "what happened"
   },
   {
    "name": "Tool",
    "desc": "its real name"
   },
   {
    "name": "Time",
    "desc": "how long it took"
   },
   {
    "name": "State",
    "desc": "done, running or failed"
   },
   {
    "name": "Sent and returned",
    "desc": "with private data hidden"
   }
  ]
 },
 "toolbar": {
  "width": 378,
  "height": 166,
  "parts": [
   {
    "name": "On",
    "desc": "action.selected"
   },
   {
    "name": "Tool",
    "desc": "28 or 36 px"
   },
   {
    "name": "Separator",
    "desc": "between groups"
   },
   {
    "name": "Action",
    "desc": "opens something"
   }
  ]
 },
 "tooltip": {
  "width": 312,
  "height": 184,
  "parts": [
   {
    "name": "Label",
    "desc": "one line, 12 px medium, plain text only"
   },
   {
    "name": "Shortcut",
    "desc": "optional, quieter, after the label"
   },
   {
    "name": "Arrow",
    "desc": "points at the trigger"
   },
   {
    "name": "Trigger",
    "desc": "usually an Icon button; the tooltip repeats its name"
   }
  ]
 },
 "top-bar": {
  "width": 902,
  "height": 180,
  "parts": [
   {
    "name": "Brand",
    "desc": "links home"
   },
   {
    "name": "Current page",
    "desc": "darker, medium"
   },
   {
    "name": "Link",
    "desc": "three to six"
   },
   {
    "name": "Action",
    "desc": "stays on phones"
   }
  ]
 },
 "tour": {
  "width": 440,
  "height": 271,
  "parts": [
   {
    "name": "Title",
    "desc": "the one thing to know"
   },
   {
    "name": "Close",
    "desc": "leaves the tour"
   },
   {
    "name": "Text",
    "desc": "one or two sentences"
   },
   {
    "name": "Count",
    "desc": "how far along"
   },
   {
    "name": "Next",
    "desc": "Done at the end"
   }
  ]
 },
 "transfer-list": {
  "width": 640,
  "height": 277,
  "parts": [
   {
    "name": "List",
    "desc": "names the side"
   },
   {
    "name": "Count",
    "desc": "announced"
   },
   {
    "name": "Item",
    "desc": "tick to move"
   },
   {
    "name": "Move",
    "desc": "across, or up and down on phones"
   }
  ]
 },
 "tree-view": {
  "width": 400,
  "height": 344,
  "parts": [
   {
    "name": "Chevron",
    "desc": "opens the folder"
   },
   {
    "name": "Icon",
    "desc": "folder or file"
   },
   {
    "name": "Selected",
    "desc": "action.selected"
   },
   {
    "name": "Child",
    "desc": "20 px a level"
   }
  ]
 },
 "usage-card": {
  "width": 560,
  "height": 367,
  "parts": [
   {
    "name": "Plan",
    "desc": "and when it resets"
   },
   {
    "name": "Cost",
    "desc": "the largest text"
   },
   {
    "name": "Limit",
    "desc": "used of the total"
   },
   {
    "name": "Bar",
    "desc": "orange from 80%"
   },
   {
    "name": "Warning",
    "desc": "in words"
   },
   {
    "name": "Action",
    "desc": "upgrade or set a limit"
   }
  ]
 },
 "voice-input": {
  "width": 460,
  "height": 156,
  "parts": [
   {
    "name": "Cancel",
    "desc": "throws the recording away"
   },
   {
    "name": "Sound bars",
    "desc": "follow the voice"
   },
   {
    "name": "Time",
    "desc": "or the current step"
   },
   {
    "name": "Use",
    "desc": "puts the words in the prompt"
   }
  ]
 },
 "widget-card": {
  "width": 412,
  "height": 412,
  "parts": [
   {
    "name": "Label",
    "desc": "the heading, top left"
   },
   {
    "name": "Meta",
    "desc": "optional scope, top right: region, period"
   },
   {
    "name": "Answer",
    "desc": "the one idea, anchored to the bottom"
   },
   {
    "name": "Support",
    "desc": "one delta, chart or line of context"
   }
  ]
 }
}

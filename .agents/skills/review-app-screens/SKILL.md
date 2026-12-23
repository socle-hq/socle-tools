---
name: review-app-screens
description: Check how a desktop app looks and works in every window size, state, theme and language before showing it or opening a pull request. Use it after any visible change (screen, dialog, menu, text, style), when a screen is created, when a language is added, and when the maintainer asks for a review of the screens.
---

# Checking a desktop app on every screen

The maintainer should never be the one who finds a cut word or a state nobody opened. Look before you show.

It works for any desktop app. What belongs to one project (window sizes, screens, languages, themes, how to open the app and reach each state) is in its `AGENTS.md`, and it wins. The wording is not judged here: use the `write-content` and `translate-content` skills if the project has them.

## 1. Know what to check

- **What changed**, and everything that uses the same component, style or text: a change made for one screen often reaches others.
- **Which screens, states, languages and themes exist.** List them from the code, not from memory.
- **Full review or change?** After a change: the parts it touched, closely, then the whole screen once. For a new screen, a new language or a full review: everything.

## 2. The window sizes

| Window | What usually breaks |
|---|---|
| Smallest allowed | content that no longer fits, buttons pushed out of view, two columns squeezed |
| Size at opening | what is seen without scrolling, balance of the screen |
| Large, about 1600 × 1000 | gaps between two layouts |
| Full screen, 1920 × 1080 and 2560 × 1440 | lines too long, content lost in the middle, blurred images |

Read the first two in the app's window settings each time: they may have changed. Check also just under and just over each width where the layout changes, and one size with the system's text or display at 150 %.

## 3. The states

A screen is not one picture. Open each state it can have:

- **empty**, the first time;
- **files dropped or chosen**: one, several, a long list that scrolls, a file it refuses;
- **working**: just started, halfway, several jobs at once;
- **finished**, **failed**, **cancelled**, and partly finished;
- **long content**: a very long file name with no space, a long folder path, a name in another alphabet, large numbers;
- **slow or missing**: loading, no connection, a file that has been moved.

For each one: is it clear what happened and what to do next, does anything jump when the state changes, can the user go back?

## 4. Two ways to look

- **In a browser with sample data**, if the interface can run there: quick, for sizes, themes, languages and states.
- **In the real app**: real files, real drag and drop, the system's own dialogs, shortcuts, window resizing, the title bar.

The first never replaces the second. The system draws the app with its own web engine and fonts, so the same screen can differ between Windows, Mac and Linux: say which ones were opened.

If the project has a script that measures the screens, run it first. Without one, measure what looks doubtful: compare the width of a text with the room it has. A measure does not say whether something is ugly or unclear, so look at the pictures too.

## 5. Look closely

Take a picture of each case, crop the parts that changed and look at them large. Put languages and themes side by side: differences are seen at once.

- **Edges and alignment:** even margins, nothing stuck to an edge, icons in line with their text.
- **Order of importance:** what matters most is seen first. The screen title is the largest, titles of the same level have the same size, and a title is larger than what it introduces. One main button per screen.
- **Long names:** cut with "…" in a place that still lets the user recognise the file, and the full name can be read.
- **Longest language:** buttons, menus, labels, field hints and dialogs hold in it. Then the shortest.
- **Both themes:** no text, border, icon or picture that disappears; enough contrast.
- **Sidebar open and closed:** the content uses the space, and the icons alone are understood.

## 6. Give every text its room

A text is badly placed when it is squeezed on several short lines beside empty space, cut although there is room, broken in the middle of an idea, left with one word alone on the last line of a title or button, or so close to its neighbour that they seem to be one.

Correct in this order, and stop as soon as it looks right:

1. **Give it the space:** widen the text or its column, or change the layout at that size.
2. **Adapt the size of the letters**, for all the texts of the same kind.
3. **Shorten the wording**, with the `write-content` skill.

Keep a paragraph under about 75 characters a line. Free space is not a fault in itself: fill it only when the text needs it.

## 7. Use it, do not only look

- **Dialogs and menus:** open each one, at the smallest size too. It fits, closes with Escape, and the focus goes back where it was.
- **Mouse:** press each button and link: right place, visible reaction, hover and pressed states.
- **Keyboard:** go through the screen with Tab: visible focus, logical order, nothing out of reach. Try each shortcut; the one shown is the one of that system and that keyboard.
- **Drag and drop:** the drop area reacts when files arrive and comes back when they leave; dropping in the wrong place does nothing harmful.
- **Scrolling:** long lists scroll inside their area, and the main button stays reachable.
- **Resizing:** slowly make the window smaller and larger, with a list and a dialog open.
- **Reduced motion:** nothing is missing or stays hidden.

## 8. Correct, then check again

Correct the cause, not the one size where it was seen: the same problem is often in other languages and states. Then look again at what the correction touched, since it often moves something else.

## 9. Report

Say in a few lines:

- what was checked: screens, states, sizes, themes, languages, and whether in a browser or in the real app, on which system;
- what was found and corrected;
- what remains, with a picture and a proposal;
- what was **not** checked. Never say "everything is checked" for a part you did not open.

When the maintainer finds a problem that this list missed, correct it everywhere, and propose a line to add here if it can happen in any app.

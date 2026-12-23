---
name: translate
description: Write, change or review any text of a Socle project that exists in several languages (website, app, changelog). Use it whenever a visible text is added or changed, in English too, when a language is added, or when a translation is checked.
---

# Translating for Socle

The result must read as if a professional had written it in that language, never as a translation.
The same file is used in every Socle repository: change it in one, copy it to the others.

## 1. Fix the English first

English is the reference for the meaning. An unclear source gives six unclear texts, so read it as someone who has never heard of Socle:

- **Who or what?** Every "it", "they" and "the" must point to one thing only. "It only removes the mark" became "This line only removes the mark". "The website's server" sounds like one known site, so it became "A website's server".
- **Is it true as written?** "Most websites send your files to their servers" is false, most websites do not. "Most online tools" is true.
- **Would my neighbour know this word?** "The app isn't signed yet" became "The app doesn't have an Apple or Microsoft certificate yet".
- **Does it work alone?** A title or a label is often read without the text around it. "A video for a message" became "A video that's easy to send".

If the English is unclear, correct it, then every language.

## 2. Write each language

1. Know where the text appears (button, title, label under an icon, sentence) and how much room it has.
2. Put the English aside and write what a native speaker would say in that place. The order, the number of words and the image can change; the meaning cannot.
3. Use the project's own words (section 4), the same word for the same thing everywhere.
4. Copy the names of system menus and buttons from the system (section 5).
5. Do every language in the same change.

## 3. Reread, without the English

Read each sentence alone, aloud, and ask:

- Would a native speaker say it like this? If it sounds translated, write it again.
- Can it mean something else, or nothing? "Un projet Socle" can be read as "a base project", because "socle" is a common French word: "Un projet de Socle".
- Does each pronoun point to one thing? "Lancez la ligne, puis ouvrez-la" opens the line or the app? "Rouvrez l'app".
- Is the form of address the same everywhere (section 4)?

Then read all the languages side by side: same meaning, same facts, same promise, nothing added.

## 4. Words and form of address

| | Address | Variety | Queue | Tools | Settings | Levels |
|---|---|---|---|---|---|---|
| French | vous | international | File d'attente | Outils | Paramètres | Léger, Recommandé, Fort |
| German | Sie | standard | Warteschlange | Werkzeuge | Einstellungen | Leicht, Empfohlen, Stark |
| Spanish | tú | neutral: "video", "equipo", never "vídeo", "ordenador" | Cola | Herramientas | Ajustes | Ligero, Recomendado, Fuerte |
| Portuguese | você | Brazil | Fila | Ferramentas | Configurações | Leve, Recomendado, Forte |
| Indonesian | Anda | standard | Antrean | Alat | Pengaturan | Ringan, Disarankan, Kuat |

- The app is the reference for every other word: `locales/<lang>/main.ftl` in socle-tools. Look there before choosing a word. If the app's word is wrong, say so to the maintainer: it changes in the app first.
- "Socle" and "Socle Tools" are never translated. File names and formats stay as they are.
- Each language keeps its own marks: « … » with non-breaking spaces and a space before : ; ? ! in French, „…“ in German, "¿…?" and "¡…!" in Spanish, decimal comma in all five, "Mo" for MB in French.

## 5. Names of menus, buttons, folders and keys

Never translate them by hand: people look for the exact words on their screen.

- **macOS:** the page of support.apple.com in that language. French: "menu Apple", not "menu Pomme".
- **Linux:** the translations of GNOME Files, `po/<lang>.po` in GNOME/nautilus.
- **Windows:** Microsoft's help pages are often machine-translated. Compare with guides that show the real window.
- **Keys:** "Strg" in German, not "Ctrl".

If a name cannot be checked, tell the maintainer which one. Do not guess in silence.

## 6. Files

- **App (`main.ftl`, Fluent):** keep every key and every `{ $variable }` exactly. Do not build a sentence from pieces. Keep the plural branches the file already has; the noun itself does not change in Indonesian.
- **Changelog:** same versions and same parts as the root `CHANGELOG.md`, with the headings already used in that language.
- **Website (`src/i18n.ts`, `src/tools.ts`):** tool names are copied from the app. Check the page descriptions, share texts and texts for screen readers too: they are not visible on the page and are easy to forget.

## 7. Look at it on screen

Open every language where the text appears, on phone, tablet and desktop, menus and tabs open:

- nothing cut or overflowing, no word alone on the last line of a title or label;
- a title takes about the same number of lines in every language. If one is longer, find a shorter natural wording before changing the style.

## 8. Report

Give the maintainer the texts that changed, what each one means when it is not in a language they read, and the names that could not be checked. Say that a text was reviewed by a native speaker only if it was.

---
name: translate-content
description: Put a text of a site or an app into its other languages, or check a translation, for any project. Use it whenever a text that exists in several languages is added or changed, when a language is added, and when translations are reviewed. The base text is written first with the write-content skill.
---

# Translating so that nobody notices

The result must read as if a professional had written it in that language, never as a translation.

This skill is steps 3 and 4 of the process described in the `write-content` skill: write, review, translate, review each language. When the maintainer asks to review texts that exist, read every language, give one list and wait for an answer before changing anything.

It works for any project. What belongs to one project is in its **word list**, a file named in its `AGENTS.md`: base language, other languages, "tu" or "vous", chosen words, names never translated, where the texts are. Read it first. If there is none, propose one with the model in section 9.

## 1. Start from a good base text

The base language gives the meaning, not the wording. An unclear base gives an unclear text in every language, so first write or review it with the `write-content` skill. If you find a problem in it while translating, correct the base, then every language.

## 2. Write each language

1. Know where the text appears (section, paragraph, title, button, label under an icon) and how much room it has.
2. Put the base text aside and write what a native speaker would say in that place. The order, the number of words and the image can change; the meaning cannot.
3. Use the words of the word list, the same word for the same thing everywhere.
4. Copy names people look for on a screen, on a sign or on a document from their source (section 5).
5. Do every language in the same change.

## 3. Review each language, without the base text

Read each language as if it were the only one, with the two reviews of the `write-content` skill (each text alone, then the whole page). A sentence that sounds translated is written again, even if it is correct. When you find a fault in one language, look for the same fault in all the others at once.

Then read all the languages side by side: same meaning, same facts, same promise, nothing added.

## 4. What changes with the language

- **Form of address:** choose one for each language ("tu" or "vous", "du" or "Sie", "tú" or "usted") and keep it on every page.
- **Region:** Spanish of Spain or Latin America, Portuguese of Portugal or Brazil, English of Britain or the United States. Choose words that suit the readers and do not mix.
- **Marks:** « … » with non-breaking spaces and a space before : ; ? ! in French, „…“ in German, "¿…?" and "¡…!" in Spanish.
- **Numbers, dates, prices, units:** written as in that country. 1.5 is 1,5 in French or German; MB is Mo in French.
- **Words with two meanings:** look for the second meaning in each language, not only in the base. A clear word in one language can be unclear in another.
- **Plurals and word forms:** never build a sentence from pieces; the order and the endings differ.

## 5. Names that already exist

Never translate by hand a name people will look for exactly as it is written.

- **Menus, buttons, folders and keys of a system or of another app:** its official help in that language. macOS: support.apple.com. Linux: the translations of GNOME (`po/<lang>.po`). Windows: Microsoft's help pages are often machine-translated, so compare with guides that show the real window. "Ctrl" is "Strg" on a German keyboard.
- **Official names** (an administration, a diploma, a law, a place): the official site in that language. If the name has no official translation, keep it and explain it in a few words.
- **Brand and product names:** never translated.

If a name cannot be checked, tell the maintainer which one. Do not guess in silence.

## 6. Texts that are easy to forget

Page titles and descriptions for search engines, share texts, texts for screen readers, form errors, empty states, emails sent by the site, the text shown to a visitor whose language is another one. Keep every key and every variable (`{name}`) exactly.

## 7. Look at it on screen

Open every language where the text appears, on phone, tablet and desktop, menus and tabs open:

- nothing cut or overflowing, no word alone on the last line of a title or label, no word cut at its hyphen;
- a title takes about the same number of lines in every language. If one is longer, first give it the space there is, then look for a shorter natural wording. Never make a sentence odd to save a line.

## 8. Report

For each text, show the maintainer: the text, the problem, the correction, and what the text said and will say **in the language they speak with you**, so that they can judge a language they do not read. Name what could not be checked. Say that a text was reviewed by a native speaker only if it was.

## 9. Model of a word list

```markdown
# Words of <project>

Base language: <language>. Other languages: <list>.
Never translated: <brand and product names>.

| | <language 1> | <language 2> |
|---|---|---|
| Form of address | | |
| Region | | |
| <important word of the project> | | |

Where the texts are: <files>.
Where to look for a word that is not here: <source>.

## Corrections made in this project

| Before | Problem | After |
|---|---|---|
```

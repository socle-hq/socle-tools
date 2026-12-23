---
name: write-content
description: Write or review all the content of a site or an app, in any language, even when the project has only one. Covers whole pages and sections (what each one says and in which order), paragraphs, articles, titles, buttons, labels, error messages, help and share texts. Use it when a page or a section is created or redesigned, before its first text is written, and whenever a text is changed.
---

# Writing text people understand at once

The reader must understand each text the first time, without help, and find nothing odd in it. The maintainer should not have to correct wording afterwards: the review below is part of writing, not an extra step.

It covers everything people read: a whole page, one section, a paragraph, a button. It works in any language and for any kind of site: a shop, a restaurant, an association, a portfolio, an event, a product, with or without an app behind it. Rules of one project (tone, "tu" or "vous", chosen words) are in its `AGENTS.md` and in the word list it names, and they win. Nothing about one project is written in this file. If the text exists in several languages, write the base language with this skill, then use the `translate-content` skill.

## The process

1. **Write** the text in the base language (sections 1 to 3).
2. **Review** it and correct it at once (sections 4 and 5).
3. **Translate**, only if the project has other languages and once the base text is good: a mistake left in it is copied into every language. Use the `translate-content` skill.
4. **Review each language**, also with `translate-content`. If a sentence is hard to translate because the base is unclear, correct the base, then every language.

Which steps, depending on the request:

- **A text is new or changed:** all the steps, then show the result.
- **The maintainer asks to review texts that exist:** review the base language and every other language before answering. Give one list (current text, problem, proposed text, and what both mean in the language the maintainer speaks with you) and wait for an answer before changing anything. Say which languages and pages were read, and which were not.
- **The site has one language:** steps 1 and 2 only.

## 1. Before writing

Know these four things. Look for them in the project first; ask only if a wrong guess would change the text.

- **Who reads it**, and what they already know.
- **Where it appears:** section, paragraph, title, button, label under an icon, sentence, error. How much room there is, and what is next to it.
- **What the reader must understand or do.** One main thing per section, one per text.
- **What is true.** Take facts from what the project gives you: the maintainer's words, their documents, the current site, the product itself if there is one. If a fact is missing, ask. Never invent a figure, a price, a date, a quote, a service or a promise.

## 2. Build the page and its sections

Decide what the page says before the layout. Words made to fill a finished design are where empty sentences come from.

- List the questions the reader has, in the order they come up: what is it, is it for me, how does it work, can I trust it, what do I do now. They change with the site: for a restaurant, what do you serve, how much, where, when are you open. Keep only those this page must answer.
- **One section answers one question.** If you cannot say in one sentence what the reader knows after it, remove it or merge it. No section exists because sites usually have one.
- **The title gives the answer**, not the subject: "Free, with nothing to sign up for" says more than "Pricing".
- The text under the title adds something the title did not say: how, for whom, an example, a limit. If it only says the title again, leave it out.
- Use real content from the project: what it offers, a true example, a true number, a real name or place. If something is missing, ask for it or leave the place out. No filler text and no invented example shown as real.
- Cards or list items side by side are of the same kind, written in the same form, about the same length. Two real points are better than three with one made up.
- A longer text starts with what matters most. One idea per paragraph, and each paragraph follows from the one before.
- Length follows need: a short section may stay short next to a long one.

## 3. Write

- **Use the expression people really use.** A sentence can be correct and still be one nobody says. Think of how a person would say it to a friend in that language, then write that.
- Short sentences, one idea each. Say what is offered or what happens, not how the reader should feel.
- Everyday words. A technical word stays only if the readers use it themselves; otherwise say what it means for them.
- Write in the language directly. Do not think in English and convert: it leaves odd sentences even in a site with one language.
- Say the thing directly. Do not announce it first ("Here is what you need to know", "The good news?").
- Do not answer an objection nobody has made.
- Say how sure you are once: "may" is enough, "could potentially" is too much.
- Say who does the action when it matters: "We charged you twice", not "An error occurred".
- Vary how sentences begin and how long they are. Several in a row built the same way sound like a machine.
- A button says what happens when it is pressed. An error says what happened and what to do next.
- Leave out what the reader already knows or can work out alone.
- No advert words (powerful, seamless, effortless, discover, unlock, elevate, revolutionary, and their equivalents in every language).
- No machine habits: three items for rhythm, "not just X, but Y", rhetorical questions, dashes for effect, a last sentence that repeats the others.

## 4. Review every text alone

Take each text out of the page, from the paragraph to the smallest label, and read it as someone who has never heard of the project. Ask:

1. **Would someone say this?** Read it aloud. If you would not say it, write it again.
2. **Who or what?** "It", "they", "the", "this" must point to one thing only, already named or shown on the page.
3. **Can it mean something else?** Look for the second meaning on purpose, project names that are common words included.
4. **Is it true exactly as written?** Watch "all", "most", "never", "nothing". A title or a step is true in every case; what is true only sometimes goes under it, as an example.
5. **Would a neighbour know every word?**
6. **Does it say something?** If removing it loses nothing, remove it.

If one answer is wrong, rewrite the text, then ask all six again. Leave alone what already works: changing a good sentence only to change it makes it worse. After a correction, compare with the text before: same meaning, same facts, same limits. Quotes and names are never touched.

## 5. Review the whole page

- The same thing has the same name everywhere, and one name is used for one thing.
- The reader is addressed in the same way from start to end.
- Read only the titles, in order: they tell the story of the page.
- Cover each section in turn: if nothing is missed, it should not be there.
- No sentence says again what another one said.
- Texts that are not visible count too: page description, share text, texts for screen readers.
- On screen, on phone and desktop: nothing cut, no word alone on the last line of a title or label. The `review-screens` skill, if the project has it, says how to correct it.

## 6. When in doubt

Do not let a weak sentence through in silence. Show the maintainer the text, say in a few words what bothers you, and give two wordings with the one you recommend.

When handing over a page, list the texts that are new or changed, so they can be read in one go.

## 7. Mistakes to learn from

Each of these looked fine when it was written. Learn the kind of mistake, not the sentence.

| Before | Problem | After |
|---|---|---|
| Someone else's server | Whose? Reads oddly as a label | A website's server |
| Visit the clinic | "The" makes it one the reader should know | Visit our clinic in Lyon |
| Most shops close on Sunday | Is it true? Nobody checked | We are open on Sunday |
| A whole folder at once | Not possible: only files are accepted | Several photos at a time |
| The app isn't signed yet | Technical word: signed by whom? | The app doesn't have an Apple or Microsoft certificate yet |
| It is included | What is "it"? | Breakfast is included |
| Type what you want | Want what? | Type what you want to do |
| A video for a message | The idea does not come across | A video that's easy to send |
| In your language | Not true for a reader whose language is missing | In 6 languages |
| An Orange project, for a company named Orange | The name is also a common word | A project by Orange |
| We value your privacy | Vague: says nothing | We collect no data about you |
| Installs on a computer. Open this page on a computer to download it | The second sentence is obvious | Installs on a computer |

When the maintainer corrects a text, fix every other text with the same mistake and add the correction to the project's word list. If the kind of mistake is new and could happen on any site, propose a line for this table.

# Words of Socle

The word list the `write-content` and `translate-content` skills ask for. It is for Socle only; the skills themselves fit any project. The same file is used in socle-website and socle-tools: a change to one goes to both.

This list is a guide, not a rule. The website and the app do not have to use the same words, only words from the same family, so that people feel they are in the same place. A clear, natural sentence comes first. Only names people look for on the screen (tools, buttons, menus) are written exactly as in the app.

Base language: English. Other languages: French, German, Spanish, Portuguese, Indonesian.
Never translated: Socle, Socle Tools, file names, formats.

| | Address | Variety | Queue | Tools | Settings | Levels |
|---|---|---|---|---|---|---|
| French | vous | international | File d'attente | Outils | Paramètres | Léger, Recommandé, Fort |
| German | Sie | standard | Warteschlange | Werkzeuge | Einstellungen | Leicht, Empfohlen, Stark |
| Spanish | tú | neutral: "video", "equipo", never "vídeo", "ordenador". "Computadora" when "equipo" alone is unclear | Cola | Herramientas | Ajustes | Ligero, Recomendado, Fuerte |
| Portuguese | você | Brazil | Fila | Ferramentas | Configurações | Leve, Recomendado, Forte |
| Indonesian | Anda | standard | Antrean | Alat | Pengaturan | Ringan, Disarankan, Kuat |

- For any other word, see how the app says it, in `locales/<lang>/main.ftl` in socle-tools, and stay close to it. If a name in the app is wrong, tell the maintainer: it changes in the app first.
- English: "open source", never with a hyphen.
- Decimals take a comma in all five other languages: "1,5".
- French: "menu Apple", never "menu Pomme".
- German: "Herunterladen" for downloading, never "Laden" alone.
- Spanish: the simple past, "se guardó", never "se ha guardado".

## Where the texts are

- **Website:** `src/i18n.ts` and `src/tools.ts`. Tool names are copied from the app.
- **App:** `locales/<lang>/main.ftl` (Fluent). Keep every key, every `{ $variable }` and the plural branches the file already has; the noun itself does not change in Indonesian.
- **Changelog:** `CHANGELOG.md` and `locales/<lang>/CHANGELOG.md`: same versions, same parts, with the headings already used in that language.

## Corrections made in this project

| Before | Problem | After |
|---|---|---|
| The website's server | "The" makes it one known site | A website's server |
| Most websites send your files to their servers | Not true: most websites do not | Most online tools send your files to their servers |
| Nothing goes over the internet | Not true: updates and video links do | Your file never leaves your computer |
| Works offline, no account | Not true for downloads | No account. Works offline, except for downloads |
| In your language | Not true when yours is missing | In six languages |
| Not signed yet | Technical word | Doesn't have an Apple or Microsoft certificate yet |
| A whole folder at once | Not true: the app takes files, not folders | Several photos at a time |
| Un projet Socle | "Socle" is a common word: "a base project" | Un projet de Socle |
| Lancez la ligne, puis ouvrez-la | Opens the line or the app? | Exécutez la ligne, puis rouvrez l'app |
| sin subidas | Also means "without increases" | sin subir archivos |
| vier Verknüpfungen | Desktop icons, not quick access | vier Schnellzugriffe |
| While a job runs, open another tool: the Queue keeps track of them all | "The Queue" was never mentioned or shown, and "them all" follows one job | You don't have to wait for a job to finish before you use another tool |
| Choose the tool, then the level | Neither was mentioned before | Choose a tool, then a level |
| Windows and macOS ask you to confirm | macOS does not ask: it says the app is damaged | Windows and macOS show a warning |
| If you see Apple M1, M2 or later | Leaves out Apple chips with another name | If the chip's name starts with Apple, like Apple M1 |
| The new files appear next to the originals | Next to them where? Translated word for word, it made no sense | Your new files are ready, in the same folder as the originals |

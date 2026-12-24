app-name = Socle Tools

## Shell

nav-home = Start
nav-queue = Warteschlange
nav-tools = Werkzeuge
nav-settings = Einstellungen
nav-main = Hauptnavigation
nav-queue-running = { $count ->
    [one] { $count } Auftrag läuft
   *[other] { $count } Aufträge laufen
  }
sidebar-label = Seitenleiste
sidebar-collapse = Seitenleiste einklappen
sidebar-expand = Seitenleiste ausklappen
back-to = Zurück: { $destination }
skip-to-content = Zum Inhalt springen
main-label = Hauptinhalt
settings-nav-label = Bereiche der Einstellungen
palette-key-escape = Esc
palette-key-up = ↑
palette-key-down = ↓
palette-key-enter = ↵
shortcut-key-control = Strg
shortcut-key-queue = J
shortcut-key-settings = ,
shortcut-key-search = K
shortcut-key-sidebar = B

## Categories

category-pdf-name = PDF
category-images-name = Bilder
category-video-name = Video und Audio

## Tools of 0.1

tool-merge-pdf-name = PDFs zusammenfügen
tool-merge-pdf-description = In der gewünschten Reihenfolge
tool-split-pdf-name = PDF teilen
tool-split-pdf-description = Seiten extrahieren
tool-compress-pdf-name = PDF komprimieren
tool-compress-pdf-description = Leichter per E-Mail zu verschicken
tool-pdf-images-name = PDF in Bilder
tool-pdf-images-description = PNG, JPG oder WEBP
tool-images-pdf-name = Bilder in PDF
tool-images-pdf-description = Eine Seite pro Bild
tool-convert-images-name = Bilder umwandeln
tool-convert-images-description = HEIC, WEBP, AVIF, PNG, JPG…
tool-compress-images-name = Bilder komprimieren
tool-compress-images-description = Kleinere Dateien, gleiches Aussehen
tool-resize-images-name = Bildgröße ändern
tool-resize-images-description = Nach Breite, Höhe oder Prozent
tool-convert-video-name = Video umwandeln
tool-convert-video-description = MP4, MOV, MKV, AVI, WEBM
tool-compress-video-name = Video komprimieren
tool-compress-video-description = Nachricht, E-Mail oder Wunschgröße
tool-extract-audio-name = Audio extrahieren
tool-extract-audio-description = MP3, M4A oder WAV
tool-convert-audio-name = Audio umwandeln
tool-convert-audio-description = MP3, WAV, FLAC, AAC, OGG oder M4A
tool-download-video-name = Medien herunterladen
tool-download-video-description = Von einem Video- oder Audiolink

## Screens

home-title = Start

queue-title = Warteschlange

settings-title = Einstellungen
settings-nav-general = Allgemein
settings-general-title = Allgemein
settings-general-description = Sprache, Darstellung und Speicherort Ihrer Ergebnisse.

storage-title = Speicher
storage-description = Was die App auf diesem Computer aufbewahrt und was freigegeben werden kann.

about-title = Über
about-description = Version, Lizenzen und wie Sie ein Problem melden.

welcome-title = Willkommen
welcome-description = Was die App kann, in wenigen Worten.

not-found-title = Seite nicht gefunden
not-found-description = Diese Seite gibt es nicht. Gehen Sie zurück zum Start.

## MEDIA-01

files-empty-video = Noch kein Video. Fügen Sie eines hinzu, um zu beginnen.
files-empty-media = Noch kein Video und kein Audio. Fügen Sie eine Datei hinzu, um zu beginnen.
files-empty-audio = Noch kein Audio. Fügen Sie eine Datei hinzu, um zu beginnen.
add-videos = Videos hinzufügen
add-media = Dateien hinzufügen
add-audio = Audiodateien hinzufügen

format-mp4 = MP4
format-mov = MOV
format-mkv = MKV
format-webm = WEBM
format-avi = AVI
format-mp3 = MP3
format-m4a = M4A
format-wav = WAV
format-flac = FLAC
format-aac = AAC
format-ogg = OGG

convert-video-action = Video umwandeln

compress-video-preset = Voreinstellung
compress-video-message = Für eine Nachricht
compress-video-message-detail = Bis 720p · WhatsApp, Telegram, Signal, Messenger
compress-video-email = Für eine E-Mail
compress-video-email-detail = Höchstens 18 MB · Gmail, Outlook
compress-video-size = Zielgröße
compress-video-size-detail = Bis 720p · Discord, Upload-Limit eines Formulars
compress-video-size-label = Größe in MB
compress-video-lighter = Kleiner, gleiche Auflösung
compress-video-lighter-detail = Behält die Bildgröße bei
compress-video-action = Video komprimieren

extract-audio-format = Format
extract-audio-action = Audio extrahieren

convert-audio-format = Format
convert-audio-action = Audio umwandeln
convert-audio-lossless-note = Ein verlustfreies Format behält den Klang unverändert, kann aber nichts wiederherstellen, was bereits verloren ist.
file-same-format = Bereits in diesem Format

download-video-subtitle = Von YouTube, TikTok, Instagram, Facebook, X, Vimeo…
download-link-label = Link
download-link-placeholder = Link zu einem Video oder Audio einfügen
download-link-clear = Link löschen
download-paste = Einfügen
download-checking = Link wird geprüft…
download-audio-only = MP3-Audio
download-kind-label = Video oder Audio
download-kind-video = Video
download-kind-audio = Audio
download-quality-audio-detail = MP3 · 192 kbps
download-quality-resolution = { $height }p · { $format }
download-recommended = Empfohlen
download-smallest = Kleinstes Video
download-sizes-note = Die Größen sind Schätzwerte. Es werden nur die Qualitäten angezeigt, die dieses Video bietet.
download-quicktime-note = Der QuickTime Player öffnet diese Qualität möglicherweise nicht. Die meisten anderen Videoplayer können es.
download-reminder-title = Respektieren Sie die Plattform und die Urheber
download-reminder = Laden Sie nur herunter, was Sie behalten dürfen. Dieser Hinweis erscheint nur einmal.
download-component-title = Manche Seiten brauchen beim ersten Mal einen kleinen Zusatz
download-component-body = Er ist etwa { $size } groß. Er wird einmal gespeichert und für spätere Downloads wiederverwendet.
download-component-download = Herunterladen
download-component-not-now = Nicht jetzt
download-component-cancel = Abbrechen
download-component-retry = Erneut versuchen
download-component-installing = Zusatz wird heruntergeladen… { $progress } %
download-component-progress-label = Zusatz wird heruntergeladen
download-component-offer = Zusatz herunterladen
download-saved = In Downloads gespeichert
download-duration-unknown = Länge unbekannt
download-finishing = Wird abgeschlossen…
download-speed = { $speed }/s
download-time-left = { $time } verbleibend
download-meta = { $site } · { $duration } · bis { $quality }
download-meta-audio = { $site } · { $duration } · nur Audio
download-action = { $quality } herunterladen · { $size }
download-action-no-size = { $quality } herunterladen
download-action-audio = Audio herunterladen · { $size }
download-action-audio-no-size = Audio herunterladen
download-action-idle = Herunterladen
error-link-unsupported = Dieser Link kann nicht heruntergeladen werden. Kopieren Sie die Adresse der Videoseite und versuchen Sie es erneut.
error-link-private = Dieses Video ist privat oder nicht mehr verfügbar. Prüfen Sie, ob es sich in Ihrem Browser öffnen lässt.
error-js-runtime-needed = Diese Seite braucht einen kleinen Zusatz, damit ihre Videos heruntergeladen werden können.
error-download-refused = Die Seite hat die Übertragung dieses Videos vorerst verweigert. Warten Sie einen Moment und versuchen Sie es erneut oder wählen Sie eine andere Qualität.
error-component-download-failed = Der Zusatz konnte nicht heruntergeladen werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.
error-component-damaged = Der Zusatz war beim Eintreffen beschädigt und wurde gelöscht. Versuchen Sie es erneut und melden Sie das Problem, falls es weiter auftritt.
quality-4k = 4K
quality-2k = 2K
quality-full-hd = Full HD
quality-hd = HD
quality-sd = SD
duration-seconds = { $seconds } s
duration-minutes = { $minutes } min
duration-minutes-seconds = { $minutes } min { $seconds } s

## MEDIA-02

error-video-too-long-for-preset = { $name } ist zu lang, um diese Größe bei ansehnlicher Qualität zu erreichen. Kürzen Sie es zuerst oder wählen Sie „Kleiner, gleiche Auflösung“.

## IMG-01

files-title = Dateien
file-title = Datei
add-images = Bilder hinzufügen
add-pdfs = PDFs hinzufügen
add-pdf = PDF hinzufügen
files-empty-image = Noch keine Bilder. Fügen Sie einige hinzu, um zu beginnen.
files-empty-pdf = Noch kein PDF. Fügen Sie eines hinzu, um zu beginnen.
file-pages = { $count ->
    [one] { $count } Seite
   *[other] { $count } Seiten
  }
file-dimensions = { $width } × { $height } px
remove-file = { $name } entfernen
move-file = { $name } verschieben
move-file-hint = Mit den Pfeiltasten nach oben und unten verschieben Sie diese Datei.
file-moved = { $name } steht jetzt an Position { $position } von { $total }.
output-folder = Im Ordner der Originale gespeichert, nichts wird überschrieben
output-folder-in = In { $folder } gespeichert, nichts wird überschrieben
job-queued = Wartet
job-progress = { $progress } %
job-cancel = Abbrechen
job-done = { $count ->
    [one] Fertig. { $count } Datei gespeichert
   *[other] Fertig. { $count } Dateien gespeichert
  }
job-status-dismiss = Schließen
job-cancelled = Abgebrochen. Bereits fertige Dateien bleiben erhalten.
job-failed-title = Dieser Auftrag wurde gestoppt
job-announce-progress = { $tool }: { $progress } %
job-announce-done = { $tool }: { $count ->
    [one] fertig, 1 Datei gespeichert
   *[other] fertig, { $count } Dateien gespeichert
  }
job-announce-failed = { $tool }: gestoppt
error-not-smaller = { $name } ist bereits so klein wie möglich, daher wurde das Original behalten.
file-unsupported-yet = Noch nicht unterstützt. Dieses Format kommt in einer späteren Version.
error-image-format-unsupported = { $name } hat ein Bildformat, das dieses Werkzeug noch nicht verarbeiten kann. Dieses Format kommt in einer späteren Version.
error-image-too-large = { $name } hat zu viele Pixel, um sicher verarbeitet zu werden. Wählen Sie ein kleineres Bild und versuchen Sie es erneut.
error-image-unreadable = Socle Tools konnte { $name } nicht lesen. Prüfen Sie, ob sich das Bild noch öffnen lässt, und versuchen Sie es erneut.
error-image-invalid-options = Einige Einstellungen für dieses Bild sind ungültig. Ändern Sie sie und versuchen Sie es erneut.
error-image-encode-failed = Das neue Bild konnte nicht vorbereitet werden. Versuchen Sie es erneut und melden Sie das Problem, falls es weiter auftritt.
error-image-write-failed = Das neue Bild konnte nicht gespeichert werden. Prüfen Sie, ob im Ordner geschrieben werden darf, und versuchen Sie es erneut.
error-image-resize-failed = Die Größe von { $name } konnte nicht geändert werden. Versuchen Sie es erneut und melden Sie das Problem, falls es weiter auftritt.
format-pdf = PDF
format-jpg = JPG
format-png = PNG
format-webp = WEBP
format-heic = HEIC
format-gif = GIF
format-avif = AVIF
format-tiff = TIFF
format-bmp = BMP

convert-to = Umwandeln in
quality = Qualität
quality-webp-lossless = WEBP ist in dieser Version verlustfrei, daher gilt die Qualitätseinstellung nicht.
background = Hintergrund
background-hint = Transparente Bereiche verwenden diese Farbe.
keep-metadata = Metadaten behalten
keep-metadata-hint = Ausgeschaltet bleibt das Aufnahmedatum erhalten und die GPS-Position wird entfernt. Eingeschaltet bleiben alle Angaben des Bildes erhalten, auch GPS.
convert-cta = { $count ->
    [one] { $count } Bild umwandeln
   *[other] { $count } Bilder umwandeln
  }
convert-cta-plain = Bilder umwandeln

compress-level = Stufe
level-light = Leicht
level-recommended = Empfohlen
level-strong = Stark
images-level-recommended-hint = Viel kleiner, gleiches Aussehen
images-level-strong-hint = Kleinste Größe, Bilder weniger scharf
allow-lossy-png = Verlustbehaftetes PNG erlauben
allow-lossy-png-hint = Eingeschaltet werden PNGs viel kleiner, verlieren aber einige Farben.
compress-images-cta = { $count ->
    [one] { $count } Bild komprimieren
   *[other] { $count } Bilder komprimieren
  }
compress-images-cta-plain = Bilder komprimieren

pdf-level-light-hint = Beste Qualität, geringere Einsparung
pdf-level-recommended-hint = Viel kleiner, Seiten bleiben scharf
pdf-level-strong-hint = Kleinste Größe, Bilder weniger scharf
compress-pdf-cta = { $count ->
    [one] { $count } PDF komprimieren
   *[other] { $count } PDFs komprimieren
  }
compress-pdf-cta-plain = PDFs komprimieren

resize-by = Größe ändern nach
resize-longest = Längste Seite
resize-width = Breite
resize-height = Höhe
resize-percent = Prozent
field-error-size = Geben Sie eine ganze Zahl zwischen 1 und 30000 ein.
field-error-percent = Geben Sie eine ganze Prozentzahl zwischen 1 und 1000 ein.
do-not-enlarge = Nicht vergrößern
do-not-enlarge-hint = Bilder, die bereits kleiner als das Ziel sind, bleiben unverändert.
unit-px = px
unit-percent = %
resize-cta = { $count ->
    [one] Größe von { $count } Bild ändern
   *[other] Größe von { $count } Bildern ändern
  }
resize-cta-plain = Bildgröße ändern

merge-options = Optionen
merge-bookmarks = Pro Datei ein Lesezeichen hinzufügen
merge-cta = { $count ->
    [one] { $count } PDF zusammenfügen
   *[other] { $count } PDFs zusammenfügen
  }
merge-cta-plain = PDFs zusammenfügen

split-mode = Art der Teilung
split-every = Jede Seite
split-pages = Seiten auswählen
pages-to-extract = Zu extrahierende Seiten
pages-hint = Zum Beispiel 1-3, 7, 10-12.
pages-error-missing = { $pages ->
    [one] Dieses PDF hat { $pages } Seite. Seite { $page } gibt es nicht.
   *[other] Dieses PDF hat { $pages } Seiten. Seite { $page } gibt es nicht.
  }
pages-error-format = Verwenden Sie Seitenzahlen und Bereiche, etwa 1-3, 7, 10-12.
split-cta-every = In einzelne Seiten teilen
split-cta-pages = Seiten extrahieren

pdf-images-format = Format
pdf-images-resolution = Auflösung
dpi-72 = 72 dpi
dpi-150 = 150 dpi
dpi-300 = 300 dpi
pdf-images-cta = { $count ->
    [one] { $count } Bild erstellen
   *[other] { $count } Bilder erstellen
  }
pdf-images-cta-plain = Bilder erstellen

page-size = Seitengröße
page-size-a4 = A4
page-size-letter = Letter
page-size-fit = An Bild anpassen
margins = Ränder
unit-mm = mm
field-error-margin = Geben Sie einen Rand zwischen 0 und 50 mm ein.
images-pdf-cta = { $count ->
    [one] PDF aus { $count } Bild erstellen
   *[other] PDF aus { $count } Bildern erstellen
  }
images-pdf-cta-plain = PDF erstellen

## IMG-02

queue-item-kept-original = Original behalten – es war bereits so klein wie möglich.
queue-item-larger-than-original = Etwas größer als das Original, aber ohne die Angaben zum Foto.

## START-03

home-drop-title = Dateien hier ablegen
home-drop-description = PDFs, Bilder, Videos oder Audio. Ihre Dateien verlassen diesen Computer nie.
home-choose-files = Dateien auswählen
home-or = oder
home-search-label = Was möchten Sie tun?
home-search-placeholder = Was möchten Sie tun? Komprimieren, herunterladen …
home-search-no-results = Dafür gibt es noch kein Werkzeug. Probieren Sie „komprimieren“, „umwandeln“ oder „herunterladen“.
home-results-label = Passende Werkzeuge
home-common-tasks = Häufige Aufgaben
home-shortcut-compress-pdf = PDF verkleinern
home-shortcut-convert-images = iPhone-Fotos in JPG
home-shortcut-compress-video = Video leicht verschicken
home-shortcut-download-video = Video oder Ton von einem Link speichern
home-looking-for = Suchen Sie etwas anderes?
home-browse-all = Alle Werkzeuge ansehen

browse-title = Alle Werkzeuge

palette-title = Befehlspalette
palette-search-label = Werkzeuge und Aktionen suchen
palette-tools = Werkzeuge
palette-go-to = Gehe zu
palette-empty = Dafür gibt es noch kein Werkzeug und keine Aktion. Probieren Sie „komprimieren“, „umwandeln“ oder „herunterladen“.
palette-hint-move = zum Navigieren
palette-hint-open = zum Öffnen
palette-hint-close = zum Schließen

action-queue = Warteschlange
action-queue-keywords = aufträge fortschritt warten warteschlange
action-settings = Einstellungen
action-settings-keywords = einstellungen präferenzen sprache design thema ordner darstellung
action-report = Problem melden
action-report-keywords = problem fehler bug feedback melden

tool-merge-pdf-keywords = kombinieren verbinden zusammenfügen zusammenführen reihenfolge
tool-split-pdf-keywords = extrahieren seiten bereich schneiden trennen
tool-compress-pdf-keywords = kleiner verkleinern reduzieren e-mail größe komprimieren
tool-pdf-images-keywords = png jpg exportieren seiten bilder
tool-images-pdf-keywords = scan fotos dokument seiten erstellen
tool-convert-images-keywords = heic iphone jpg png webp avif foto umwandeln konvertieren
tool-compress-images-keywords = kleiner verkleinern reduzieren foto leichter komprimieren
tool-resize-images-keywords = breite höhe kleiner pixel prozent größe ändern
tool-convert-video-keywords = mp4 mov mkv avi webm abspielen gerät umwandeln konvertieren
tool-compress-video-keywords = kleiner whatsapp telegram signal messenger discord gmail outlook e-mail mail größe komprimieren
tool-extract-audio-keywords = mp3 ton musik audio extrahieren
tool-convert-audio-keywords = mp3 wav flac aac ogg m4a musik lied ton umwandeln konvertieren audio
tool-download-video-keywords = link youtube tiktok instagram soundcloud speichern video audio ton musik mp3 podcast herunterladen medien

dropped-title = Was möchten Sie tun?
dropped-cancel = Abbrechen
dropped-empty = Legen Sie Dateien irgendwo im Fenster ab, um passende Werkzeuge zu sehen.
dropped-supported = Socle Tools öffnet PDFs, Bilder, Videos und Audiodateien.
dropped-files-ready = { $count ->
    [one] 1 Datei bereit
   *[other] { $count } Dateien bereit
  }
dropped-kind-pdf = { $count ->
    [one] 1 PDF
   *[other] { $count } PDFs
  }
dropped-kind-image = { $count ->
    [one] 1 Bild
   *[other] { $count } Bilder
  }
dropped-kind-video = { $count ->
    [one] 1 Video
   *[other] { $count } Videos
  }
dropped-kind-audio = { $count ->
    [one] 1 Audiodatei
   *[other] { $count } Audiodateien
  }
dropped-summary-formats = { $summary } ({ $formats })
dropped-for-kind = Für { $kind }
dropped-unsupported = Diese Dateien werden noch nicht unterstützt: { $names }. Socle Tools öffnet PDFs, Bilder, Videos und Audiodateien.
dropped-unreadable = Socle Tools konnte { $names } nicht öffnen. Legen Sie Dateien statt Ordner ab und prüfen Sie, ob sich jede Datei noch öffnen lässt.
dropped-notice-added = { $count ->
    [one] 1 Datei zu „{ $tool }“ hinzugefügt
   *[other] { $count } Dateien zu „{ $tool }“ hinzugefügt
  }
dropped-notice-none = Keine Datei zu „{ $tool }“ hinzugefügt
dropped-notice-skipped = { $count ->
    [one] 1 übersprungen: { $names }
   *[other] { $count } übersprungen: { $names }
  }
dropped-notice-dismiss = Schließen
## START-02

welcome-headline = Ihre alltäglichen Dateien, direkt auf Ihrem Computer bearbeitet.
welcome-intro = PDFs zusammenfügen, Bilder komprimieren, Videos umwandeln und Medien über einen Link herunterladen. Kostenlos, Open Source und für immer Ihres.
welcome-promise-private = Ihre Dateien verlassen diesen Computer nie
welcome-promise-originals = Originale werden nie verändert
welcome-promise-offline = Ohne Konto. Funktioniert offline, außer bei Downloads
welcome-get-started = Los geht’s
welcome-drop-hint = oder Dateien einfach irgendwo ablegen
welcome-animation-alt = Das Socle-Zeichen: Der Block fällt und der rosa Eckstein steigt auf, um ihn zu halten
language-trigger = Sprache: { $language }
language-menu = Sprache
settings-language-title = Sprache
settings-language-description = Verwendet die Sprache Ihres Systems, solange Sie keine andere wählen.
settings-theme-title = Darstellung
settings-theme-description = Verwendet die Darstellung Ihres Systems, solange Sie keine andere wählen.
theme-system = System
theme-light = Hell
theme-dark = Dunkel
theme-menu = Darstellung
theme-trigger = Darstellung: { $theme }
about-version = Version { $version }
about-download-support = Download-Komponente: Version { $version }
about-licence = Freie Open-Source-Software unter der GPL-3.0. Entwickelt von Socle.
about-third-party-licences = Lizenzen von Drittanbietern
about-source-code = Quellcode
about-problem-title = Funktioniert etwas nicht?
about-problem-description = Ihre Meldung wird zu einem Ticket auf GitHub, damit das Problem in einer künftigen Version behoben werden kann. Es öffnet sich in Ihrem Browser, mit der App-Version und Ihrem System bereits eingetragen. Dateinamen und Inhalte werden nie übermittelt, und nichts wird gesendet, bevor Sie es abschicken.
about-report = Problem melden
report-email-prompt = Kein GitHub-Konto?
report-email-link = Per E-Mail senden
report-email-subject = Socle Tools { $version }: ein Problem
report-email-body =
    Version: { $version }
    System: { $system }

    Was passiert ist:
report-email-body-error =
    Version: { $version }
    System: { $system }
    Fehlercode: { $error }

    Was passiert ist:

about-open-logs = Protokollordner öffnen
about-copy-diagnostic-info = Diagnoseinfos kopieren
about-copied = Kopiert
about-copy-failed = Kopieren nicht möglich. Öffnen Sie stattdessen den Protokollordner.
about-diagnostic-info = Socle Tools { $version }
    System: { $system }

    { $logs }

## JOB-09

storage-total = Socle Tools belegt { $size }
storage-reclaimable = { $size } können freigegeben werden. Ihre Dateien und Ergebnisse werden nicht mitgezählt und nie angetastet.
storage-free-up = { $size } freigeben
storage-free-up-none = Nichts freizugeben
storage-freeing = Speicher wird freigegeben…
storage-can-be-freed = Kann freigegeben werden
storage-essential = Unverzichtbar
storage-kept = Behalten
storage-loading = Der von der App belegte Speicher auf diesem Computer wird gemessen…
storage-load-error = Der belegte Speicher konnte nicht gemessen werden. Ihre Dateien sind unberührt.
storage-retry = Erneut versuchen
storage-clear = Leeren
storage-clear-category = { $name } leeren
storage-clearing = Wird geleert…
storage-cleared = { $size } freigegeben. Ihre Dateien und Ergebnisse wurden nicht angetastet.
storage-nothing-to-free = Nichts mehr freizugeben. Ihre Dateien und Ergebnisse wurden nicht angetastet.
storage-components-name = Heruntergeladene Komponenten
storage-components-description = Zusätzliche Teile, die manche Werkzeuge später nachgeladen haben. Werden nur bei Bedarf erneut heruntergeladen.
storage-temporary-name = Temporäre Dateien
storage-temporary-description = Bleiben von abgebrochenen Aufträgen übrig. Werden auch bei jedem Start der App gelöscht.
storage-logs-name = Technische Protokolle
storage-logs-description = Nützlich, wenn Sie ein Problem melden.
storage-job-history-name = Auftragsverlauf
storage-job-history-description = Die Aufträge der letzten 30 Tage.
storage-essential-name = Socle Tools, seine Werkzeuge und Ihre Einstellungen
storage-essential-description = Alles, was die App zum Funktionieren braucht. Wird nur beim Deinstallieren entfernt.
storage-legend-essential = Unverzichtbar
storage-legend-components = Komponenten
storage-legend-temporary = Temporäre Dateien
storage-legend-logs = Protokolle
storage-legend-job-history = Auftragsverlauf
storage-confirm-title = { $size } freigeben?
storage-confirm-body = Temporäre Dateien, Protokolle, der Auftragsverlauf und heruntergeladene Komponenten werden gelöscht. Ihre Dateien und Ergebnisse werden nie angetastet. Komponenten werden nur erneut heruntergeladen, wenn ein Werkzeug sie braucht.
storage-confirm-cancel = Abbrechen
storage-confirm-action = Freigeben
error-storage-not-removable = Die App selbst kann nicht entfernt werden.
error-storage-failed = Einige Dateien konnten nicht entfernt werden. Versuchen Sie es erneut oder starten Sie die App neu.
dialog-close = Schließen

output-folder-title = Speicherort der Ergebnisse
output-folder-description = Originale werden nie verändert oder überschrieben.
output-folder-originals = Im Ordner der Originale
output-folder-one = Ein Ordner
output-folder-change = Ändern
output-folder-choosing = Auswahl läuft…
output-folder-error = Die Ordnerauswahl konnte nicht geöffnet werden. Versuchen Sie es erneut.

## JOB-01

unit-byte = B

queue-clear-finished = Abgeschlossene entfernen
queue-remove = { $title } aus der Liste entfernen
queue-remove-hint = Aus der Liste entfernen
queue-section-progress = In Arbeit
queue-section-finished = Abgeschlossen
queue-empty-title = Nichts in Arbeit
queue-empty-description = Aufträge, die Sie starten, erscheinen hier.
queue-tool-format = { $tool } nach { $format }
queue-and-more = { $count ->
    [one] und 1 weitere
   *[other] und { $count } weitere
  }
queue-files-skipped = { $skipped } von { $total } übersprungen
queue-kind-pdf = PDF
queue-kind-photo = Foto
queue-kind-video = Video
queue-kind-audio = Audio
queue-kind-file = Datei
queue-rest-files = { $count ->
    [one] 1 weitere Datei
   *[other] { $count } weitere Dateien
  }
queue-cancel = Abbrechen
queue-retry = Erneut versuchen
queue-retry-skipped = { $count ->
    [one] 1 übersprungene Datei erneut versuchen
   *[other] { $count } übersprungene Dateien erneut versuchen
  }
queue-show-in-folder = Im Ordner anzeigen
queue-show-folders = Ordner anzeigen
queue-folder-files = { $count ->
    [one] 1 Datei
   *[other] { $count } Dateien
  }
queue-report = Dieses Problem melden
queue-details = Details
queue-error-code = Code: { $code }
queue-waiting = Wartet
queue-working = In Arbeit
queue-state-queued = Wartet
queue-state-done = Fertig
queue-state-failed = Fehlgeschlagen
queue-state-skipped = Übersprungen
queue-state-cancelled = Abgebrochen
queue-time-left = { $count ->
    [one] noch etwa 1 Minute
   *[other] noch etwa { $count } Minuten
  }
queue-progress = { $percent } %
queue-progress-label = Fortschritt: { $tool }
queue-size-gain = −{ $percent } %
error-file-unreadable = Socle Tools konnte { $name } nicht lesen. Prüfen Sie, ob sich die Datei noch öffnen lässt, und versuchen Sie es erneut.
error-path-not-local = { $name } verweist auf ein Gerät, nicht auf eine Datei in einem Ordner. Wählen Sie eine Datei aus einem Ordner und versuchen Sie es erneut.
error-file-not-regular = { $name } ist keine Datei, mit der Socle Tools arbeiten kann. Wählen Sie eine Datei statt eines Ordners oder Geräts.
error-operation-duplicate = Die App hat dasselbe Werkzeug doppelt gefunden und kann nicht starten. Installieren Sie Socle Tools neu und versuchen Sie es erneut.
error-output-create-failed = Die Ergebnisdatei konnte nicht erstellt werden. Prüfen Sie, ob im Zielordner geschrieben werden darf, und versuchen Sie es erneut.
error-output-name-invalid = Der Name von { $name } kann für das Ergebnis nicht verwendet werden. Benennen Sie die Datei um und versuchen Sie es erneut.
error-folder-unavailable = Der Zielordner ist nicht erreichbar. Prüfen Sie, ob er existiert und verfügbar ist, und versuchen Sie es erneut.
error-page-not-opened = Die Seite konnte nicht in Ihrem Browser geöffnet werden.
error-pdf-encrypted = { $name } ist mit einem Passwort geschützt. Entfernen Sie zuerst das Passwort und versuchen Sie es erneut.
error-file-damaged = { $name } scheint beschädigt zu sein. Versuchen Sie es mit einer anderen Kopie der Datei.
error-no-audio-track = { $name } enthält keinen Ton, der extrahiert werden könnte. Wählen Sie ein Video mit Tonspur.
error-same-format = { $name } hat bereits dieses Format.
error-file-missing = { $name } wurde nicht mehr gefunden. Prüfen Sie, ob die Datei verschoben oder gelöscht wurde.
error-permission-denied = Socle Tools darf { $name } nicht lesen. Prüfen Sie die Berechtigungen der Datei.
error-disk-full = Auf dem Datenträger ist nicht genug Speicherplatz frei. Geben Sie Speicherplatz frei und versuchen Sie es erneut.
error-unsupported-format = { $name } hat ein Format, das dieses Werkzeug nicht lesen kann. Wandeln Sie die Datei zuerst um oder wählen Sie eine andere.
error-network-error = Der Download wurde unterbrochen, weil die Verbindung verloren ging. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.
error-download-failed = Das Video konnte nicht heruntergeladen werden. Prüfen Sie den Link und versuchen Sie es erneut.
error-tool-missing = Ein Teil der App fehlt. Installieren Sie Socle Tools neu und versuchen Sie es erneut.
error-job-failed = Der Auftrag wurde vorzeitig beendet. Versuchen Sie es erneut.
error-nothing-to-retry = Für diese Dateien ist kein neuer Versuch mehr nötig. Starten Sie bei Bedarf einen neuen Auftrag.
error-operation-panicked = Das Werkzeug wurde bei der Arbeit an der Datei unerwartet beendet. Die Datei wurde nicht verändert. Versuchen Sie es erneut und melden Sie das Problem, falls es weiter auftritt.
error-cancelled = Der Auftrag wurde abgebrochen, bevor er fertig war.
error-unknown = Etwas ist schiefgelaufen. Versuchen Sie es erneut und melden Sie das Problem, falls es weiter auftritt.

## START-05

error-settings-language-unknown = Diese Sprache ist in dieser Version nicht verfügbar. Wählen Sie eine andere.
error-settings-output-folder-invalid = Dieser Ordner kann nicht verwendet werden. Wählen Sie einen Ordner auf diesem Computer.
error-settings-newer-version = Diese Einstellungsdatei wurde von einer neueren Version von Socle Tools geschrieben. Aktualisieren Sie die App, um Ihre Einstellungen zu ändern.
error-settings-save-failed = Ihre Einstellungen konnten nicht gespeichert werden. Prüfen Sie, ob auf dem Datenträger Speicherplatz frei ist, und versuchen Sie es erneut.

## FND-07

startup-failed-title = Socle Tools konnte nicht gestartet werden
startup-failed-message = Socle Tools konnte auf diesem Computer seine Einstellungen oder Daten nicht öffnen. Starten Sie Ihren Computer neu und versuchen Sie es erneut. Falls es weiter auftritt, melden Sie das Problem mit diesen Angaben: { $details }

## FND-03

error-options-invalid = Einige Einstellungen für dieses Werkzeug sind ungültig. Ändern Sie sie und versuchen Sie es erneut.
error-file-kind-not-accepted = { $name } ist keine Dateiart, mit der dieses Werkzeug arbeiten kann. Wählen Sie eine andere Datei.
error-unknown-tool = Dieses Werkzeug ist in dieser Version der App nicht verfügbar. Aktualisieren Sie Socle Tools und versuchen Sie es erneut.
error-too-many-paths = Es wurden zu viele Dateien auf einmal gewählt. Wählen Sie weniger Dateien und versuchen Sie es erneut.
error-classify-failed = Socle Tools konnte die gewählten Dateien nicht prüfen. Versuchen Sie es erneut.
error-clipboard-unreadable = Nichts einzufügen: Die Zwischenablage enthält keinen Text. Kopieren Sie den Link der Videoseite und versuchen Sie es erneut.
error-test-wait-failed = Diese Testdatei ist absichtlich fehlgeschlagen, um zu prüfen, wie die Warteschlange einen Fehler anzeigt.
error-job-no-files = Es wurde keine Datei gewählt. Fügen Sie mindestens eine Datei hinzu und versuchen Sie es erneut.
error-job-unknown = Dieser Auftrag ist nicht mehr in der Warteschlange.
error-job-not-finished = Dieser Auftrag läuft noch. Brechen Sie ihn zuerst ab oder warten Sie, bis er fertig ist.
error-path-not-allowed = Socle Tools kann nur die Dateien öffnen, die Sie hinzugefügt haben, und die Ergebnisse, die es erstellt hat. Fügen Sie die Datei erneut hinzu und versuchen Sie es noch einmal.
error-output-missing = Dieses Ergebnis wurde nicht mehr gefunden. Prüfen Sie, ob es verschoben oder gelöscht wurde.

## UPD-01 / UPD-07

update-available = Update verfügbar
update-title = Socle Tools { $version } ist verfügbar
update-size = Downloadgröße: { $size }
update-action = Aktualisieren
update-later = Später
update-downloading = Update wird heruntergeladen… { $progress } %
update-downloading-label = Update wird heruntergeladen
update-ready = Das Update ist bereit.
update-restart = Neu starten und aktualisieren
update-retry = Erneut versuchen
update-manual = Download-Seite öffnen
# Opens the release page of a version, with what is new in it (UPD-09).
whats-new = Neuigkeiten ansehen
update-check = Nach Updates suchen
update-checking = Suche läuft…
update-see = Ansehen
update-latest = Sie haben die neueste Version.
update-found = Version { $version } ist verfügbar.
error-update-check-failed = Die Suche nach Updates ist fehlgeschlagen. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.
error-update-download-failed = Das Update konnte nicht heruntergeladen werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.
error-update-signature-invalid = Dieses Update hat die Sicherheitsprüfung nicht bestanden und wurde abgelehnt. Es wurde nichts installiert.

## JOB-16

quit-title = Socle Tools beenden?
quit-body = { $count ->
    [one] { $count } Auftrag läuft noch oder wartet. Beim Beenden wird er abgebrochen; bereits fertige Dateien bleiben erhalten.
   *[other] { $count } Aufträge laufen noch oder warten. Beim Beenden werden sie abgebrochen; bereits fertige Dateien bleiben erhalten.
  }
quit-keep-working = Weiterarbeiten
quit-anyway = Trotzdem beenden

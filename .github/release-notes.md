{{CHANGES}}

### Download

Pick the one file for your computer:

| Your computer | File |
| --- | --- |
| Windows 10 or 11 | `Socle-Tools-windows-x64-setup.exe` |
| Mac with Apple Silicon (M1 and later), macOS 13 or later | `Socle-Tools-mac-apple-silicon.dmg` |
| Mac with Intel, macOS 13 or later | `Socle-Tools-mac-intel.dmg` |
| Linux with an Intel or AMD processor, as recent as Ubuntu 22.04 | `Socle-Tools-linux-x86_64.AppImage` |
| Ubuntu or Debian | `Socle-Tools-linux-x86_64.deb` (instead of the AppImage) |

Which Mac? Open the Apple menu, then **About This Mac**. If the chip's name starts with Apple, like Apple M1, choose Apple Silicon. If you see Intel, choose Intel.

The other files are not for installing: the `.msi` is for companies that deploy Windows apps, the `.sig` and `.app.tar.gz` files are for the app's automatic updates, `SHA256SUMS` lets you check a download, `THIRD_PARTY_LICENSES.txt` lists the licences.

### Open it the first time

This version doesn't have an Apple or Microsoft certificate yet, so Windows and macOS show a warning the first time you open it. Updates installed from inside the app do not need these steps again.

**Windows**

1. Open the `.exe` file.
2. If a blue window says "Windows protected your PC", choose **More info**, then **Run anyway**.

**Mac**

1. Open the `.dmg` and drag **Socle Tools** to **Applications**.
2. Open **Applications**, type **Terminal** and open it. Paste this line and press Return:

   ```
   xattr -dr com.apple.quarantine "/Applications/Socle Tools.app"
   ```

3. Open Socle Tools.

If macOS says the app "is damaged" and offers **Move to Trash**, choose **Cancel**: the app is not damaged, macOS is refusing an app without an Apple certificate downloaded from the internet. Run the line above, then open it again. The line only removes the "downloaded from the internet" mark.

**Linux**

1. Make the AppImage executable: right-click it, **Properties > Permissions**, turn on **Executable as Program**, called **Allow executing file as program** in older versions (or run `chmod +x` on it).
2. Open it. If it says "No suitable fusermount binary found", run `sudo apt install fuse3` (Ubuntu, Debian), then open it again.

Each step in detail, and how to check a file against `SHA256SUMS`: [Open Socle Tools the first time](https://github.com/socle-hq/socle-tools/blob/main/docs/INSTALL.md).

### Licences and sources

Socle Tools is free software under the GPL-3.0. `THIRD_PARTY_LICENSES.txt` lists every component it includes. The exact source code of the bundled FFmpeg and qpdf, and the scripts they were built with: {{SOURCES}}

# Open Socle Tools the first time

Version 0.1 is not signed yet. That is why Windows and macOS ask you to confirm the first time you open it: they cannot tell who made the app. Signing costs money and takes time; it is planned for a later version.

Until then, you can check what you install: the code is public, and every file of a release has its checksum in `SHA256SUMS` (see [Check your download](#check-your-download)).

Updates installed from inside the app do not need these steps again: they are only for the first install.

Go to your system: [Windows](#windows) · [macOS](#macos) · [Linux](#linux)

## Which file to download

Download one file from the [latest release](https://github.com/socle-hq/socle-tools/releases/latest):

| Your computer | File |
| --- | --- |
| Windows 10 or 11 | `Socle-Tools-windows-x64-setup.exe` |
| Mac with Apple Silicon (M1 and later) | `Socle-Tools-mac-apple-silicon.dmg` |
| Mac with Intel | `Socle-Tools-mac-intel.dmg` |
| Linux (any distribution) | `Socle-Tools-linux-x86_64.AppImage` |
| Ubuntu or Debian | `Socle-Tools-linux-x86_64.deb` (instead of the AppImage) |

**Which Mac do I have?** Open the Apple menu, choose **About This Mac**. "Chip Apple M1" (or M2, M3…) is Apple Silicon; "Processor Intel" is Intel.

File names are the same in every version; the release page says which version it is. The other files of a release are not for installing: the `.msi` is for companies that deploy Windows apps, the `.sig` and `.app.tar.gz` files are for the app's automatic updates.

## Windows

1. Open `Socle-Tools-windows-x64-setup.exe`.
2. If a blue window says **Windows protected your PC**, choose **More info**, then **Run anyway**.
3. Follow the installer. Socle Tools is then in the Start menu.

## macOS

1. Open the `.dmg` and drag **Socle Tools** to **Applications**.
2. Open **Terminal** (in **Applications > Utilities**).
3. Copy this line, paste it in Terminal and press Return:

   ```
   xattr -dr com.apple.quarantine "/Applications/Socle Tools.app"
   ```

   Nothing is shown when it works.
4. Open Socle Tools from Applications. From now on it opens normally.

This line removes the "downloaded from the internet" mark that macOS puts on the app. It changes nothing else.

### If macOS says the app "is damaged"

If you opened the app before step 3, macOS says it "is damaged and can't be opened" and offers **Move to Trash**. Choose **Cancel**: the app is not damaged, macOS is refusing an unsigned app downloaded from the internet. Do steps 2 to 4, then it opens.

### If macOS says it cannot check the app

On some Macs the message is instead that macOS "cannot verify" the app. Close it, open **System Settings > Privacy & Security**, scroll down to the message about Socle Tools and choose **Open Anyway**, then confirm with your password. The Terminal line in step 3 also works.

## Linux

**AppImage** (any distribution):

1. Make the file executable: right-click it, **Properties > Permissions**, tick **Allow executing file as program**. Or in a terminal:

   ```
   chmod +x Socle-Tools-linux-x86_64.AppImage
   ```

2. Open it. It needs no extra library. If it says "No suitable fusermount binary found", install FUSE once (`sudo apt install fuse3` on Ubuntu and Debian), then open it again.

**Ubuntu and Debian**: you can instead open the `.deb` file to install Socle Tools with your other apps.

## Check your download

This step is optional. It proves that the file you downloaded is exactly the one we published.

1. In a terminal, run the command for your system, with the name of the file you downloaded:

   | System | Command |
   | --- | --- |
   | Windows (PowerShell or Command Prompt) | `certutil -hashfile <file> SHA256` |
   | macOS | `shasum -a 256 <file>` |
   | Linux | `sha256sum <file>` |

2. Open `SHA256SUMS` from the same release. The long code shown by the command must be the same as the one next to your file's name. Windows shows it in capital letters; that makes no difference.

If the codes differ, do not open the file: download it again from the release page.

## Still stuck?

[Tell us what happens](https://github.com/socle-hq/socle-tools/issues/new?template=bug_report.yml): your system, the file you downloaded and the message you see. Without a GitHub account, write to socle@heyramzy.com.

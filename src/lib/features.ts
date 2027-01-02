/**
 * All copy below is derived from the shipping app, not aspiration:
 * ../HomeRun/config/default_config.toml is the canonical keybinding source.
 */

export type Shortcut = {
  keys: string[];
  label: string;
};

/** Shown under the opening clip. */
export const navigationKeys: Shortcut[] = [
  { keys: ["h"], label: "Parent folder" },
  { keys: ["j"], label: "Down" },
  { keys: ["k"], label: "Up" },
  { keys: ["l"], label: "Enter folder or open file" },
];

export type Feature = {
  /** Matches a key in `assets.features`. */
  id: string;
  title: string;
  body: string;
  /** Describes the clip for people who cannot see it. */
  alt: string;
  shortcuts: Shortcut[];
};

/** Same order and claims as the HomeRun README; change the two together. */
export const features: Feature[] = [
  {
    id: "rank",
    title: "The folders you use most rise to the top",
    body: "HomeRun remembers which folders you open and how recently. The ones you keep going back to move up the list by themselves, so they are only a key or two away. This is on for your home and Documents folders, and you can turn it on for any other.",
    alt: "Opening the Projects folder moves it from fourth place to the top of the list",
    shortcuts: [],
  },
  {
    id: "stack",
    title: "Collect files as you go, paste once",
    body: "Each copy adds to a tray instead of replacing the last one. Pick up files from as many folders as you like, then drop them all with a single paste.",
    alt: "Copying three photos and a PDF from two folders, then pasting all four into a third",
    shortcuts: [
      { keys: ["⌘", "C"], label: "Add to the tray" },
      { keys: ["⌘", "X"], label: "Cut" },
      { keys: ["⌘", "V"], label: "Paste everything" },
    ],
  },
  {
    id: "find",
    title: "Find any file, then look inside",
    body: "Fuzzy-find across your home folder with a few letters of the name. Then preview images, PDFs and text without opening another app.",
    alt: "Typing dash in the fuzzy finder, jumping to dashboard.png and previewing it",
    shortcuts: [
      { keys: ["⌘", "⇧", "F"], label: "Fuzzy finder" },
      { keys: ["Space"], label: "Preview" },
    ],
  },
  {
    id: "jump",
    title: "Jump anywhere, and back again",
    body: "Press g and a key to jump to a folder you chose. Favorites list iCloud Drive, Google Drive and OneDrive next to your local folders, and history lists the folders you have been working in.",
    alt: "Jumping to Downloads, opening Google Drive from favorites, then returning to an earlier folder from history",
    shortcuts: [
      { keys: ["g", "w"], label: "Downloads" },
      { keys: ["g", "d"], label: "Documents" },
      { keys: ["⌘", "G"], label: "Favorites" },
      { keys: ["⌘", "Y"], label: "History" },
    ],
  },
  {
    id: "grid",
    title: "See every picture at once",
    body: "Switch the folder to a thumbnail grid. The same four keys still work, now in four directions.",
    alt: "Switching a folder of photos to a grid and moving around it",
    shortcuts: [{ keys: ["Tab"], label: "Toggle grid view" }],
  },
];

export type MoreFeature = {
  title: string;
  body: string;
  keys?: string[];
};

export const moreFeatures: MoreFeature[] = [
  {
    title: "Select several items",
    keys: ["v"],
    body: "Mark items one by one with v, or a range with shift+j and shift+k. Then copy, cut or delete them together.",
  },
  {
    title: "Context menu",
    keys: ["⌘", "J"],
    body: "Sort the folder, add it to favorites, give it a color or set its jump key, without opening the config file.",
  },
  {
    title: "File operations",
    keys: ["⌘", "R"],
    body: "Rename, create files and folders, and move to Trash from the keyboard. New items are named right in the list.",
  },
  {
    title: "Filter as you type",
    keys: ["⌘", "F"],
    body: "Narrow down the current folder to the names that match.",
  },
  {
    title: "AirDrop",
    keys: ["⌘", "I"],
    body: "Share the selected item with a nearby device.",
  },
  {
    title: "Open in your terminal",
    keys: ["⌘", "T"],
    body: "Open the current folder in Terminal, iTerm, Warp, Ghostty or another terminal you set.",
  },
  {
    title: "Drag and drop",
    body: "Drag to and from other apps, several files at a time, for the moments when the mouse is faster.",
  },
  {
    title: "Signed and notarized",
    body: "HomeRun is signed with an Apple Developer ID and notarized by Apple. It updates itself when you agree to it.",
  },
];

export type Action = {
  name: string;
  description: string;
};

/** The scripts bundled in ../HomeRun/actions/. */
export const bundledActions: Action[] = [
  { name: "compress_to_zip.sh", description: "Zip the selection" },
  { name: "open_with_vscode.sh", description: "Open in VS Code" },
  { name: "convert_heic_to_png.sh", description: "Convert HEIC to PNG" },
  { name: "make_executable.sh", description: "chmod +x" },
  { name: "copy_path_to_clipboard.sh", description: "Copy absolute path" },
  { name: "reveal_in_finder.sh", description: "Reveal in Finder" },
];

export type Faq = {
  q: string;
  a: string;
};

export const faqs: Faq[] = [
  {
    q: "Does HomeRun replace Finder?",
    a: "It replaces the part of Finder you spend the most time in: moving around and acting on files. Finder stays on your Mac and keeps doing what it is good at — the desktop, disk mounting, sharing sheets. HomeRun is the window you open when you know where you are going and want to get there without touching the mouse.",
  },
  {
    q: "Do I need to know Vim?",
    a: "No. If you do, the muscle memory carries over on day one. If you do not, the four navigation keys are the main thing to learn, and the arrow keys work too. Many of the rest are ones you already use, such as ⌘C, ⌘V and space to preview.",
  },
  {
    q: "Can I change the keybindings?",
    a: "Yes, apart from h j k l, which are fixed. The global hotkey, the other shortcuts, jump targets and favorites all live in one TOML file at ~/.config/HomeRun/config.toml.",
  },
  {
    q: "Why isn't it on the Mac App Store?",
    a: "The App Store requires a sandbox, and HomeRun's entire job is reaching across your file system. The app is signed with an Apple Developer ID and notarized by Apple, so it opens without warnings, and updates are delivered in-app.",
  },
  {
    q: "Is it really free?",
    a: "Yes. HomeRun is open source under the MIT licence. There is no paid version, no trial period and no account.",
  },
  {
    q: "Does it work offline?",
    a: "Yes. The only thing HomeRun uses the network for is checking for updates, and it carries on normally when it cannot.",
  },
  {
    q: "Which Macs are supported?",
    a: "macOS 12 Monterey and later. HomeRun is developed and tested on Apple silicon. The download is a universal build that includes Intel, but it has not been tested on an Intel Mac.",
  },
  {
    q: "Is this about baseball?",
    a: "No. The name is about the home row — the keys your fingers rest on. HomeRun is a file browser for macOS. No bats involved.",
  },
];

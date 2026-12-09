import { mkdirSync, writeFileSync } from "node:fs";

// Wi-Fi Password Punchline Sprint — one single-line joke about Wi-Fi passwords.
// The joke pivots on the router: the password is taped underneath it, and the
// punchline turns on the one thing protecting the network — illegible handwriting.
// Tightened in revision: the em-dash snaps the setup straight into the punchline.
const JOKE =
  "Our Wi-Fi password is taped under the router — the most secure thing about my network is that nobody can read my handwriting.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");

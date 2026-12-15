#!/usr/bin/env node
const fs = require("fs");
const FILE = process.env.NOTES_FILE || "notes.txt";
const [cmd, ...rest] = process.argv.slice(2);
function load() { return fs.existsSync(FILE) ? fs.readFileSync(FILE, "utf8").split("\n").filter(Boolean) : []; }
if (cmd === "add") { fs.appendFileSync(FILE, rest.join(" ") + "\n"); }
else if (cmd === "list") { load().forEach((n, i) => console.log(`${i + 1}. ${n}`)); }
else { console.log("Usage: notes <add|list> [text]\n  add   add a note\n  list  lsit the notes"); }

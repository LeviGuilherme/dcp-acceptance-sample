#!/usr/bin/env node
const fs = require("fs");
const FILE = process.env.NOTES_FILE || "notes.txt";
const [cmd, ...rest] = process.argv.slice(2);

function load() {
  return fs.existsSync(FILE) ? fs.readFileSync(FILE, "utf8").split("\n").filter(Boolean) : [];
}

function format(notes, json) {
  if (json) return JSON.stringify(notes.map((text, i) => ({ number: i + 1, text })));
  return notes.map((text, i) => `${i + 1}. ${text}`).join("\n");
}

if (cmd === "add") {
  fs.appendFileSync(FILE, rest.join(" ") + "\n");
} else if (cmd === "list") {
  const out = format(load(), rest[0] === "--json");
  if (out) console.log(out);
} else if (cmd === "count") {
  console.log(load().length);
} else {
  console.log("Usage: notes <add|list|count> [text]\n  add          add a note\n  list         list the notes\n  list --json  the notes as JSON\n  count        the number of notes");
}

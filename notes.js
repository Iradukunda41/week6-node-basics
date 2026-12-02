import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"

const notesFile = path.join(import.meta.dirname, "notes.json")

async function loadJSON(file, fallback) {
  try {
    return JSON.parse(await readFile(file, "utf8"))
  } catch (err) {
    if (err.code === "ENOENT") return fallback
    throw err
  }
}

async function saveNotes(notes) {
  await writeFile(notesFile, JSON.stringify(notes, null, 2))
}

async function addNote(text) {
  if (!text) {
    console.error('Usage: node notes.js add "your note"')
    process.exit(1)
  }
  const notes = await loadJSON(notesFile, [])
  notes.push(text)
  await saveNotes(notes)
  console.log(`Added: ${text}`)
}

async function listNotes() {
  const notes = await loadJSON(notesFile, [])
  if (notes.length === 0) {
    console.log("No notes yet.")
    return
  }
  notes.forEach((note, i) => console.log(`${i + 1}. ${note}`))
}

async function removeNote(number) {
  const notes = await loadJSON(notesFile, [])
  const index = Number(number) - 1
  if (!Number.isInteger(index) || index < 0 || index >= notes.length) {
    console.error("Invalid note number. Use 'list' to see numbers.")
    process.exit(1)
  }
  const [removed] = notes.splice(index, 1)
  await saveNotes(notes)
  console.log(`Removed: ${removed}`)
}

async function clearNotes() {
  await saveNotes([])
  console.log("All notes cleared.")
}

function showHelp() {
  console.log(`Usage:
  node notes.js add "text"   Add a note
  node notes.js list         List notes
  node notes.js remove <n>   Remove note number n
  node notes.js clear        Delete all notes`)
}

const [command, arg] = process.argv.slice(2)

switch (command) {
  case "add":
    await addNote(arg)
    break
  case "list":
    await listNotes()
    break
  case "remove":
    await removeNote(arg)
    break
  case "clear":
    await clearNotes()
    break
  default:
    showHelp()
    process.exit(1)
}

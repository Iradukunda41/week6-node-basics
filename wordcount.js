import { readFile } from "node:fs/promises"

const file = process.argv[2]

if (!file) {
  console.error("Usage: node wordcount.js <file>")
  process.exit(1)
}

try {
  const text = await readFile(file, "utf8")
  const lines = text.trim() === "" ? 0 : text.trimEnd().split("\n").length
  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length
  const chars = text.length

  console.log(`Lines: ${lines}`)
  console.log(`Words: ${words}`)
  console.log(`Characters: ${chars}`)
} catch (err) {
  if (err.code === "ENOENT") {
    console.error(`Sorry, the file "${file}" does not exist.`)
    process.exit(1)
  }
  throw err
}
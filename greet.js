import { parseArgs } from "node:util"

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    lang: { type: "string", default: "en" },
  },
})

const name = positionals[0]

if (!name) {
  console.error("Usage: node greet.js <name> [--lang=rw|en]")
  process.exit(1)
}

const greeting = values.lang === "rw" ? "Muraho" : "Hello"
console.log(`${greeting} ${name}!`)

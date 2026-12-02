import os from "node:os"

const freeMB = Math.round(os.freemem() / 1024 / 1024)

console.log("Platform:", os.platform())
console.log("CPUs:", os.cpus().length)
console.log("Free memory:", freeMB, "MB")
console.log("Home directory:", os.homedir())
console.log("Node version:", process.version)

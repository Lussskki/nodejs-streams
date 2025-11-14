const fs = require('node:fs')

const rs = fs.createReadStream('./bigfile.txt')

let chunkIndex = 0
let lastTime = performance.now()

rs.on('data', chunk => {
  const now = performance.now()
  const delta = now - lastTime

  console.log(`Chunk #${++chunkIndex} | Size: ${chunk.length} bytes | Time since last chunk: ${delta.toFixed(3)}ms`)

  lastTime = now
})

rs.on('end', () => {
  console.log("DONE")
})

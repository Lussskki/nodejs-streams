const fs = require('node:fs')

const rs = fs.createReadStream('file.txt')

rs.on('readable', () => {
  let chunck = rs.read()
  while(chunck !== null) {
    console.log(chunck)
    chunck = rs.read()
  }
})
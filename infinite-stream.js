const { Readable } = require('node:stream');
const crypto = require('node:crypto');

class InfiniteRandom extends Readable {
  _read(size) {
    this.push(crypto.randomBytes(size));
  }
}

const rs = new InfiniteRandom();
let size = 0;

rs.on('data', data => {
  size += data.length;
  console.log('File size:', size);
});

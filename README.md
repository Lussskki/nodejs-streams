# Node.js Streams — Learning & Experiments

This repository contains a collection of small Node.js programs demonstrating how
Readable, Writable, Transform, and Duplex streams work, how chunking happens,
and how `pipe()`, `pipeline()`, async iterators, and backpressure behave in real scenarios.

All examples are built using **pure Node.js core modules** (`fs`, `stream`, `zlib`),
without any external libraries.
---
## Examples Overview

### 1. **read-stream.js**
Demonstrates how a **Readable Stream** works using `fs.createReadStream()`.  
Logs each chunk of `"file.txt"` to the console.

Key concepts:
- `data` event  
- chunk-by-chunk reading  
- end event  

---

### 2️. **paused-stream.js**
Shows **paused mode** of streams using the `readable` event.  
Manually pulls data using `rs.read()` in a loop.

Key concepts:
- paused mode  
- manual chunk extraction  
- no automatic flow  

---

### 3️. **for-await-read-stream.js**
Uses `for await...of` syntax to iterate over a Readable Stream asynchronously.

Key concepts:
- streams as async iterables  
- clean syntax  
- auto backpressure handling  

---

### 4️. **pipe-stream.js**
Streams data directly from a file to `process.stdout`.

Key concepts:
- `rs.pipe(dest)`  
- flowing mode  
- automatic data forwarding  

---

### 5️. **writable-stream.js**
Demonstrates a Writable Stream.  
Shows how backpressure builds when writing too much data too fast.

Key concepts:
- Writable internal buffer  
- highWaterMark  
- memory usage growth  

---

### 6️. **infinite-stream.js**
Creates a pseudo-infinite data stream (like `/dev/urandom`) and tracks the total size of generated data.

Key concepts:
- continuous Readable stream  
- measuring bytes  
- simulation of infinite source  

---

### 7️. **stream-speed.js**
Measures how long it takes between chunks while reading large files.

Key concepts:
- performance measurement  
- SSD vs RAM behavior  
- variability in chunk timings  

---

### 8️. **stream-chaining.js**
Demonstrates **stream chaining** using Gzip compression.
Readable → Gzip Transform → Writable


Key concepts:
- Transform streams  
- compression  
- chaining multiple streams  

---

## Requirements

- Node.js v18+
- No external libraries required

---

## ▶ Running Examples

```bash
    node read-stream.js
    node paused-stream.js
    node for-await-read-stream.js
    node pipe-stream.js
    node writable-stream.js
    node infinite-stream.js
    node stream-speed.js
    node stream-chaining.js
```

❤️ Author

Luka/Sony Guledani   
Practice project for learning Node.js internal streaming architecture.
// Generates the "Fig. 1" tenure-bar mark as PNG/ICO/SVG. Usage: node scripts/make-icons.js public
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const out = process.argv[2];
const PAPER = [0xf2, 0xed, 0xe3];
const INK = [0x1a, 0x17, 0x12];
const RED = [0xb5, 0x2f, 0x16];

// Design space 32x32
const BARS = [
  {x: 5, y: 7, w: 14, h: 5, c: INK},
  {x: 9, y: 13.5, w: 14, h: 5, c: INK},
  {x: 13, y: 20, w: 14, h: 5, c: RED}
];

function inRoundRect(x, y, s, r) {
  if (x < 0 || y < 0 || x > s || y > s) return false;
  if (r <= 0) return true;
  const cx = x < r ? r : x > s - r ? s - r : x;
  const cy = y < r ? r : y > s - r ? s - r : y;
  return (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
}

function sample(u, v, radius) {
  if (!inRoundRect(u, v, 32, radius)) return null;
  for (const b of BARS) {
    if (u >= b.x && u < b.x + b.w && v >= b.y && v < b.y + b.h) return b.c;
  }
  return PAPER;
}

function render(size, radius) {
  const N = 6; // supersampling per axis
  const px = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let r = 0,
        g = 0,
        b = 0,
        a = 0;
      for (let sy = 0; sy < N; sy++) {
        for (let sx = 0; sx < N; sx++) {
          const u = ((x + (sx + 0.5) / N) / size) * 32;
          const v = ((y + (sy + 0.5) / N) / size) * 32;
          const c = sample(u, v, radius);
          if (c) {
            r += c[0];
            g += c[1];
            b += c[2];
            a++;
          }
        }
      }
      const i = (y * size + x) * 4;
      if (a) {
        px[i] = Math.round(r / a);
        px[i + 1] = Math.round(g / a);
        px[i + 2] = Math.round(b / a);
      }
      px[i + 3] = Math.round((a / (N * N)) * 255);
    }
  }
  return png(size, px);
}

const CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return buf => {
    let c = 0xffffffff;
    for (const byte of buf) c = t[(c ^ byte) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };
})();

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(CRC(td));
  return Buffer.concat([len, td, crc]);
}

function png(size, px) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    px.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, {level: 9})),
    chunk("IEND", Buffer.alloc(0))
  ]);
}

function ico(images) {
  const head = Buffer.alloc(6 + images.length * 16);
  head.writeUInt16LE(0, 0);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(({size, data}, i) => {
    const e = 6 + i * 16;
    head[e] = size >= 256 ? 0 : size;
    head[e + 1] = size >= 256 ? 0 : size;
    head.writeUInt16LE(1, e + 4);
    head.writeUInt16LE(32, e + 6);
    head.writeUInt32LE(data.length, e + 8);
    head.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...images.map(im => im.data)]);
}

const hex = c => "#" + c.map(n => n.toString(16).padStart(2, "0")).join("");
const barsSvg = fill =>
  BARS.map(
    b =>
      `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="${
        fill || hex(b.c)
      }"/>`
  ).join("");

const write = (name, data) => fs.writeFileSync(path.join(out, name), data);

const small = s => render(s, 6); // rounded tile for tabs
const bleed = s => render(s, 0); // full-bleed; OS applies its own mask

write("favicon-16x16.png", small(16));
write("favicon-32x32.png", small(32));
write(
  "favicon.ico",
  ico([16, 32, 48].map(size => ({size, data: small(size)})))
);
write("apple-touch-icon.png", bleed(180));
write("android-chrome-192x192.png", bleed(192));
write("android-chrome-384x384.png", bleed(384));
write("favicon.png", bleed(512));
write("mstile-150x150.png", bleed(150));
write(
  "favicon.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="${hex(
    PAPER
  )}"/>${barsSvg()}</svg>\n`
);
write(
  "safari-pinned-tab.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${barsSvg(
    "#000"
  )}</svg>\n`
);
console.log("icons written to", out);

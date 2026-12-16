// Snowman on His First Beach Job: The Melting Ice Cream Seller.
// The final image (entry.png beside this file, 1024x1024 PNG,
// 550,232 bytes) is copied byte-for-byte to the output directory:
// the snowman sits in a galvanised ice tub as his workstation,
// cap and bow tie on, thumbs up, his own melt dripping into the
// shaved-ice cups he sells to a queue of crabs. See FUNNEL.md
// for why the tub workstation beats the saturated standing pose.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [join(here, "entry.png"), join(process.cwd(), "entry.png")];
const source = candidates.find((p) => existsSync(p));
if (!source) throw new Error("entry.png not found beside main.ts or in cwd");

const bytes = readFileSync(source);
if (bytes.length > 1024 * 1024) throw new Error(`entry.png is ${bytes.length} bytes, over 1 MiB`);
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) throw new Error(`entry.png is ${width}x${height}, gate is 1024x1024`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), bytes);
console.log(`wrote entry.png: ${bytes.length} bytes, ${width}x${height}`);

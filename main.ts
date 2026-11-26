// Texts From Your Future Self — rebuild #2 (Kirana, sesi segar).
// Satu teks dari dirimu di masa depan; ditulis deterministik ke /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// Button akhir 4 kata: bukti yang dia awetkan 27 tahun.
const ENTRY = "Future you here. I finally confessed to Mrs. Kowalski about her window in 1998. She knew for 27 years. She laminated the receipt.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
chmodSync("/output/entry.txt", 0o644);

import { mkdirSync, writeFileSync } from "node:fs";

// The printer's comeback: 14,203 sheets fed without thanks, one jam,
// and the humans answer with a thump. The last word is the punchline.
const LINE =
  "I have fed you 14,203 sheets without a word of thanks. One jam and you thump me like a vending machine. I am a printer, not a piñata.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

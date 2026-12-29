const fs = require("fs");
const path = require("path");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// One line (191 characters, no trailing newline): a line end counts toward
// the 200-character cap, and the smaller text wins an exact tie.
const line = 'Mix 1 cup flour, 1 tsp baking powder, 1 tbsp sugar, 3/4 cup milk, 1 egg; rest 10 mins; medium heat; flip when edges dry and center bubbles burst; add a splash of club soda for ultimate fluff.';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), line, "utf8");

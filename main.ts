import { writeFileSync } from "node:fs"; import { dirname, join } from "node:path"; import { fileURLToPath } from "node:url";
const excuse="I stopped here because floor 7 keeps pressing me with wet umbrellas and calling it weather, and even a lift has one boundary.";
if(excuse.length>160||!excuse.startsWith("I ")) throw new Error("bad excuse");
writeFileSync(join(dirname(fileURLToPath(import.meta.url)),"entry.txt"),excuse+"\n","utf8"); console.log(excuse);

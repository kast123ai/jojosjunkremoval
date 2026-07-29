const path = require("node:path");

process.chdir(path.join(__dirname, ".."));
process.argv = [process.argv[0], process.argv[1], "dev"];

require("next/dist/bin/next");

const fs = require('fs');
const { webcrack } = require('@bratel/webcrack');

const input = fs.readFileSync('renderer.js', 'utf8');

(async () => {
    const result = await webcrack(input);
// console.log(result.code);
// console.log(result.bundle);
await result.save('output-dir');
})();

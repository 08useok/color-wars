const fs=require('fs');
const files=['assets/release90-motion/atlas.js','allies-90.js','third-forms-90.js','talents-90.js','catfruit90-data.js','catfruit-90.js'];
for(const file of files)if(!fs.existsSync(file))throw Error('Missing '+file);
let html=fs.readFileSync('red-battle-doge.html','utf8'),harness=fs.readFileSync('scripts/full-harness.cjs','utf8');
for(const f of files){if(!html.includes('src="'+f+'?'))html=html.replace('<script src="deck-slots.js', '<script src="'+f+'?v=1"></script>\n<script src="deck-slots.js');if(!harness.includes("'"+f+"'"))harness=harness.replace("'deck-slots.js'","'"+f+"','deck-slots.js'");}
fs.writeFileSync('red-battle-doge.html',html);fs.writeFileSync('scripts/full-harness.cjs',harness);

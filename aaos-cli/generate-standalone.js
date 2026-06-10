/**
 * AAOS Self-Contained Script Generator
 * 
 * Reads all 7 .antigravity-ai files, compresses them with gzip+base64,
 * and embeds them into a single portable aaos-init.js that anyone can run.
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const SOURCE_DIR = path.join(__dirname, '..', '.antigravity-ai');
const OUTPUT_FILE = path.join(__dirname, '..', 'aaos-init.js');

// Read all .md files
const files = fs.readdirSync(SOURCE_DIR).filter(f => f.endsWith('.md')).sort();
console.log(`Found ${files.length} files to embed.`);

// Compress each file
const payload = {};
let totalRaw = 0;
let totalCompressed = 0;

for (const file of files) {
  const content = fs.readFileSync(path.join(SOURCE_DIR, file), 'utf-8');
  const compressed = zlib.gzipSync(Buffer.from(content, 'utf-8'));
  const b64 = compressed.toString('base64');
  payload[file] = b64;
  totalRaw += content.length;
  totalCompressed += b64.length;
  console.log(`  ✔ ${file} (${(content.length/1024).toFixed(1)}KB → ${(b64.length/1024).toFixed(1)}KB)`);
}

console.log(`\nTotal: ${(totalRaw/1024).toFixed(1)}KB → ${(totalCompressed/1024).toFixed(1)}KB (${((totalCompressed/totalRaw)*100).toFixed(0)}%)`);

// Build the output script
const payloadJSON = JSON.stringify(payload);

const script = `#!/usr/bin/env node
/**
 * AAOS-INIT — Autonomous Agentic Operating System Initializer
 * Self-contained. No dependencies. No npm needed.
 * Run: node aaos-init.js
 * 
 * Project Olympus V1.0 | 4 Roles | 8-Step Pipeline | 7 Core Files
 */
const fs=require('fs'),path=require('path'),zlib=require('zlib');
const B='\\x1b[1m',D='\\x1b[2m',R='\\x1b[0m',G='\\x1b[32m',C='\\x1b[36m',Y='\\x1b[33m',RE='\\x1b[31m',W='\\x1b[97m',BG='\\x1b[44m',M='\\x1b[35m';
function banner(){console.log('');console.log(C+B+'  ╔═══════════════════════════════════════════════════════════╗'+R);console.log(C+B+'  ║                                                           ║'+R);console.log(C+B+'  ║   '+W+BG+' ▲ AAOS — Autonomous Agentic Operating System '+R+C+B+'        ║'+R);console.log(C+B+'  ║                                                           ║'+R);console.log(C+B+'  ║   '+R+D+'Project Olympus • Antigravity IDE'+R+C+B+'                      ║'+R);console.log(C+B+'  ║   '+R+D+'4 Roles • 8-Step Pipeline • 7 Core Files'+R+C+B+'               ║'+R);console.log(C+B+'  ║                                                           ║'+R);console.log(C+B+'  ╚═══════════════════════════════════════════════════════════╝'+R);console.log('');}
const FILES=${payloadJSON};
const PHASES={'SYSTEM_PROMPT.md':'⚖️  Master Core Directives','ACTIVATION_PROMPT.md':'⚖️  Master Core Directives','CONSTITUTION.md':'⚖️  Master Core Directives','ORCHESTRATION.md':'🎯 Execution & Workspace Integrity','MEMORY.md':'🎯 Execution & Workspace Integrity','WORKSPACE_CONSISTENCY.md':'🎯 Execution & Workspace Integrity','KNOWLEDGE.md':'🎯 Execution & Workspace Integrity'};
function main(){
const args=process.argv.slice(2),flags=args.filter(a=>a.startsWith('--')),pos=args.filter(a=>!a.startsWith('--'));
if(flags.includes('--help')||flags.includes('-h')){banner();console.log(B+'Usage:'+R);console.log('  '+C+'node aaos-init.js'+R+'              Initialize in current directory');console.log('  '+C+'node aaos-init.js ./myapp'+R+'      Initialize in ./myapp');console.log('  '+C+'node aaos-init.js --list'+R+'       List all files');console.log('  '+C+'node aaos-init.js --check'+R+'      Check if initialized');console.log('  '+C+'node aaos-init.js --force'+R+'      Overwrite existing');console.log('  '+C+'node aaos-init.js --verbose'+R+'    Show file sizes');console.log('');return;}
if(flags.includes('--list')){banner();console.log(B+'AAOS contains '+Object.keys(FILES).length+' specification files:'+R+'\\n');let cp='';for(const f of Object.keys(FILES).sort()){if(PHASES[f]&&PHASES[f]!==cp){cp=PHASES[f];console.log('\\n  '+B+cp+R);}console.log('    '+D+'├─'+R+' '+f);}console.log('');return;}
const td=path.resolve(pos[0]||'.'),ad=path.join(td,'.antigravity-ai'),force=flags.includes('--force'),verbose=flags.includes('--verbose');
banner();
if(flags.includes('--check')){if(!fs.existsSync(ad)){console.log('  '+RE+'✖ AAOS NOT initialized in '+td+R);console.log('  '+D+'Run: node aaos-init.js'+R+'\\n');return;}let f=0,m=0;for(const fi of Object.keys(FILES)){if(fs.existsSync(path.join(ad,fi)))f++;else{console.log('  '+RE+'✖ Missing: '+fi+R);m++;}}console.log('\\n  '+B+'Found:'+R+'   '+G+f+R+' / '+Object.keys(FILES).length);if(m>0)console.log('  '+B+'Missing:'+R+' '+RE+m+R);else console.log('  '+G+B+'All files present ✔'+R);console.log('');return;}
if(!fs.existsSync(td)){console.log(Y+'📁 Creating: '+td+R);fs.mkdirSync(td,{recursive:true});}
if(fs.existsSync(ad)&&!force){console.log(RE+B+'  ✖ Error:'+R+' '+RE+'.antigravity-ai/ already exists'+R);console.log(D+'  Use --force to overwrite'+R+'\\n');process.exit(1);}
if(!fs.existsSync(ad))fs.mkdirSync(ad,{recursive:true});
console.log(B+'  Initializing AAOS in: '+C+td+R+'\\n');
let cp='',copied=0;
for(const f of Object.keys(FILES).sort()){if(PHASES[f]&&PHASES[f]!==cp){cp=PHASES[f];console.log('  '+B+cp+R);}
try{const buf=Buffer.from(FILES[f],'base64');const content=zlib.gunzipSync(buf).toString('utf-8');fs.writeFileSync(path.join(ad,f),content,'utf-8');if(verbose){console.log('    '+G+'✔'+R+' '+f+' '+D+'('+(content.length/1024).toFixed(1)+' KB)'+R);}else{console.log('    '+G+'✔'+R+' '+f);}copied++;}catch(e){console.log('    '+RE+'✖'+R+' '+f+' '+D+'('+e.message+')'+R);}}
console.log('\\n  '+B+'📂 Local JSON Memory System'+R);
const md=path.join(ad,'MEMORY');if(!fs.existsSync(md))fs.mkdirSync(md,{recursive:true});
const mfs={
  'tasks.json': JSON.stringify({task_id:'',project_name:'',execution_mode:'Standard',current_step:'Step 1 (Understand Project)',checklist:[]},null,2),
  'decisions.json': JSON.stringify({decisions:[]},null,2),
  'failures.json': JSON.stringify({errors_log:[]},null,2),
  'successes.json': JSON.stringify({success_patterns:[]},null,2)
};
for(const [fn,content] of Object.entries(mfs)){
  const fp=path.join(md,fn);
  if(!fs.existsSync(fp)||force){
    fs.writeFileSync(fp,content,'utf-8');
    console.log('    '+G+'✔'+R+' .antigravity-ai/MEMORY/'+fn+' (initialized)');
  }else{
    console.log('    '+G+'✔'+R+' .antigravity-ai/MEMORY/'+fn+' (exists)');
  }
}
console.log('\\n  '+B+'🧠 Karpathy-style LLM Knowledge Layer'+R);
const kd=path.join(ad,'KNOWLEDGE');if(!fs.existsSync(kd))fs.mkdirSync(kd,{recursive:true});
const sds=['concepts','decisions','patterns','lessons','research','sources'];
for(const sd of sds){
  const sdp=path.join(kd,sd);if(!fs.existsSync(sdp))fs.mkdirSync(sdp,{recursive:true});
  const gkp=path.join(sdp,'.gitkeep');if(!fs.existsSync(gkp)||force)fs.writeFileSync(gkp,'','utf-8');
}
const kfs={
  'index.md': '# KNOWLEDGE INDEX\\n\\n> Last updated: 2026-06-10\\n\\n---\\n\\n## Concepts\\n\\n| Page | Summary |\\n|------|---------|\\n| *(No entries yet)* | Knowledge compounds as projects are completed |\\n\\n## Decisions\\n\\n| Page | Summary |\\n|------|---------|\\n| *(No entries yet)* | Long-term architecture decisions and rationale |\\n\\n## Patterns\\n\\n| Page | Summary |\\n|------|---------|\\n| *(No entries yet)* | Reusable implementation patterns and templates |\\n\\n## Lessons\\n\\n| Page | Summary |\\n|------|---------|\\n| *(No entries yet)* | Distilled learnings and cognitive retrospectives |\\n\\n## Research\\n\\n| Page | Summary |\\n|------|---------|\\n| *(No entries yet)* | Deep research findings and domain analysis |\\n\\n## Sources\\n\\n| Page | Summary |\\n|------|---------|\\n| *(No entries yet)* | Reference bibliography and external citations |\\n',
  'log.md': '# KNOWLEDGE LOG\\n\\n> Append-only chronological timeline of knowledge events.\\n\\n---\\n\\n## 2026-06-10\\n\\n- [INIT] Knowledge layer initialized — Karpathy-style LLM Wiki for Project Olympus V1.0\\n'
};
for(const [fn,content] of Object.entries(kfs)){
  const fp=path.join(kd,fn);
  if(!fs.existsSync(fp)||force){
    fs.writeFileSync(fp,content,'utf-8');
    console.log('    '+G+'✔'+R+' .antigravity-ai/KNOWLEDGE/'+fn+' (initialized)');
  }else{
    console.log('    '+G+'✔'+R+' .antigravity-ai/KNOWLEDGE/'+fn+' (exists)');
  }
}
console.log('');console.log(C+B+'  ═══════════════════════════════════════════════════════'+R);console.log(G+B+'  ✔ AAOS Initialized Successfully!'+R);console.log(C+B+'  ═══════════════════════════════════════════════════════'+R);console.log('');
console.log('  '+B+'Files created:'+R+'    '+G+copied+R+' / '+Object.keys(FILES).length);
console.log('  '+B+'Memory files:'+R+'     '+G+'4 JSON logs'+R);
console.log('  '+B+'Knowledge files:'+R+'  '+G+'2 seed files, 6 subdirectories'+R);
console.log('  '+B+'Location:'+R+'         '+C+ad+R);
console.log('');
console.log('  '+B+'Next steps:'+R);
console.log('  '+D+'1.'+R+' Open project in '+C+'Antigravity IDE'+R);
console.log('  '+D+'2.'+R+' Start a new conversation');
console.log('  '+D+'3.'+R+' Paste the activation prompt from '+C+'.antigravity-ai/ACTIVATION_PROMPT.md'+R);
console.log('  '+D+'4.'+R+' Describe your project — the AAOS will handle the rest');
console.log('');
}
main();
`;

fs.writeFileSync(OUTPUT_FILE, script, 'utf-8');
const outputSize = fs.statSync(OUTPUT_FILE).size;
console.log(`\n✅ Generated: ${OUTPUT_FILE}`);
console.log(`   Size: ${(outputSize/1024).toFixed(1)} KB`);
console.log(`   Run anywhere: node aaos-init.js`);

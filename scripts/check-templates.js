const fs=require('node:fs');const path=require('node:path');const root=path.resolve(__dirname,'..'),pages=path.join(root,'pages');
const decoder=new TextDecoder('utf-8',{fatal:true}),app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const referenced=new Set([...app.matchAll(/loadPageTemplate\(\s*["']([^"']+)["']/g)].map(m=>m[1]));
const errors=[],features=new Set(),modules=new Set();
function walk(dir,rel=''){
 for(const e of fs.readdirSync(dir,{withFileTypes:true})){
  const child=rel?`${rel}/${e.name}`:e.name,full=path.join(dir,e.name);
  if(e.isDirectory()){if(!rel)features.add(e.name);else modules.add(child);walk(full,child)}
  else if(!['index.html','style.css'].includes(e.name))errors.push(`Unexpected file: pages/${child}`);
 }
}
walk(pages);
for(const name of referenced){
 const parts=name.split('/');if(parts.length!==2){errors.push(`Template key must be feature/module: ${name}`);continue}
 const dir=path.join(pages,...parts);
 for(const filename of ['index.html','style.css']){const file=path.join(dir,filename);if(!fs.existsSync(file)){errors.push(`Missing asset: pages/${name}/${filename}`);continue}try{const content=decoder.decode(fs.readFileSync(file));if(content.includes('\uFFFD'))errors.push(`Replacement character: pages/${name}/${filename}`)}catch{errors.push(`Invalid UTF-8: pages/${name}/${filename}`)}}
}
for(const name of modules)if(!referenced.has(name))errors.push(`Orphan module folder: pages/${name}`);
for(const name of features)if(![...referenced].some(key=>key.startsWith(`${name}/`)))errors.push(`Orphan feature folder: pages/${name}`);
for(const name of new Set([...referenced].map(key=>key.split('/')[0])))if(!features.has(name))errors.push(`Missing feature folder: pages/${name}`);
for(const file of ['app.js','index.html','styles.css','README.md'])try{const c=decoder.decode(fs.readFileSync(path.join(root,file)));if(c.includes('\uFFFD'))errors.push(`Replacement character: ${file}`)}catch{errors.push(`Invalid UTF-8: ${file}`)}
if(errors.length){console.error(errors.join('\n'));process.exitCode=1}else console.log(`PASS: ${referenced.size} template keys match ${features.size} feature folders and ${modules.size} module folders; all pairs and UTF-8 valid.`);

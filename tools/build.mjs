import { readdir, readFile, writeFile, mkdir, cp, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';
const root=process.cwd(), out=path.join(root,'dist');
const config=JSON.parse(await readFile('deployment.json','utf8'));
const target=process.argv.includes('--cpanel')?'cpanel':'github';
const publicUrl=config[target]?.url || '';
if(publicUrl && !/^https:\/\//.test(publicUrl)) throw Error('URL HTTPS requise');
await rm(out,{recursive:true,force:true}); await mkdir(out,{recursive:true});
for(const name of config.publish) await cp(path.join(root,name),path.join(out,name),{recursive:true});
let html=await readFile(path.join(out,'index.html'),'utf8');
if(publicUrl){const base=publicUrl.replace(/\/?$/,'/');html=html.replace('</head>',`<link rel="canonical" href="${base}"><meta property="og:url" content="${base}"><meta property="og:image" content="${base}assets/og-cover.png"></head>`);}
await writeFile(path.join(out,'index.html'),html);
await writeFile(path.join(out,'.nojekyll'),'');
if(target==='cpanel') await writeFile(path.join(out,'.htaccess'),'DirectoryIndex index.html\n<IfModule mod_headers.c>\n<FilesMatch "^(service-worker\\.js|manifest\\.webmanifest)$">\nHeader set Cache-Control "no-cache"\n</FilesMatch>\n</IfModule>\n');
async function walk(dir){let files=[];for(const entry of await readdir(dir,{withFileTypes:true})){const p=path.join(dir,entry.name);files.push(...entry.isDirectory()?await walk(p):[p]);}return files;}
const files=(await walk(out)).filter(p=>!p.endsWith('service-worker.js')&&!p.endsWith('.htaccess')).sort();
const workerTemplate=await readFile('tools/service-worker-template.js','utf8');
const hash=createHash('sha256');hash.update(workerTemplate);for(const p of files)hash.update(await readFile(p));
const revision=hash.digest('hex').slice(0,16);
const shell=files.map(p=>'./'+path.relative(out,p).split(path.sep).join('/')).filter(p=>!p.startsWith('./.'));
const sw=workerTemplate.replace('__VERSION__',JSON.stringify(revision)).replace('__PREFIX__',JSON.stringify(config.cachePrefix)).replace('__SHELL__',JSON.stringify(shell));
await writeFile(path.join(out,'service-worker.js'),sw);
await writeFile('service-worker.js',sw);
console.log(JSON.stringify({target,publicUrl:publicUrl||'à renseigner',files:files.length,revision}));

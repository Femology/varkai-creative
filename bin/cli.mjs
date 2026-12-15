#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','skills','varkai-creative');
const prompt='Use the varkai-creative skill. Read SKILL.md, load relevant references, inspect the current website and preserve business-critical functionality. Establish original brand direction, remove generic UI, improve typography, breathing room, responsive layout, footer, copy and purposeful motion. Verify actual browser behavior, accessibility, SEO, security and performance. Use the release ledger for production and do not claim untested outcomes or deploy without approval.';
const [cmd,...args]=process.argv.slice(2);
try {
  if(cmd==='prompt'){console.log(prompt);}
  else if(cmd==='install'){
    const map={codex:'.agents/skills',claude:'.claude/skills',cursor:'.cursor/skills',antigravity:'.agents/skills'};
    if(args.length!==2||args[0]!=='--agent'||!Object.hasOwn(map,args[1]))throw Error('Usage: varkai-creative install --agent codex|claude|cursor|antigravity');
    const base=path.resolve(process.cwd(),map[args[1]]);
    // Do not traverse symlinks or replace existing skill folders.
    let current=process.cwd();
    for(const part of map[args[1]].split('/')){
      current=path.join(current,part);
      try {if(fs.lstatSync(current).isSymbolicLink()||!fs.statSync(current).isDirectory())throw Error('Unsafe install directory: '+current);}
      catch(e){if(e.code==='ENOENT')fs.mkdirSync(current);else throw e;}
    }
    const dest=path.join(base,'varkai-creative');
    fs.mkdirSync(dest); // exclusive: refuses overwrite even for an existing empty directory
    for (const name of fs.readdirSync(root)) fs.cpSync(path.join(root,name),path.join(dest,name),{recursive:true,errorOnExist:true,force:false});
    console.log('Installed '+dest+'\n\n'+prompt);
  } else if(cmd==='gate'){
    const result=spawnSync(process.execPath,[path.join(root,'scripts','gate.mjs'),...args],{stdio:'inherit'});
    process.exitCode=result.status??1;
  } else {console.log('varkai-creative prompt | install --agent codex|claude|cursor|antigravity | gate init|check FILE FULL_SHA');}
}catch(e){console.error(e.message);process.exitCode=1;}

// Build-time public downloads only. The delivered app never needs Node or a provider key.
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
export async function refreshEconomics({output=root}={}){
 const catalog=JSON.parse(await fs.readFile(path.join(root,'economic-catalog.json'),'utf8'));
 let old={series:{}};try{old=JSON.parse(await fs.readFile(path.join(output,'economic-data.json'),'utf8'))}catch{}
 const out={schema:1,collectedAt:new Date().toISOString(),method:'Public FRED CSV downloads, no API key. Revised latest-vintage data, not historical release vintages. Observation dates are period labels, not publication timestamps. Source-specific terms apply.',catalog,series:{...old.series},errors:[]};
 let cursor=0;await Promise.all(Array.from({length:3},async()=>{while(cursor<catalog.length){const meta=catalog[cursor++];try{const source=meta.csv+'&cosd=1776-07-04&coed='+new Date().toISOString().slice(0,10);const response=await fetch(source,{signal:AbortSignal.timeout(25000)});if(!response.ok)throw Error('HTTP '+response.status);const text=await response.text(),lines=text.trim().split(/\r?\n/),header=lines.shift().split(',');if(header[1]!==meta.id)throw Error('Unexpected CSV series identity');const rows=lines.map(line=>{const [date,v]=line.split(',');return [date,v&&v!=='.'&&Number.isFinite(Number(v))?Number(v):null]}).filter(r=>/^\d{4}-\d{2}-\d{2}$/.test(r[0]));if(!rows.some(r=>r[1]!==null))throw Error('No valid observations');const combined=new Map((old.series?.[meta.id]?.rows||[]).map(r=>[r[0],r]));for(const r of rows)combined.set(r[0],r);out.series[meta.id]={...meta,rows:[...combined.values()].sort((a,b)=>a[0].localeCompare(b[0])),fetchedAt:new Date().toISOString(),source,requestedStart:'1776-07-04',returnedStart:rows[0]?.[0]||null,coverageNote:'Maximum public source range requested; source inception, licensing and restricted series can limit the returned range. Latest revised observations, not historical release vintages.'};console.log(meta.id+': '+rows.length)}catch(e){out.errors.push({id:meta.id,error:e.message,retained:!!old.series?.[meta.id]});console.log(meta.id+': '+e.message)}}}));
 await fs.writeFile(path.join(output,'economic-data.json'),JSON.stringify(out));return out;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const d=await refreshEconomics();console.log(JSON.stringify({series:Object.keys(d.series).length,errors:d.errors}));}

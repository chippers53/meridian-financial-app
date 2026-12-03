import {atlasDocument} from './atlas-style.mjs';
import {researchSources,safeJS} from './research-build.mjs';
import fs from 'node:fs/promises';import path from 'node:path';import {gzipSync} from 'node:zlib';import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
export async function buildEconomicLab({output=root,bundle=null}={}){
 const pro=await researchSources(output);bundle||=JSON.parse(await fs.readFile(path.join(output,'data.json'),'utf8'));
 const economics=JSON.parse(await fs.readFile(path.join(output,'economic-data.json'),'utf8'));
 const stocks=Object.fromEntries(Object.entries(bundle.assets).map(([t,a])=>[t,{name:a.name,rows:a.rows,source:a.source,pricesFetchedAt:a.pricesFetchedAt}]));
 let html=await fs.readFile(path.join(output,'source/economic-lab.template.html'),'utf8');
 // String.replace is synchronous: read contents before inserting them.
 const css=(await fs.readFile(path.join(output,'source/economic-lab.css'),'utf8'))+'\n'+(await fs.readFile(path.join(output,'source/script-editor.css'),'utf8')),engine=await fs.readFile(path.join(output,'meridianscript.js'),'utf8'),app=(await fs.readFile(path.join(output,'chart-learning.js'),'utf8'))+'\n'+(await fs.readFile(path.join(output,'source/economic-lab.js'),'utf8'))+'\n'+(await fs.readFile(path.join(output,'source/script-editor.js'),'utf8'));
 html=html.replace('</head>',pro.prelude+"<script>document.documentElement.dataset.theme=\"midnight\";document.documentElement.dataset.design=\"atlas-cards\";</script>"+'</head>');html=html.replace('<main>', '<main><aside style="background:#fff9df;border-left:4px solid #b68b19;padding:12px"><strong>Personal portfolio · Educational use · Not investment advice.</strong> Data may be delayed or revised. Custom indicators and examples are exploratory; no predictive accuracy or profitability is implied.</aside>');html=html.replace('/* LAB_CSS */',()=>css).replace('<script>/* SCRIPT_ENGINE */</script>',()=>'<script id="meridianscript-engine">'+engine+'</script>').replace('/* LAB_APP */',()=>app).replace('<script id="lab-data" type="application/json">{}</script>',()=>'<script id="lab-data" type="application/json">'+JSON.stringify({economics,stocks}).replaceAll('<','\\u003c')+'</script>');
 html=atlasDocument(html,await fs.readFile(path.join(output,'source/atlas-layout.css'),'utf8'));await fs.writeFile(path.join(output,'economic-lab.html'),html);
 const packed={encoding:'gzip-base64',data:gzipSync(html,{level:9}).toString('base64')};
 const summary={collectedAt:economics.collectedAt,series:['DGS10','FEDFUNDS','UNRATE','CPIAUCSL','VIXCLS'].map(id=>{const s=economics.series[id],r=s?.rows.filter(r=>r[1]!==null).at(-1);return {id,name:s?.name,unit:s?.unit,url:s?.url,date:r?.[0],value:r?.[1]}})};
 return {packed,summary,html};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){const r=await buildEconomicLab();console.log(JSON.stringify({htmlBytes:Buffer.byteLength(r.html),packedBytes:r.packed.data.length}));}

import fs from 'node:fs/promises';import path from 'node:path';import {gzipSync} from 'node:zlib';import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
export async function buildRelease({output=root}={}){
 const bundle=JSON.parse(await fs.readFile(path.join(output,'data.json'),'utf8')),bootstrap=await fs.readFile(path.join(output,'source/release-bootstrap.js'),'utf8'),input=await fs.readFile(path.join(output,'index.html'),'utf8');
 const packed={encoding:'gzip-base64',data:gzipSync(JSON.stringify(bundle),{level:9}).toString('base64')};
 let html=input.replace(/<script id="snapshot" type="application\/json">[\s\S]*?<\/script>/,()=>'<script id="snapshot" type="application/json">'+JSON.stringify(packed)+'</script>');
 const toolsMatch=html.match(/const pages=(\{[^;]+\});const nav=document.createElement\('nav'\)/);if(toolsMatch){const links=Object.fromEntries(Object.keys(JSON.parse(toolsMatch[1])).map(k=>[k,null]));html=html.replace(toolsMatch[0],()=>"const pages="+JSON.stringify(links)+";const nav=document.createElement('nav')")}
 html=html.replace('<script id="app-script">','<script id="app-script" type="application/x-meridian">');
 html=html.replace(/<\/body>(?![\s\S]*<\/body>)/,'<script id="release-bootstrap">'+bootstrap+'</script></body>');
 html=html.replace('<body>','<body><a class="skip-link" href="#overview">Skip to market overview</a><p id="release-loading" role="status" aria-live="polite">Opening Meridian…</p>');
 html=html.replace('</head>','<link rel="manifest" href="./manifest.webmanifest"><link rel="icon" href="./meridian-icon.svg" type="image/svg+xml"><meta name="theme-color" content="#071522"></head>');
 await fs.writeFile(path.join(output,'release-index.html'),html);
 const archive=JSON.parse(await fs.readFile(path.join(output,'history-archive.json'),'utf8')),parts=[],chunks=[],entries=Object.entries(archive.entries),index={};
 for(let offset=0;offset<entries.length;offset+=48){const chunk=Object.fromEntries(entries.slice(offset,offset+48)),id='archive-chunk-'+parts.length;parts.push({id,symbols:Object.keys(chunk)});for(const [t,e]of Object.entries(chunk))index[t]={sha256:e.sha256,embedded:true};chunks.push('<script id="'+id+'" type="application/json">'+JSON.stringify(chunk)+'</script>')}
 const meta={schema:2,sourceSnapshot:archive.sourceSnapshot,preparedAt:archive.preparedAt,parts,index};
 const desktop=(toolsMatch?html.replace(/const pages=(\{[^;]+\});const nav=document.createElement\('nav'\)/,()=>toolsMatch[0]):html).replace(/<script id="history-archive" type="application\/json">[\s\S]*?<\/script>/,()=>'<script id="history-archive" type="application/json">'+JSON.stringify(meta)+'</script>'+chunks.join('')).replace('<link rel="manifest" href="./manifest.webmanifest">','').replace('<link rel="icon" href="./meridian-icon.svg" type="image/svg+xml">','');
 await fs.writeFile(path.join(output,'release-standalone.html'),desktop);
 const report={preparedAt:new Date().toISOString(),snapshotBytes:Buffer.byteLength(JSON.stringify(bundle)),packedSnapshotBytes:Buffer.byteLength(JSON.stringify(packed)),sourceWebsiteBytes:Buffer.byteLength(input),releaseWebsiteBytes:Buffer.byteLength(html),sourceDesktopBytes:(await fs.stat(path.join(output,'meridian-standalone.html'))).size,releaseDesktopBytes:Buffer.byteLength(desktop),archiveChunks:parts.length,chunkEntriesMax:48,historyCount:entries.length,method:'Lossless gzip snapshot unpacked/parsed in a worker; per-stock archive decoded in bounded chunks on demand. No prices or research observations discarded.'};
 await fs.writeFile(path.join(output,'PERFORMANCE-REPORT.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));return report;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await buildRelease();

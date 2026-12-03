async function optimizePortableDocument(doc,archive,snapshot){
 if(typeof CompressionStream==='undefined'||!doc.querySelector('#release-bootstrap'))return;
 const bytes=new Uint8Array(await new Response(new Blob([JSON.stringify(snapshot)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());let binary='';for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384));
 doc.querySelector('#snapshot').textContent=JSON.stringify({encoding:'gzip-base64',data:btoa(binary)});
 const entries=Object.keys(archive.entries),meta={schema:2,sourceSnapshot:archive.sourceSnapshot,preparedAt:archive.preparedAt,parts:[],index:{}},anchor=doc.querySelector('#history-archive');
 for(let offset=0;offset<entries.length;offset+=48){const id='archive-chunk-'+meta.parts.length,symbols=entries.slice(offset,offset+48),chunk={};for(const t of symbols){chunk[t]=archive.entries[t];meta.index[t]={sha256:chunk[t].sha256,embedded:true}}meta.parts.push({id,symbols});const node=doc.ownerDocument.createElement('script');node.id=id;node.type='application/json';node.textContent=JSON.stringify(chunk).replaceAll('<','\\u003c');anchor.after(node);if(offset%384===0)await new Promise(r=>setTimeout(r,0))}
 if(typeof globalThis.meridianPackResearchPages==='function')await globalThis.meridianPackResearchPages(doc);anchor.textContent=JSON.stringify(meta);doc.querySelector('link[rel=manifest]')?.remove();
}

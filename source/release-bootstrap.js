/* The delivered application is still static and self-contained. */
(async function(){
 const status=document.getElementById('release-loading'),start=performance.now();
 const show=t=>{if(status)status.textContent=t};
 try{
  const raw=document.getElementById('snapshot').textContent,packed=JSON.parse(raw);
  if(packed.encoding==='gzip-base64'){
   show('Opening your included market snapshot…');
   const code=`self.onmessage=async e=>{try{const b=Uint8Array.from(atob(e.data),c=>c.charCodeAt(0));const text=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text();postMessage({snapshot:JSON.parse(text)})}catch(error){postMessage({error:String(error)})}}`;
   async function unpack(){const bytes=Uint8Array.from(atob(packed.data),c=>c.charCodeAt(0));return JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text())}
   try{globalThis.__meridianSnapshot=await new Promise((resolve,reject)=>{const u=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));let w;try{w=new Worker(u)}catch(e){URL.revokeObjectURL(u);reject(e);return}URL.revokeObjectURL(u);const timer=setTimeout(()=>{w.terminate();reject(Error('Snapshot worker timed out'))},45000);w.onmessage=e=>{clearTimeout(timer);w.terminate();e.data.error?reject(Error(e.data.error)):resolve(e.data.snapshot)};w.onerror=e=>{clearTimeout(timer);w.terminate();reject(Error('Snapshot worker unavailable'))};w.postMessage(packed.data)})}catch{globalThis.__meridianSnapshot=await unpack()}
  }else globalThis.__meridianSnapshot=packed;
  globalThis.__meridianStartup={unpackMs:Math.round(performance.now()-start),packed:packed.encoding==='gzip-base64'};
  show('Preparing charts and saved research…');
  const app=document.createElement('script');app.id='meridian-running-app';app.textContent=document.getElementById('app-script').textContent;document.body.append(app);
  if(status)status.remove();delete globalThis.__meridianSnapshot;
 }catch(error){show('This copy could not open: '+error.message+'. Use a current Chrome, Edge, or Firefox browser, or restore a fresh copy.');if(status)status.setAttribute('role','alert')}
})();

async function decodePublishedSnapshot(value){
 if(value?.encoding!=='gzip-base64')return value;
 if(typeof value.data!=='string'||value.data.length>30000000)throw Error('Compressed snapshot exceeds the supported transfer size.');
 const bytes=Uint8Array.from(atob(value.data),c=>c.charCodeAt(0));if(bytes.length<18||new DataView(bytes.buffer).getUint32(bytes.length-4,true)>120000000)throw Error('Invalid or oversized compressed snapshot.');
 async function direct(){return JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text())}
 if(typeof Worker==='undefined')return direct();
 try{return await new Promise((resolve,reject)=>{const code=`self.onmessage=async e=>{try{postMessage({value:JSON.parse(await new Response(new Blob([e.data]).stream().pipeThrough(new DecompressionStream('gzip'))).text())})}catch(e){postMessage({error:String(e)})}}`,url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));let worker;try{worker=new Worker(url)}catch(e){URL.revokeObjectURL(url);reject(e);return}URL.revokeObjectURL(url);const timer=setTimeout(()=>{worker.terminate();reject(Error('Snapshot unpack timeout'))},45000);worker.onmessage=e=>{clearTimeout(timer);worker.terminate();e.data.error?reject(Error(e.data.error)):resolve(e.data.value)};worker.onerror=()=>{clearTimeout(timer);worker.terminate();reject(Error('Snapshot unpack worker failed'))};worker.postMessage(bytes)})}catch{return direct()}
}

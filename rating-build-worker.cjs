const {parentPort}=require('node:worker_threads'),E=require('./engine.js'),R=require('./ratings-engine.js');
parentPort.on('message',input=>{try{parentPort.postMessage({result:R.rate({catalog:E.catalog,calculate:E.calculate,...input})})}catch(error){parentPort.postMessage({error:error.message})}});

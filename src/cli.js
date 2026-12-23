import {readFileSync} from 'node:fs';
import {study} from './phase.js';
try{
  console.log(JSON.stringify(study(JSON.parse(readFileSync(process.argv[2]??'examples/startup.json','utf8')))));
}catch(e){console.error(JSON.stringify({error:e.message}));process.exitCode=1;}

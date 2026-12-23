import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const read=f=>readFileSync(f,'utf8');
const modules=['phase','app'].map(n=>read('src/'+n+'.js').replace(/^import .*;$/gm,'').replace(/^export /gm,''));
const html=read("src/index.html").replace("/*style*/",()=>read("src/style.css"))
 .replace('/*script*/',()=>['const defaults='+read('examples/startup.json').trim()+';',...modules].join('\n'));
mkdirSync('dist',{recursive:true});
writeFileSync('dist/index.html',html);

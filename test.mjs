import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';

const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const paths=[];
const ctx=new Proxy({moveTo(x,y){paths.push([x,y])}}, {get:(o,k)=>o[k]??(()=>{})});
const elements=new Map();
function select(id){
  if(!elements.has(id)) elements.set(id,{
    clientWidth:800,clientHeight:250,getContext:()=>ctx,
    append(){}, setAttribute(k,v){this[k]=v}, click(){this.onclick()}
  });
  return elements.get(id);
}
const env={window:{},devicePixelRatio:1, document:{querySelector:select,createElement:()=>({append(){}})}};
runInNewContext(html.split('<script>')[1].split('</script>')[0],env);
assert.equal(paths.length,2); // pen lifted once across the gap
assert.ok(select('#gaps').textContent.endsWith(': 1'));
select('#cursor').value=32;
select('#cursor').oninput();
assert.equal(select('#ph b').textContent,'8.50');
runInNewContext("key='ec';draw()",env);
assert.equal(select('#ec')['aria-pressed'],true);
const open=text=>select('#file').onchange({target:{files:[{name:'export.json',text:async()=>text}]}});
await open(readFileSync(new URL('./sample.json',import.meta.url),'utf8'));
assert.equal(select('#name').textContent,'export.json');
await open('[]');
assert.ok(select('#error').textContent);
assert.equal(select('#name').textContent,'export.json');

await open(JSON.stringify([{time:1, ph:6, ec:1, temp:21},{time:2, ph:7, ec:2, temp:22}]));
assert.equal(select('#summary').textContent,'Mín. 1.00  ·  Media 1.50  ·  Máx. 2.00');
assert.ok(select('#cursor')['aria-valuetext'].includes('UTC'));
let finish;
const pending = open(new Promise(resolve => { finish = resolve; }));
select('#demo').click();
finish('[]');
await pending;
assert.equal(select('#error').textContent,'');
assert.equal(select('#name').textContent,'Invernadero · Demo simulada');
console.log('Dashboard logic OK');

const assert=require('node:assert/strict')
const inspect=require('./core')
const html=require('fs').readFileSync(require('node:path').join(__dirname,'index.html'),'utf8')
const script=html.split('<script>')[1].split('</script>')[0]
const elements={}
const canvas=new Proxy({},{get:()=>()=>{}})
const document={getElementById:id=>elements[id]??={getContext:()=>canvas}}
require('node:vm').runInNewContext(script,{inspect,sheetBounds:inspect.sheetBounds,document})
const demo=elements.src.value
assert.deepEqual(inspect(demo).errors,[])
elements.fault.onclick()
assert.match(elements.report.textContent,/L5 .*G0/)
assert.match(elements.report.textContent,/mép giấy/)
const run=s=>inspect('G21\nG90\nG0 Z5\n'+s+'\nM30')
assert.equal(run('G0 X-3 Y-4').travel,5)
assert.equal(run('G0 X-210 Y-297').errors.length,0)
for(const cmd of ['G91','G2 X-1','G1 X1','G1 Y-298','G0 Z-1','G1 X0 X1','G1 X0 Z1','G1 F0','G20','M3'])assert.ok(run(cmd).errors.length,cmd)
assert.equal(run('G1 Z0\nG1 X-10\nG0 Z5').draw,10)
for(const [origin,x,y] of [['TL',100,-60],['TR',-100,-60],['BL',100,60],['BR',-100,60]]){
 const sheet={width:100,height:60,origin};
 const check=(u,v)=>inspect('G21\nG90\nG0 Z5\nG0 X'+u+' Y'+v+'\nM30',sheet);
 assert.deepEqual(check(x,y).errors,[]);
 assert.match(check(x+Math.sign(x)*0.1,y).errors[0], /mép giấy/);
 assert.match(check(x,y+Math.sign(y)*0.1).errors[0], /mép giấy/);
}
assert.throws(()=>inspect('',{width:0,height:60,origin:'TR'}),RangeError);
elements.width.value='';
elements.width.oninput();
assert.match(elements.report.textContent,/2.000/);
elements.sample.onclick();
assert.match(elements.report.textContent,/Không phát hiện/);
console.log('PASS');


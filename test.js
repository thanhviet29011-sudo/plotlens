const assert=require('node:assert/strict')
const inspect=require('./core')
const html=require('fs').readFileSync('index.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
const elements={}
const canvas=new Proxy({},{get:()=>()=>{}})
const document={getElementById:id=>elements[id]??={getContext:()=>canvas}}
require('node:vm').runInNewContext(script,{inspect,document})
const demo=elements.src.value
assert.deepEqual(inspect(demo).errors,[])
elements.fault.onclick()
assert.match(elements.report.textContent,/L5 .*G0/)
assert.match(elements.report.textContent,/A4/)
const run=s=>inspect('G21\nG90\nG0 Z5\n'+s+'\nM30')
assert.equal(run('G0 X-3 Y-4').travel,5)
assert.equal(run('G0 X-210 Y-297').errors.length,0)
for(const cmd of ['G91','G2 X-1','G1 X1','G1 Y-298','G0 Z-1','G1 X0 X1','G1 X0 Z1','G1 F0','G20','M3'])assert.ok(run(cmd).errors.length,cmd)
assert.equal(run('G1 Z0\nG1 X-10\nG0 Z5').draw,10)
console.log('PASS')

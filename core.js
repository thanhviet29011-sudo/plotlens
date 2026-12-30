const defaultSheet = { width: 210, height: 297, origin: 'TR' };

function sheetBounds({width,height,origin}) {
  const valid = n => Number.isFinite(n) && n >= 1 && n <= 2000;
  if (!valid(width) || !valid(height) || !['TL','TR','BL','BR'].includes(origin)) {
    throw new RangeError('Invalid sheet geometry');
  }
  const right = origin.endsWith('R'), top = origin.startsWith('T');
  return {left: right ? -width : 0, right: right ? 0 : width,
    bottom: top ? -height : 0, top: top ? 0 : height};
}

function inspect(source, sheet=defaultSheet){
  const bounds = sheetBounds(sheet);
  const outside = (x,y) => x < bounds.left || x > bounds.right || y < bounds.bottom || y > bounds.top;
  let x=0,y=0,z=null,mm=false,abs=false,end=false,draw=0,travel=0
  const lines=[],errors=[]
  const fail=(i,msg)=>errors.push('L'+i+' · '+msg)
  for(const [index,raw] of source.split(/\r?\n/).entries()){
    const i=index+1
    const s=raw.split(';')[0].replace(/\([^()]*\)/g,' ').trim().toUpperCase()
    if(!s) continue
    const stop=msg=>{fail(i,msg);fail(i,'Dừng phân tích tại đây')}
    if(end){stop('Lệnh sau M30');break}
    if(/^G0?21$/.test(s)){mm=true;continue}
    if(s==='G90'){abs=true;continue}
    if(['G17','M05','M5'].includes(s))continue
    if(s==='M30'){end=true;continue}
    const match=s.match(/^G0?([01])\s*((?:[XYZF][+-]?(?:\d+\.?\d*|\.\d+)\s*)+)$/)
    if(!match||!mm||!abs){stop('Cần G21 và G90 trước chuyển động. Chỉ đọc G0/G1 tường minh.');break}
    const words=[...match[2].matchAll(/([XYZF])([+\-.\d]+)/g)]
    const a=Object.fromEntries(words.map(([,k,v])=>[k,Number(v)]))
    if(words.length!==Object.keys(a).length||Object.values(a).some(v=>!Number.isFinite(v)||Math.abs(v)>1e6)||a.F<=0){stop('Tham số lặp hoặc ngoài phạm vi');break}
    if(a.Z!==undefined){
      if(a.X!==undefined||a.Y!==undefined){stop('Chưa hỗ trợ Z đồng thời XY');break}
      z=a.Z
      if(z<0)fail(i,'Z dưới mặt giấy')
      continue
    }
    if(a.X===undefined&&a.Y===undefined)continue
    if(z===null){stop('Chưa xác định Z');break}
    const u=a.X??x,v=a.Y??y,d=Math.hypot(u-x,v-y)
    const ink=z<=0,rapid=match[1]==='0'
    const bad=outside(x,y)||outside(u,v)
    if(bad)fail(i,'Đoạn vượt mép giấy')
    if(rapid&&z<5)fail(i,'G0 ngang khi Z < 5 mm')
    if(ink)draw+=d
    else travel+=d
    lines.push([x,y,u,v,bad||rapid&&z<5||z<0?'#dc4328':ink?'#006e65':'#8493ad',!ink])
    x=u;y=v
  }
  if(!lines.length)errors.push('Không có đoạn XY')
  if(z===null||z<5)errors.push('Z cuối chưa đạt 5 mm')
  if(!end)errors.push('Chưa đọc được M30')
  return {lines,errors,draw,travel}
}
if(typeof module!=='undefined')module.exports=Object.assign(inspect,{sheetBounds})


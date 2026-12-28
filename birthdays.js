// Birthday list: reads an Excel (.xlsx) or .csv file in the browser. Nothing is uploaded, and the birth year is not kept.
window.Birthdays=(()=>{
const MON='jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');
const valid=(d,m)=>m>=1&&m<=12&&d>=1&&d<=new Date(2024,m,0).getDate()?{d,m}:null;
function readDate(v,d1904){
  const s=String(v??'').trim(); if(!s)return null;
  if(/^\d{4,6}(\.\d+)?$/.test(s)){const n=Math.floor(+s)+(d1904?1462:0);if(n<61)return null;const t=new Date(Date.UTC(1899,11,30)+n*864e5);return valid(t.getUTCDate(),t.getUTCMonth()+1)}
  let k;
  if(k=s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/))return valid(+k[3],+k[2]);
  if(k=s.match(/^(\d{1,2})(?:st|nd|rd|th)?[-\s\/.,]*([a-z]{3,})/i))return valid(+k[1],MON.indexOf(k[2].slice(0,3).toLowerCase())+1);
  if(k=s.match(/^([a-z]{3,})[-\s\/.,]*(\d{1,2})(?!\d)/i))return valid(+k[2],MON.indexOf(k[1].slice(0,3).toLowerCase())+1);
  if(k=s.match(/^(\d{1,2})[-\/.](\d{1,2})(?:[-\/.]\d{2,4})?$/))return valid(+k[1],+k[2]); // day first, as in India
  return null;
}
function csv(text){
  const rows=[[]];let q=false,c='';text=text.replace(/^\ufeff/,'');
  const sep=(text.split('\n')[0].match(/;/g)||[]).length>(text.split('\n')[0].match(/,/g)||[]).length?';':',';
  for(let i=0;i<text.length;i++){const x=text[i];
    if(q){if(x==='"'){if(text[i+1]==='"'){c+=x;i++}else q=false}else c+=x}
    else if(x==='"')q=true;else if(x===sep){rows.at(-1).push(c);c=''}
    else if(x==='\n'||x==='\r'){if(x==='\r'&&text[i+1]==='\n')i++;rows.at(-1).push(c);c='';rows.push([])}else c+=x}
  rows.at(-1).push(c);return{rows,d1904:false};
}
async function unzip(buf){ // an .xlsx file is a zip of small XML files
  const v=new DataView(buf),u=new Uint8Array(buf);let e=buf.byteLength-22;
  while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--; if(e<0)throw Error('not a zip');
  const files={};let p=v.getUint32(e+16,true);
  for(let n=v.getUint16(e+10,true);n--;){
    const how=v.getUint16(p+10,true),size=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),at=v.getUint32(p+42,true);
    files[new TextDecoder().decode(u.subarray(p+46,p+46+nl))]={how,size,at};p+=46+nl+v.getUint16(p+30,true)+v.getUint16(p+32,true)}
  return async name=>{const f=files[name];if(!f)return null;const s=f.at+30+v.getUint16(f.at+26,true)+v.getUint16(f.at+28,true),d=u.subarray(s,s+f.size);
    if(f.how===0)return new TextDecoder().decode(d);
    return new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()}
}
async function xlsx(buf){
  const get=await unzip(buf),xml=t=>new DOMParser().parseFromString(t,'application/xml'),all=(n,t)=>[...n.getElementsByTagNameNS('*',t)];
  const wb=xml(await get('xl/workbook.xml')),rel=xml(await get('xl/_rels/workbook.xml.rels'));
  const first=all(wb,'sheet').find(s=>!/hidden/i.test(s.getAttribute('state')||''))||all(wb,'sheet')[0];
  const id=[...first.attributes].find(a=>a.localName==='id'&&a.name!=='sheetId').value;
  let path=all(rel,'Relationship').find(r=>r.getAttribute('Id')===id).getAttribute('Target');path=path[0]==='/'?path.slice(1):'xl/'+path;
  const ss=await get('xl/sharedStrings.xml'),text=n=>all(n,'t').filter(t=>t.parentNode.localName!=='rPh').map(t=>t.textContent).join('');
  const shared=ss?all(xml(ss),'si').map(text):[],rows=[];
  for(const r of all(xml(await get(path)),'row')){const row=[];
    for(const c of all(r,'c')){let i=0;for(const ch of (c.getAttribute('r')||'').replace(/\d/g,''))i=i*26+ch.charCodeAt(0)-64;i=i?i-1:row.length;
      const t=c.getAttribute('t'),val=all(c,'v')[0]?.textContent;row[i]=t==='s'?shared[+val]:t==='inlineStr'?text(c):val??''}
    rows.push(Array.from(row,x=>x??''))}
  return{rows,d1904:/^(1|true)$/.test(all(wb,'workbookPr')[0]?.getAttribute('date1904')||'')};
}
function pick({rows,d1904}){
  const h=rows.slice(0,15).findIndex(r=>r.some(c=>/birth|\bdob\b|\bd\.o\.b/i.test(c))&&r.some(c=>/name/i.test(c)));
  if(h<0)throw{plain:'I could not find the columns. The first row needs "Name" and "Date of birth".'};
  const H=rows[h].map(c=>String(c).trim().toLowerCase()),col=(...ts)=>{for(const t of ts){const i=H.findIndex(x=>t.test(x));if(i>=0)return i}return-1};
  const n=col(/^name$/,/(child|student|kid|devotee|full).*name/,/^name(?!.*(father|mother|parent))/,/^(?!.*(father|mother|parent|group|guardian|mentor)).*name/),b=col(/birth|\bdob\b|d\.o\.b/),t=col(/batch|class|level/),g=col(/group|whatsapp/);
  const list=[],bad=[];
  rows.slice(h+1).forEach((r,i)=>{const name=String(r[n]??'').trim().replace(/\s+/g,' '),raw=r[b],x=readDate(raw,d1904);
    if(!name&&!String(raw??'').trim())return;
    if(name&&x)list.push({name:name.slice(0,40),...x,batch:String(r[t]??'').trim(),group:String(r[g]??'').trim()});else bad.push({row:h+i+2,name})});
  return{list,bad};
}
async function read(file){
  if(/\.xls$/i.test(file.name))throw{plain:'This is an old Excel format. In Excel, choose Save As and pick .xlsx.'};
  const buf=await file.arrayBuffer(),zip=new Uint8Array(buf,0,2);
  return pick(zip[0]===80&&zip[1]===75?await xlsx(buf):csv(new TextDecoder().decode(buf)));
}
const leap=y=>new Date(y,1,29).getMonth()===1;
const on=(c,day)=>{const m=day.getMonth()+1,d=day.getDate();return c.m===m&&c.d===d||c.m===2&&c.d===29&&m===2&&d===28&&!leap(day.getFullYear())};
const order=(a,b)=>a.group.localeCompare(b.group)||a.name.localeCompare(b.name);
return{read,on,order,readDate};
})();

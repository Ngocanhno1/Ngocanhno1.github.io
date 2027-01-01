// chạy trong trang: trả về danh sách lỗi nhìn thấy
module.exports=function(){
 const R=[],W=innerWidth,H=innerHeight;const ten=e=>{let t=(e.innerText||e.alt||'').trim().replace(/\s+/g,' ').slice(0,40);return e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(typeof e.className=='string'&&e.className?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'')+' "'+t+'"'};
 const hien=e=>{for(let x=e;x&&x!==document.documentElement;x=x.parentElement){const s=getComputedStyle(x);if(s.display=='none'||s.visibility=='hidden'||+s.opacity<.15)return false}const r=e.getBoundingClientRect();return r.width>3&&r.height>3};
 const all=[...document.body.querySelectorAll('*')].filter(e=>!/SCRIPT|STYLE|BR|OPTION/.test(e.tagName));
 const chu=all.filter(e=>[...e.childNodes].some(n=>n.nodeType==3&&n.textContent.trim().length>0)).filter(hien);
 for(const e of chu){const t=[...e.childNodes].filter(n=>n.nodeType==3).map(n=>n.textContent).join('');if(/\bundefined\b|\bNaN\b|\[object|\bnull\b/.test(t))R.push('CHỮ HỎNG '+ten(e));
  const s=getComputedStyle(e),r=e.getBoundingClientRect();
  if(e.scrollWidth>e.clientWidth+3&&/hidden|clip/.test(s.overflowX)&&s.textOverflow!='ellipsis'&&e.clientWidth>0)R.push('CHỮ CẮT NGANG '+ten(e));
  if(e.scrollHeight>e.clientHeight+6&&/hidden|clip/.test(s.overflowY)&&e.clientHeight>0&&!/BODY|HTML/.test(e.tagName))R.push('CHỮ CẮT DỌC '+ten(e));
  let cuon=false;for(let x=e;x;x=x.parentElement){if(/auto|scroll/.test(getComputedStyle(x).overflowY)&&x.scrollHeight>x.clientHeight+4)cuon=true}
  if(!cuon&&document.scrollingElement.scrollHeight<=H+4&&(r.left<-4||r.right>W+4||r.bottom>H+4||r.top<-4)&&r.left<W&&r.right>0&&r.top<H&&r.bottom>0)R.push('RA NGOÀI MÀN '+ten(e)+' '+[r.left,r.top,r.right,r.bottom].map(Math.round));
  if(+s.fontSize.replace('px','')<(W>1000?12:10)&&t.trim().length>3&&!/nhanKieu3D/.test(e.id))R.push('CHỮ BÉ '+s.fontSize+' '+ten(e));}
 const nut=all.filter(e=>/BUTTON|^A$/.test(e.tagName)||e.getAttribute('role')=='button').filter(hien).filter(e=>getComputedStyle(e).pointerEvents!='none'&&!e.disabled);
 for(const e of nut){const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||y<0||x>W||y>H)continue;const t=document.elementFromPoint(x,y);if(t&&!e.contains(t)&&!t.contains(e)){const a=t.getBoundingClientRect();if(a.width*a.height<W*H*.5)R.push('NÚT BỊ ĐÈ '+ten(e)+' bởi '+ten(t))}
  if(e.scrollWidth>e.clientWidth+4&&e.clientWidth>30&&getComputedStyle(e).overflowX!='auto')R.push('NÚT TRÀN CHỮ '+ten(e))}
 const noi=e=>{for(let x=e;x;x=x.parentElement){const p=getComputedStyle(x).position;if(p=='fixed'||p=='absolute')return x}return null};
 const c2=chu.map(e=>{const g=document.createRange();g.selectNodeContents(e);const r=g.getBoundingClientRect();return{e,r,n:noi(e)}}).filter(o=>o.r.width>8&&o.r.width<W*.9&&o.r.top>=0&&o.r.bottom<=H+1);
 for(let i=0;i<c2.length&&i<160;i++)for(let j=i+1;j<c2.length&&j<160;j++){const a=c2[i],b=c2[j];if(a.n===b.n||a.e.contains(b.e)||b.e.contains(a.e))continue;if(a.n&&b.n&&(a.n.contains(b.n)||b.n.contains(a.n)))continue;const w=Math.min(a.r.right,b.r.right)-Math.max(a.r.left,b.r.left),h=Math.min(a.r.bottom,b.r.bottom)-Math.max(a.r.top,b.r.top);if(w>6&&h>6){const x=Math.max(a.r.left,b.r.left)+w/2,y=Math.max(a.r.top,b.r.top)+h/2,top=document.elementFromPoint(x,y);if(top){const q=top.getBoundingClientRect();if(q.width*q.height>W*H*.5)continue}R.push('CHỮ ĐÈ '+ten(a.e)+' × '+ten(b.e))}}
 for(const im of document.images)if(im.complete&&!im.naturalWidth&&im.src&&hien(im))R.push('ẢNH HỎNG '+im.src.slice(-60));
 const f=document.activeElement;return{R:[...new Set(R)].slice(0,30),f:f?ten(f):'',fh:!!f&&f!==document.body&&hien(f),h:document.body.innerText.replace(/\d+[:.]\d+/g,'').slice(0,1500),nutso:nut.length,x2:location.pathname}}

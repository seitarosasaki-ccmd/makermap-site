/* 会社詳細の「製品・加工実例」欄。形状は製品を押した時だけ読み込む。 */
const B0=new URL('./',import.meta.url);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const link=(u,t)=>{const a=el('a','',t);if(/^https?:\/\//.test(u))a.href=u;a.target='_blank';a.rel='noopener noreferrer';return a};
const J=u=>fetch(new URL(u,B0)).then(r=>{if(!r.ok)throw Error(u+' '+r.status);return r.json()});
let data=null,eng=null,open=null;const shapes={};
const engine=()=>eng||=(async()=>{
  const [T,{OrbitControls},B]=await Promise.all([import('three'),import('three/addons/controls/OrbitControls.js'),import('three/addons/utils/BufferGeometryUtils.js')]);
  const {RoomEnvironment}=await import('three/addons/environments/RoomEnvironment.js');
  const r=new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.05,100);
  sc.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;
  sc.environmentIntensity=.45;r.toneMapping=T.ACESFilmicToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;sc.add(new T.HemisphereLight(0xffffff,0x1a2438,.35));const l=new T.DirectionalLight(0xffffff,2.6);l.position.set(-3.2,4,2.6);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-1.05,right:1.05,top:1.05,bottom:-1.05,near:2,far:9});l.shadow.normalBias=.008;l.shadow.bias=-.0004;sc.add(l);
  const o=new OrbitControls(cam,r.domElement);o.enableZoom=false;o.enablePan=false;o.enableDamping=true;o.autoRotateSpeed=1.8;o.addEventListener('start',()=>o.autoRotate=false);
  let obj=null,on=0;const bin=(b,X)=>new X(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer);
  const build=(d,c)=>{const q=bin(d.v,Uint16Array),f=new Float32Array(q.length),k=d.s/65535;for(let i=0;i<q.length;i++)f[i]=q[i]*k;
    let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(f,3));g.setIndex(new T.BufferAttribute(bin(d.i,d.w>2?Uint32Array:Uint16Array),1));
    g=B.toCreasedNormals(g,.5);g.center();g.rotateX(-Math.PI/2);g.computeBoundingSphere();const z=1/g.boundingSphere.radius;g.scale(z,z,z);
    const mt=c=>{const f=c.endsWith('!')||c==='#b9b84a';return new T.MeshStandardMaterial({color:c.replace('!',''),metalness:f?0:.55,roughness:f?.6:.38})};if(d.k){let s=0;d.k.forEach(([n],i)=>{g.addGroup(s,n*3,i);s+=n*3})}  // d.k=[面の数,色] 部位ごとの色。!は樹脂・塗装
    const m=new T.Mesh(g,d.k?d.k.map(x=>mt(x[1])):mt(c));m.castShadow=m.receiveShadow=true;return m};
  // どの向きに回しても枠に収まる距離
  const fit=(g,[a,b,c],k)=>{const q=g.attributes.position,n=Math.hypot(a,b,c),s=b/n,e=Math.hypot(a,c)/n,t=Math.tan(17.5*Math.PI/180);let d=2;
    for(let i=0;i<q.count;i++){const R=Math.hypot(q.getX(i),q.getZ(i)),y=q.getY(i);for(let f=0;f<6.28;f+=.4){const u=R*Math.cos(f),z=u*e+y*s;d=Math.max(d,z+Math.abs(y*e-u*s)/t,z+Math.abs(R*Math.sin(f))/t/k)}}return d*1.14};
  const size=h=>{const w=h.clientWidth,k=h.clientHeight;if(w&&k){r.setSize(w,k);cam.aspect=w/k;cam.updateProjectionMatrix()}};
  addEventListener('resize',()=>r.domElement.parentNode&&size(r.domElement.parentNode));
  return{show(h,p,d){if(obj){sc.remove(obj);obj.geometry.dispose();[].concat(obj.material).forEach(m=>m.dispose())}obj=build(d,p.c);sc.add(obj);r.shadowMap.needsUpdate=true;cam.position.set(...p.v).setLength(fit(obj.geometry,p.v,h.clientWidth/h.clientHeight));o.target.set(0,0,0);o.autoRotate=!matchMedia('(prefers-reduced-motion:reduce)').matches;h.append(r.domElement);size(h);const id=++on;const f=()=>{if(id!==on)return;if(!h.isConnected){on++;return}requestAnimationFrame(f);if(!h.offsetParent)return;o.update();r.render(sc,cam)};f()},stop(){on++;r.domElement.remove()}}
})();

const CSS=`
.pd{margin:16px 0 4px}.pd .dv-sec{margin-top:0}
.pd-h{margin:0;font-size:14px;font-weight:700;color:var(--text)}
.pd-s{margin:2px 0 8px;font-size:12px;line-height:1.55;color:#9fb2c8}
.pd-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.pd-c{display:flex;flex-direction:column;min-width:0;padding:0 0 9px;border:1px solid var(--border);border-radius:6px;background:var(--panel2);color:var(--text);font:inherit;text-align:left;cursor:pointer;overflow:hidden}
.pd-c:hover,.pd-c[aria-expanded=true]{border-color:var(--accent)}
.pd-c i{display:block;position:relative;width:100%;aspect-ratio:4/3;background-color:#131d32}
.pd-c i::after{content:"3D";position:absolute;right:6px;top:6px;padding:2px 7px;border-radius:10px;background:var(--accent);color:#04121a;font:700 11px/1.4 'Noto Sans JP',sans-serif}
.pd-c strong{padding:7px 9px 0;font-size:12.5px;line-height:1.45;overflow-wrap:anywhere}
.pd-m{display:block;margin-top:2px;font-size:12px;line-height:1.5;color:var(--text);overflow-wrap:anywhere}
.pd-m b{margin-right:6px;font-weight:400;color:#9fb2c8}
.pd-c .pd-m{padding:0 9px}.pd-k{display:block;font-size:12px;line-height:1.5;color:#9fb2c8;overflow-wrap:anywhere}.pd-c .pd-k{padding:1px 9px 0}
.pd-v{grid-column:1/-1;min-width:0;padding:0 0 4px}
.pd-st{position:relative;height:250px;border:1px solid var(--accent);border-radius:6px;background:#131d32;overflow:hidden}
.pd-st canvas{display:block;touch-action:pan-y!important}
.pd-st p{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:#9fb2c8;font-size:13px;pointer-events:none;text-align:center}
.pd-n{margin:7px 0 0;font-size:12px;line-height:1.6;color:#9fb2c8}.pd-n b{color:var(--text)}
.pd a{color:var(--accent)}
.pd-l{list-style:none;margin:10px 0 0;padding:0;border-top:1px solid var(--border)}
.pd-l li{display:flex;gap:10px;align-items:flex-start;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--border);font-size:12.5px;line-height:1.5;color:var(--text)}
.pd-l li>div{min-width:0;overflow-wrap:anywhere}
.pd-l li>a{flex:none;font-size:12px;padding:0 0 4px 8px}
.pd-t{display:inline-block;margin-left:6px;padding:0 6px;border:1px solid var(--border2);border-radius:3px;font-size:11px;color:#9fb2c8}
.pd-a{display:block;width:100%;min-height:40px;margin-top:8px;border:1px solid var(--border2);border-radius:6px;background:none;color:var(--accent);font:inherit;font-size:12.5px;cursor:pointer}
.pd button:focus-visible,.pd a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}`;
const css=()=>{if(!document.getElementById('pd-css')){const s=el('style','',CSS);s.id='pd-css';document.head.append(s)}};
// 材種・加工内容。mc=1 は製品に明記、それ以外は対応材種として挙げられたもの
const spec=(p,lk)=>[[p.mc?'材種':'対応材種',p.mt,p.mu],['加工内容',p.pr,p.pu]].filter(x=>x[1]).map(([a,b,u])=>{const e=el('span','pd-m');e.append(el('b','',a),b);if(lk&&u&&u!==p.s)e.append('　',link(u,'出典'));return e});
async function toggle(p,b,root){
  if(eng)(await eng.catch(()=>null))?.stop();
  const was=open;root.querySelectorAll('.pd-v').forEach(e=>e.remove());root.querySelectorAll('.pd-c').forEach(e=>e.setAttribute('aria-expanded','false'));open=null;if(was===p)return;
  open=p;b.setAttribute('aria-expanded','true');
  const v=el('div','pd-v'),h=el('div','pd-st'),m=el('p','','3D形状を読み込み中');h.append(m);
  const n=el('p','pd-n');n.append(el('b','','公式サイトの写真を参考にした再現です。'),'細部は簡略化しており、寸法は'+(p.d?'下記の公表値以外、':'')+'写真の比率からの推定です。',p.r||'');v.append(h,n);
  if(p.d)v.append(el('p','pd-n',p.d));
  const s=el('p','pd-n','出典 ');s.append(link(p.s,new URL(p.s).hostname.replace(/^www\./,'')));
  for(const [t,u] of [['材種',p.mt&&p.mu],['加工内容',p.pr&&p.pu]])if(u&&u!==p.s)s.append('　'+t+' ',link(u,'出典'));v.append(s);
  // 押した製品と同じ段のすぐ下に開く
  const cs=[...b.parentNode.querySelectorAll('.pd-c')],i=cs.indexOf(b);cs[Math.min(i|1,cs.length-1)].after(v);h.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  try{const g=p.g[0],[e,d]=await Promise.all([engine(),shapes[g]||=J(`s${g}.json`).catch(x=>{delete shapes[g];throw x})]);if(open===p&&h.isConnected){m.remove();e.show(h,p,d[p.g[1]])}}
  catch(e){console.error('[製品欄]',e);eng=null;m.textContent='3D形状を表示できませんでした。もう一度お試しください。'}
}
function section(c){
  const s=el('section','pd'),t=c.p.filter(p=>p.g),u=c.p.filter(p=>!p.g);
  s.append(el('div','dv-sec','PRODUCTS'),el('h3','pd-h','製品・加工実例'),el('p','pd-s',c.z>1?`会社全体の製品です（登録${c.z}拠点）。この拠点で製造しているとは限りません。`:'公式サイトに掲載されている内容です。'));
  if(t.length){const g=el('div','pd-g');for(const p of t){const [f,i,n]=p.g,b=el('button','pd-c'),m=el('i');b.type='button';m.style.background=`#131d32 url("${new URL(`t${f}.webp`,B0)}") 0 ${n>1?i/(n-1)*100:0}%/100% ${n*100}%`;b.setAttribute('aria-expanded','false');b.append(m,el('strong','',p.n),...spec(p));if(p.k)b.append(el('span','pd-k',p.k));b.onclick=()=>toggle(p,b,s);g.append(b)}s.append(g)}
  if(u.length){const N=6,l=el('ul','pd-l');u.forEach((p,i)=>{const r=el('li'),d=el('div','',p.n);if(p.j)d.append(el('span','pd-t','加工実例'));d.append(...spec(p,true));if(p.k)d.append(el('span','pd-k',p.k));if(i>=N&&u.length>N+1)r.hidden=true,r.style.display='none';r.append(d,link(p.s,'出典'));l.append(r)});s.append(l);
    if(u.length>N+1){const b=el('button','pd-a',`残り${u.length-N}点を表示`);b.type='button';b.onclick=()=>{l.querySelectorAll('li').forEach(r=>{r.hidden=false;r.style.display=''});b.remove()};s.append(b)}}
  return s;
}
/** slot=差し込み先、id=公開IDを返す関数（非同期可） */
export async function mount(slot,id){
  if(eng)eng.then(e=>e.stop()).catch(()=>{});open=null;
  data||=J('products_by_mid.json').catch(e=>{data=null;throw e});
  const [d,m]=await Promise.all([data,id()]),k=d.mid[m];
  if(k===undefined||!slot.isConnected)return;css();slot.replaceChildren(section(d.co[k]));
}

/* PALE WAVES SET THE SKY — 記録・実績・称号・レベル（2026-12-27 に全部作り直し）
   ・称号は「前」と「後ろ」の 2 つをつなげて付ける。言葉と手に入れ方の表は equipment-data.js の PW_TITLE。
   ・実績は、段をこえるたびにクリア。クリアすると、その段の称号と 2 COIN と 50 EXP が手に入る（v233）。
   ・称号には色の段がある（M.co）。ガチャで同じ称号が出るたびに 1 段上がる（v233）。色は COL。
   ・称号のガチャで出る物は PW_TITLE.gacha。実績では出ない。
   ・保存はこの端末だけ（localStorage "pwvMetaV1"）。前の実績・タイトルの記録（ach・tt・art・pose・ua など）は、使わないが消さずに残す。
   ・画面は ach1.js（ACHIEVEMENT）と lobby1.js（ロビーの札、試合の結果）。 */
(()=>{'use strict';
const KEY='pwvMetaV1',T=window.PW_TITLE,COIN=2,LVC=10/* レベルが 1 つ上がるたびの COIN */,XPT=50/* 実績 1 段の EXP */,XP_LV=500,XP=[100,200]/* 負け・勝ち */;
const blank=()=>({v:3,n:0,w:0,on:0,onw:0,streak:0,best:0,sa:0,sp:0,fa:0,ja:0,ot:0,mb:0,xp:0,cw:{},use:{c:{},r:{}},fav:{c:[],r:[]},ach:{},tt:[],/* ここから下が、新しい記録 */nv:0,ct:{},cl:{},own:{},tp:['',''],tu:{},ld:'',dn:0,/* v233：tv 表の版、co 称号の色の段、cc コスチュームの名前の色の段、tc TUTORIAL で今回やった事 */tv:0,co:{},cc:{},tc:{},/* v236：lp COIN をもらい終わったレベル */lp:0});
let M=blank();try{const t=JSON.parse(localStorage.getItem(KEY));if(t&&typeof t==='object')M={...blank(),...t,cw:{...(t.cw||{})},use:{c:{},r:{},...(t.use||{})},fav:{c:[],r:[],...(t.fav||{})},ct:{...(t.ct||{})},cl:{...(t.cl||{})},own:{...(t.own||{})},co:{...(t.co||{})},cc:{...(t.cc||{})},tc:{...(t.tc||{})},tu:{...(t.tu||{})},tp:Array.isArray(t.tp)?[String(t.tp[0]||''),String(t.tp[1]||'')]:['','']}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(M))}catch{}};
const eqs=()=>{try{const s=JSON.parse(localStorage.getItem('pwvEquipmentV1'))||{};return{c:s.c||['コモン'],r:s.r||[],coins:s.coins|0}}catch{return{c:['コモン'],r:[],coins:0}}};
/* ---- レベル：1〜99、その次は ⁺1〜⁺99、⁺⁺1〜… ---- */
const lvLb=n=>{const k=Math.floor((n-1)/99),v=(n-1)%99+1;return k?'⁺'.repeat(k)+v:'Lv'+v};
function level(){const n=Math.floor((M.xp|0)/XP_LV);return{n,no:n+1,lv:n%99+1,plus:Math.floor(n/99),label:lvLb(n+1),next:XP_LV-(M.xp|0)%XP_LV,max:XP_LV}}
/* レベルが上がった分の COIN（v236）。前の版で上がった分は数えない */
let lvG=0;function lvPay(){const n=level().no;if(!M.lp||n<M.lp){M.lp=n;return 0}const k=n-M.lp;if(!k)return 0;M.lp=n;lvG+=k*LVC;try{window.PW&&PW.addCoins&&PW.addCoins(k*LVC)}catch{}return k*LVC}
if(!M.lp)M.lp=level().no;
/* ---- 称号 ---- */
const txt=id=>{const m=/^([ab])(\d{1,3})$/.exec(String(id||''));return m&&T[m[1]][m[2]-1]||''};
const START=new Set(T.start),SRC={};/* 称号 → [実績, 段] */
const has=id=>START.has(id)||!!M.own[id];
const count=()=>START.size+Object.keys(M.own).filter(i=>txt(i)&&!START.has(i)).length;
const myTitles=()=>[0,1].map(i=>{const id=M.tp[i];return id&&id[0]==='ab'[i]&&has(id)&&txt(id)?id:''}).filter(Boolean);
/* 選んだ番号（自分の物、または、ほかの人から届いた物）→ [前の言葉, 後ろの言葉]。知らない番号は出さない */
const parts=ids=>{const L=Array.isArray(ids)?ids.slice(0,3).map(String):[],f=c=>txt(L.find(i=>i[0]===c));return[f('a'),f('b')]};
const esc=t=>String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[m]);
const titleHtml=(ids,cls,tc)=>{const c=cols(ids,tc),L=parts(ids).map((t,i)=>[t,c[i]]).filter(x=>x[0]);return L.length?`<div class="${cls||'pwTl'}">${L.map(([t,k])=>`<span style="color:${k}">${esc(t)}</span>`).join('')}</div>`:''};
function pick(id){const i='ab'.indexOf(String(id)[0]);if(i<0||!has(id))return;M.tp[i]=M.tp[i]===id?'':id;save()}
/* ---- 名前の色（v244）：称号とコスチューム。0 が白で、ダブるたびに 1 つ、自分のキャラクターの色へ近づく（5 段。film-colorize-recipe の計算。ライムだけは手で合わせた表） ----
 ramp(色) → {l 明るい色 5 つ, k コートの色 5 つ}。hue(段, 色) 名前の字の色：こい青の上で読めるように、暗すぎる時だけ白を少し混ぜる */
const LV=5,LIME={l:['#FFFFFF','#E9ECDA','#E0ECAE','#D6F563','#CCFF00'],k:['#8A8A8A','#88907A','#829454','#7A9C24','#669900']},RP=new Map,own=()=>(window.PWCol&&PWCol()||'#00F0FF').toUpperCase();
function ramp(c){c=String(c||own()).toUpperCase();if(c==='#CCFF00')return LIME;let r=RP.get(c);if(r)return r;const q=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),v=Math.max(...q),d=v-Math.min(...q),s=v?d/v:0,h=!d?0:(v===q[0]?(q[1]-q[2])/d+6:v===q[1]?(q[2]-q[0])/d+2:(q[0]-q[1])/d+4)%6,
hx=(s,v)=>'#'+[5,3,1].map(n=>{const k=(n+h)%6;return Math.round((v-v*s*Math.max(0,Math.min(k,4-k,1)))*255).toString(16).padStart(2,'0')}).join('').toUpperCase();
r={l:['#FFFFFF',...[[.08,.93],[.26,.93],[.6,.96]].map(([a,b])=>hx(s*a,v*b)),c],k:[[0,.54],[.15,.56],[.43,.58],[.77,.61],[1,.6]].map(([a,b])=>hx(s*a,v*b))};RP.set(c,r);return r}
const lum=q=>q.reduce((a,x,i)=>a+(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)*[.2126,.7152,.0722][i],0),HU=new Map;
function hue(n,c){const x=ramp(c).l[cl(n)];let r=HU.get(x);if(!r){let q=[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)/255);while(lum(q)<.2)q=q.map(v=>v+(1-v)*.06);r='#'+q.map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('').toUpperCase();HU.set(x,r)}return r}
const cl=n=>Math.max(0,Math.min(LV-1,n|0)),col=id=>cl(M.co[id]),ccol=n=>cl(M.cc[n]);
/* コスチュームがダブった時：1 つ増える */
function giveC(n){M.cc[n]=(M.cc[n]|0)+1;save();return{n:M.cc[n]+1}}
/* 何凸か（〇 Unlocked）。はじめて手に入れた時が 1 で、ダブるたびに 1 つ増える（上は無い）。5 で名前が目標の色、6 で能力強化（PW_STAT.up） */
const num=id=>(M.co[id]|0)+1,cnum=n=>(M.cc[n]|0)+1,UP=6;
/* ids の前・後ろの色。tc があれば、ほかの人の物（届いた段の数） */
/* NEW!!（v256）：ガチャで手に入れてから、ACHIEVEMENT でまだ見ていない物。k は c 服・t 称号・p 勝ちポーズ */
const nwL=k=>M.nw&&Array.isArray(M.nw[k])?M.nw[k]:[],nwAdd=(k,id)=>{const L=nwL(k);L.includes(id)||(M.nw={...(M.nw||{}),[k]:[...L,id]},save())},nwDel=(k,ids)=>{const L=nwL(k),r=L.filter(x=>!ids.includes(x));r.length!==L.length&&(M.nw={...M.nw,[k]:r},save())};
const cols=(ids,tc,c)=>{const L=Array.isArray(ids)?ids.slice(0,3).map(String):[];return'ab'.split('').map(q=>{const i=L.findIndex(x=>x[0]===q);return i<0?'#FFFFFF':hue(Array.isArray(tc)?cl(tc[i]):col(L[i]),c)})};
/* 称号のガチャと店。もう持っている時は色が上がる。一番上の色の時は max */
function give(id){if(!txt(id))return null;if(has(id)){M.co[id]=(M.co[id]|0)+1;save();const n=num(id);return{dup:1,n,max:n>UP?1:0}}M.own[id]=Date.now();save();return{n:1}}
const GA=new Map((T.gacha||[]).map(([id,r])=>[id,r])),RANK=window.PW_GACHA&&PW_GACHA.rank||[''];
/* ---- 実績 ---- */
const c=k=>()=>M.ct[k]|0,VAL={n:()=>M.n,w:()=>M.w,best:()=>M.best,l:()=>M.n-M.w,off:()=>Math.max(0,M.n-M.on),on:()=>M.on,onw:()=>M.onw,sp:()=>M.sp,sa:()=>M.sa,fa:()=>M.fa,ja:()=>M.ja,ot:()=>M.ot,mb:()=>M.mb,
 tu:c('tcl'),wr:()=>(M.ct.wr|0)+(M.ct.ru|0)/* RUN UP も WALL RUN の 1 つ */,nk:c('qd'),qe:c('qn'),be:c('b5'),q1:c('u1'),q2:c('u2'),lv:()=>level().no,cc:()=>eqs().c.length,ms:()=>Math.max(0,...Object.values(M.use.c)),cv:()=>Object.values(M.cw).filter(x=>x>0).length,tt:count};
const S=T.ach.map(([id,grp,name,desc,tr])=>({id,grp,name,th:tr.map(x=>x[0]),rw:tr.map(x=>x[1]),sec:grp==='ひみつ',hint:(T.hint||{})[id]||'',val:VAL[id]||c(id),desc:g=>desc.replace('{g}',id==='lv'&&g>99?lvLb(g):g)}));
for(const z of S)z.rw.forEach((id,i)=>SRC[id]=[z,i]);
const tier=z=>Math.min(z.th.length,M.cl[z.id]|0);
/* 称号の手に入れ方。ひみつの物は、手に入れるまで言わない */
const how=id=>{if(START.has(id))return'はじめから';if(GA.has(id))return'称号のガチャ'+(new Set(GA.values()).size>1?'（'+RANK[GA.get(id)]+'）':'')+'か、店';const s=SRC[id];return!s?'':s[0].sec&&!has(id)?'？？？'+s[0].hint:s[0].desc(s[0].th[s[1]])};
let inM=!1;/* 試合の終わりの計算中（レベルの知らせは、結果の画面に出す） */
/* silent：知らせと COIN なし（前の版の記録から付け直す時） */
function check(silent){const got=[];M.ct.co=Math.max(M.ct.co|0,eqs().coins);for(let again=1,r=0;again&&r<9;r++){again=0;for(const z of S){const v=z.val();let k=tier(z);while(k<z.th.length&&v>=z.th[k]){M.own[z.rw[k]]=Date.now();got.push({z,i:k,id:z.rw[k]});if(!silent)M.xp=(M.xp|0)+XPT;k++;again=1}M.cl[z.id]=k}/* 表を直した時に、もうクリアした段の称号を持っていなければ足す */for(const z of S)for(let i=0;i<tier(z);i++)M.own[z.rw[i]]||(M.own[z.rw[i]]=Date.now(),again=1)}
 if(got.length&&!silent){try{window.PW&&PW.addCoins&&PW.addCoins(COIN*got.length)}catch{}got.forEach(banner)}if(!silent){const c=lvPay();c&&!inM&&banner({up:level().label,c})}return got}
/* ---- 記録 ---- */
const TOP=new Set(['sp','sa','fa','ja','ot','mb']),KN=new Set(['sp','sa','fa','ja','ot','mb','sh','ba','tw','rc','dv','ts','bs','bb','wr','ru','cl','cx','fk','sm','om','be','sv','pt','r2','r4','dc','qt','qd','wt','hs','ks','tk']);
/* TUTORIAL のクリアに いる事 */const TUT=[['sv','サーブ'],['rc','レシーブ'],['ts','トス'],['sh','スパイク'],['ot','ブロック'],['dv','ダイビング'],['wr','WALL RUN']];
let MT={};/* この試合の中だけの数 */
function mt(){MT={on:1}}
function ev(k){if(k.startsWith('t_')){/* TUTORIAL の中：やった事の種類だけ覚える */const q=k.slice(2);if(['sv','sh','ts','rc','dv','wr','ru','tw','ot'].includes(q)&&!M.tu[q])M.tu[q]=1,save();/* TUT の 7 つを全部やると、TUTORIAL クリア。次は、また始めから */const w=q==='ru'?'wr':q;if(TUT.some(t=>t[0]===w)&&!M.tc[w]){M.tc[w]=1;if(TUT.every(t=>M.tc[t[0]])){M.tc={};add('tcl');window.dispatchEvent(new Event('pw-tut'));clearTimeout(ev.t);ev.t=setTimeout(()=>{check(false).length&&save()},600)}save()}return}
 if(!KN.has(k))return;if(k==='r2'||k==='r4')M.ct.rl=Math.max(M.ct.rl|0,k==='r2'?20:40);else if(TOP.has(k))M[k]=(M[k]|0)+1;else M.ct[k]=(M.ct[k]|0)+1;MT[k]=(MT[k]|0)+1;if(k==='qd')M.ct.qn=0;/* 名前を変えたら、「しっくりくる」は始めから */save()}
const add=(k,n=1)=>M.ct[k]=(M.ct[k]|0)+n,top=(k,v)=>M.ct[k]=Math.max(M.ct[k]|0,v|0);
/* 試合の終わり。PW.reward（1 試合に 1 回、見ているだけの人は呼ばれない）に合わせる */
function matchEnd(win){try{const I=window.__pwMatch?__pwMatch():{};if(I.prac)return;const V=window.__DM,me=V&&V.me&&V.me(),cs=me&&me.d&&me.d.cosKey?me.d.cosKey.split('|')[0]:null,now=new Date(),h=now.getHours();
 M.n++;if(win){M.w++;M.streak++;M.best=Math.max(M.best,M.streak);M.ct.lx=0}else{M.streak=0;add('lx');top('ls',M.ct.lx)}if(I.on){M.on++;win&&M.onw++;I.host&&add('ho')}
 if(cs){M.use.c[cs]=(M.use.c[cs]|0)+1;win&&(M.cw[cs]=(M.cw[cs]|0)+1)}I.size===6&&add('s6');I.size===1&&add('s1');M.xp=(M.xp|0)+XP[win?1:0];
 /* 遊んだ日 */const D=[now.getFullYear(),now.getMonth()+1,now.getDate()].join('-');if(M.ld!==D){if(M.ld){const p=M.ld.split('-'),g=(new Date(D.split('-')[0],D.split('-')[1]-1,D.split('-')[2])-new Date(p[0],p[1]-1,p[2]))/864e5;g>7&&add('qc')}M.ld=D;M.dn=0;add('dy')}M.dn=(M.dn|0)+1;top('qb',M.dn);h<4&&add('q9');h>=4&&h<7&&add('qa');
 /* この試合の中の事 */top('pm',MT.pt);top('bm',MT.ot);top('rm',MT.rc);if(Number.isFinite(I.mine)){const de=Math.max(I.mine,I.opp)>I.tg;!win&&I.mine<=4&&add('q1');win&&I.opp<=4&&add('q2');/* v233：ダブルスコア */!win&&I.opp>=2*I.mine&&add('u1');win&&I.mine>=2*I.opp&&add('u2');de&&add(win?'q3':'q4')}
 if(win&&MT.on){MT.sh||add('q5');MT.pt||add('q6');I.df>=5&&add('q0')}Object.keys(M.tu).length||add('q7');win&&I.lh&&add('q8');/^プレイヤー\d*$/.test(I.nm||'')&&add('qe');add('qn');(MT.be|0)>=5&&add('b5');(MT.tk|0)>=10&&add('td');LM=MT;MT={};
 inM=!0;let got=[];try{got=check(false)}finally{inM=!1}save();return got}catch(e){console.warn('PALE WAVES meta',e)}}
/* 今の試合でもらった物（結果の画面に出す）。rec＝この試合の自分の数、x0・x1＝EXP の前と後 */
let last=null,LM={};
const hook=()=>{if(!window.PW||PW.__meta)return!!(window.PW&&PW.__meta);const R=PW.reward.bind(PW);PW.reward=w=>{LM={};lvG=0;const c0=PW.coins|0,l0=level().no,x0=M.xp|0;R(w);const g=matchEnd(!!w)||[],c1=PW.coins|0,l=level();last={t:performance.now(),coin:c1-c0,xp:(M.xp|0)-x0,x0,x1:M.xp|0,rec:LM,up:l.no>l0?l.label:'',lc:lvG,got:g.length}};PW.__meta=1;return!0};
if(!hook()){const t=setInterval(()=>{hook()&&clearInterval(t)},200)}
/* ガチャの後 */
function gacha(){add('ga');save();setTimeout(()=>{check(false).length&&save()},900)}
/* ---- クリアの知らせ：左上から出て、下へ流れて消える。いくつもある時は 1 つずつ ---- */
const Q=[];let busy=false;
let hold=false;const banner=a=>{Q.push(a);if(!busy&&!hold)next()};
function next(){const a=hold?null:Q.shift();if(!a){busy=false;return}busy=true;const d=document.createElement('div'),f=a.id&&a.id[0]==='a';d.className='pwBan';d.dataset.notc='';if(a.up)d.innerHTML=`<small>LEVEL UP<b>+${a.c} COIN</b></small><strong>${esc(a.up)}</strong>`;else
 d.innerHTML=`<small>称号 GET<b>+${COIN} COIN +${XPT} EXP</b></small><strong>${esc(txt(a.id))}</strong><em>${esc(a.z.desc(a.z.th[a.i]))}</em>`;d.dataset.s=a.up?'':f?'前':'後ろ';
 const s=Q.length>3?1.8:Q.length>1?2.5:3.3;d.style.animationDuration=s+'s';document.body.append(d);setTimeout(()=>{d.remove();next()},s*1000)}
const st=document.createElement('style');st.textContent=`#pwHome:not(.pwResult *){display:none!important}
.pwBan{position:fixed;left:calc(env(safe-area-inset-left,0px) + 12px);top:calc(env(safe-area-inset-top,0px) + 54px);z-index:100003;box-sizing:border-box;min-width:220px;max-width:min(80vw,340px);padding:9px 14px 10px;background:rgba(6,12,44,.92);border:1px solid rgba(255,255,255,.75);border-left:5px solid #00F0FF;color:#fff;font-family:"RoadStar","PaleWaves",system-ui,sans-serif;font-weight:400;pointer-events:none;animation:pwBan 3.3s linear forwards}
.pwBan small{display:flex;justify-content:space-between;gap:14px;font-size:12px;line-height:1.2;color:rgba(255,255,255,.85)}.pwBan small b{font-weight:400;color:#FCEE0A}.pwBan strong{display:block;margin:5px 0 4px;font-weight:400;font-size:19px;line-height:1.2;color:#00F0FF}.pwBan em{display:block;font-style:normal;font-size:12px;line-height:1.35;color:rgba(255,255,255,.85)}
@keyframes pwBan{0%{transform:translate(-115%,0);opacity:0}9%{transform:translate(0,0);opacity:1}80%{transform:translate(0,46px);opacity:1}100%{transform:translate(0,70px);opacity:0}}
.pwTl span,.lbTt span{display:inline-block;white-space:nowrap}`;document.head.append(st);
window.PWMeta={save,/* 〇 Unlocked の見せ方：1〜99、その次は ⁺1〜⁺99、⁺⁺1〜（レベルと同じ） */unLb:n=>{n=Math.max(1,n|0);return'⁺'.repeat(Math.floor((n-1)/99))+((n-1)%99+1)},/* 画面に書く形（⁺ の字はゲームのフォントに無いので、小さい + で） */unHt:n=>PWMeta.unLb(n).replace(/⁺+/,m=>`<sup class="ulP">${'+'.repeat(m.length)}</sup>`),/* ガチャに出る称号 [[称号, ランク]…]：はじめから出る物と、実績でもう手に入れた物 */pool:()=>[...GA,...Object.keys(M.own).filter(i=>txt(i)&&!GA.has(i)&&!START.has(i)).map(i=>[i,(T.late||{})[i]||1])],ramp,hue,LV,UP,num,cnum,col,ccol,giveC,cols,give,nwL,nwAdd,nwDel,RANK,GA,XPT,TUT,XP_LV,lvLb,holdBan(v){hold=!!v;if(!hold&&!busy)next()},get tut(){return M.tc},live:()=>S,series:()=>S,tier,how,has,txt,parts,count,total:T.a.length+T.b.length,COIN,XP,fav(k,n){const f=M.fav[k]=M.fav[k]||[],i=f.indexOf(n);i<0?f.push(n):f.splice(i,1);save()},pick,order:l=>l.slice(),get data(){return M},get last(){return last},matchEnd,ev,mt,gacha,rkOf:id=>GA.get(id)|0,ace(){},level,reset(){M=blank();save()},check,titleHtml,myTitles,myPose:()=>{try{return Math.max(0,PW_POSE.findIndex(p=>p[0]===PW.state.pose))}catch{return 0}},poseOf:()=>null,banner};
/* 表が変わった時（初めてこの版で開いた時）：段の数を、新しい表で数え直す。もうこえている段は、知らせも COIN もなしでクリアにする。もらった称号と、今までの数は消さない */
const TV=233;if(M.tv!==TV){if(!M.nv){M.nv=1;const e=eqs();M.ct.ga=Math.max(0,e.c.length-1)+Math.max(0,e.r.length-1)}M.tv=TV;M.cl={};check(true);save()}
})();

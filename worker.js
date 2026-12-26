var _a=Object.defineProperty;var Yt=(t,i)=>{for(var a in i)_a(t,a,{get:i[a],enumerable:!0})};var E=()=>Math.floor(Date.now()/1e3),I=()=>new Date(Date.now()+126e5).toISOString().
slice(0,10),j=t=>1+Math.floor(Math.sqrt(t/20)),g=t=>String(t).replace(/[&<>]/g,i=>({
"&":"&amp;","<":"&lt;",">":"&gt;"})[i]),Vt=t=>String(t||"").replace(/[۰-۹]/g,i=>"۰۱۲۳۴۵۶۷۸۹".indexOf(i)).replace(/[٠-٩]/g,i=>"٠١٢٣٤٥٦٧٨٩".indexOf(
i)).replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/\u200c/g," ").replace(/\s+/g,
" ").trim();var s=t=>{let i=Math.abs(t),a=t<0?"-":"";return i>=1e9?a+ +(i/1e9).toFixed(2)+" میلیارد":i>=1e6?a+ +(i/1e6).toFixed(2)+" میلیون":i>=1e3?a+ +(i/1e3).
toFixed(1)+" هزار":a+Math.floor(i)},Q=(t,i,a,e)=>r(t,"INSERT INTO g2_daily(id,day,k,v) VALUES(?,?,?,?) ON CONFLICT(id,day,k) DO UPDATE SET v=v+?",i,I(),a,e,
e);async function Z(t,i,a,e){return await r(t,"INSERT OR IGNORE INTO g2_cd(id,k,t) VALUES(?,?,0)",i,a),await r(t,"UPDATE g2_cd SET t=? WHERE id=? AND k=? AND t<=?",E()+e,i,a,E())?0:(await l(t,"SELECT t FROM g2_cd WHERE id=? AND k=?",i,a)).t-
E()}var O=t=>Math.ceil(t/60)+" دقیقه",m=(t,i,...a)=>t.DB.prepare(i).bind(...a),
r=async(t,i,...a)=>(await m(t,i,...a).run()).meta.changes,l=(t,i,...a)=>m(t,i,...a).
first(),Sa=[`CREATE TABLE IF NOT EXISTS g2_players(id INTEGER PRIMARY KEY, name TEXT, coins INTEGER DEFAULT 10,\n   bank INTEGER DEFAULT 0, xp INTEGER DEFAULT 0, side TEXT, side_xp INTEGER DEFAULT 0, health INTEGER DEFAULT 100,\n   fame INTEGER DEFAULT 0, job TEXT, job_end INTEGER DEFAULT 0, workers INTEGER DEFAULT 1, tools INTEGER DEFAULT 10,\n   mine_end INTEGER DEFAULT 0, stone INTEGER DEFAULT 0, coal INTEGER DEFAULT 0, iron INTEGER DEFAULT 0,\n   gold INTEGER DEFAULT 0, diamond INTEGER DEFAULT 0, ore_rem INTEGER DEFAULT 0, dep INTEGER DEFAULT 0,\n   dep_end INTEGER DEFAULT 0, loan INTEGER DEFAULT 0, loan_due INTEGER DEFAULT 0, banned INTEGER DEFAULT 0)`,"CREATE TABLE IF NOT EXISTS g2_daily(id INTEGER, day TEXT, k TEXT, v INTEGER DEFAULT 0, PRIMARY KEY(id,day,k))","CREATE TABLE IF NOT EXISTS g2_seen(u INTEGER PRIMARY KEY, t INTEGER)"];async function Kt(t){for(let i of Sa)
await m(t,i).run()}async function L(t,i,a){return(await fetch(`https://api.telegram.org/bot${t.TOKEN}/${i}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(a)})).json()}async function Xt(t,i){return await r(t,
"INSERT OR IGNORE INTO g2_players(id,name,coins) VALUES(?,?,?)",i.id,i.first_name||
"بازیکن",1e4),l(t,"SELECT * FROM g2_players WHERE id=?",i.id)}var N=async(t,i,a)=>await r(
t,"UPDATE g2_players SET coins=coins-? WHERE id=? AND coins>=?",a,i,a)===1,v=()=>Math.
floor((Date.now()+126e5+5*864e5)/6048e5);async function M(t,i,a){await r(t,"UPDATE g2_players SET xp=xp+?, side_xp=side_xp+? WHERE id=?",a,a,i),await r(t,"INSERT OR IGNORE INTO g2_active(id,day) VALUES(?,?)",i,I());let e=await l(t,"SELECT gang FROM g2_members WHERE id=?",i);e&&(await r(t,"UPDATE g2_gangs SET wpts=wpts+?, spts=spts+? WHERE id=?",a,a,e.gang),t.CHAT<0&&await r(t,`INSERT INTO g2_turf(chat,week,gang,pts) VALUES(?,?,?,?)\n    ON CONFLICT(chat,week,gang) DO UPDATE SET pts=pts+?`,t.CHAT,v(),e.gang,a,a))}
async function V(t,i,a){let e=await l(t,"SELECT v FROM g2_daily WHERE id=? AND day=? AND k=?",i,I(),a);return e?e.v:0}async function nt(t,i,a,e,n){return await r(
t,"INSERT OR IGNORE INTO g2_daily(id,day,k) VALUES(?,?,?)",i,I(),a),await r(t,"UPDATE g2_daily SET v=v+? WHERE id=? AND day=? AND k=? AND v+?<=?",e,i,I(),a,e,n)===
1}async function b(t,i,a){let e=await l(t,"SELECT loan,loan_due FROM g2_players WHERE id=?",i),n=e.loan>0&&e.loan_due<E()?Math.min(a,e.loan):0;return await r(t,
"UPDATE g2_players SET coins=coins+?, loan=loan-? WHERE id=?",a-n,n,i),n?`\n⚠️ ${s(n)} سکه بابت وام عقب‌افتاده کم شد.`:""}var Nt=[[["👤 پروفایل","profile"],["💰 کیف پول","wallet"]],[["💼 شغل‌ها","jobs"],["⛏ معدن","mine"]],[["⚔️ انتخاب جبهه",
"side"],["🏆 رتبه‌بندی","top"]],[["📖 راهنما","help"]]],f=[[
["🏠 منو","menu"]]],ya={police:["سرباز","گروهبان","ستوان",
"سرگرد","سرهنگ"],crime:["پادو","سارق","دست راست","کاپو",
"پدرخوانده"]},ha=t=>ya[t.side][Math.min(4,Math.floor(Math.sqrt(t.side_xp/
80)))],qt=()=>({text:`🌆 <b>NEXORA</b> | بخش STREET\nیکی رو انتخاب کن:`,kb:Nt});function Bt(t,i){let a=i.side?(i.side===
"police"?"👮 پلیس":"🦹 خلافکار")+" — "+ha(i):"انتخاب نشده";
return{text:`👤 <b>${g(i.name)}</b>\n🆔 <code>${i.id}</code>\n⭐ لول ${j(i.xp)} (تجربه ${i.xp})\n❤️ سلامتی ${i.health}\n📣 شهرت ${i.fame}\n⚔️ ${a}\n💰 کیف ${s(i.coins)} | 🏦 بانک ${s(i.bank)}`,kb:f}}async function At(t,i,a){
let e=[[["👮 پلیس","side police"],["🦹 خلافکار","side crime"]],...f],
n={police:"police",پلیس:"police",crime:"crime",خلافکار:"crime"}[a];return n?
i.side===n?{text:"همین الان توی همین جبهه‌ای.",kb:f}:i.side&&
!await N(t,i.id,3e4)?{text:"برای تغییر جبهه ۳۰ هزار لازمه.",
kb:f}:(await r(t,"UPDATE g2_players SET side=?, side_xp=0 WHERE id=?",n,i.id),{text:n===
"police"?"👮 به پلیس خوش اومدی!":"🦹 به دنیای خلاف خوش اومدی!",
kb:f}):{text:`جبهه‌ات رو انتخاب کن.\nبار اول رایگانه؛ تغییرش ۳۰ هزار داره و رتبه‌ات صفر می‌شه.`,
kb:e}}async function zt(t){let{results:i}=await m(t,"SELECT name,xp,coins+bank+dep-loan AS w FROM g2_players WHERE banned=0 ORDER BY xp DESC, w DESC LIMIT 10").
all();return{text:`🏆 <b>برترین‌ها</b>\n`+i.map((e,n)=>`${n+1}. ${g(e.name)} — لول ${j(e.xp)} | ${s(e.w)}`).join(`\n`),kb:f}}var k=t=>({text:t,kb:f});function Jt(t,i){let a=`💰 کیف پول: ${s(i.coins)}\n🏦 بانک: ${s(i.bank)}`;i.dep&&(a+=`\n📦 سپرده: ${s(i.dep)} (${i.dep_end>E()?O(i.dep_end-E())+" مانده":"آماده برداشت"})`),i.loan&&(a+=`\n💳 بدهی وام: ${s(i.loan)}${i.loan_due<E()?" (عقب‌افتاده!)":""}`),
a+=`\n\nدستورها: واریز 5 هزار | برداشت 5 هزار | سپرده 20 هزار | وام 50 هزار | تسویه | انتقال 5 هزار`;let e=i.dep&&i.dep_end<=E()?[[["📦 برداشت سپرده",
"depget"]],...f]:f;return{text:a,kb:e}}async function Qt(t,i,a){let e=await r(t,
"UPDATE g2_players SET coins=coins-?, bank=bank+? WHERE id=? AND coins>=?",a,a,i.
id,a);return k(e?`✅ ${s(a)} رفت بانک.`:"موجودی کیف کافی نیست.")}
async function Zt(t,i,a){let e=await r(t,"UPDATE g2_players SET bank=bank-?, coins=coins+? WHERE id=? AND bank>=?",a,a,i.id,a);return k(e?`✅ ${s(a)} برداشت شد.`:"موجودی بانک کافی نیست.")}async function vt(t,i,a){let e=await r(
t,"UPDATE g2_players SET coins=coins-?, dep=?, dep_end=? WHERE id=? AND coins>=? AND dep=0",a,a,E()+86400,i.id,a);return k(e?`📦 ${s(a)} سپرده شد؛ ۲۴ ساعت دیگه ۲٪ سود.`:"موجودی کم است یا سپرده فعال داری.")}
async function ti(t,i){let a=i.dep+Math.floor(i.dep*.02),e=i.dep&&await r(t,"UPDATE g2_players SET coins=coins+?, dep=0 WHERE id=? AND dep=? AND dep_end<=?",a,i.
id,i.dep,E());return k(e?`✅ ${s(a)} برگشت به کیف.`:"سپرده آماده‌ای نداری.")}async function ii(t,i,a){let e=j(i.xp)*5e4;if(a>e)return k(`سقف وام تو ${s(e)} است (لول × ۵۰ هزار).`);let n=Math.ceil(a*11/10),o=await r(
t,"UPDATE g2_players SET coins=coins+?, loan=?, loan_due=? WHERE id=? AND loan=0",
a,n,E()+3*86400,i.id);return k(o?`💳 ${s(a)} وام گرفتی. تا ۳ روز ${s(
n)} پس بده.`:"اول وام قبلی رو تسویه کن.")}async function ai(t,i){
if(!i.loan)return k("بدهی نداری.");let a=await r(t,"UPDATE g2_players SET coins=coins-?, loan=0 WHERE id=? AND loan=? AND coins>=?",i.loan,i.id,i.loan,
i.loan);return k(a?"✅ وام تسویه شد.":`برای تسویه ${s(i.loan)} لازمه.`)}async function ei(t,i,a,e){if(!e||e===i.id)return k("روی پیام طرف ریپلای کن: انتقال 5 هزار");let n=await l(t,"SELECT id,name,banned FROM g2_players WHERE id=?",e);if(!n||n.banned)return k("گیرنده ثبت‌نام نکرده.");let o=Math.max(1,Math.ceil(a/20));return await N(t,i.id,a+o)?(await r(t,
"UPDATE g2_players SET coins=coins+? WHERE id=?",a,n.id),k(`✅ ${s(a)} برای ${g(
n.name)} رفت (کارمزد ${s(o)}).`)):k(`با کارمزد ${s(a+o)} لازمه.`)}var W=(t,i=[])=>({text:t,kb:[...i,...f]}),ot={food:["🍔 فست‌فود",3e3],
bike:["🛵 پیک موتوری",3500],taxi:["🚕 تاکسی",4e3],build:["🏗 ساختمان",5e3],mech:["🔧 مکانیک",6e3],chef:["👨‍🍳 آشپز",7e3],
truck:["🚚 کامیون",8e3]},$a=600,Oa=()=>Object.entries(ot).map(([t,i])=>[
[`${i[0]} | ${s(i[1])}`,"job "+t]]);async function ni(t,i){if(!i.job||i.job_end>
E()||!await r(t,"UPDATE g2_players SET job=NULL WHERE id=? AND job=?",i.id,i.job))
return"";let[a,e]=ot[i.job];return await M(t,i.id,Math.round(e/500)),await Q(t,i.
id,"qj",1),i.job=null,`💵 دستمزد ${a}: ${s(e)}`+await b(t,i.id,e)+`\n\n`}async function bt(t,i){let a=await ni(t,i);return i.job?W(`${ot[i.job][0]}: ${O(
i.job_end-E())} دیگه. بعدش دوباره «شغل» بفرست.`,[[["🔄 بررسی","jobs"]]]):W(a+"💼 یه کار انتخاب کن (۱۰ دقیقه):",
Oa())}async function ri(t,i,a){if(!ot[a])return W("شغل نامعتبر.");let e=await ni(
t,i),n=await r(t,"UPDATE g2_players SET job=?, job_end=? WHERE id=? AND job IS NULL",a,E()+$a,i.id);return W(e+(n?`${ot[a][0]} شروع شد؛ ۱۰ دقیقه دیگه «شغل» بفرست.`:"الان سر کاری."))}var oi=bt,rt={stone:["🪨 سنگ",1,50],coal:[
"⚫ زغال",2,28],iron:["⛓ آهن",4,15],gold:["🥇 طلا",10,6],diamond:[
"💎 الماس",30,1]};function Ma(){let t=Math.random()*100;for(let[i,a]of Object.
entries(rt))if((t-=a[2])<0)return i;return"stone"}var si=t=>3e4*2**(t-1),pt=t=>t*
150;async function gt(t,i){let a="";if(i.mine_end&&i.mine_end<=E()){if(await r(t,
"UPDATE g2_players SET mine_end=0 WHERE id=? AND mine_end=?",i.id,i.mine_end)){let c=i.
workers*4,T=Math.min(c,200),u={};for(let d=0;d<T;d++){let R=Ma();u[R]=(u[R]||0)+
1}for(let d of Object.keys(u))u[d]=Math.round(u[d]*c/T),await r(t,`UPDATE g2_players SET ${d}=${d}+? WHERE id=?`,u[d],i.id),i[d]+=u[d];await M(t,i.id,3),await Q(
t,i.id,"qm",1),a="📥 "+Object.entries(u).map(([d,R])=>`${rt[d][0]} ×${R}`).join(
"، ")+`\n`}i.mine_end=0}!i.mine_end&&i.tools>0&&await r(t,"UPDATE g2_players SET mine_end=?, tools=tools-1 WHERE id=? AND mine_end=0 AND tools>0",E()+300,i.id)&&(i.mine_end=
E()+300,i.tools-=1,a+=`⛏ کارگرها رفتن معدن.\n`);let e=Object.entries(rt).map(([c,T])=>`${T[0]}: ${i[c]}`).join(" | "),n=i.mine_end>
E()?O(i.mine_end-E())+" مانده":"ابزار خرابه",o=pt(Object.entries(
rt).reduce((c,[T,u])=>c+i[T]*u[1],i.ore_rem));return W(`${a}\n⛏ <b>معدن</b>\nکارگر: ${i.workers} | دوام ابزار: ${i.tools}\nوضعیت: ${n}\n${e}\nارزش انبار: ${s(o)}`,[[["🔄 معدن","mine"],["💰 فروش","msell"]],
[[`🧰 ابزار نو (${s(2e3)})`,"mtools"],[`👷 کارگر (${s(si(i.workers))})`,"mhire"]]])}var Ei=gt,ci=gt;async function di(t,i){let a=i.ore_rem+Object.entries(
rt).reduce((n,[o,c])=>n+i[o]*c[1],0);return a<1?W("چیزی برای فروش نداری."):
await r(t,`UPDATE g2_players SET stone=0,coal=0,iron=0,gold=0,diamond=0,ore_rem=0\n    WHERE id=? AND stone=? AND coal=? AND iron=? AND gold=? AND diamond=? AND ore_rem=?`,i.id,i.stone,i.coal,i.iron,i.gold,i.diamond,i.ore_rem)?W(`💰 ${s(pt(a))} فروختی.`+await b(t,i.id,pt(a)),[[["⛏ معدن","mine"]]]):W("دوباره امتحان کن.")}async function li(t,i){return i.tools>=10?W("ابزارت نوئه."):
await N(t,i.id,2e3)?(await r(t,"UPDATE g2_players SET tools=10 WHERE id=?",i.id),
W("🧰 ابزار نو شد.",[[["⛏ معدن","mine"]]])):W(`${s(2e3)} لازمه.`)}
async function ui(t,i){let a=si(i.workers),e=await r(t,"UPDATE g2_players SET coins=coins-?, workers=workers+1 WHERE id=? AND workers=? AND coins>=?",a,i.id,i.workers,
a);return W(e?"👷 کارگر جدید استخدام شد.":`${s(a)} لازمه.`,
[[["⛏ معدن","mine"]]])}var St={};Yt(St,{bail:()=>ka,crimes:()=>Ha,doCrime:()=>La,fakeId:()=>Wa,jail:()=>_t,
record:()=>C});var S=(t,i=[])=>({text:t,kb:[...i,...f]}),tt={knife:["چاقو",15e3],colt:["کلت",
12e4],shotgun:["شاتگان",4e5],auto:["سلاح خودکار",2e6],vest:["جلیقه",1e5],mask:["ماسک سیاه",3e4],radio:["بی‌سیم رمزدار",8e4],
card:["کارت جعلی",4e4],bag:["کیف مخفی",5e4],pick:["قفل‌شکن",
6e4],med:["کیت درمان",2e3],kit:["ابزار تعمیر",3e3]},K=async(t,i,a)=>!!await l(
t,"SELECT 1 AS x FROM g2_items WHERE id=? AND item=? AND n>0",i,a),ft=async(t,i,a)=>await r(
t,"UPDATE g2_items SET n=n-1 WHERE id=? AND item=? AND n>0",i,a)===1,Ti=(t,i,a)=>r(
t,"INSERT INTO g2_items(id,item,n) VALUES(?,?,1) ON CONFLICT(id,item) DO UPDATE SET n=n+1",i,a);function mi(t,i){let a=Object.entries(tt).map(([e,n])=>[[`${n[0]} | ${s(n[1])}`,"buy "+e]]);return a.push([["🎒 وسایل من","bag"],["🤝 بازار بازیکنان","bazaar"]],[["🕶 مأموریت مخفی","secret"]]),
S("🕳 <b>زیرزمین ۱۳</b>",a)}async function gi(t,i,a){let e=tt[a];return e?
await N(t,i.id,e[1])?(await Ti(t,i.id,a),S(`✅ ${e[0]} خریدی.`,[[["🎒 وسایل من","bag"],["🕳 زیرزمین","shop"]]])):S(`${s(e[1])} لازمه.`):S(
"چنین جنسی نیست.")}async function fi(t,i){let{results:a}=await m(t,"SELECT item,n FROM g2_items WHERE id=? AND n>0",i.id).all(),e=a.map(o=>`• ${tt[o.
item][0]} ×${o.n}`).join(`\n`),n=[];return a.some(o=>o.item==="med")&&n.push([["💊 استفاده از کیت درمان",
"use med"]]),a.some(o=>o.item==="kit")&&n.push([["🔧 تعمیر ابزار معدن",
"use kit"]]),S(`🎒 وسایل تو:\n${e||"خالیه."}\n\nفروش به بازیکنان: فروش چاقو 12 هزار`,n)}async function Ri(t,i,a){
return a!=="med"&&a!=="kit"?S("قابل استفاده نیست."):await ft(t,i.
id,a)?(await r(t,a==="med"?"UPDATE g2_players SET health=MIN(100,health+50) WHERE id=?":"UPDATE g2_players SET tools=10 WHERE id=?",i.id),S("✅ استفاده شد.")):
S("نداری.")}async function wi(t,i){return i.health>=100?S("سالمی."):await N(
t,i.id,3e3)?(await r(t,"UPDATE g2_players SET health=100 WHERE id=?",i.id),S("🏥 سلامتی کامل شد.")):S(`${s(3e3)} لازمه.`)}async function Ni(t,i,a,e){
let n=Object.keys(tt).find(o=>tt[o][0].replace(/\u200c/g," ")===a);return!n||e<1?
S("اسم جنس یا قیمت درست نیست."):await ft(t,i.id,n)?(await r(
t,"INSERT INTO g2_offers(seller,item,price) VALUES(?,?,?)",i.id,n,e),S("📢 آگهی ثبت شد.",[[["🤝 بازار بازیکنان","bazaar"]]])):S("این جنس رو نداری.")}async function Ai(t,i){let{results:a}=await m(t,"SELECT * FROM g2_offers ORDER BY oid DESC LIMIT 10").all(),e=a.map(n=>[[`${tt[n.item][0]} | ${s(n.
price)}${n.seller===i.id?" (لغو)":""}`,"deal "+n.oid]]);return S(a.length?"🤝 آگهی‌ها:":"آگهی‌ای نیست.",e)}async function pi(t,i,a){let e=await l(
t,"SELECT * FROM g2_offers WHERE oid=?",Number(a));if(!e)return S("این آگهی دیگه نیست.");let n=e.seller===i.id;return!n&&!await N(t,i.id,e.price)?S("موجودی کافی نیست."):await r(t,"DELETE FROM g2_offers WHERE oid=?",e.oid)?(await Ti(
t,i.id,e.item),n?S("آگهی لغو شد."):(await r(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",e.price-Math.ceil(e.price*.05),e.seller),S("✅ خریدی."))):
(n||await r(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",e.price,i.id),S("فروخته شد."))}async function bi(t,i){let a=await Z(t,i.id,"secret",600);
if(a)return S(`مأموریت بعدی ${O(a)} دیگه.`);if(Math.random()<.3)return S(
"🕶 مأموریت لو رفت.",[[["🕶 دوباره","secret"]]]);let e=(5+
Math.floor(Math.random()*6))*1e3;return await M(t,i.id,8),S(`🕶 بسته تحویل داده شد: ${s(e)}.`+await b(t,i.id,e),[[["🕶 دوباره","secret"]]])}var $=(t,i=[])=>({text:t,kb:[...i,...f]}),C=async(t,i)=>(await r(t,"INSERT OR IGNORE INTO g2_crime(id) VALUES(?)",i),l(t,"SELECT * FROM g2_crime WHERE id=?",i)),
_i={pick:["👛 جیب‌بری",.75,3e3,3],shop:["🏪 سرقت مغازه",.6,
7e3,8],car:["🚗 سرقت ماشین",.5,15e3,15],gem:["💍 جواهرفروشی",
.4,3e4,25]};async function Ha(t,i){if(i.side!=="crime")return $("این بخش مخصوص خلافکارهاست. اول «جبهه خلافکار» رو انتخاب کن.");
let a=await C(t,i.id);if(a.jail_end>E())return _t(t,i);let e=Object.entries(_i).
map(([n,o])=>[[`${o[0]} | ${s(o[2])}`,"do "+n]]);return $(`🦹 عملیات خلاف\nستاره تعقیب: ${"⭐".repeat(a.stars)||"نداری"}`,e)}async function La(t,i,a){
let e=_i[a];if(!e||i.side!=="crime")return $("این عملیات برات باز نیست.");
if(i.health<20)return $("سلامتی‌ات کمه.",[[["🏥 بیمارستان",
"heal"]]]);let n=await C(t,i.id);if(n.jail_end>E())return _t(t,i);if(n.cool>E())
return $(`${O(n.cool-E())} دیگه صبر کن.`);if(!await r(t,"UPDATE g2_crime SET cool=? WHERE id=? AND cool=?",E()+e[3]*60,i.id,n.cool))return $("دوباره امتحان کن.");let o=e[1]+(await K(t,i.id,"pick")?.1:0),c=await K(t,i.id,"mask")&&
Math.random()<.3;if(Math.random()<o){let T=e[2];return c||await r(t,"UPDATE g2_crime SET stars=MIN(5,stars+1) WHERE id=?",i.id),await M(t,i.id,e[3]),$(`✅ موفق شدی: ${s(T)}.${c?`\n🎭 کسی نشناختت.`:`\n⭐ یک ستاره تعقیب گرفتی.`}`+await b(t,i.id,T),[[["🦹 عملیات",
"crime"]]])}return await r(t,"UPDATE g2_players SET health=MAX(0,health-?) WHERE id=?",await K(t,i.id,"bag")?7:15,i.id),await r(t,"UPDATE g2_crime SET stars=MIN(5,stars+1) WHERE id=?",i.id),$("❌ شکست خوردی؛ سلامتی کم شد و یک ستاره گرفتی.",
[[["🦹 عملیات","crime"]]])}async function _t(t,i){let a=await C(t,i.id);
return a.jail_end<=E()?$("آزادی! 🕊"):$(`⛓ توی زندانی؛ ${O(a.
jail_end-E())} مونده.\nوثیقه: ${s(a.bail)}`,[[["💸 وثیقه","bail"],["🪪 کارت جعلی",
"fakeid"]],[["🔄 بررسی","jail"]]])}async function ka(t,i){let a=await C(t,
i.id);return a.jail_end<=E()?$("زندان نیستی."):await N(t,i.id,a.bail)?
(await r(t,"UPDATE g2_crime SET jail_end=0 WHERE id=?",i.id),$("🕊 با وثیقه آزاد شدی.")):$(`${s(a.bail)} لازمه.`)}async function Wa(t,i){return(await C(
t,i.id)).jail_end<=E()?$("زندان نیستی."):await ft(t,i.id,"card")?(await r(
t,"UPDATE g2_crime SET jail_end=0 WHERE id=?",i.id),$("🕊 با کارت جعلی فرار کردی.")):$("کارت جعلی نداری.")}var yt={};Yt(yt,{arrest:()=>Fa,assist:()=>ja,bounty:()=>Pa,escape:()=>Ya,finish:()=>Va,
patrol:()=>Ga,station:()=>Ca});var _=(t,i=[])=>({text:t,kb:[...i,...f]});async function Ca(t,i){let{results:a}=await m(
t,`SELECT c.id,c.stars,c.bounty,c.jail_end,p.name FROM g2_crime c\n    JOIN g2_players p ON p.id=c.id WHERE (c.stars>0 OR c.bounty>0) AND c.jail_end<? AND p.side='crime' AND p.banned=0\n    ORDER BY c.stars DESC, c.bounty DESC LIMIT 8`,E()).all(),e=a.map(o=>`• ${g(
o.name)} ${"⭐".repeat(o.stars)} | بونتی ${s(o.bounty)}`).join(`\n`),n=i.side==="police"?a.map(o=>[[`🚔 دستگیری ${o.name}`,"arrest "+o.id]]):
[];return i.side==="police"&&n.push([["🚓 گشت","patrol"]]),_(`🏢 <b>اداره پلیس</b> — تحت تعقیب:\n${e||"فعلاً کسی نیست."}\n\nبرای بونتی روی پیام طرف ریپلای کن: بونتی 10 هزار`,
n)}async function Ga(t,i){if(i.side!=="police")return _("فقط پلیس‌ها.");
let a=await C(t,i.id);if(a.cool>E())return _(`گشت بعدی ${O(a.cool-E())} دیگه.`);if(!await r(t,"UPDATE g2_crime SET cool=? WHERE id=? AND cool=?",E()+240,
i.id,a.cool))return _("دوباره امتحان کن.");let e=(2+Math.floor(Math.
random()*4))*1e3;return await M(t,i.id,4),_(`🚓 گشت تموم شد: ${s(e)}.`+
await b(t,i.id,e),[[["🚓 گشت دوباره","patrol"]]])}async function Pa(t,i,a,e){
if(a<1)return _("مبلغ نامعتبر.");let n=e&&e!==i.id&&await l(t,"SELECT id,name,side FROM g2_players WHERE id=?",e);return!n||n.side!=="crime"?_("روی پیام یک خلافکار ریپلای کن: بونتی 10 هزار"):await N(t,
i.id,a)?(await C(t,n.id),await r(t,"UPDATE g2_crime SET bounty=bounty+? WHERE id=?",a,n.id),_(`🎯 ${s(a)} بونتی روی ${g(n.name)} گذاشته شد.`)):
_("موجودی کافی نیست.")}async function Fa(t,i,a){let e=Number(a);if(i.
side!=="police")return _("فقط پلیس‌ها.");let n=await l(t,"SELECT id,name,xp FROM g2_players WHERE id=? AND side=?",e,"crime"),o=n&&await C(t,e);return!o||
!o.stars&&!o.bounty||o.jail_end>E()?_("این شخص الان قابل دستگیری نیست."):
o.cop&&o.since>E()-600?_("همین الان پلیس دیگه‌ای دنبالشه."):
await r(t,"UPDATE g2_crime SET cop=?, helper=0, since=? WHERE id=? AND since=?",
i.id,E(),e,o.since)?{..._(`🚔 تعقیب ${g(n.name)} شروع شد. ۶۰ ثانیه دیگه «تکمیل» رو بزن.`,[[["✅ تکمیل دستگیری","finish "+e]]]),notify:[
{to:e,text:`🚨 ${g(n.name)}، پلیس دنبالته! تا ۶۰ ثانیه می‌تونی فرار کنی.`,
kb:[[["🏃 فرار","escape"]]]},{to:0,text:"👮 دستگیری تیمی: همکارها کمک کنید!",kb:[[["🤝 همکاری","assist "+e]]],any:!0}]}:_("دوباره امتحان کن.")}
async function ja(t,i,a){if(i.side!=="police")return _("فقط پلیس‌ها.");
let e=await r(t,"UPDATE g2_crime SET helper=? WHERE id=? AND helper=0 AND cop>0 AND cop<>? AND since>?",i.id,Number(a),i.id,E()-600);return _(e?"🤝 به تیم دستگیری پیوستی.":"همکاری ممکن نیست.")}async function Ya(t,i){let a=await C(
t,i.id);return!a.cop||a.since<E()-60?_("دیر شد یا تعقیبی نیست."):
await V(t,i.id,"esc"+a.since)?_("یک بار تلاش کردی."):(await nt(t,i.
id,"esc"+a.since,1,1),Math.random()<.35?(await r(t,"UPDATE g2_crime SET cop=0 WHERE id=?",i.id),_("🏃 فرار کردی!")):_("🚧 راه فرار بسته بود."))}
async function Va(t,i,a){let e=Number(a),n=await C(t,e);if(n.cop!==i.id||n.since<
E()-600)return _("این پرونده دیگه باز نیست (شاید فرار کرده).");
let o=n.since+60-E();if(o>0)return _(`${o} ثانیه صبر کن.`,[[["✅ تکمیل دستگیری","finish "+e]]]);let c=await l(t,"SELECT name,xp FROM g2_players WHERE id=?",e),T=.6+(j(i.xp)-j(c.xp))*.04+(n.helper?.15:0)+(await K(t,i.id,"radio")?.1:0);if(!await r(t,"UPDATE g2_crime SET cop=0 WHERE id=? AND cop=? AND since=?",e,i.id,n.since))return _("بسته شد.");if(Math.random()>Math.min(.9,Math.
max(.25,T)))return _("💨 از دستت در رفت.");let u=Math.max(1,n.stars);
await r(t,"UPDATE g2_crime SET stars=0, bounty=0, jail_end=?, bail=? WHERE id=?",
E()+u*600,u*5e3,e);let d=u*8e3+Math.floor((j(i.xp)+j(c.xp))/4)*1e3;await V(t,i.id,
"got"+e)&&(d=0),await nt(t,i.id,"got"+e,1,9);let R=d+n.bounty,D=n.helper?Math.floor(
R/3):0;return D&&await b(t,n.helper,D),await M(t,i.id,u*5),await r(t,"UPDATE g2_players SET fame=fame+? WHERE id=?",u,i.id),_(`🎉 ${g(c.name)} دستگیر شد!\nجایزه: ${s(R-D)}${D?` (سهم همکار ${s(D)})`:""}`+await b(t,i.id,R-D))}var st=t=>({text:t,kb:f}),it={punch:["👊 مشت",14,.9],kick:["🦵 لگد",20,
.75],heavy:["💥 ضربه سنگین",34,.45],block:["🛡 دفاع",0,0],dodge:[
"🤸 جاخالی",0,0]},Ka=[["auto",10],["shotgun",8],["colt",6],["knife",3]],
Si=t=>[[["👊 مشت",`hit ${t} punch`],["🦵 لگد",`hit ${t} kick`],["💥 سنگین",`hit ${t} heavy`]],[["🛡 دفاع",`hit ${t} block`],["🤸 جاخالی",
`hit ${t} dodge`]]];async function yi(t,i,a){let e=a&&a!==i.id&&await l(t,"SELECT id,name FROM g2_players WHERE id=? AND banned=0",a);if(!e)return st("روی پیام یک بازیکنِ ثبت‌نام‌کرده ریپلای کن: مبارزه");
let n=await m(t,"INSERT INTO g2_fights(a,b,turn,t) VALUES(?,?,?,?) RETURNING id",
i.id,e.id,e.id,E()).first();return{text:`🥊 ${g(i.name)} تو رو به مبارزه دعوت کرد، ${g(e.name)}!`,kb:[[["✅ قبول","accept "+n.id]]],owner:e.id}}async function hi(t,i,a){
return await r(t,"UPDATE g2_fights SET on_=1, t=? WHERE id=? AND b=? AND on_=0 AND t>?",E(),Number(a),i.id,E()-600)?{text:`🥊 مبارزه شروع شد! نوبت ${g(
i.name)}`,kb:Si(a),owner:i.id}:st("این دعوت منقضی شده.")}async function Di(t,i,a,e){
let n=await l(t,"SELECT * FROM g2_fights WHERE id=? AND on_=1 AND turn=?",Number(
a),i.id);if(!n||!it[e]||n.t<E()-600)return st("این مبارزه فعال نیست.");
let o=n.a===i.id,c=o?n.b:n.a,T=await l(t,"SELECT name FROM g2_players WHERE id=?",
c),u=n.hpa,d=n.hpb,R=it[e][0];if(it[e][1]){let mt=o?n.gb:n.ga,F=it[e][2]*(mt==="dodge"?.4:1);if(Math.random()<F){let q=it[e][1];for(let[pa,ba]of Ka)if(await K(t,
i.id,pa)){q+=ba;break}await K(t,c,"vest")&&(q-=5),mt==="block"&&(q=Math.ceil(q/3)),
o?d-=q:u-=q,R+=`: ${q} آسیب`}else R+=": خطا رفت"}let D=it[e][1]?"":e,w=u<=
0||d<=0;if(!await r(t,"UPDATE g2_fights SET hpa=?, hpb=?, ga=?, gb=?, turn=?, on_=?, t=? WHERE id=? AND turn=? AND on_=1",u,d,o?D:"",o?"":D,c,w?2:1,E(),n.id,i.id))
return st("دوباره امتحان کن.");let P=`❤️ ${g(o?i.name:T.name)}: ${Math.max(0,u)} | ${g(o?T.name:i.name)}: ${Math.max(0,d)}`;if(!w)return{text:`${R}\n${P}\nنوبت ${g(T.name)}`,kb:Si(n.id),owner:c};await r(t,"UPDATE g2_players SET fame=fame+2 WHERE id=?",i.id),await M(t,i.id,6);let Tt=await Z(t,i.id,"fight",300)?
"":`\nجایزه: ${s(2e3)}`+await b(t,i.id,2e3);return st(`${R}\n${P}\n🏆 ${g(i.name)} برنده شد!${Tt}`)}var A=(t,i=[])=>({text:t,kb:[...i,...f]}),ht={police:"کلانتری",crime:"مافیا"},X=(t,i)=>l(t,"SELECT g.* FROM g2_members m JOIN g2_gangs g ON g.id=m.gang WHERE m.id=?",i);async function Ii(t,i,a,e){if(i.side!==a)return A(`اول جبهه ${a===
"police"?"پلیس":"خلافکار"} رو انتخاب کن.`);if(e=e.slice(0,20),
await X(t,i.id))return A("اول دستهٔ فعلی رو ترک کن.");if(await l(
t,"SELECT 1 AS x FROM g2_gangs WHERE name=? AND kind=?",e,a))return A("این اسم گرفته شده.");if(!await N(t,i.id,5e5))return A(`${s(5e5)} لازمه.`);let n=await m(
t,"INSERT INTO g2_gangs(name,kind,boss) VALUES(?,?,?) RETURNING id",e,a,i.id).first();
return await r(t,"INSERT INTO g2_members(id,gang) VALUES(?,?)",i.id,n.id),A(`🏴 ${ht[a]} «${g(e)}» ساخته شد!`,[[["دستهٔ من","gang"]]])}async function Dt(t,i){
let a=await X(t,i.id);if(!a)return A(`دسته نداری.\nبساز (\${fmt(500000)}): «ساخت کلانتری ۱۳» یا «ساخت مافیا شب»\nیا رئیس با ریپلای روی پیامت «دعوت» بفرسته.`,[[
["🏅 رتبه دسته‌ها","gtop"]]]);let{results:e}=await m(t,"SELECT p.name,p.id FROM g2_members m JOIN g2_players p ON p.id=m.id WHERE m.gang=?",a.id).
all(),n=e.map(o=>`• ${o.id===a.boss?"👑 ":""}${g(o.name)}`).join(`\n`);return A(`🏴 ${ht[a.kind]} «${g(a.name)}» ${a.title?"🎖 "+a.title:""}\nخزانه: ${s(a.treasury)} | امتیاز هفته: ${a.wpts}\nاعضا (${e.length}):\n${n}\n\nواریز خزانه 10 هزار | ترک دسته\nرئیس: دعوت / اخراج (ریپلای) | برداشت خزانه 10 هزار`,
[[["🏅 رتبه دسته‌ها","gtop"]]])}var $i=(t,i)=>Dt(t,i);async function Oi(t,i,a){
let e=await X(t,i.id);if(!e||e.boss!==i.id)return A("فقط رئیس دسته می‌تونه دعوت کنه.");let n=a&&await l(t,"SELECT id,name,side FROM g2_players WHERE id=?",a);
return!n||n.side!==e.kind?A("روی پیام بازیکنی از همین جبهه ریپلای کن: دعوت"):
(await r(t,"INSERT OR REPLACE INTO g2_invites(id,gang,t) VALUES(?,?,?)",n.id,e.id,
E()),{text:`📨 ${g(n.name)}، به «${g(e.name)}» دعوت شدی.`,kb:[[["✅ قبول","join "+e.id]]],owner:n.id})}async function Mi(t,i,a){let e=await l(t,
"SELECT g.* FROM g2_invites i JOIN g2_gangs g ON g.id=i.gang WHERE i.id=? AND i.gang=? AND i.t>?",i.id,Number(a),E()-86400);return!e||e.kind!==i.side?A("دعوت معتبر نیست."):await X(t,i.id)?A("اول دستهٔ فعلی رو ترک کن."):
(await r(t,"INSERT INTO g2_members(id,gang) VALUES(?,?)",i.id,e.id),await r(t,"DELETE FROM g2_invites WHERE id=?",i.id),A(`🤝 عضو «${g(e.name)}» شدی.`))}
async function xi(t,i){let a=await X(t,i.id);if(!a)return A("دسته نداری.");
if(await r(t,"DELETE FROM g2_members WHERE id=?",i.id),a.boss===i.id){let e=await l(
t,"SELECT id FROM g2_members WHERE gang=?",a.id);e?await r(t,"UPDATE g2_gangs SET boss=? WHERE id=?",e.id,a.id):await r(t,"DELETE FROM g2_gangs WHERE id=?",a.id)}
return A("از دسته خارج شدی.")}async function Ui(t,i,a){let e=await X(
t,i.id);if(!e||e.boss!==i.id||!a||a===i.id)return A("رئیس باید روی پیام عضو ریپلای کنه: اخراج");let n=await r(t,"DELETE FROM g2_members WHERE id=? AND gang=?",a,e.id);return A(n?"اخراج شد.":"عضو دسته نیست.")}async function Hi(t,i,a,e){
let n=await X(t,i.id);if(!n||e<1)return A("دسته نداری.");if(a==="in"){if(!await N(
t,i.id,e))return A("موجودی کافی نیست.");await r(t,"UPDATE g2_gangs SET treasury=treasury+? WHERE id=?",e,n.id)}else{if(n.boss!==i.id)return A("فقط رئیس.");if(!await r(t,"UPDATE g2_gangs SET treasury=treasury-? WHERE id=? AND treasury>=?",e,n.id,e))return A("خزانه کافی نیست.");await r(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",e,i.id)}return A("✅ انجام شد.")}
async function Li(t){let i="🏅 <b>دسته‌های برتر هفته</b>";for(let a of[
"police","crime"]){let{results:e}=await m(t,"SELECT name,wpts,title FROM g2_gangs WHERE kind=? ORDER BY wpts DESC LIMIT 3",a).all();i+=`\n\n${ht[a]}:\n`+(e.map((n,o)=>`${o+1}. ${g(n.name)} — ${n.wpts} ${n.title?"🎖":""}`).join(
`\n`)||"—")}return A(i)}async function ki(t,i){if(!(t.CHAT<0))return A("محله مخصوص گروه‌هاست.");let a=await l(t,"SELECT g.id,g.name,t.pts FROM g2_turf t JOIN g2_gangs g ON g.id=t.gang WHERE t.chat=? AND t.week=? ORDER BY t.pts DESC LIMIT 1",t.CHAT,v());if(!a)return A("این محله هنوز صاحب نداره. عضو دسته شو و توی همین گروه فعالیت کن.");let e="",n=await X(t,i.id);return n&&
n.id===a.id&&await r(t,"INSERT OR IGNORE INTO g2_daily(id,day,k,v) VALUES(?,?,'turf',1)",i.id,I())&&(e=`\n💰 ${s(1e4)} سهم محله گرفتی.`+await b(t,i.id,1e4)),A(`🏙 کنترل محله: «${g(a.name)}» (${a.pts} امتیاز)${e}`)}async function Wi(t,i){let a=await It(
t),e=a.length?a.join(`\n`)+`\n\n`:"",n=[[["🏦 پیوستن","heist"]]];if(i.side==="police"){let{results:d}=await m(
t,"SELECT rid FROM g2_raid WHERE done=0").all();if(!d.length)return A(e+"الان حمله‌ای در جریان نیست.");for(let R of d)await r(t,"INSERT OR IGNORE INTO g2_raiders(rid,id,gang) VALUES(?,?,0)",R.rid,i.id);return A(e+"🛡 به تیم دفاع پیوستی.")}let o=i.side==="crime"?await X(t,i.id):null;if(!o)return A(
e+"باید عضو مافیا یا پلیس باشی.");let c=await l(t,"SELECT * FROM g2_raid WHERE gang=? AND done=0",o.id),T=!c;if(T){let d=await Z(t,-o.id,"heist",3600);if(d)return A(e+`حملهٔ بعدی دسته‌ات ${O(d)} دیگه.`)}
T&&(c=await m(t,"INSERT INTO g2_raid(gang,t) VALUES(?,?) RETURNING *",o.id,E()).
first()),await r(t,"INSERT OR IGNORE INTO g2_raiders(rid,id,gang) VALUES(?,?,?)",
c.rid,i.id,o.id);let u=(await l(t,"SELECT COUNT(*) AS n FROM g2_raiders WHERE rid=? AND gang>0",c.rid)).n;return{text:e+`🔫 ${T?"حمله شروع شد!":"یک نفر به حمله پیوست."} مهاجم‌ها: ${u} (حداقل ۳).\nپلیس‌ها ۱۰ دقیقه فرصت دفاع دارن.`,kb:n,owner:0}}async function It(t){
let{results:i}=await m(t,"SELECT * FROM g2_raid WHERE done=0 AND t<=?",E()-600).
all(),a=[];for(let e of i){if(!await r(t,"UPDATE g2_raid SET done=1 WHERE rid=? AND done=0",e.rid))continue;let n=(await m(t,"SELECT * FROM g2_raiders WHERE rid=?",e.rid).all()).results,o=n.filter(R=>R.gang),c=n.filter(R=>!R.gang),T=await l(
t,"SELECT name FROM g2_gangs WHERE id=?",e.gang);if(!T)continue;let u=Math.min(.85,
Math.max(.15,.5+(o.length-3)*.1-c.length*.08)),d=o.length>=3&&Math.random()<u;if(d){
for(let R of o)await b(t,R.id,Math.floor(Math.min(5e4,15e4/o.length)));await r(t,
"UPDATE g2_gangs SET wpts=wpts+50, spts=spts+50 WHERE id=?",e.gang)}else if(o.length>=
3)for(let R of c)await b(t,R.id,15e3);a.push(`🏦 «${g(T.name)}»: ${d?"سرقت موفق!":o.length<3?"کمتر از ۳ نفر بودن.":"سرقت شکست خورد."}`)}
return a}async function Ci(t){let i=async(n,o)=>(await r(t,"INSERT OR IGNORE INTO g2_meta(k,v) VALUES(?,?)",n,o),(await l(t,"SELECT v FROM g2_meta WHERE k=?",n)).
v),a=await i("week",v());if(a<v()&&await r(t,"UPDATE g2_meta SET v=? WHERE k='week' AND v=?",v(),a)){for(let n of["police","crime"]){let{results:o}=await m(t,"SELECT id FROM g2_gangs WHERE kind=? AND wpts>0 ORDER BY wpts DESC LIMIT 3",n).all();
for(let[c,T]of o.entries())await r(t,"UPDATE g2_gangs SET treasury=treasury+? WHERE id=?",[5e6,3e6,15e5][c],T.id)}await r(t,"UPDATE g2_gangs SET wpts=0")}let e=await i(
"season",E());if(!(E()-e<30*86400||!await r(t,"UPDATE g2_meta SET v=? WHERE k='season' AND v=?",E(),e))){for(let n of["police","crime"]){let{results:o}=await m(
t,"SELECT id FROM g2_gangs WHERE kind=? AND spts>0 ORDER BY spts DESC LIMIT 3",n).
all();for(let[c,T]of o.entries()){let u=(await m(t,"SELECT m.id FROM g2_members m JOIN g2_active a ON a.id=m.id WHERE m.gang=? GROUP BY m.id HAVING COUNT(*)>=10",
T.id).all()).results;for(let d of u)await b(t,d.id,Math.floor([2e7,12e6,7e6][c]/
u.length));c===0&&await r(t,"UPDATE g2_gangs SET title=? WHERE id=?","قهرمان فصل",
T.id)}}await r(t,"UPDATE g2_gangs SET spts=0"),await r(t,"DELETE FROM g2_active")}}var y=(t,i=[])=>({text:t,kb:[...i,...f]}),B={pride:["پراید",2e5,30],p206:["پژو ۲۰۶",5e5,38],samand:["سمند",12e5,44],bmw:["BMW",8e6,60],benz:["بنز",
2e7,66],porsche:["پورشه",6e7,76],lambo:["لامبورگینی",2e8,88],bugatti:[
"بوگاتی",5e8,100]},Rt=t=>B[t][1],$t={eng:"موتور",turbo:"توربو",tire:"لاستیک",brake:"ترمز",nitro:"نیترو"},z=(t,i)=>l(t,"SELECT * FROM g2_cars WHERE id=?",i),Ba=t=>Object.keys($t).reduce((i,a)=>i+t[a],0);async function Ot(t,i){
let a=await z(t,i.id);if(!a)return y("🅿️ پارکینگت خالیه. یک ماشین بخر:",
Object.entries(B).map(([n,o])=>[[`${o[0]} | ${s(o[1])}`,"cbuy "+n]]));let e=Object.
entries($t).map(([n,o])=>[`${o} ${a[n]}/3`,"cup "+n]);return y(`🚗 ${B[a.model][0]}\nسلامت: ${a.hp}٪\nارتقا: ${s(Rt(a.model)/10)} برای هر سطح\nمسابقه توی گروه: مسابقه 5 هزار`,[e.slice(0,3),e.slice(3),
[["🔧 تعمیر","cfix"],["💸 فروش","csell"]]])}async function Gi(t,i,a){
let e=B[a];return!e||await z(t,i.id)?y("الان ماشین داری یا مدل نامعتبره (اول بفروش)."):await N(t,i.id,e[1])?(await r(t,"INSERT INTO g2_cars(id,model) VALUES(?,?)",i.id,a),y(`🎉 ${e[0]} خریدی!`,[[["🚗 پارکینگ","garage"]]])):
y(`${s(e[1])} لازمه.`)}async function Pi(t,i,a){let e=await z(t,i.id);return!e||
!Object.hasOwn($t,a)||e[a]>=3?y("ارتقا ممکن نیست."):await N(t,i.id,
Math.ceil(Rt(e.model)/10))?(await r(t,`UPDATE g2_cars SET ${a}=MIN(3,${a}+1) WHERE id=?`,i.id),Ot(t,i)):y("موجودی کافی نیست.")}async function Fi(t,i){
let a=await z(t,i.id);if(!a||a.hp>=100)return y("نیازی به تعمیر نیست.");
let e=Math.max(1,Math.ceil((100-a.hp)*Rt(a.model)/4e3));return await N(t,i.id,e)?
(await r(t,"UPDATE g2_cars SET hp=100 WHERE id=?",i.id),y(`🔧 تعمیر شد (${s(
e)}).`)):y(`${s(e)} لازمه.`)}async function ji(t,i,a){let e=await z(t,i.id);
if(!e)return y("ماشین نداری.");let n=Math.floor(Rt(e.model)*.6*(e.hp/100));
return a!=="yes"?y(`${B[e.model][0]} رو به ${s(n)} می‌فروشی؟`,[[["✅ بله","csell yes"]]]):await r(t,"DELETE FROM g2_cars WHERE id=?",i.id)?(await r(
t,"UPDATE g2_players SET coins=coins+? WHERE id=?",n,i.id),y(`💸 ${s(n)} گرفتی.`)):y("فروخته شده.")}var Yi=async(t,i,a="")=>{let{results:e}=await m(t,
"SELECT e.id,p.name FROM g2_entries e JOIN g2_players p ON p.id=e.id WHERE e.race=?",i.id).all();return{text:`🏁 مسابقه | ورودی ${s(i.fee)}\n${e.map(n=>"• "+g(n.name)).join(`\n`)}\n${a}\nتماشاگرها می‌تونن ${s(2e3)} شرط ببندن.`,kb:[[["🚗 شرکت",
"rjoin "+i.id],["▶️ شروع","rgo "+i.id]],...e.map(n=>[[`🎲 شرط روی ${n.
name}`,`rbet ${i.id} ${n.id}`]])],owner:0,shared:!0}},Mt=(t,i)=>l(t,"SELECT * FROM g2_races WHERE id=? AND done=0",Number(i)),x=t=>({toast:t});async function Vi(t,i,a){
if(!(t.CHAT<0))return y("مسابقه فقط توی گروهه.");if(a<1)return y(
"مبلغ ورودی نامعتبره.");let e=await z(t,i.id);if(!e||e.hp<20)return y(
"ماشین سالم نداری (تعمیر کن).");if(await l(t,"SELECT 1 AS x FROM g2_entries e JOIN g2_races r ON r.id=e.race WHERE e.id=? AND r.done=0",i.id))
return y("توی یک مسابقهٔ دیگه‌ای.");if(!await N(t,i.id,a))return y(
"موجودی کافی نیست.");let n=await m(t,"INSERT INTO g2_races(owner,fee,t) VALUES(?,?,?) RETURNING *",i.id,a,E()).first();return await r(t,"INSERT INTO g2_entries(race,id) VALUES(?,?)",n.id,i.id),Yi(t,n)}async function Ki(t,i,a){
let e=await Mt(t,a),n=await z(t,i.id);return e?!n||n.hp<20?x("ماشین آماده نداری."):
await l(t,"SELECT 1 AS x FROM g2_entries e JOIN g2_races r ON r.id=e.race WHERE e.id=? AND r.done=0",i.id)?x("قبلاً ثبت‌نام کردی."):await l(t,"SELECT 1 AS x FROM g2_bets WHERE race=? AND id=?",e.id,i.id)?x("تماشاگرِ شرط‌بسته نمی‌تونه شرکت کنه."):(await l(t,"SELECT COUNT(*) AS n FROM g2_entries WHERE race=?",e.id)).n>=10?x("ظرفیت پره."):await N(t,i.id,e.fee)?
(await r(t,"INSERT INTO g2_entries(race,id) VALUES(?,?)",e.id,i.id),Yi(t,e)):x("موجودی کافی نیست."):x("مسابقه تموم شده.")}async function Xi(t,i,a,e){
let n=await Mt(t,a);return n?await l(t,"SELECT 1 AS x FROM g2_entries WHERE race=? AND id=?",n.id,i.id)?x("راننده‌ها نمی‌تونن شرط ببندن."):
await l(t,"SELECT 1 AS x FROM g2_bets WHERE race=? AND id=?",n.id,i.id)?x("یک شرط بستی."):await N(t,i.id,2e3)?(await r(t,"INSERT INTO g2_bets(race,id,pick) VALUES(?,?,?)",n.id,i.id,Number(e)),x("شرطت ثبت شد.")):x(`${s(2e3)} لازمه.`):x("مسابقه تموم شده.")}async function qi(t,i,a){let e=await Mt(
t,a);if(!e||e.owner!==i.id)return x("فقط سازنده می‌تونه شروع کنه.");
let{results:n}=await m(t,"SELECT c.*,p.name FROM g2_entries e JOIN g2_cars c ON c.id=e.id JOIN g2_players p ON p.id=e.id WHERE e.race=?",e.id).all();if(n.length<
2)return x("حداقل ۲ نفر.");if(!await r(t,"UPDATE g2_races SET done=1 WHERE id=? AND done=0",e.id))return x("تموم شده.");let o=w=>.5*Math.min(100,
B[w.model][2]+Ba(w)*2)*(w.hp/100)+.5*Math.random()*100,c=n.map(w=>({...w,s:o(w)})).
sort((w,H)=>H.s-w.s),T=c[0],u=e.fee*c.length,d=u-Math.floor(u*.05);await r(t,"UPDATE g2_players SET coins=coins+?, fame=fame+1 WHERE id=?",d,T.id);for(let w of c)
await r(t,"UPDATE g2_cars SET hp=MAX(10,hp-?) WHERE id=?",5+Math.floor(Math.random()*
10),w.id),await M(t,w.id,3);let R=(await m(t,"SELECT * FROM g2_bets WHERE race=?",
e.id).all()).results,D=R.filter(w=>w.pick===T.id);for(let w of D.length?D:R)await r(
t,"UPDATE g2_players SET coins=coins+? WHERE id=?",D.length?Math.floor(R.length*
2e3/D.length):2e3,w.id);return{text:`🏁 نتیجه:\n${c.map((w,H)=>`${H+1}. ${g(w.name)} (${B[w.model][0]})`).join(`\n`)}\n🏆 جایزه: ${s(d)}`,kb:[],shared:!0}}async function Bi(t){let{results:i}=await m(
t,"SELECT * FROM g2_races WHERE done=0 AND t<?",E()-1800).all();for(let a of i)await r(
t,"UPDATE g2_races SET done=1 WHERE id=? AND done=0",a.id)&&(await r(t,"UPDATE g2_players SET coins=coins+? WHERE id IN (SELECT id FROM g2_entries WHERE race=?)",
a.fee,a.id),await r(t,"UPDATE g2_players SET coins=coins+? WHERE id IN (SELECT id FROM g2_bets WHERE race=?)",2e3,a.id))}var Y=(t,i=[])=>({text:t,kb:[...i,...f]}),at={net:["گیم‌نت",5e4,6e3],food:[
"فست‌فود",15e4,16e3],cafe:["کافه",4e5,4e4],shop:["تعمیرگاه",
1e6,9e4],gym:["باشگاه",25e5,2e5],hotel:["هتل",7e6,5e5],mall:["مرکز خرید",
2e7,13e5]},zi=9,Ja=12,et={park:["پارکینگ",1e5],flat:["آپارتمان",8e5],
store:["مغازه",15e5],land:["زمین",3e6],house:["خانه",6e6],tower:["ساختمان تجاری",3e7]},Et=t=>{let i=0;for(let a of I()+t)i=(i*31+a.charCodeAt(
0))%997;return Math.round(et[t][1]*(.92+i%17/100))},ct=async(t,i,a)=>(await m(t,
"SELECT * FROM g2_assets WHERE id=? AND kind=?",i,a).all()).results,Ji=t=>at[t.item][2]*
t.lvl*Math.min(Ja,(E()-t.t)/3600);async function xt(t,i){let a=0;for(let e of await ct(
t,i.id,"biz")){let n=Math.floor(Ji(e));n>0&&await r(t,"UPDATE g2_assets SET t=? WHERE id=? AND kind='biz' AND item=? AND t=?",E(),i.id,e.item,e.t)&&(a+=n)}return a?
`💰 درآمد ${s(a)} واریز شد.`+await b(t,i.id,a)+`\n\n`:""}async function J(t,i,a=""){let e=await ct(t,i.id,"biz"),n=u=>e.find(d=>d.item===
u)?.lvl||0,o=e.reduce((u,d)=>u+at[d.item][2]*d.lvl,0),c=e.reduce((u,d)=>u+Ji(d),
0),T=Object.entries(at).map(([u,d])=>[[`${d[0]} ${n(u)}/${zi} | ${s(d[1])} | ساعتی ${s(d[2])}`,"bbuy "+u],...n(u)?[["💸 فروش ۱","bsell "+u]]:[]]);return Y(
`${typeof a=="string"?a:""}🏪 <b>مغازه‌ها</b>\nدرآمد ساعتی: ${s(o)}\nآمادهٔ برداشت: ${s(c)} (حداکثر ۱۲ ساعت جمع می‌شه)\nبرای خرید روی مغازه بزن.`,[[["💰 برداشت درآمد","bget"]],...T])}async function Ut(t,i,a){let e=at[a];if(!e)return Y("نامعتبر.");
let n=await xt(t,i),o=(await ct(t,i.id,"biz")).find(c=>c.item===a);return o&&o.lvl>=
zi?J(t,i,n+`از این مغازه ۹ تا داری.\n\n`):await N(t,i.id,e[1])?(await r(t,"INSERT INTO g2_assets(id,kind,item,t,lvl) VALUES(?,'biz',?,?,1) ON CONFLICT(id,kind,item) DO UPDATE SET lvl=lvl+1",i.id,a,E()),
J(t,i,n+`🎉 یک ${e[0]} خریدی.\n\n`)):J(t,i,n+`${s(e[1])} لازمه.\n\n`)}var Qi=Ut;async function Zi(t,i,a){if(!at[a])return Y("نداری.");let e=await xt(
t,i);if(!await r(t,"UPDATE g2_assets SET lvl=lvl-1 WHERE id=? AND kind='biz' AND item=? AND lvl>0",i.id,a))return Y("نداری.");await r(t,"DELETE FROM g2_assets WHERE id=? AND kind='biz' AND item=? AND lvl<1",i.id,a);let n=Math.floor(at[a][1]*
.6);return await r(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",n,i.id),J(
t,i,e+`💸 ${s(n)} گرفتی.\n\n`)}async function vi(t,i){let a=await xt(t,i);return J(t,i,a||`هنوز درآمدی نیست.\n\n`)}async function ta(t,i){let a=await ct(t,i.id,"est"),e=Object.entries(et).map(
([n,o])=>a.some(c=>c.item===n)?[[`فروش ${o[0]} | ${s(Et(n)*.93)}`,"esell "+n]]:
[[`خرید ${o[0]} | ${s(Et(n))}`,"ebuy "+n]]);return Y(`🏠 بازار املاک\nقیمت‌ها هر روز تغییر می‌کنن. کارمزد فروش ۷٪.`,
e)}async function ia(t,i,a){return!et[a]||(await ct(t,i.id,"est")).some(e=>e.item===
a)?Y("ممکن نیست."):await N(t,i.id,Et(a))?(await r(t,"INSERT INTO g2_assets(id,kind,item,t) VALUES(?,'est',?,?)",i.id,a,E()),Y(`🔑 ${et[a][0]} خریدی.`)):
Y(`${s(Et(a))} لازمه.`)}async function aa(t,i,a){let e=et[a]?Math.floor(Et(
a)*.93):0;return!et[a]||!await r(t,"DELETE FROM g2_assets WHERE id=? AND kind='est' AND item=?",i.id,a)?Y("این ملک رو نداری."):(await r(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",e,i.id),Y(`💸 ${s(e)} گرفتی.`))}var G=(t,i=[])=>({text:t,kb:[...i,...f]}),Za=t=>{let i=t-1,a=[i&3,i>>2&3,i>>4&3];
return a[0]===a[1]&&a[1]===a[2]?a[0]===3?20:8:a.filter(e=>e===3).length===2?2:0},
wt=(t,i,a,e)=>n=>n===t?i:n===a?e:0,va={اسلات:["🎰",Za],تاس:["🎲",wt(
6,4,5,1.5)],دارت:["🎯",wt(6,4,5,1.5)],بولینگ:["🎳",wt(6,4,5,1.5)],
بسکتبال:["🏀",wt(5,3,4,1.5)],فوتبال:["⚽",t=>t>=3?1.5:0]};async function ea(t,i,a,e,n){
if(e<1)return G("مبلغ شرط نامعتبره.");if(!await N(t,i.id,e))return G(
`موجودی کافی نیست (${s(i.coins)} داری).`);let[o,c]=va[a],T=await L(
t,"sendDice",{chat_id:t.CHAT,emoji:o,reply_parameters:{message_id:n,allow_sending_without_reply:!0}});
if(!T.ok||!T.result?.dice)return await r(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",e,i.id),G("ارسال نشد؛ پولت برگشت.");let u=c(T.result.
dice.value),d=Math.floor(e*u);return d&&await r(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",d,i.id),G(d?`🎉 بردی! ضریب ×${u}: ${s(d)}`:`😅 باختی: ${s(e)}`,[[["📋 جدول برد","games"]]])}var na=()=>G(`🎮 <b>سرگرمی</b> — بنویس: اسلات 5 هزار\n(تاس، دارت، بولینگ، بسکتبال، فوتبال هم همین‌طور)\n\n🎰 <b>اسلات</b>\nسه تا ۷ ← ×۲۰ (شانس ۱٫۶٪، کمیاب‌ترین)\nسه تا BAR، انگور یا لیمو ← ×۸ (۴٫۷٪)\nدقیقاً دو تا ۷ ← ×۲ (۱۴٪)\n\n🎲 <b>تاس</b>: عدد ۶ ← ×۴ | عدد ۵ ← ×۱٫۵\n🎯 <b>دارت</b>: وسط هدف ← ×۴ | حلقهٔ چسبیده به وسط ← ×۱٫۵\n🎳 <b>بولینگ</b>: استرایک (همه بیفتن) ← ×۴ | یکی بمونه ← ×۱٫۵\n(هر کدوم ۱۷٪)\n\n🏀 <b>بسکتبال</b>: گل تمیز ← ×۳ | گل با خوردن به حلقه ← ×۱٫۵\n(بسکتبال: هر کدوم ۲۰٪)\n⚽ <b>فوتبال</b>: هر گلی ← ×۱٫۵ (۶۰٪)\n\nبقیهٔ نتیجه‌ها باخته. ضریب، کل پولیه که برمی‌گرده.`),
te=[2,5,10,20,50],Ht=.004,ie=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(
2*Math.PI*Math.random()),Lt=(t,i)=>Math.round(t.amt*(Math.max(-1,i*t.dir*t.lev)-
.02)),kt=(t,i)=>`${t.dir>0?"📈 لانگ":"📉 شورت"} | مبلغ ${s(t.amt)} | اهرم ${t.lev}\n${i>=0?"🟢 سود":"🔴 ضرر"}: ${s(Math.abs(i))} (${Math.round(i/t.amt*100)}٪)\nارزش الان: ${s(Math.max(0,t.amt+i))}`,Wt=[[["🔄 بروزرسانی","tref"],["❌ بستن","tclose"]]],dt=(t,i)=>l(t,"SELECT * FROM g2_pos WHERE id=? AND done=0",i);async function ra(t,i){let a=E(),e=a-i.t;if(e<=0)return i;let n=i.
x+ie()*Ht*Math.sqrt(e),o=i.x*i.dir+1/i.lev,c=n*i.dir+1/i.lev;return c<=0||Math.random()<
Math.exp(-2*o*c/(Ht*Ht*e))?(await r(t,"UPDATE g2_pos SET done=1, pnl=?, t=? WHERE tid=? AND done=0",-i.amt,a,i.tid),null):await r(t,"UPDATE g2_pos SET x=?, t=? WHERE tid=? AND t=? AND done=0",n,a,i.tid,i.t)?{...i,x:n,t:a}:dt(t,i.id)}var oa=t=>G(
`💥 لیکویید شدی! کل ${s(t.amt)} از دست رفت.`,[[["📊 ترید",
"trades"]]]),Ct=()=>G(`📚 <b>راهنمای ترید</b> (کاملاً مجازی و تصادفی)\n\nباز کردن: <code>لانگ 5 هزار 5</code> یا <code>شورت 20 هزار 10</code>\nاول مبلغ، بعد اهرم (۲، ۵، ۱۰، ۲۰ یا ۵۰)\n\nلانگ: قیمت بالا بره سود می‌کنی. شورت: پایین بیاد سود می‌کنی.\nاهرم بالاتر = سود و ضرر تندتر.\n🔄 بروزرسانی: سود و ضرر لحظه‌ای\n❌ بستن: هر وقت خواستی\nاگه ضرر به کل مبلغت برسه، معامله خودش لیکویید می‌شه.\nکارمزد هر معامله ۲٪ مبلغ. همزمان یک معاملهٔ باز.`);
async function sa(t,i,a,e,n){if(!te.includes(n)||e<100)return Ct();if(await dt(t,
i.id))return Gt(t,i);if(!await N(t,i.id,e))return G(`موجودی کافی نیست (${s(
i.coins)} داری).`);await r(t,"INSERT INTO g2_pos(id,dir,amt,lev,t) VALUES(?,?,?,?,?)",i.id,a,e,n,E());let c=await dt(t,i.id);return G(`✅ معامله باز شد.\n`+kt(c,Lt(c,0)),Wt)}async function Gt(t,i){let a=await dt(t,i.id);if(!a)return lt(
t,i);let e=await ra(t,a);return e?G(kt(e,Lt(e,e.x))+`\n🕒 ${new Date(Date.now()+126e5).toISOString().slice(11,19)}`,Wt):oa(a)}async function Ea(t,i){
let a=await dt(t,i.id);if(!a)return lt(t,i);let e=await ra(t,a);if(!e)return oa(
a);let n=Lt(e,e.x),o=Math.max(0,e.amt+n);return await r(t,"UPDATE g2_pos SET done=1, pnl=? WHERE tid=? AND done=0",n,e.tid)?(await r(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",o,i.id),G(`🔒 معامله بسته شد.\n${kt(e,n)}`,[[["📊 ترید","trades"]]])):lt(t,i)}async function lt(t,i){let{
results:a}=await m(t,"SELECT * FROM g2_pos WHERE id=? ORDER BY tid DESC LIMIT 6",
i.id).all(),e=a.map(n=>`${n.dir>0?"📈":"📉"} ${s(n.amt)} ×${n.lev}: ${n.done?
(n.pnl>=0?"+":"")+s(n.pnl):"باز"}`).join(`\n`);return G(`💹 <b>ترید</b>\nمثال: لانگ 5 هزار 5\n\n${e}`,[...a.some(n=>!n.done)?Wt:[],[["📚 راهنمای ترید","thelp"]]])}var h=(t,i=[])=>({text:t,kb:[...i,...f]}),da=async t=>(await l(t,"SELECT COALESCE(SUM(v),0) AS n FROM g2_daily WHERE day=? AND k=?",I(),"g"+t.CHAT)).n;async function la(t,i){
let a=await V(t,i.id,"qj"),e=await V(t,i.id,"qm"),n=t.CHAT<0?await da(t):0,o=t.CHAT<
0?await V(t,i.id,"gq"+t.CHAT):0;return h(`🎯 مأموریت: ${Math.min(a,3)}/3 بار دستمزد و ${Math.min(e,3)}/3 برداشت معدن — ${s(1e4)}\n👥 گروهی: ${Math.max(0,Math.min(n-o*30,30))}/30 دستور — ${s(8e3)}`,
[[["🎁 دریافت","qget"],["🎁 دریافت گروهی","gqget"]]])}async function ua(t,i){
return await r(t,"UPDATE g2_daily SET v=v-3 WHERE id=? AND day=? AND k='qj' AND v>=3 AND EXISTS(SELECT 1 FROM g2_daily WHERE id=? AND day=? AND k='qm' AND v>=3)",
i.id,I(),i.id,I())?(await Q(t,i.id,"qm",-3),h(`🎁 ${s(1e4)}.`+await b(t,i.id,1e4))):
h("هنوز کامل نشده.")}async function Ta(t,i){if(!(t.CHAT<0))return h(
"فقط توی گروه.");let a=await V(t,i.id,"gq"+t.CHAT);return await da(t)<
(a+1)*30||await V(t,i.id,"g"+t.CHAT)<3?h("هنوز کامل نشده یا سهم تو کمه (۳ دستور)."):(await Q(t,i.id,"gq"+t.CHAT,1),h(`🎁 ${s(8e3)}.`+await b(t,i.id,8e3)))}var ca=[
["💼 یک کیف پول وسط خیابون افتاده!",1,5],["🚚 بار کامیون ریخت؛ کمک کنید!",3,3],["🏁 مسابقه ویژه! ۳ نفر اول جایزه می‌گیرن.",
3,6]];async function Pt(t,i,a){let[e,n,o]=ca[Math.floor(Math.random()*ca.length)],
c=await m(t,"INSERT INTO g2_events(slots,prize,t) VALUES(?,?,?) RETURNING id",n,
o*3e3,E()).first();await L(t,"sendMessage",{chat_id:i,text:e,reply_markup:a(0,[[
["✋ من!","grab "+c.id]]])})}async function ma(t,i,a){let e=await l(t,"SELECT * FROM g2_events WHERE id=? AND t>?",Number(a),E()-3600);return!e||!e.slots?{toast:"تموم شد!"}:await nt(t,i.id,"ev"+e.id,1,1)?await r(t,"UPDATE g2_events SET slots=slots-1 WHERE id=? AND slots>0",e.id)?(await b(t,i.id,e.prize),{toast:`${s(
e.prize)} گرفتی!`}):{toast:"تموم شد!"}:{toast:"گرفتی."}}async function ga(t,i,a){
let e=a.toUpperCase(),n=await l(t,"SELECT * FROM g2_codes WHERE code=?",e);return n?
await r(t,"INSERT OR IGNORE INTO g2_redeem(code,id) VALUES(?,?)",e,i.id)?await r(
t,"UPDATE g2_codes SET uses=uses-1 WHERE code=? AND uses>0",e)?h(`🎄 ${s(n.amt)} هدیه گرفتی!`+await b(t,i.id,n.amt)):h("ظرفیت این کد تموم شده."):
h("این کد رو قبلاً زدی."):h("این کد وجود نداره.")}async function fa(t,i,a,e){
if(String(i.id)!==String(t.ADMIN_ID).trim())return null;let n;if(n=a.match(/^ساخت کد (\S{3,20}) (\d{1,12}) (\d{1,6})$/)){
let o=n[1].toUpperCase(),c=await r(t,"INSERT OR IGNORE INTO g2_codes(code,amt,uses) VALUES(?,?,?)",o,Number(n[2]),Number(n[3]));return h(c?`🎁 کد <code>${g(
o)}</code> ساخته شد: ${s(Number(n[2]))} برای ${n[3]} نفر.\nبازیکن‌ها بنویسن: کد ${g(o)}`:"این کد از قبل هست.")}
if(n=a.match(/^حذف کد (\S{3,20})$/)){let o=await r(t,"UPDATE g2_codes SET uses=0 WHERE code=?",n[1].toUpperCase());return h(o?"✅ غیرفعال شد.":"پیدا نشد.")}if(a==="پنل")return h(`🛠 پنل مدیر:\nآمار\nسکه 1 میلیون\nساخت کد NOEL2027 50000 100\nحذف کد NOEL2027\nمسدود آیدی | رفع آیدی\nریست آیدی\nرویداد (توی گروه)`);if(a==="آمار"){let o=await l(t,"SELECT COUNT(*) AS n, COALESCE(SUM(coins+bank+dep),0) AS c, SUM(banned) AS b FROM g2_players"),c=await l(t,"SELECT COUNT(DISTINCT id) AS n FROM g2_daily WHERE day=?",I());
return h(`بازیکن: ${o.n}\nفعال امروز: ${c.n}\nسکه در گردش: ${s(o.c)}\nمسدود: ${o.b||0}`)}if((n=a.match(/^سکه (\d{1,16})$/))&&Number(n[1])<=1e15)
return await r(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",Number(n[1]),i.
id),h("✅ اضافه شد.");if(n=a.match(/^(مسدود|رفع) (\d+)$/)){let o=await r(
t,"UPDATE g2_players SET banned=? WHERE id=?",n[1]==="مسدود"?1:0,Number(n[2]));
return h(o?"✅ انجام شد.":"پیدا نشد.")}if(n=a.match(/^ریست (\d+)$/)){
for(let o of["g2_players","g2_cars","g2_items","g2_assets","g2_crime","g2_members"])await r(t,`DELETE FROM ${o} WHERE id=?`,Number(n[1]));return h("✅ ریست شد.")}
return a==="رویداد"&&t.CHAT<0?(await Pt(t,t.CHAT,e),h("✅")):null}var U={...St,...yt},p=(t,i)=>`CREATE TABLE IF NOT EXISTS g2_${t}(${i})`,Ft=t=>t.
split(" ").map(i=>i+" INTEGER DEFAULT 0").join(","),oe=[p("crime","id INTEGER PRIMARY KEY,"+Ft("stars bounty cool jail_end bail cop helper since")),p("items","id INTEGER, item TEXT, n INTEGER DEFAULT 0, PRIMARY KEY(id,item)"),p("stock","day TEXT, item TEXT, sold INTEGER DEFAULT 0, PRIMARY KEY(day,item)"),p("offers","oid INTEGER PRIMARY KEY, seller INTEGER, item TEXT, price INTEGER"),p("fights","id INTEGER PRIMARY KEY, a INTEGER, b INTEGER, turn INTEGER, t INTEGER, on_ INTEGER DEFAULT 0, hpa INTEGER DEFAULT 100, hpb INTEGER DEFAULT 100, ga TEXT, gb TEXT"),
p("gangs","id INTEGER PRIMARY KEY, name TEXT, kind TEXT, boss INTEGER, title TEXT DEFAULT '', cap INTEGER DEFAULT 5,"+Ft("treasury wpts spts")),p("members","id INTEGER PRIMARY KEY, gang INTEGER"),p("invites","id INTEGER PRIMARY KEY, gang INTEGER, t INTEGER"),p("turf","chat INTEGER, week INTEGER, gang INTEGER, pts INTEGER, PRIMARY KEY(chat,week,gang)"),p("active","id INTEGER, day TEXT, PRIMARY KEY(id,day)"),p("heist","day TEXT, id INTEGER, gang INTEGER, done INTEGER DEFAULT 0, PRIMARY KEY(day,id)"),p("meta","k TEXT PRIMARY KEY, v INTEGER"),p("chats","chat INTEGER PRIMARY KEY, ev INTEGER DEFAULT 0, heist TEXT"),p("cars","id INTEGER PRIMARY KEY, model TEXT, hp INTEGER DEFAULT 100,"+Ft("park eng turbo tire brake nitro")),p("races","id INTEGER PRIMARY KEY, owner INTEGER, fee INTEGER, t INTEGER, done INTEGER DEFAULT 0"),p("entries","race INTEGER, id INTEGER, PRIMARY KEY(race,id)"),p("bets","race INTEGER, id INTEGER, pick INTEGER, PRIMARY KEY(race,id)"),
p("assets","id INTEGER, kind TEXT, item TEXT, lvl INTEGER DEFAULT 1, t INTEGER, PRIMARY KEY(id,kind,item)"),p("trades","tid INTEGER PRIMARY KEY, id INTEGER, dir INTEGER, amt INTEGER, lev INTEGER, t INTEGER, mins INTEGER, pnl INTEGER, done INTEGER DEFAULT 0"),p("cd","id INTEGER, k TEXT, t INTEGER, PRIMARY KEY(id,k)"),p(
"codes","code TEXT PRIMARY KEY, amt INTEGER, uses INTEGER"),p("redeem","code TEXT, id INTEGER, PRIMARY KEY(code,id)"),p("events","id INTEGER PRIMARY KEY, slots INTEGER, prize INTEGER, t INTEGER"),p("raid","rid INTEGER PRIMARY KEY, gang INTEGER, t INTEGER, done INTEGER DEFAULT 0"),p("raiders","rid INTEGER, id INTEGER, gang INTEGER, PRIMARY KEY(rid,id)"),p("pos","tid INTEGER PRIMARY KEY, id INTEGER, dir INTEGER, amt INTEGER, lev INTEGER, x REAL DEFAULT 0, t INTEGER, pnl INTEGER, done INTEGER DEFAULT 0")];async function se(t){if(await l(t,"SELECT 1 AS x FROM g2_meta WHERE k='eco3'"))return;let i=e=>t.DB.prepare(e),a=["players","assets",
"cars","items","gangs"];await t.DB.batch([i("INSERT INTO g2_meta(k,v) VALUES('eco3',1)"),...a.map(e=>i(`CREATE TABLE IF NOT EXISTS g2_old_${e} AS SELECT * FROM g2_${e}`)),i(`UPDATE g2_players SET coins=${1e4}, bank=0, dep=0, loan=0, job=NULL, workers=1, tools=10, mine_end=0,\n      stone=0, coal=0, iron=0, gold=0, diamond=0, ore_rem=0`),...["assets","cars",
"items","offers"].map(e=>i(`DELETE FROM g2_${e}`)),i("UPDATE g2_gangs SET treasury=0"),i("UPDATE g2_crime SET bounty=0, bail=0, stars=0, jail_end=0"),i("UPDATE g2_pos SET done=1, pnl=0 WHERE done=0"),i("UPDATE g2_trades SET done=1, pnl=0 WHERE done=0"),i("UPDATE g2_races SET done=1"),i("UPDATE g2_events SET slots=0")])}
Nt.splice(3,0,[["🦹 عملیات خلاف","crime"],["🏢 اداره پلیس",
"station"]],[["🕳 زیرزمین ۱۳","shop"],["🎒 وسایل","bag"]],[["🏴 دستهٔ من","gang"],["🏙 محله","turf"]],[["🏦 سرقت بزرگ","heist"],["🚗 پارکینگ","garage"]],[["🏪 مغازه‌ها","biz"],["🏠 املاک","estate"]],[["🎮 سرگرمی","games"],["💹 ترید","trades"]],
[["🎯 مأموریت","quests"]]);var Ra={pstart:`منو | پروفایل | کیف | رتبه\nمبلغ رو این‌طوری هم می‌شه نوشت: 5 هزار یا 2 میلیون\nواریز | برداشت | سپرده | وام | تسویه\nانتقال 5 هزار (ریپلای) | کد هدیه: کد NOEL2027\n«شغل»: کار ۱۰ دقیقه‌ای؛ دوباره بفرستی دستمزد واریز می‌شه\n«معدن»: ۵ دقیقه؛ دوباره بفرستی برداشت می‌کنه و کارگرها برمی‌گردن\nجبهه پلیس | جبهه خلافکار`,pcrime:`عملیات | اداره پلیس | گشت | زندان\nبونتی 10 هزار (ریپلای) | مبارزه (ریپلای)\nزیرزمین | وسایل | بیمارستان | فروش چاقو 12 هزار`,
pgang:`دسته | ساخت کلانتری اسم | ساخت مافیا اسم\nدعوت، اخراج (ریپلای) | ترک دسته\nواریز خزانه 10 هزار | برداشت خزانه 10 هزار\nمحله | سرقت (هر وقت، حداقل ۳ مافیا)`,pfun:`پارکینگ | مسابقه 5 هزار | مغازه | املاک\nسرگرمی: جدول برد بازی‌ها\nترید: لانگ 5 هزار 5 | شورت 5 هزار 5\nماموریت`},Ee=()=>({text:`📖 <b>راهنمای NEXORA</b>\nیک بخش رو انتخاب کن. سکه فقط امتیاز بازیه.`,kb:[
[["🌱 شروع و پول","page pstart"],["🚔 پلیس و خلاف","page pcrime"]],[["🏴 دسته و محله","page pgang"],["🎮 ماشین و سرگرمی",
"page pfun"]],[["🎰 جدول برد بازی‌ها","games"],["📚 راهنمای ترید","thelp"]],...f]}),ce=(t,i,a)=>({text:Object.hasOwn(Ra,a)?Ra[a]:"—",kb:[[["📖 راهنما","help"]],...f]}),Aa={menu:qt,profile:Bt,side:At,top:zt,help:Ee,
page:ce,wallet:Jt,depget:ti,repay:ai,jobs:bt,job:ri,jobget:oi,mine:gt,mstart:Ei,
mget:ci,msell:di,mtools:li,mhire:ui,crime:U.crimes,do:U.doCrime,jail:U.jail,bail:U.
bail,fakeid:U.fakeId,station:U.station,patrol:U.patrol,arrest:U.arrest,assist:U.
assist,escape:U.escape,finish:U.finish,shop:mi,buy:gi,bag:fi,use:Ri,heal:wi,bazaar:Ai,
deal:pi,secret:bi,accept:hi,hit:Di,gang:Dt,gup:$i,join:Mi,leave:xi,gtop:Li,turf:ki,
heist:Wi,garage:Ot,cbuy:Gi,cup:Pi,cfix:Fi,csell:ji,rjoin:Ki,rbet:Xi,rgo:qi,biz:J,
bbuy:Ut,bup:Qi,bsell:Zi,bget:vi,estate:ta,ebuy:ia,esell:aa,games:na,trades:lt,tclose:Ea,
tref:Gt,thelp:Ct,quests:la,qget:ua,gqget:Ta,grab:ma},jt={"/start":"menu","/help":"help",منو:"menu",شروع:"menu",راهنما:"help",پروفایل:"profile",
کیف:"wallet","کیف پول":"wallet",بانک:"wallet",شغل:"jobs","شغل ها":"jobs",معدن:"mine",رتبه:"top","رتبه بندی":"top",جبهه:"side",تسویه:"repay",عملیات:"crime","اداره پلیس":"station",گشت:"patrol",زندان:"jail",زیرزمین:"shop","زیرزمین 13":"shop",وسایل:"bag",بیمارستان:"heal",دسته:"gang","ترک دسته":"leave",محله:"turf",سرقت:"heist",
پارکینگ:"garage","کسب وکار":"biz",مغازه:"biz","مغازه ها":"biz",املاک:"estate",سرگرمی:"games",ترید:"trades",ماموریت:"quests",مأموریت:"quests","راهنمای ترید":"thelp"},de={واریز:Qt,
برداشت:Zt,سپرده:vt,وام:ii},le=[[/^کد (\S{3,20})$/,(t,i,a)=>ga(t,
i,a[1])],[/^جبهه (پلیس|خلافکار)$/,(t,i,a)=>At(t,i,a[1])],[/^مبارزه$/,
(t,i,a,e)=>yi(t,i,e)],[/^دعوت$/,(t,i,a,e)=>Oi(t,i,e)],[/^اخراج$/,(t,i,a,e)=>Ui(
t,i,e)],[/^بونتی (\d{1,16})$/,(t,i,a,e)=>U.bounty(t,i,Number(a[1]),e)],[/^ساخت (کلانتری|مافیا) (.{1,20})$/,
(t,i,a)=>Ii(t,i,a[1]==="کلانتری"?"police":"crime",a[2])],[/^(واریز|برداشت) خزانه (\d{1,16})$/,
(t,i,a)=>Hi(t,i,a[1]==="واریز"?"in":"out",Number(a[2]))],[/^فروش (.+) (\d{1,16})$/,
(t,i,a)=>Ni(t,i,a[1],Number(a[2]))],[/^مسابقه (\d{1,16})$/,(t,i,a)=>Vi(t,i,
Number(a[1]))],[/^(اسلات|تاس|دارت|بولینگ|بسکتبال|فوتبال) ?(\d{1,16})$/,
(t,i,a,e,n)=>ea(t,i,a[1],Number(a[2]),n.message_id)],[/^(لانگ|شورت) (\d{1,16}) (\d{1,2})$/,
(t,i,a)=>sa(t,i,a[1]==="لانگ"?1:-1,Number(a[2]),Number(a[3]))],[/^(واریز|برداشت|سپرده|وام) ?(\d{1,16})$/,
(t,i,a)=>Number(a[2])>0?de[a[1]](t,i,Number(a[2])):null],[/^انتقال ?(\d{1,16})(?: (\d{4,15}))?$/,
(t,i,a,e)=>Number(a[1])>0?ei(t,i,Number(a[1]),a[2]?Number(a[2]):e):null]],ue=/^(پنل|آمار|رویداد|سکه \d+|(مسدود|رفع|ریست) \d+|ساخت کد \S+ \d+ \d+|حذف کد \S+)$/,
Te={میلیارد:1e9,میلیون:1e6,هزار:1e3},me=t=>Vt(t).replace(/^(\/\w+)@\w+/,
"$1").replace(/(\d+(?:[.٫]\d+)?) ?(میلیارد|میلیون|هزار)/g,(i,a,e)=>String(
Math.round(Number(a.replace("٫","."))*Te[e]))),ut=(t,i)=>({inline_keyboard:i.map(
a=>a.map(([e,n])=>({text:e,callback_data:`${t}:${n}`})))}),ge=["jobs","job","jobget","mine","mget","mstart","patrol","secret","arrest","finish","assist","heist",
"rjoin"];async function wa(t,i,a,...e){return ge.includes(a)&&(await U.record(t,
i.id)).jail_end>E()?U.jail(t,i):Aa[a](t,i,...e)}async function Na(t,i=[]){for(let a of i){
let e={text:a.text,parse_mode:"HTML",reply_markup:ut(a.any?0:a.to,a.kb)};await L(
t,"sendMessage",{chat_id:t.CHAT,...e}),a.to&&a.to!==t.CHAT&&await L(t,"sendMessage",{chat_id:a.to,...e})}}async function fe(t,i){let a=i.callback_query,e=a?a.message:
i.message,n=a?a.from:e&&e.from;if(!e||!n||n.is_bot)return;t={...t,CHAT:e.chat.id};
let o=(H,P)=>L(t,"answerCallbackQuery",{callback_query_id:a.id,text:H,show_alert:P}),
c,T,u;if(a){let[H]=a.data.split(":");if(Number(H)&&Number(H)!==n.id)return o("این منوی تو نیست؛ خودت «منو» بفرست.",!0)}else{if(!e.text||
(c=me(e.text),T=le.find(([P])=>u=c.match(P)),T&&(c.match(/\d+/g)||[]).some(P=>!c.
startsWith("انتقال")&&Number(P)>1e15)))return;let H=ue.test(c)&&String(n.id)===
String(t.ADMIN_ID).trim();if(!T&&!Object.hasOwn(jt,c)&&!H)return}let d=await Xt(
t,n);if(d.banned)return a&&o("مسدود شدی.",!0);if(t.CHAT<0&&(await r(t,"INSERT OR IGNORE INTO g2_chats(chat) VALUES(?)",t.CHAT),await r(t,"INSERT INTO g2_daily(id,day,k,v) VALUES(?,?,?,1) ON CONFLICT(id,day,k) DO UPDATE SET v=v+1",d.
id,I(),"g"+t.CHAT)),a){let[H,P=""]=a.data.split(":"),[Tt,...mt]=P.split(" ");if(!Object.
hasOwn(Aa,Tt))return o();let F=await wa(t,d,Tt,...mt);return F.toast?o(F.toast,!0):
(await o(),await Na(t,F.notify),H==="0"&&!F.shared?L(t,"sendMessage",{chat_id:t.
CHAT,text:F.text,parse_mode:"HTML"}):L(t,"editMessageText",{chat_id:t.CHAT,message_id:e.
message_id,text:F.text,parse_mode:"HTML",reply_markup:ut(F.owner??n.id,F.kb)}))}
let R=e.reply_to_message,D=R&&!R.from.is_bot?R.from.id:0,w;if(T?w=await T[1](t,d,
u,D,e):Object.hasOwn(jt,c)?w=await wa(t,d,jt[c]):w=await fa(t,d,c,ut),!!w)return await Na(
t,w.notify),L(t,"sendMessage",{chat_id:t.CHAT,text:w.text,parse_mode:"HTML",reply_markup:ut(
w.owner??n.id,w.kb),reply_parameters:{message_id:e.message_id,allow_sending_without_reply:!0}})}
async function Re(t){await Ci(t),await Bi(t);let i=await It(t),a=new Date(Date.now()+
126e5),{results:e}=await m(t,"SELECT * FROM g2_chats LIMIT 20").all();for(let n of e)
i.length&&await L(t,"sendMessage",{chat_id:n.chat,text:i.join(`\n`),parse_mode:"HTML"}),a.getUTCHours()>=10&&E()-n.ev>6*3600&&(await r(t,"UPDATE g2_chats SET ev=? WHERE chat=?",E(),n.chat),await Pt(t,n.chat,ut))}var tn={async fetch(t,i){
let a=new URL(t.url);if(a.pathname==="/setup"){if(a.searchParams.get("key")!==i.
SECRET)return new Response("forbidden",{status:403});await Kt(i);for(let n of oe)
await i.DB.prepare(n).run();await se(i);let e=await L(i,"setWebhook",{url:a.origin+
"/hook",secret_token:i.SECRET,allowed_updates:["message","callback_query"]});return new Response(
e.ok?"OK: ربات آماده است":"خطا: "+e.description)}if(a.pathname!==
"/hook"||t.method!=="POST")return new Response("NEXORA");if(t.headers.get("x-telegram-bot-api-secret-token")!==i.SECRET)return new Response("forbidden",{status:403});
try{let e=await t.json();await r(i,"INSERT OR IGNORE INTO g2_seen(u,t) VALUES(?,?)",e.update_id,E())&&await fe(i,e),e.update_id%500===0&&await r(i,"DELETE FROM g2_seen WHERE t<?",E()-86400)}catch(e){console.error(e.stack||e)}return new Response(
"ok")},async scheduled(t,i){await Re(i)}};export{tn as default};

var oa=Object.defineProperty;var $t=(t,i)=>{for(var a in i)oa(t,a,{get:i[a],enumerable:!0})};var o=()=>Math.floor(Date.now()/1e3),h=()=>new Date(Date.now()+126e5).toISOString().
slice(0,10),N=t=>1+Math.floor(Math.sqrt(t/20)),g=t=>String(t).replace(/[&<>]/g,i=>({
"&":"&amp;","<":"&lt;",">":"&gt;"})[i]),Mt=t=>String(t||"").replace(/[۰-۹]/g,i=>"۰۱۲۳۴۵۶۷۸۹".indexOf(i)).replace(/[٠-٩]/g,i=>"٠١٢٣٤٥٦٧٨٩".indexOf(
i)).replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/\u200c/g," ").replace(/\s+/g,
" ").trim(),P=t=>Math.ceil(t/60)+" دقیقه",u=(t,i,...a)=>t.DB.prepare(i).bind(
...a),n=async(t,i,...a)=>(await u(t,i,...a).run()).meta.changes,c=(t,i,...a)=>u(
t,i,...a).first(),Ea=[`CREATE TABLE IF NOT EXISTS g2_players(id INTEGER PRIMARY KEY, name TEXT, coins INTEGER DEFAULT 10,\n   bank INTEGER DEFAULT 0, xp INTEGER DEFAULT 0, side TEXT, side_xp INTEGER DEFAULT 0, health INTEGER DEFAULT 100,\n   fame INTEGER DEFAULT 0, job TEXT, job_end INTEGER DEFAULT 0, workers INTEGER DEFAULT 1, tools INTEGER DEFAULT 10,\n   mine_end INTEGER DEFAULT 0, stone INTEGER DEFAULT 0, coal INTEGER DEFAULT 0, iron INTEGER DEFAULT 0,\n   gold INTEGER DEFAULT 0, diamond INTEGER DEFAULT 0, ore_rem INTEGER DEFAULT 0, dep INTEGER DEFAULT 0,\n   dep_end INTEGER DEFAULT 0, loan INTEGER DEFAULT 0, loan_due INTEGER DEFAULT 0, banned INTEGER DEFAULT 0)`,"CREATE TABLE IF NOT EXISTS g2_daily(id INTEGER, day TEXT, k TEXT, v INTEGER DEFAULT 0, PRIMARY KEY(id,day,k))","CREATE TABLE IF NOT EXISTS g2_seen(u INTEGER PRIMARY KEY, t INTEGER)"];async function Ot(t){for(let i of Ea)
await u(t,i).run()}async function L(t,i,a){return(await fetch(`https://api.telegram.org/bot${t.TOKEN}/${i}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(a)})).json()}async function xt(t,i){return await n(t,
"INSERT OR IGNORE INTO g2_players(id,name) VALUES(?,?)",i.id,i.first_name||"بازیکن"),c(t,"SELECT * FROM g2_players WHERE id=?",i.id)}var R=async(t,i,a)=>await n(
t,"UPDATE g2_players SET coins=coins-? WHERE id=? AND coins>=?",a,i,a)===1,Z=()=>Math.
floor((Date.now()+126e5+5*864e5)/6048e5);async function k(t,i,a){await n(t,"UPDATE g2_players SET xp=xp+?, side_xp=side_xp+? WHERE id=?",a,a,i),await n(t,"INSERT OR IGNORE INTO g2_active(id,day) VALUES(?,?)",i,h());let e=await c(t,"SELECT gang FROM g2_members WHERE id=?",i);e&&(await n(t,"UPDATE g2_gangs SET wpts=wpts+?, spts=spts+? WHERE id=?",a,a,e.gang),t.CHAT<0&&await n(t,`INSERT INTO g2_turf(chat,week,gang,pts) VALUES(?,?,?,?)\n    ON CONFLICT(chat,week,gang) DO UPDATE SET pts=pts+?`,t.CHAT,Z(),e.gang,a,a))}
async function p(t,i,a){let e=await c(t,"SELECT v FROM g2_daily WHERE id=? AND day=? AND k=?",i,h(),a);return e?e.v:0}async function A(t,i,a,e,r){return await n(
t,"INSERT OR IGNORE INTO g2_daily(id,day,k) VALUES(?,?,?)",i,h(),a),await n(t,"UPDATE g2_daily SET v=v+? WHERE id=? AND day=? AND k=? AND v+?<=?",e,i,h(),a,e,r)===
1}async function y(t,i,a){let e=await c(t,"SELECT loan,loan_due FROM g2_players WHERE id=?",i),r=e.loan>0&&e.loan_due<o()?Math.min(a,e.loan):0;return await n(t,
"UPDATE g2_players SET coins=coins+?, loan=loan-? WHERE id=?",a-r,r,i),r?`\n⚠️ ${r} سکه بابت وام عقب‌افتاده کم شد.`:""}var Tt=[[["👤 پروفایل","profile"],["💰 کیف پول","wallet"]],[["💼 شغل‌ها","jobs"],["⛏ معدن","mine"]],[["⚔️ انتخاب جبهه",
"side"],["🏆 رتبه‌بندی","top"]],[["📖 راهنما","help"]]],f=[[
["🏠 منو","menu"]]],ca={police:["سرباز","گروهبان","ستوان",
"سرگرد","سرهنگ"],crime:["پادو","سارق","دست راست","کاپو",
"پدرخوانده"]},da=t=>ca[t.side][Math.min(4,Math.floor(Math.sqrt(t.side_xp/
80)))],Ht=()=>({text:`🌆 <b>NEXORA</b> | بخش STREET\nیکی رو انتخاب کن:`,kb:Tt});function Ut(t,i){let a=i.side?(i.side===
"police"?"👮 پلیس":"🦹 خلافکار")+" — "+da(i):"انتخاب نشده";
return{text:`👤 <b>${g(i.name)}</b>\n🆔 <code>${i.id}</code>\n⭐ لول ${N(i.xp)} (تجربه ${i.xp})\n❤️ سلامتی ${i.health}\n📣 شهرت ${i.fame}\n⚔️ ${a}\n💰 کیف ${i.coins} | 🏦 بانک ${i.bank}`,kb:f}}async function ft(t,i,a){
let e=[[["👮 پلیس","side police"],["🦹 خلافکار","side crime"]],...f],
r={police:"police",پلیس:"police",crime:"crime",خلافکار:"crime"}[a];return r?
i.side===r?{text:"همین الان توی همین جبهه‌ای.",kb:f}:i.side&&
!await R(t,i.id,30)?{text:"برای تغییر جبهه ۳۰ سکه لازمه.",
kb:f}:(await n(t,"UPDATE g2_players SET side=?, side_xp=0 WHERE id=?",r,i.id),{text:r===
"police"?"👮 به پلیس خوش اومدی!":"🦹 به دنیای خلاف خوش اومدی!",
kb:f}):{text:`جبهه‌ات رو انتخاب کن.\nبار اول رایگانه؛ تغییرش ۳۰ سکه داره و رتبه‌ات صفر می‌شه.`,
kb:e}}async function Lt(t){let{results:i}=await u(t,"SELECT name,xp,coins+bank+dep-loan AS w FROM g2_players WHERE banned=0 ORDER BY xp DESC, w DESC LIMIT 10").
all();return{text:`🏆 <b>برترین‌ها</b>\n`+i.map((e,r)=>`${r+1}. ${g(e.name)} — لول ${N(e.xp)} | ${e.w} سکه`).join(
`\n`),kb:f}}var x=t=>({text:t,kb:f});function kt(t,i){let a=`💰 کیف پول: ${i.coins}\n🏦 بانک: ${i.bank}`;i.dep&&(a+=`\n📦 سپرده: ${i.dep} (${i.dep_end>o()?P(i.dep_end-o())+" مانده":"آماده برداشت"})`),i.loan&&(a+=`\n💳 بدهی وام: ${i.loan}${i.loan_due<o()?" (عقب‌افتاده!)":""}`),
a+=`\n\nدستورها: واریز 10 | برداشت 10 | سپرده 50 | وام 20 | تسویه | انتقال 10`;
let e=i.dep&&i.dep_end<=o()?[[["📦 برداشت سپرده","depget"]],...f]:f;
return{text:a,kb:e}}async function Ct(t,i,a){let e=await n(t,"UPDATE g2_players SET coins=coins-?, bank=bank+? WHERE id=? AND coins>=?",a,a,i.id,a);return x(e?`✅ ${a} سکه رفت بانک.`:"موجودی کیف کافی نیست.")}async function Wt(t,i,a){
let e=await n(t,"UPDATE g2_players SET bank=bank-?, coins=coins+? WHERE id=? AND bank>=?",a,a,i.id,a);return x(e?`✅ ${a} سکه برداشت شد.`:"موجودی بانک کافی نیست.")}async function Pt(t,i,a){if(a>200)return x("سقف سپرده ۲۰۰ سکه است.");let e=await n(t,"UPDATE g2_players SET coins=coins-?, dep=?, dep_end=? WHERE id=? AND coins>=? AND dep=0",a,a,o()+86400,i.id,a);return x(
e?`📦 ${a} سکه سپرده شد؛ ۲۴ ساعت دیگه ۲٪ سود (حداقل ۵۰ سکه برای سود).`:
"موجودی کم است یا سپرده فعال داری.")}async function Gt(t,i){
let a=i.dep+Math.floor(i.dep*.02),e=i.dep&&await n(t,"UPDATE g2_players SET coins=coins+?, dep=0 WHERE id=? AND dep=? AND dep_end<=?",a,i.id,i.dep,o());return x(
e?`✅ ${a} سکه برگشت به کیف.`:"سپرده آماده‌ای نداری.")}
async function Ft(t,i,a){let e=N(i.xp)*20;if(N(i.xp)<2)return x("وام از لول ۲ باز می‌شه.");if(a>e)return x(`سقف وام تو ${e} سکه است.`);let r=Math.
ceil(a*1.1),s=await n(t,"UPDATE g2_players SET coins=coins+?, loan=?, loan_due=? WHERE id=? AND loan=0",a,r,o()+3*86400,i.id);return x(s?`💳 ${a} سکه وام گرفتی. تا ۳ روز ${r} سکه پس بده.`:"اول وام قبلی رو تسویه کن.")}
async function jt(t,i){if(!i.loan)return x("بدهی نداری.");let a=await n(
t,"UPDATE g2_players SET coins=coins-?, loan=0 WHERE id=? AND loan=? AND coins>=?",i.loan,i.id,i.loan,i.loan);return x(a?"✅ وام تسویه شد.":`برای تسویه ${i.loan} سکه لازمه.`)}async function Yt(t,i,a,e){if(N(i.xp)<3)return x(
"انتقال پول از لول ۳ باز می‌شه.");if(!e||e===i.id)return x(
"روی پیام طرف ریپلای کن: انتقال 10");let r=await c(t,"SELECT id,name,banned FROM g2_players WHERE id=?",e);if(!r||r.banned)return x("گیرنده ثبت‌نام نکرده.");let s=Math.max(1,Math.ceil(a*.05));return i.
coins<a+s?x(`با کارمزد ${a+s} سکه لازمه.`):await A(t,i.id,"send",
a,50)?await R(t,i.id,a+s)?(await n(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",a,r.id),x(`✅ ${a} سکه برای ${g(r.name)} رفت (کارمزد ${s}).`)):x("موجودی کافی نیست."):x(`سقف روزانه ۵۰ سکه است؛ امروز ${await p(
t,i.id,"send")} فرستادی.`)}var S=(t,i=[])=>({text:t,kb:[...i,...f]}),rt={food:["🍔 فست‌فود",5,1,1],
bike:["🛵 پیک موتوری",10,2,1],taxi:["🚕 تاکسی",20,3,1],build:[
"🏗 ساختمان",30,4,1],mech:["🔧 مکانیک",45,5,2],chef:["👨‍🍳 آشپز",60,6,3],truck:["🚚 کامیون",120,10,4]},ct=16,Vt=10;async function mt(t,i){
if(i.job){let[e]=rt[i.job];return i.job_end>o()?S(`${e}: ${P(i.job_end-o())} دیگه.`,[[["🔄 بررسی","jobs"]]]):S(`${e}: کارت تموم شد!`,[[["💵 دریافت دستمزد","jobget"]]])}let a=Object.entries(rt).filter(([,e])=>N(i.
xp)>=e[3]).map(([e,r])=>[[`${r[0]} | ${r[1]}د | ${r[2]} سکه`,"job "+e]]);return S(
`💼 یه کار انتخاب کن.\nدرآمد امروز: ${await p(t,i.id,"job")}/${ct}`,a)}async function Kt(t,i,a){
let e=rt[a];if(!e||N(i.xp)<e[3])return S("این شغل برات باز نیست.");
if(await p(t,i.id,"job")>=ct)return S("سقف درآمد امروزِ شغل پر شده.");
let r=await n(t,"UPDATE g2_players SET job=?, job_end=? WHERE id=? AND job IS NULL",a,o()+e[1]*60,i.id);return S(r?`${e[0]} شروع شد؛ ${e[1]} دقیقه دیگه.`:
"الان سر کاری.")}async function Xt(t,i){if(!i.job||i.job_end>o())return mt(
t,i);if(!await n(t,"UPDATE g2_players SET job=NULL WHERE id=? AND job=?",i.id,i.
job))return S("قبلاً گرفتی.");let e=Math.min(rt[i.job][2],ct-await p(t,
i.id,"job"));return e<=0||!await A(t,i.id,"job",e,ct)?S("سقف امروز پر شده."):
(await k(t,i.id,rt[i.job][2]*2),S(`💵 ${e} سکه گرفتی.`+await y(t,i.id,
e)))}var dt={stone:["🪨 سنگ",1,50],coal:["⚫ زغال",2,28],iron:["⛓ آهن",
4,15],gold:["🥇 طلا",10,6],diamond:["💎 الماس",30,1]};function Ta(){
let t=Math.random()*100;for(let[i,a]of Object.entries(dt))if((t-=a[2])<0)return i;
return"stone"}function gt(t,i){let a=Object.entries(dt).map(([s,E])=>`${E[0]}: ${i[s]}`).
join(" | "),e=i.mine_end?i.mine_end>o()?P(i.mine_end-o())+" مانده":"محصول آماده است":"آماده",r=i.mine_end?["📥 برداشت","mget"]:["⛏ شروع",
"mstart"];return S(`⛏ <b>معدن</b>\nکارگر: ${i.workers} | دوام ابزار: ${i.tools}\nوضعیت: ${e}\n${a}`,[[r,["💰 فروش","msell"]],[["🧰 ابزار نو (۴)","mtools"],...i.
workers<3?[[`👷 کارگر (${i.workers===1?25:60})`,"mhire"]]:[]]])}async function Bt(t,i){
if(i.tools<1)return S("ابزارت خراب شده.",[[["🧰 ابزار نو (۴)",
"mtools"]]]);let a=await n(t,"UPDATE g2_players SET mine_end=?, tools=tools-1 WHERE id=? AND mine_end=0 AND tools>0",o()+1800,i.id);return S(a?"⛏ کارگرها رفتن؛ ۳۰ دقیقه دیگه.":"معدن مشغوله.")}async function qt(t,i){if(!i.
mine_end)return gt(t,i);if(i.mine_end>o())return S(`هنوز ${P(i.mine_end-o())} مونده.`);if(!await n(t,"UPDATE g2_players SET mine_end=0 WHERE id=? AND mine_end=?",i.id,i.mine_end))return S("قبلاً برداشتی.");let a={};for(let e=0;e<
i.workers*4;e++){let r=Ta();a[r]=(a[r]||0)+1}for(let e of Object.keys(a))await n(
t,`UPDATE g2_players SET ${e}=${e}+? WHERE id=?`,a[e],i.id);return await k(t,i.id,
3),S("📥 "+Object.entries(a).map(([e,r])=>`${dt[e][0]} ×${r}`).join("، "),[[
["⛏ معدن","mine"]]])}async function zt(t,i){let a=i.ore_rem+Object.entries(
dt).reduce((l,[d,m])=>l+i[d]*m[1],0),e=Math.floor(a/10),r=Vt-await p(t,i.id,"mine");if(e<1)return S("منابع کافی برای فروش نداری.");if(r<=0)
return S("سقف فروش امروز پر شده.");let s=Math.min(e,r);return!await n(
t,`UPDATE g2_players SET stone=0,coal=0,iron=0,gold=0,diamond=0,ore_rem=?\n    WHERE id=? AND stone=? AND coal=? AND iron=? AND gold=? AND diamond=? AND ore_rem=?`,a-s*10,i.id,i.stone,i.coal,i.iron,i.gold,i.diamond,i.ore_rem)||!await A(
t,i.id,"mine",s,Vt)?S("دوباره امتحان کن."):S(`💰 ${s} سکه فروختی.`+await y(t,i.id,s))}async function Jt(t,i){return i.tools>=10?S("ابزارت نوئه."):
await R(t,i.id,4)?(await n(t,"UPDATE g2_players SET tools=10 WHERE id=?",i.id),S(
"🧰 ابزار نو شد.",[[["⛏ معدن","mine"]]])):S("۴ سکه لازمه.")}
async function Qt(t,i){let a=i.workers===1?25:60;if(i.workers>=3)return S("حداکثر ۳ کارگر.");let e=await n(t,"UPDATE g2_players SET coins=coins-?, workers=workers+1 WHERE id=? AND workers=? AND coins>=?",a,i.id,i.workers,a);return S(
e?"👷 کارگر جدید استخدام شد.":`${a} سکه لازمه.`)}var Rt={};$t(Rt,{bail:()=>Ra,crimes:()=>ga,doCrime:()=>wa,fakeId:()=>pa,jail:()=>wt,
record:()=>G});var b=(t,i=[])=>({text:t,kb:[...i,...f]}),z={knife:["چاقو",12,1,30],colt:["کلت",40,3,10],shotgun:["شاتگان",80,5,5],auto:["سلاح خودکار",160,
8,2],vest:["جلیقه",35,2,10],mask:["ماسک سیاه",15,1,20],radio:["بی‌سیم رمزدار",30,3,10],card:["کارت جعلی",20,2,8],bag:["کیف مخفی",
25,2,10],pick:["قفل‌شکن",30,3,8],med:["کیت درمان",8,1,50],kit:["ابزار تعمیر",5,1,50]},X=async(t,i,a)=>!!await c(t,"SELECT 1 AS x FROM g2_items WHERE id=? AND item=? AND n>0",i,a),ut=async(t,i,a)=>await n(t,"UPDATE g2_items SET n=n-1 WHERE id=? AND item=? AND n>0",i,a)===1,Zt=(t,i,a)=>n(t,"INSERT INTO g2_items(id,item,n) VALUES(?,?,1) ON CONFLICT(id,item) DO UPDATE SET n=n+1",i,a);function vt(t,i){let a=Object.entries(z).filter(([,e])=>N(i.xp)>=e[2]).
map(([e,r])=>[[`${r[0]} | ${r[1]} سکه`,"buy "+e]]);return a.push([["🎒 وسایل من","bag"],["🤝 بازار بازیکنان","bazaar"]],[["🕶 مأموریت مخفی",
"secret"]]),b(`🕳 <b>زیرزمین ۱۳</b>\nاجناس کمیاب‌تر با لول بالاتر باز می‌شن.`,a)}async function ti(t,i,a){
let e=z[a];return!e||N(i.xp)<e[2]?b("این جنس برات باز نیست."):i.
coins<e[1]?b(`${e[1]} سکه لازمه.`):(await n(t,"INSERT OR IGNORE INTO g2_stock(day,item) VALUES(?,?)",h(),a),await n(t,"UPDATE g2_stock SET sold=sold+1 WHERE day=? AND item=? AND sold<?",h(),a,e[3])?await R(t,i.id,e[1])?(await Zt(t,i.
id,a),b(`✅ ${e[0]} خریدی.`,[[["🎒 وسایل من","bag"]]])):b("موجودی کافی نیست."):b("موجودی امروز تموم شده."))}async function ii(t,i){
let{results:a}=await u(t,"SELECT item,n FROM g2_items WHERE id=? AND n>0",i.id).
all(),e=a.map(s=>`• ${z[s.item][0]} ×${s.n}`).join(`\n`),r=[];return a.some(s=>s.item==="med")&&r.push([["💊 استفاده از کیت درمان",
"use med"]]),a.some(s=>s.item==="kit")&&r.push([["🔧 تعمیر ابزار معدن",
"use kit"]]),b(`🎒 وسایل تو:\n${e||"خالیه."}\n\nفروش به بازیکنان: فروش چاقو 10`,r)}async function ai(t,i,a){
return a!=="med"&&a!=="kit"?b("قابل استفاده نیست."):await ut(t,i.
id,a)?(await n(t,a==="med"?"UPDATE g2_players SET health=MIN(100,health+50) WHERE id=?":"UPDATE g2_players SET tools=10 WHERE id=?",i.id),b("✅ استفاده شد.")):
b("نداری.")}async function ei(t,i){return i.health>=100?b("سالمی."):await R(
t,i.id,5)?(await n(t,"UPDATE g2_players SET health=100 WHERE id=?",i.id),b("🏥 سلامتی کامل شد.")):b("۵ سکه لازمه.")}async function ri(t,i,a,e){
let r=Object.keys(z).find(s=>z[s][0].replace(/\u200c/g," ")===a);return!r||e<1||
e>z[r][1]*2?b("اسم جنس درست باشه و قیمت حداکثر دو برابر قیمت بازار."):
N(i.xp)<3?b("فروش به بازیکنان از لول ۳ باز می‌شه."):
await ut(t,i.id,r)?(await n(t,"INSERT INTO g2_offers(seller,item,price) VALUES(?,?,?)",i.id,r,e),b("📢 آگهی ثبت شد.",[[["🤝 بازار بازیکنان",
"bazaar"]]])):b("این جنس رو نداری.")}async function ni(t,i){let{results:a}=await u(
t,"SELECT * FROM g2_offers ORDER BY oid DESC LIMIT 10").all(),e=a.map(r=>[[`${z[r.
item][0]} | ${r.price} سکه${r.seller===i.id?" (لغو)":""}`,"deal "+r.oid]]);
return b(a.length?"🤝 آگهی‌ها:":"آگهی‌ای نیست.",e)}async function si(t,i,a){
let e=await c(t,"SELECT * FROM g2_offers WHERE oid=?",Number(a));if(!e)return b(
"این آگهی دیگه نیست.");let r=e.seller===i.id;return!r&&!await R(t,
i.id,e.price)?b("موجودی کافی نیست."):await n(t,"DELETE FROM g2_offers WHERE oid=?",e.oid)?(await Zt(t,i.id,e.item),r?b("آگهی لغو شد."):(await n(
t,"UPDATE g2_players SET coins=coins+? WHERE id=?",e.price-Math.ceil(e.price*.05),
e.seller),b("✅ خریدی."))):(r||await n(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",e.price,i.id),b("فروخته شد."))}async function oi(t,i){if(N(
i.xp)<2)return b("مأموریت مخفی از لول ۲ باز می‌شه.");if(await p(
t,i.id,"secret")||!await A(t,i.id,"secret",1,1))return b("امروز انجامش دادی.");
if(Math.random()<.3)return b("🕶 مأموریت لو رفت؛ فردا دوباره.");
let a=3+Math.floor(Math.random()*4);return await k(t,i.id,8),b(`🕶 بسته تحویل داده شد: ${a} سکه.`+await y(t,i.id,a))}var H=(t,i=[])=>({text:t,kb:[...i,...f]}),G=async(t,i)=>(await n(t,"INSERT OR IGNORE INTO g2_crime(id) VALUES(?)",i),c(t,"SELECT * FROM g2_crime WHERE id=?",i)),
Ei={pick:["👛 جیب‌بری",1,.75,2,10],shop:["🏪 سرقت مغازه",2,
.6,4,20],car:["🚗 سرقت ماشین",3,.5,6,40],gem:["💍 جواهرفروشی",
5,.4,9,60]},lt=18;async function ga(t,i){if(i.side!=="crime")return H("این بخش مخصوص خلافکارهاست. اول «جبهه خلافکار» رو انتخاب کن.");
let a=await G(t,i.id);if(a.jail_end>o())return wt(t,i);let e=Object.entries(Ei).
filter(([,r])=>N(i.xp)>=r[1]).map(([r,s])=>[[`${s[0]} | ${s[3]} سکه`,"do "+r]]);
return H(`🦹 عملیات خلاف\nستاره تعقیب: ${"⭐".repeat(a.stars)||"نداری"}\nدرآمد امروز: ${await p(t,i.id,"crime")}/${lt}`,e)}async function wa(t,i,a){
let e=Ei[a];if(!e||i.side!=="crime"||N(i.xp)<e[1])return H("این عملیات برات باز نیست.");if(i.health<20)return H("سلامتی‌ات کمه.",[[["🏥 بیمارستان (۵)","heal"]]]);let r=await G(t,i.id);if(r.jail_end>o())return wt(t,i);if(r.
cool>o())return H(`${P(r.cool-o())} دیگه صبر کن.`);if(await p(t,i.id,"crime")>=lt)return H("سقف درآمد خلاف امروز پر شده.");if(!await n(
t,"UPDATE g2_crime SET cool=? WHERE id=? AND cool=?",o()+e[4]*60,i.id,r.cool))return H(
"دوباره امتحان کن.");let s=e[2]+(await X(t,i.id,"pick")?.1:0),E=await X(
t,i.id,"mask")&&Math.random()<.3;if(Math.random()<s){let l=Math.min(e[3],lt-await p(
t,i.id,"crime"));return await A(t,i.id,"crime",l,lt),E||await n(t,"UPDATE g2_crime SET stars=MIN(5,stars+1) WHERE id=?",i.id),await k(t,i.id,e[3]*2),H(`✅ موفق شدی: ${l} سکه.${E?`\n🎭 کسی نشناختت.`:`\n⭐ یک ستاره تعقیب گرفتی.`}`+await y(t,i.id,l),[[["🦹 عملیات",
"crime"]]])}return await n(t,"UPDATE g2_players SET health=MAX(0,health-?) WHERE id=?",await X(t,i.id,"bag")?7:15,i.id),await n(t,"UPDATE g2_crime SET stars=MIN(5,stars+1) WHERE id=?",i.id),H("❌ شکست خوردی؛ سلامتی کم شد و یک ستاره گرفتی.",
[[["🦹 عملیات","crime"]]])}async function wt(t,i){let a=await G(t,i.id);
return a.jail_end<=o()?H("آزادی! 🕊"):H(`⛓ توی زندانی؛ ${P(a.
jail_end-o())} مونده.\nوثیقه: ${a.bail} سکه`,[[["💸 وثیقه","bail"],["🪪 کارت جعلی",
"fakeid"]],[["🔄 بررسی","jail"]]])}async function Ra(t,i){let a=await G(t,
i.id);return a.jail_end<=o()?H("زندان نیستی."):await R(t,i.id,a.bail)?
(await n(t,"UPDATE g2_crime SET jail_end=0 WHERE id=?",i.id),H("🕊 با وثیقه آزاد شدی.")):H(`${a.bail} سکه لازمه.`)}async function pa(t,i){return(await G(
t,i.id)).jail_end<=o()?H("زندان نیستی."):await ut(t,i.id,"card")?(await n(
t,"UPDATE g2_crime SET jail_end=0 WHERE id=?",i.id),H("🕊 با کارت جعلی فرار کردی.")):H("کارت جعلی نداری.")}var pt={};$t(pt,{arrest:()=>_a,assist:()=>ya,bounty:()=>ba,escape:()=>Sa,finish:()=>ha,
patrol:()=>Na,station:()=>Aa});var _=(t,i=[])=>({text:t,kb:[...i,...f]});async function Aa(t,i){let{results:a}=await u(
t,`SELECT c.id,c.stars,c.bounty,c.jail_end,p.name FROM g2_crime c\n    JOIN g2_players p ON p.id=c.id WHERE (c.stars>0 OR c.bounty>0) AND c.jail_end<? AND p.side='crime' AND p.banned=0\n    ORDER BY c.stars DESC, c.bounty DESC LIMIT 8`,o()).all(),e=a.map(s=>`• ${g(
s.name)} ${"⭐".repeat(s.stars)} | بونتی ${s.bounty}`).join(`\n`),r=i.side==="police"?a.map(s=>[[`🚔 دستگیری ${s.name}`,"arrest "+s.id]]):
[];return i.side==="police"&&r.push([["🚓 گشت","patrol"]]),_(`🏢 <b>اداره پلیس</b> — تحت تعقیب:\n${e||"فعلاً کسی نیست."}\n\nبرای بونتی روی پیام طرف ریپلای کن: بونتی 10`,r)}
async function Na(t,i){if(i.side!=="police")return _("فقط پلیس‌ها.");
let a=await G(t,i.id);if(a.cool>o())return _(`گشت بعدی ${P(a.cool-o())} دیگه.`);if(!await n(t,"UPDATE g2_crime SET cool=? WHERE id=? AND cool=?",o()+1800,
i.id,a.cool))return _("دوباره امتحان کن.");let e=1+Math.floor(Math.
random()*3);return await A(t,i.id,"patrol",e,12)?(await k(t,i.id,4),_(`🚓 گشت تموم شد: ${e} سکه.`+await y(t,i.id,e))):_("سقف گشت امروز پر شده.")}
async function ba(t,i,a,e){if(a<5||a>200)return _("بونتی بین ۵ تا ۲۰۰ سکه است.");
let r=e&&e!==i.id&&await c(t,"SELECT id,name,side FROM g2_players WHERE id=?",e);
return!r||r.side!=="crime"?_("روی پیام یک خلافکار ریپلای کن: بونتی 10"):
await R(t,i.id,a)?(await G(t,r.id),await n(t,"UPDATE g2_crime SET bounty=bounty+? WHERE id=?",a,r.id),_(`🎯 ${a} سکه بونتی روی ${g(r.name)} گذاشته شد.`)):_("موجودی کافی نیست.")}async function _a(t,i,a){let e=Number(
a);if(i.side!=="police")return _("فقط پلیس‌ها.");let r=await c(t,"SELECT id,name,xp FROM g2_players WHERE id=? AND side=?",e,"crime"),s=r&&await G(t,
e);return!s||!s.stars&&!s.bounty||s.jail_end>o()?_("این شخص الان قابل دستگیری نیست."):await p(t,i.id,"try"+e)>=3?_("امروز سه بار سراغش رفتی."):
s.cop&&s.since>o()-600?_("همین الان پلیس دیگه‌ای دنبالشه."):
await n(t,"UPDATE g2_crime SET cop=?, helper=0, since=? WHERE id=? AND since=?",
i.id,o(),e,s.since)?(await A(t,i.id,"try"+e,1,3),{..._(`🚔 تعقیب ${g(r.name)} شروع شد. ۶۰ ثانیه دیگه «تکمیل» رو بزن.`,[[["✅ تکمیل دستگیری","finish "+e]]]),notify:[{to:e,text:`🚨 ${g(r.name)}، پلیس دنبالته! تا ۶۰ ثانیه می‌تونی فرار کنی.`,kb:[[["🏃 فرار","escape"]]]},{to:0,text:"👮 دستگیری تیمی: همکارها کمک کنید!",
kb:[[["🤝 همکاری","assist "+e]]],any:!0}]}):_("دوباره امتحان کن.")}
async function ya(t,i,a){if(i.side!=="police")return _("فقط پلیس‌ها.");
let e=await n(t,"UPDATE g2_crime SET helper=? WHERE id=? AND helper=0 AND cop>0 AND cop<>? AND since>?",i.id,Number(a),i.id,o()-600);return _(e?"🤝 به تیم دستگیری پیوستی.":"همکاری ممکن نیست.")}async function Sa(t,i){let a=await G(
t,i.id);return!a.cop||a.since<o()-60?_("دیر شد یا تعقیبی نیست."):
await p(t,i.id,"esc"+a.since)?_("یک بار تلاش کردی."):(await A(t,i.id,
"esc"+a.since,1,1),Math.random()<.35?(await n(t,"UPDATE g2_crime SET cop=0 WHERE id=?",i.id),_("🏃 فرار کردی!")):_("🚧 راه فرار بسته بود."))}
async function ha(t,i,a){let e=Number(a),r=await G(t,e);if(r.cop!==i.id||r.since<
o()-600)return _("این پرونده دیگه باز نیست (شاید فرار کرده).");
let s=r.since+60-o();if(s>0)return _(`${s} ثانیه صبر کن.`,[[["✅ تکمیل دستگیری","finish "+e]]]);let E=await c(t,"SELECT name,xp FROM g2_players WHERE id=?",e),l=.6+(N(i.xp)-N(E.xp))*.04+(r.helper?.15:0)+(await X(t,i.id,"radio")?.1:0);if(!await n(t,"UPDATE g2_crime SET cop=0 WHERE id=? AND cop=? AND since=?",e,i.id,r.since))return _("بسته شد.");if(Math.random()>Math.min(.9,Math.
max(.25,l)))return _("💨 از دستت در رفت.");let d=Math.max(1,r.stars);
await n(t,"UPDATE g2_crime SET stars=0, bounty=0, jail_end=?, bail=? WHERE id=?",
o()+d*600,d*5,e);let m=Math.min(15,d*2+Math.floor((N(i.xp)+N(E.xp))/4));(await p(
t,i.id,"got"+e)||!await A(t,i.id,"arrest",m,25))&&(m=0),await A(t,i.id,"got"+e,1,
9);let I=m+r.bounty,M=r.helper?Math.floor(I/3):0;return M&&await y(t,r.helper,M),
await k(t,i.id,d*5),await n(t,"UPDATE g2_players SET fame=fame+? WHERE id=?",d,i.
id),_(`🎉 ${g(E.name)} دستگیر شد!\nجایزه: ${I-M} سکه${M?` (سهم همکار ${M})`:""}`+await y(t,i.id,I-M))}var nt=t=>({text:t,kb:f}),v={punch:["👊 مشت",14,.9],kick:["🦵 لگد",20,
.75],heavy:["💥 ضربه سنگین",34,.45],block:["🛡 دفاع",0,0],dodge:[
"🤸 جاخالی",0,0]},Da=[["auto",10],["shotgun",8],["colt",6],["knife",3]],
ci=t=>[[["👊 مشت",`hit ${t} punch`],["🦵 لگد",`hit ${t} kick`],["💥 سنگین",`hit ${t} heavy`]],[["🛡 دفاع",`hit ${t} block`],["🤸 جاخالی",
`hit ${t} dodge`]]];async function di(t,i,a){let e=a&&a!==i.id&&await c(t,"SELECT id,name FROM g2_players WHERE id=? AND banned=0",a);if(!e)return nt("روی پیام یک بازیکنِ ثبت‌نام‌کرده ریپلای کن: مبارزه");
let r=await u(t,"INSERT INTO g2_fights(a,b,turn,t) VALUES(?,?,?,?) RETURNING id",
i.id,e.id,e.id,o()).first();return{text:`🥊 ${g(i.name)} تو رو به مبارزه دعوت کرد، ${g(e.name)}!`,kb:[[["✅ قبول","accept "+r.id]]],owner:e.id}}async function ui(t,i,a){
return await n(t,"UPDATE g2_fights SET on_=1, t=? WHERE id=? AND b=? AND on_=0 AND t>?",o(),Number(a),i.id,o()-600)?{text:`🥊 مبارزه شروع شد! نوبت ${g(
i.name)}`,kb:ci(a),owner:i.id}:nt("این دعوت منقضی شده.")}async function li(t,i,a,e){
let r=await c(t,"SELECT * FROM g2_fights WHERE id=? AND on_=1 AND turn=?",Number(
a),i.id);if(!r||!v[e]||r.t<o()-600)return nt("این مبارزه فعال نیست.");
let s=r.a===i.id,E=s?r.b:r.a,l=await c(t,"SELECT name FROM g2_players WHERE id=?",
E),d=r.hpa,m=r.hpb,I=v[e][0];if(v[e][1]){let Et=s?r.gb:r.ga,Y=v[e][2]*(Et==="dodge"?.4:1);if(Math.random()<Y){let q=v[e][1];for(let[na,sa]of Da)if(await X(t,i.id,
na)){q+=sa;break}await X(t,E,"vest")&&(q-=5),Et==="block"&&(q=Math.ceil(q/3)),s?
m-=q:d-=q,I+=`: ${q} آسیب`}else I+=": خطا رفت"}let M=v[e][1]?"":e,T=d<=
0||m<=0;if(!await n(t,"UPDATE g2_fights SET hpa=?, hpb=?, ga=?, gb=?, turn=?, on_=?, t=? WHERE id=? AND turn=? AND on_=1",d,m,s?M:"",s?"":M,E,T?2:1,o(),r.id,i.id))
return nt("دوباره امتحان کن.");let B=`❤️ ${g(s?i.name:l.name)}: ${Math.max(0,d)} | ${g(s?l.name:i.name)}: ${Math.max(0,m)}`;if(!T)return{text:`${I}\n${B}\nنوبت ${g(l.name)}`,kb:ci(r.id),owner:E};await n(t,"UPDATE g2_players SET fame=fame+2 WHERE id=?",i.id),await k(t,i.id,6);let et="";return!await p(t,i.id,"ko"+
E)&&await A(t,i.id,"fight",2,6)&&(await A(t,i.id,"ko"+E,1,1),et=`\nجایزه: ۲ سکه`+await y(t,i.id,2)),nt(`${I}\n${B}\n🏆 ${g(i.name)} برنده شد!${et}`)}var w=(t,i=[])=>({text:t,kb:[...i,...f]}),At={police:"کلانتری",crime:"مافیا"},V=(t,i)=>c(t,"SELECT g.* FROM g2_members m JOIN g2_gangs g ON g.id=m.gang WHERE m.id=?",i),$a=async(t,i)=>(await c(t,"SELECT COUNT(*) AS n FROM g2_members WHERE gang=?",i)).n;async function fi(t,i,a,e){if(i.side!==a)return w(`اول جبهه ${a==="police"?"پلیس":"خلافکار"} رو انتخاب کن.`);if(N(i.
xp)<3)return w("ساخت دسته از لول ۳ باز می‌شه.");if(e=e.slice(
0,20),await V(t,i.id))return w("اول دستهٔ فعلی رو ترک کن.");if(await c(
t,"SELECT 1 AS x FROM g2_gangs WHERE name=? AND kind=?",e,a))return w("این اسم گرفته شده.");if(!await R(t,i.id,50))return w("۵۰ سکه لازمه.");let r=await u(
t,"INSERT INTO g2_gangs(name,kind,boss) VALUES(?,?,?) RETURNING id",e,a,i.id).first();
return await n(t,"INSERT INTO g2_members(id,gang) VALUES(?,?)",i.id,r.id),w(`🏴 ${At[a]} «${g(e)}» ساخته شد!`,[[["دستهٔ من","gang"]]])}async function mi(t,i){
let a=await V(t,i.id);if(!a)return w(`دسته نداری.\nبساز (۵۰ سکه، لول ۳): «ساخت کلانتری ۱۳» یا «ساخت مافیا شب»\nیا رئیس با ریپلای روی پیامت «دعوت» بفرسته.`,[[
["🏅 رتبه دسته‌ها","gtop"]]]);let{results:e}=await u(t,"SELECT p.name,p.id FROM g2_members m JOIN g2_players p ON p.id=m.id WHERE m.gang=?",a.id).
all(),r=e.map(s=>`• ${s.id===a.boss?"👑 ":""}${g(s.name)}`).join(`\n`);return w(`🏴 ${At[a.kind]} «${g(a.name)}» ${a.title?"🎖 "+a.title:""}\nخزانه: ${a.treasury} | امتیاز هفته: ${a.wpts}\nاعضا ${e.length}/${a.cap}:\n${r}\n\nواریز خزانه 10 | ترک دسته\nرئیس: دعوت / اخراج (ریپلای) | برداشت خزانه 10`,[[[
"⬆️ ظرفیت +۳ (۴۰ از خزانه)","gup"]],[["🏅 رتبه دسته‌ها",
"gtop"]]])}async function gi(t,i){let a=await V(t,i.id);if(!a||a.boss!==i.id)return w(
"فقط رئیس.");let e=await n(t,"UPDATE g2_gangs SET treasury=treasury-40, cap=cap+3 WHERE id=? AND treasury>=40 AND cap<20",a.id);return w(e?"⬆️ ظرفیت بیشتر شد.":"۴۰ سکه در خزانه لازمه (حداکثر ۲۰ نفر).")}
async function wi(t,i,a){let e=await V(t,i.id);if(!e||e.boss!==i.id)return w("فقط رئیس دسته می‌تونه دعوت کنه.");let r=a&&await c(t,"SELECT id,name,side FROM g2_players WHERE id=?",a);return!r||r.side!==e.kind?w("روی پیام بازیکنی از همین جبهه ریپلای کن: دعوت"):(await n(
t,"INSERT OR REPLACE INTO g2_invites(id,gang,t) VALUES(?,?,?)",r.id,e.id,o()),{text:`📨 ${g(r.name)}، به «${g(e.name)}» دعوت شدی.`,kb:[[["✅ قبول",
"join "+e.id]]],owner:r.id})}async function Ri(t,i,a){let e=await c(t,"SELECT g.* FROM g2_invites i JOIN g2_gangs g ON g.id=i.gang WHERE i.id=? AND i.gang=? AND i.t>?",i.id,Number(a),o()-86400);return!e||e.kind!==i.side?w("دعوت معتبر نیست."):
await V(t,i.id)?w("اول دستهٔ فعلی رو ترک کن."):await $a(t,e.id)>=
e.cap?w("ظرفیت پره."):(await n(t,"INSERT INTO g2_members(id,gang) VALUES(?,?)",i.id,e.id),await n(t,"DELETE FROM g2_invites WHERE id=?",i.id),w(`🤝 عضو «${g(e.name)}» شدی.`))}async function pi(t,i){let a=await V(t,i.id);if(!a)return w(
"دسته نداری.");if(await n(t,"DELETE FROM g2_members WHERE id=?",i.id),a.
boss===i.id){let e=await c(t,"SELECT id FROM g2_members WHERE gang=?",a.id);e?await n(
t,"UPDATE g2_gangs SET boss=? WHERE id=?",e.id,a.id):await n(t,"DELETE FROM g2_gangs WHERE id=?",a.id)}return w("از دسته خارج شدی.")}async function Ai(t,i,a){
let e=await V(t,i.id);if(!e||e.boss!==i.id||!a||a===i.id)return w("رئیس باید روی پیام عضو ریپلای کنه: اخراج");let r=await n(t,"DELETE FROM g2_members WHERE id=? AND gang=?",a,e.id);return w(r?"اخراج شد.":"عضو دسته نیست.")}async function Ni(t,i,a,e){let r=await V(t,i.id);if(!r||e<1)return w(
"دسته نداری.");if(a==="in"){if(!await R(t,i.id,e))return w("موجودی کافی نیست.");await n(t,"UPDATE g2_gangs SET treasury=treasury+? WHERE id=?",e,r.
id)}else{if(r.boss!==i.id)return w("فقط رئیس.");if(!await n(t,"UPDATE g2_gangs SET treasury=treasury-? WHERE id=? AND treasury>=?",e,r.id,e))return w("خزانه کافی نیست.");await n(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",e,i.id)}return w("✅ انجام شد.")}async function bi(t){let i="🏅 <b>دسته‌های برتر هفته</b>";for(let a of["police","crime"]){let{results:e}=await u(
t,"SELECT name,wpts,title FROM g2_gangs WHERE kind=? ORDER BY wpts DESC LIMIT 3",
a).all();i+=`\n\n${At[a]}:\n`+(e.map((r,s)=>`${s+1}. ${g(r.name)} — ${r.wpts} ${r.title?"🎖":""}`).join(
`\n`)||"—")}return w(i)}async function _i(t,i){if(!(t.CHAT<0))return w("محله مخصوص گروه‌هاست.");let a=await c(t,"SELECT g.id,g.name,t.pts FROM g2_turf t JOIN g2_gangs g ON g.id=t.gang WHERE t.chat=? AND t.week=? ORDER BY t.pts DESC LIMIT 1",t.CHAT,Z());if(!a)return w("این محله هنوز صاحب نداره. عضو دسته شو و توی همین گروه فعالیت کن.");let e="",r=await V(t,i.id);return r&&
r.id===a.id&&await n(t,"INSERT OR IGNORE INTO g2_daily(id,day,k,v) VALUES(?,?,'turf',1)",i.id,h())&&(e=`\n💰 یک سکهٔ محله گرفتی.`+await y(t,i.id,1)),w(`🏙 کنترل محله: «${g(
a.name)}» (${a.pts} امتیاز)${e}`)}var Ti=()=>new Date(Date.now()+126e5),yi=()=>Ti().
getUTCHours()===21&&Ti().getUTCMinutes()<10;async function Si(t,i){if(!yi())return w(
`🏦 سرقت بزرگ هر شب ۲۱:۰۰ تا ۲۱:۱۰ تهرانه.\nمافیا حداقل ۳ نفر حمله می‌کنه و پلیس‌ها دفاع.`);
let a=i.side==="crime"?await V(t,i.id):null;return i.side!=="police"&&!a?w("باید عضو مافیا یا پلیس باشی."):(await n(t,"INSERT OR IGNORE INTO g2_heist(day,id,gang) VALUES(?,?,?)",h(),i.id,a?a.id:0),w(a?"🔫 به تیم حمله پیوستی.":"🛡 به تیم دفاع پیوستی."))}async function hi(t){if(yi())return[];
let{results:i}=await u(t,"SELECT * FROM g2_heist WHERE done=0").all(),a=[],e=[...new Set(
i.map(r=>r.day))];for(let r of e){if(!await n(t,"UPDATE g2_heist SET done=1 WHERE day=? AND done=0",r))continue;let s=i.filter(d=>d.day===r),E=s.filter(d=>!d.gang),
l=!0;for(let d of[...new Set(s.filter(m=>m.gang).map(m=>m.gang))]){let m=s.filter(
O=>O.gang===d),I=await c(t,"SELECT name FROM g2_gangs WHERE id=?",d);if(!I)continue;
let M=Math.min(.85,Math.max(.15,.5+(m.length-3)*.1-E.length*.08)),T=m.length>=3&&
Math.random()<M;if(T){l=!1;for(let O of m)await y(t,O.id,Math.min(15,Math.floor(
45/m.length)));await n(t,"UPDATE g2_gangs SET wpts=wpts+50, spts=spts+50 WHERE id=?",d)}a.push(`🏦 «${g(I.name)}»: ${T?"سرقت موفق!":m.length<3?"کمتر از ۳ نفر بودن.":"سرقت شکست خورد."}`)}if(l&&a.length)for(let d of E)
await y(t,d.id,5)}return a}async function Di(t){let i=async(r,s)=>(await n(t,"INSERT OR IGNORE INTO g2_meta(k,v) VALUES(?,?)",r,s),(await c(t,"SELECT v FROM g2_meta WHERE k=?",r)).v),a=await i("week",Z());if(a<Z()&&await n(t,"UPDATE g2_meta SET v=? WHERE k='week' AND v=?",Z(),a)){for(let r of["police","crime"]){let{results:s}=await u(
t,"SELECT id FROM g2_gangs WHERE kind=? AND wpts>0 ORDER BY wpts DESC LIMIT 3",r).
all();for(let[E,l]of s.entries())await n(t,"UPDATE g2_gangs SET treasury=treasury+? WHERE id=?",[60,40,20][E],l.id)}await n(t,"UPDATE g2_gangs SET wpts=0")}let e=await i(
"season",o());if(!(o()-e<30*86400||!await n(t,"UPDATE g2_meta SET v=? WHERE k='season' AND v=?",o(),e))){for(let r of["police","crime"]){let{results:s}=await u(
t,"SELECT id FROM g2_gangs WHERE kind=? AND spts>0 ORDER BY spts DESC LIMIT 3",r).
all();for(let[E,l]of s.entries()){let d=(await u(t,"SELECT m.id FROM g2_members m JOIN g2_active a ON a.id=m.id WHERE m.gang=? GROUP BY m.id HAVING COUNT(*)>=10",
l.id).all()).results;for(let m of d)await y(t,m.id,Math.floor([200,120,70][E]/d.
length));E===0&&await n(t,"UPDATE g2_gangs SET title=? WHERE id=?","قهرمان فصل",
l.id)}}await n(t,"UPDATE g2_gangs SET spts=0"),await n(t,"DELETE FROM g2_active")}}var $=(t,i=[])=>({text:t,kb:[...i,...f]}),K={pride:["پراید",30,30],p206:["پژو ۲۰۶",50,38],samand:["سمند",70,44],bmw:["BMW",150,60],benz:["بنز",
200,66],porsche:["پورشه",300,76],lambo:["لامبورگینی",500,88],bugatti:[
"بوگاتی",800,100]},Nt={eng:"موتور",turbo:"توربو",tire:"لاستیک",
brake:"ترمز",nitro:"نیترو"},J=(t,i)=>c(t,"SELECT * FROM g2_cars WHERE id=?",i),Oa=t=>Object.keys(Nt).reduce((i,a)=>i+t[a],0);async function bt(t,i){let a=await J(
t,i.id);if(!a)return $("🅿️ پارکینگت خالیه. یک ماشین بخر:",
Object.entries(K).map(([r,s])=>[[`${s[0]} | ${s[1]} سکه`,"cbuy "+r]]));let e=Object.
entries(Nt).map(([r,s])=>[`${s} ${a[r]}/3`,"cup "+r]);return $(`🚗 ${K[a.model][0]}\nسلامت: ${a.hp}٪\n${a.park>o()?"🅿️ در پارکینگ: "+P(a.park-o()):"آمادهٔ مسابقه"}\nارتقا: ${Math.ceil(K[a.model][1]*.1)} سکه برای هر سطح\nمسابقه توی گروه: مسابقه 5`,[e.slice(0,3),e.slice(3),[["🔧 تعمیر","cfix"],["💸 فروش","csell"]]])}async function Ii(t,i,a){let e=K[a];return!e||
await J(t,i.id)?$("الان ماشین داری یا مدل نامعتبره (اول بفروش)."):
await R(t,i.id,e[1])?(await n(t,"INSERT INTO g2_cars(id,model) VALUES(?,?)",i.id,
a),$(`🎉 ${e[0]} خریدی!`,[[["🚗 پارکینگ","garage"]]])):$(`${e[1]} سکه لازمه.`)}async function $i(t,i,a){let e=await J(t,i.id);return!e||!Object.
hasOwn(Nt,a)||e[a]>=3?$("ارتقا ممکن نیست."):await R(t,i.id,Math.ceil(
K[e.model][1]*.1))?(await n(t,`UPDATE g2_cars SET ${a}=MIN(3,${a}+1) WHERE id=?`,
i.id),bt(t,i)):$("موجودی کافی نیست.")}async function Mi(t,i){let a=await J(
t,i.id);if(!a||a.hp>=100)return $("نیازی به تعمیر نیست.");let e=Math.
max(1,Math.ceil((100-a.hp)*K[a.model][1]/2e3));return await R(t,i.id,e)?(await n(
t,"UPDATE g2_cars SET hp=100 WHERE id=?",i.id),$(`🔧 تعمیر شد (${e} سکه).`)):$(`${e} سکه لازمه.`)}async function Oi(t,i,a){let e=await J(t,i.id);
if(!e)return $("ماشین نداری.");let r=Math.floor(K[e.model][1]*.6*(e.hp/
100));return a!=="yes"?$(`${K[e.model][0]} رو به ${r} سکه می‌فروشی؟`,
[[["✅ بله","csell yes"]]]):await n(t,"DELETE FROM g2_cars WHERE id=?",i.id)?
(await n(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",r,i.id),$(`💸 ${r} سکه گرفتی.`)):$("فروخته شده.")}var xi=async(t,i,a="")=>{let{results:e}=await u(
t,"SELECT e.id,p.name FROM g2_entries e JOIN g2_players p ON p.id=e.id WHERE e.race=?",i.id).all();return{text:`🏁 مسابقه | ورودی ${i.fee} سکه\n${e.map(r=>"• "+g(r.name)).join(`\n`)}\n${a}\nتماشاگرها می‌تونن ۲ سکه شرط ببندن.`,kb:[[["🚗 شرکت",
"rjoin "+i.id],["▶️ شروع","rgo "+i.id]],...e.map(r=>[[`🎲 شرط روی ${r.
name}`,`rbet ${i.id} ${r.id}`]])],owner:0,shared:!0}},_t=(t,i)=>c(t,"SELECT * FROM g2_races WHERE id=? AND done=0",Number(i)),C=t=>({toast:t});async function Hi(t,i,a){
if(!(t.CHAT<0))return $("مسابقه فقط توی گروهه.");if(a<1||a>30)return $(
"ورودی بین ۱ تا ۳۰ سکه.");let e=await J(t,i.id);if(!e||e.park>o()||
e.hp<20)return $("ماشین آماده نداری (پارکینگ).");if(await c(
t,"SELECT 1 AS x FROM g2_entries e JOIN g2_races r ON r.id=e.race WHERE e.id=? AND r.done=0",i.id))return $("توی یک مسابقهٔ دیگه‌ای.");if(!await R(
t,i.id,a))return $("موجودی کافی نیست.");let r=await u(t,"INSERT INTO g2_races(owner,fee,t) VALUES(?,?,?) RETURNING *",i.id,a,o()).first();return await n(
t,"INSERT INTO g2_entries(race,id) VALUES(?,?)",r.id,i.id),xi(t,r)}async function Ui(t,i,a){
let e=await _t(t,a),r=await J(t,i.id);return e?!r||r.park>o()||r.hp<20?C("ماشین آماده نداری."):await c(t,"SELECT 1 AS x FROM g2_entries e JOIN g2_races r ON r.id=e.race WHERE e.id=? AND r.done=0",i.id)?C("قبلاً ثبت‌نام کردی."):
await c(t,"SELECT 1 AS x FROM g2_bets WHERE race=? AND id=?",e.id,i.id)?C("تماشاگرِ شرط‌بسته نمی‌تونه شرکت کنه."):(await c(t,"SELECT COUNT(*) AS n FROM g2_entries WHERE race=?",e.id)).n>=10?C("ظرفیت پره."):
await R(t,i.id,e.fee)?(await n(t,"INSERT INTO g2_entries(race,id) VALUES(?,?)",e.
id,i.id),xi(t,e)):C("موجودی کافی نیست."):C("مسابقه تموم شده.")}
async function Li(t,i,a,e){let r=await _t(t,a);return r?await c(t,"SELECT 1 AS x FROM g2_entries WHERE race=? AND id=?",r.id,i.id)?C("راننده‌ها نمی‌تونن شرط ببندن."):await c(t,"SELECT 1 AS x FROM g2_bets WHERE race=? AND id=?",r.id,i.id)?
C("یک شرط بستی."):await R(t,i.id,2)?(await n(t,"INSERT INTO g2_bets(race,id,pick) VALUES(?,?,?)",r.id,i.id,Number(e)),C("شرطت ثبت شد.")):C("۲ سکه لازمه."):C("مسابقه تموم شده.")}async function ki(t,i,a){
let e=await _t(t,a);if(!e||e.owner!==i.id)return C("فقط سازنده می‌تونه شروع کنه.");
let{results:r}=await u(t,"SELECT c.*,p.name FROM g2_entries e JOIN g2_cars c ON c.id=e.id JOIN g2_players p ON p.id=e.id WHERE e.race=?",e.id).all();if(r.length<
2)return C("حداقل ۲ نفر.");if(!await n(t,"UPDATE g2_races SET done=1 WHERE id=? AND done=0",e.id))return C("تموم شده.");let s=T=>.5*Math.min(100,
K[T.model][2]+Oa(T)*2)*(T.hp/100)+.5*Math.random()*100,E=r.map(T=>({...T,s:s(T)})).
sort((T,O)=>O.s-T.s),l=E[0],d=e.fee*E.length,m=d-Math.floor(d*.05);await n(t,"UPDATE g2_players SET coins=coins+?, fame=fame+1 WHERE id=?",m,l.id);for(let T of E)
await n(t,"UPDATE g2_cars SET park=?, hp=MAX(10,hp-?) WHERE id=?",o()+300,5+Math.
floor(Math.random()*10),T.id),await k(t,T.id,3);let I=(await u(t,"SELECT * FROM g2_bets WHERE race=?",e.id).all()).results,M=I.filter(T=>T.pick===l.id);for(let T of M.
length?M:I)await n(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",M.length?Math.
floor(I.length*2/M.length):2,T.id);return{text:`🏁 نتیجه:\n${E.map((T,O)=>`${O+1}. ${g(T.name)} (${K[T.model][0]})`).join(`\n`)}\n🏆 جایزه: ${m} سکه`,kb:[],shared:!0}}async function Ci(t){let{results:i}=await u(
t,"SELECT * FROM g2_races WHERE done=0 AND t<?",o()-1800).all();for(let a of i)await n(
t,"UPDATE g2_races SET done=1 WHERE id=? AND done=0",a.id)&&(await n(t,"UPDATE g2_players SET coins=coins+? WHERE id IN (SELECT id FROM g2_entries WHERE race=?)",
a.fee,a.id),await n(t,"UPDATE g2_players SET coins=coins+2 WHERE id IN (SELECT id FROM g2_bets WHERE race=?)",a.id))}var U=(t,i=[])=>({text:t,kb:[...i,...f]}),tt={net:["گیم‌نت",80,2],food:["فست‌فود",120,3],cafe:["کافه",160,4],shop:["تعمیرگاه",220,5],
gym:["باشگاه",300,6],hotel:["هتل",500,9],mall:["مرکز خرید",800,
13]},it={flat:["آپارتمان",100],park:["پارکینگ",40],store:["مغازه",
150],land:["زمین",200],house:["خانه",250],tower:["ساختمان تجاری",
600]},yt=12,st=t=>{let i=0;for(let a of h()+t)i=(i*31+a.charCodeAt(0))%997;return Math.
round(it[t][1]*(.92+i%17/100))},Q=async(t,i,a)=>(await u(t,"SELECT * FROM g2_assets WHERE id=? AND kind=?",i,a).all()).results;async function St(t,i){let a=await Q(
t,i.id,"biz"),e=Object.entries(tt).map(([r,s])=>{let E=a.find(l=>l.item===r);return E?
[[`${s[0]} سطح ${E.lvl} ⬆️${s[1]/2}`,"bup "+r],["💸 فروش","bsell "+
r]]:[[`خرید ${s[0]} | ${s[1]} | روزی ${s[2]}`,"bbuy "+r]]});return U(`🏪 کسب‌وکارها\nسقف برداشت روزانه: ${yt} سکه`,[[["💰 برداشت درآمد",
"bget"]],...e])}async function Wi(t,i,a){let e=tt[a];return!e||N(i.xp)<3?U("کسب‌وکار از لول ۳ باز می‌شه."):(await Q(t,i.id,"biz")).some(r=>r.
item===a)?U("این رو داری."):await R(t,i.id,e[1])?(await n(t,"INSERT INTO g2_assets(id,kind,item,t) VALUES(?,'biz',?,?)",i.id,a,o()),U(`🎉 ${e[0]} مال توئه.`)):U(`${e[1]} سکه لازمه.`)}async function Pi(t,i,a){let e=tt[a],
r=e&&(await Q(t,i.id,"biz")).find(s=>s.item===a);return!r||r.lvl>=3?U("ارتقا ممکن نیست (حداکثر سطح ۳)."):await R(t,i.id,e[1]/2)?(await n(t,"UPDATE g2_assets SET lvl=MIN(3,lvl+1) WHERE id=? AND kind='biz' AND item=?",i.id,a),St(
t,i)):U("موجودی کافی نیست.")}async function Gi(t,i,a){let e=tt[a]&&
(await Q(t,i.id,"biz")).find(s=>s.item===a);if(!e||!await n(t,"DELETE FROM g2_assets WHERE id=? AND kind='biz' AND item=?",i.id,a))return U("نداری.");let r=Math.
floor(tt[a][1]*(1+(e.lvl-1)*.5)*.6);return await n(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",r,i.id),U(`💸 ${r} سکه گرفتی.`)}async function Fi(t,i){
let a=await Q(t,i.id,"biz"),e=Math.floor(a.reduce((s,E)=>s+tt[E.item][2]*(1+(E.lvl-
1)*.5)*Math.min(1,(o()-E.t)/86400),0)),r=Math.min(e,yt-await p(t,i.id,"biz"));return r<
1||!await A(t,i.id,"biz",r,yt)?U("هنوز درآمدی نیست یا سقف امروز پره."):
(await n(t,"UPDATE g2_assets SET t=? WHERE id=? AND kind='biz'",o(),i.id),U(`💰 ${r} سکه برداشت شد.`+await y(t,i.id,r)))}async function ji(t,i){let a=await Q(
t,i.id,"est"),e=Object.entries(it).map(([r,s])=>a.some(E=>E.item===r)?[[`فروش ${s[0]} | ${Math.floor(st(r)*.93)}`,"esell "+r]]:[[`خرید ${s[0]} | ${st(r)}`,"ebuy "+
r]]);return U(`🏠 بازار املاک\nقیمت‌ها هر روز تغییر می‌کنن. فروش بعد از ۳ روز؛ کارمزد ۷٪.`,
e)}async function Yi(t,i,a){return!it[a]||(await Q(t,i.id,"est")).some(e=>e.item===
a)?U("ممکن نیست."):await R(t,i.id,st(a))?(await n(t,"INSERT INTO g2_assets(id,kind,item,t) VALUES(?,'est',?,?)",i.id,a,o()),U(`🔑 ${it[a][0]} خریدی.`)):
U(`${st(a)} سکه لازمه.`)}async function Vi(t,i,a){let e=it[a]?Math.floor(
st(a)*.93):0;return!it[a]||!await n(t,"DELETE FROM g2_assets WHERE id=? AND kind='est' AND item=? AND t<?",i.id,a,o()-3*86400)?U("فروش بعد از ۳ روز از خرید ممکنه."):(await n(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",e,i.id),U(`💸 ${e} سکه گرفتی.`))}var F=(t,i=[])=>({text:t,kb:[...i,...f]}),Ua={تاس:["🎲",t=>t>=3?1.4:0],دارت:[
"🎯",t=>t>=3?1.4:0],بولینگ:["🎳",t=>t>=3?1.4:0],بسکتبال:["🏀",
t=>t>=4?2.2:0],فوتبال:["⚽",t=>t>=3?1.5:0],اسلات:["🎰",t=>{let i=t-
1,a=new Set([i&3,i>>2&3,i>>4&3]).size;return a===1?3:a===2?1.2:0}]};async function Ki(t,i,a,e,r){
if(e<2||e>20)return F("شرط بین ۲ تا ۲۰ سکه بازی.");if(!await A(
t,i.id,"games",1,20))return F("سقف ۲۰ بازی در روز پر شده.");if(!await R(
t,i.id,e))return F("موجودی کافی نیست.");let[s,E]=Ua[a],l=await L(t,
"sendDice",{chat_id:t.CHAT,emoji:s,reply_parameters:{message_id:r,allow_sending_without_reply:!0}});
if(!l.ok||!l.result?.dice)return await n(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",e,i.id),F("ارسال نشد؛ سکه‌ات برگشت.");let d=Math.
floor(e*E(l.result.dice.value));return d&&await n(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",d,i.id),F(d?`🎉 بردی: ${d} سکه`:`😅 باختی: ${e} سکه`)}var Xi=()=>F(`🎮 توی چت بنویس (شرط ۲ تا ۲۰):\nاسلات10 | تاس 5 | دارت 5\nبولینگ 5 | بسکتبال 5 | فوتبال 5`),La=[2,5,10,20,50];async function Bi(t,i,a,e,r,s){
return!La.includes(r)||![1,5].includes(s)||e<2||e>20?F(`مثال: لانگ 10 5 1\n(مبلغ ۲ تا ۲۰، اهرم ۲/۵/۱۰/۲۰/۵۰، زمان ۱ یا ۵ دقیقه)`):
await c(t,"SELECT 1 AS x FROM g2_trades WHERE id=? AND done=0",i.id)?ot(t,i):await R(
t,i.id,e)?(await n(t,"INSERT INTO g2_trades(id,dir,amt,lev,t,mins) VALUES(?,?,?,?,?,?)",i.id,a,e,r,o(),s),F(`📈 ${a>0?"لانگ":"شورت"} ${e} سکه، اهرم ${r}، ${s} دقیقه.`,[[["❌ بستن معامله","tclose"]]])):F("موجودی کافی نیست.")}async function ot(t,i){let{results:a}=await u(t,"SELECT * FROM g2_trades WHERE id=? ORDER BY tid DESC LIMIT 6",i.id).all(),e=a.map(r=>`${r.dir>0?"📈":
"📉"} ${r.amt}×${r.lev}: ${r.done?(r.pnl>=0?"+":"")+r.pnl:"باز"}`).join(`\n`);return F(`💹 ترید (کاملاً مجازی و تصادفی)\nدستور: لانگ 10 5 1 یا شورت 10 5 5\n\n${e}`,a.some(r=>!r.done)?[[["❌ بستن / دیدن نتیجه","tclose"]]]:[])}
async function qi(t,i){let a=await c(t,"SELECT * FROM g2_trades WHERE id=? AND done=0",i.id);if(!a)return ot(t,i);let e=Math.min(1,(o()-a.t)/(a.mins*60));if(e<.25)
return F("چند ثانیه دیگه امتحان کن.",[[["❌ بستن","tclose"]]]);let r=(Math.random()*2-1)*(a.mins===1?.03:.06)*Math.sqrt(e),s=Math.round(
a.amt*(Math.max(-1,Math.min(1,r*a.lev))-.05));return s=Math.max(-a.amt,s),s>0&&(s=
Math.min(s,Math.max(0,20-await p(t,i.id,"trade")))),await n(t,"UPDATE g2_trades SET done=1, pnl=? WHERE tid=? AND done=0",s,a.tid)?(s>0&&await A(t,i.id,"trade",
s,20),await n(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",a.amt+s,i.id),F(
`${s>=0?"🟢 سود":"🔴 ضرر"}: ${Math.abs(s)} سکه`)):ot(t,i)}var j=(t,i=[])=>({text:t,kb:[...i,...f]});async function Ji(t,i){let a=await p(t,
i.id,"job"),e=await p(t,i.id,"mine"),r=t.CHAT<0?(await c(t,"SELECT COALESCE(SUM(v),0) AS n FROM g2_daily WHERE day=? AND k=?",h(),"g"+t.CHAT)).n:0,s=await p(t,i.
id,"quest"),E=await p(t,i.id,"gquest");return j(`🎯 مأموریت روزانه: درآمد شغل ${Math.
min(a,5)}/5 و معدن ${Math.min(e,3)}/3 — ۴ سکه ${s?"✅":""}\n👥 مأموریت گروهی: ${Math.min(r,30)}/30 دستور در این گروه — ۳ سکه ${E?
"✅":""}`,[[["🎁 دریافت روزانه","qget"],["🎁 دریافت گروهی",
"gqget"]]])}async function Qi(t,i){return await p(t,i.id,"job")<5||await p(t,i.id,
"mine")<3||!await A(t,i.id,"quest",1,1)?j("هنوز کامل نشده یا گرفتی."):
j("🎁 ۴ سکه."+await y(t,i.id,4))}async function Zi(t,i){return t.CHAT<0?(await c(
t,"SELECT COALESCE(SUM(v),0) AS n FROM g2_daily WHERE day=? AND k=?",h(),"g"+t.CHAT)).
n<30||await p(t,i.id,"g"+t.CHAT)<3||!await A(t,i.id,"gquest",1,1)?j("هنوز کامل نشده، سهم تو کمه (۳ دستور) یا گرفتی."):j("🎁 ۳ سکه."+
await y(t,i.id,3)):j("فقط توی گروه.")}var zi=[["💼 یک کیف پول وسط خیابون افتاده!",1,5],["🚚 بار کامیون ریخت؛ کمک کنید!",
3,3],["🏁 مسابقه ویژه! ۳ نفر اول جایزه می‌گیرن.",
3,6]];async function ht(t,i,a){let[e,r,s]=zi[Math.floor(Math.random()*zi.length)],
E=await u(t,"INSERT INTO g2_events(slots,prize,t) VALUES(?,?,?) RETURNING id",r,
s,o()).first();await L(t,"sendMessage",{chat_id:i,text:e,reply_markup:a(0,[[["✋ من!","grab "+E.id]]])})}async function vi(t,i,a){let e=await c(t,"SELECT * FROM g2_events WHERE id=? AND t>?",Number(a),o()-3600);return!e||!e.slots?{toast:"تموم شد!"}:await A(t,i.id,"ev"+e.id,1,1)?await A(t,i.id,"events",1,3)?await n(
t,"UPDATE g2_events SET slots=slots-1 WHERE id=? AND slots>0",e.id)?(await y(t,i.
id,e.prize),{toast:`${e.prize} سکه گرفتی!`}):{toast:"تموم شد!"}:{toast:"امروز ۳ رویداد گرفتی."}:{toast:"گرفتی."}}async function ta(t,i,a,e){
if(String(i.id)!==String(t.ADMIN_ID).trim())return null;let r;if(a==="پنل")return j(
`🛠 پنل مدیر:\nآمار\nسکه 100\nمسدود آیدی | رفع آیدی\nریست آیدی\nرویداد (توی گروه)`);if(a==="آمار"){let s=await c(t,"SELECT COUNT(*) AS n, COALESCE(SUM(coins+bank+dep),0) AS c, SUM(banned) AS b FROM g2_players"),E=await c(t,"SELECT COUNT(DISTINCT id) AS n FROM g2_daily WHERE day=?",h());
return j(`بازیکن: ${s.n}\nفعال امروز: ${E.n}\nسکه در گردش: ${s.c}\nمسدود: ${s.b||0}`)}if(r=a.match(/^سکه (\d{1,6})$/))return await n(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",Number(r[1]),i.id),j("✅ اضافه شد.");
if(r=a.match(/^(مسدود|رفع) (\d+)$/)){let s=await n(t,"UPDATE g2_players SET banned=? WHERE id=?",r[1]==="مسدود"?1:0,Number(r[2]));return j(s?"✅ انجام شد.":"پیدا نشد.")}if(r=a.match(/^ریست (\d+)$/)){for(let s of["g2_players","g2_cars","g2_items","g2_assets","g2_crime","g2_members"])await n(t,
`DELETE FROM ${s} WHERE id=?`,Number(r[1]));return j("✅ ریست شد.")}return a===
"رویداد"&&t.CHAT<0?(await ht(t,t.CHAT,e),j("✅")):null}var W={...Rt,...pt},D=(t,i)=>`CREATE TABLE IF NOT EXISTS g2_${t}(${i})`,Dt=t=>t.
split(" ").map(i=>i+" INTEGER DEFAULT 0").join(","),Wa=[D("crime","id INTEGER PRIMARY KEY,"+Dt("stars bounty cool jail_end bail cop helper since")),D("items","id INTEGER, item TEXT, n INTEGER DEFAULT 0, PRIMARY KEY(id,item)"),D("stock","day TEXT, item TEXT, sold INTEGER DEFAULT 0, PRIMARY KEY(day,item)"),D("offers","oid INTEGER PRIMARY KEY, seller INTEGER, item TEXT, price INTEGER"),D("fights","id INTEGER PRIMARY KEY, a INTEGER, b INTEGER, turn INTEGER, t INTEGER, on_ INTEGER DEFAULT 0, hpa INTEGER DEFAULT 100, hpb INTEGER DEFAULT 100, ga TEXT, gb TEXT"),
D("gangs","id INTEGER PRIMARY KEY, name TEXT, kind TEXT, boss INTEGER, title TEXT DEFAULT '', cap INTEGER DEFAULT 5,"+Dt("treasury wpts spts")),D("members","id INTEGER PRIMARY KEY, gang INTEGER"),D("invites","id INTEGER PRIMARY KEY, gang INTEGER, t INTEGER"),D("turf","chat INTEGER, week INTEGER, gang INTEGER, pts INTEGER, PRIMARY KEY(chat,week,gang)"),D("active","id INTEGER, day TEXT, PRIMARY KEY(id,day)"),D("heist","day TEXT, id INTEGER, gang INTEGER, done INTEGER DEFAULT 0, PRIMARY KEY(day,id)"),D("meta","k TEXT PRIMARY KEY, v INTEGER"),D("chats","chat INTEGER PRIMARY KEY, ev INTEGER DEFAULT 0, heist TEXT"),D("cars","id INTEGER PRIMARY KEY, model TEXT, hp INTEGER DEFAULT 100,"+Dt("park eng turbo tire brake nitro")),D("races","id INTEGER PRIMARY KEY, owner INTEGER, fee INTEGER, t INTEGER, done INTEGER DEFAULT 0"),D("entries","race INTEGER, id INTEGER, PRIMARY KEY(race,id)"),D("bets","race INTEGER, id INTEGER, pick INTEGER, PRIMARY KEY(race,id)"),
D("assets","id INTEGER, kind TEXT, item TEXT, lvl INTEGER DEFAULT 1, t INTEGER, PRIMARY KEY(id,kind,item)"),D("trades","tid INTEGER PRIMARY KEY, id INTEGER, dir INTEGER, amt INTEGER, lev INTEGER, t INTEGER, mins INTEGER, pnl INTEGER, done INTEGER DEFAULT 0"),D("events","id INTEGER PRIMARY KEY, slots INTEGER, prize INTEGER, t INTEGER")];Tt.splice(3,0,[["🦹 عملیات خلاف","crime"],["🏢 اداره پلیس","station"]],[["🕳 زیرزمین ۱۳","shop"],["🎒 وسایل",
"bag"]],[["🏴 دستهٔ من","gang"],["🏙 محله","turf"]],[["🏦 سرقت بزرگ","heist"],["🚗 پارکینگ","garage"]],[["🏪 کسب‌وکار","biz"],
["🏠 املاک","estate"]],[["🎮 سرگرمی","games"],["💹 ترید","trades"]],[["🎯 مأموریت","quests"]]);var ia={pstart:`منو | پروفایل | کیف | رتبه\nواریز 10 | برداشت 10 | سپرده 50 | وام 20 | تسویه\nانتقال 10 (ریپلای، لول ۳)\nشغل و معدن برای درآمد روزانه\nجبهه پلیس | جبهه خلافکار`,pcrime:`عملیات | اداره پلیس | گشت | زندان\nبونتی 10 (ریپلای) | مبارزه (ریپلای)\nزیرزمین | وسایل | بیمارستان | فروش چاقو 10`,pgang:`دسته | ساخت کلانتری اسم | ساخت مافیا اسم\nدعوت، اخراج (ریپلای) | ترک دسته\nواریز خزانه 10 | برداشت خزانه 10\nمحله | سرقت (۲۱ تا ۲۱:۱۰)`,pfun:`پارکینگ | مسابقه 5 | کسب وکار | املاک\nاسلات10 و بازی‌های دیگه: سرگرمی\nلانگ 10 5 1 | شورت 10 5 5\nماموریت`},Pa=()=>({text:`📖 <b>راهنمای NEXORA</b>\nیک بخش رو انتخاب کن. سکه فقط امتیاز بازیه.`,kb:[
[["🌱 شروع و پول","page pstart"],["🚔 پلیس و خلاف","page pcrime"]],[["🏴 دسته و محله","page pgang"],["🎮 ماشین و سرگرمی",
"page pfun"]],...f]}),Ga=(t,i,a)=>({text:Object.hasOwn(ia,a)?ia[a]:"—",kb:[[["📖 راهنما","help"]],...f]}),ra={menu:Ht,profile:Ut,side:ft,top:Lt,help:Pa,
page:Ga,wallet:kt,depget:Gt,repay:jt,jobs:mt,job:Kt,jobget:Xt,mine:gt,mstart:Bt,
mget:qt,msell:zt,mtools:Jt,mhire:Qt,crime:W.crimes,do:W.doCrime,jail:W.jail,bail:W.
bail,fakeid:W.fakeId,station:W.station,patrol:W.patrol,arrest:W.arrest,assist:W.
assist,escape:W.escape,finish:W.finish,shop:vt,buy:ti,bag:ii,use:ai,heal:ei,bazaar:ni,
deal:si,secret:oi,accept:ui,hit:li,gang:mi,gup:gi,join:Ri,leave:pi,gtop:bi,turf:_i,
heist:Si,garage:bt,cbuy:Ii,cup:$i,cfix:Mi,csell:Oi,rjoin:Ui,rbet:Li,rgo:ki,biz:St,
bbuy:Wi,bup:Pi,bsell:Gi,bget:Fi,estate:ji,ebuy:Yi,esell:Vi,games:Xi,trades:ot,tclose:qi,
quests:Ji,qget:Qi,gqget:Zi,grab:vi},It={"/start":"menu","/help":"help",منو:"menu",شروع:"menu",راهنما:"help",پروفایل:"profile",کیف:"wallet",
"کیف پول":"wallet",بانک:"wallet",شغل:"jobs","شغل ها":"jobs",معدن:"mine",رتبه:"top","رتبه بندی":"top",جبهه:"side",تسویه:"repay",
عملیات:"crime","اداره پلیس":"station",گشت:"patrol",زندان:"jail",زیرزمین:"shop","زیرزمین 13":"shop",وسایل:"bag",بیمارستان:"heal",دسته:"gang","ترک دسته":"leave",محله:"turf",سرقت:"heist",
پارکینگ:"garage","کسب وکار":"biz",املاک:"estate",سرگرمی:"games",ترید:"trades",ماموریت:"quests",مأموریت:"quests"},Fa={واریز:Ct,
برداشت:Wt,سپرده:Pt,وام:Ft},ja=[[/^جبهه (پلیس|خلافکار)$/,
(t,i,a)=>ft(t,i,a[1])],[/^مبارزه$/,(t,i,a,e)=>di(t,i,e)],[/^دعوت$/,(t,i,a,e)=>wi(
t,i,e)],[/^اخراج$/,(t,i,a,e)=>Ai(t,i,e)],[/^بونتی (\d{1,4})$/,(t,i,a,e)=>W.
bounty(t,i,Number(a[1]),e)],[/^ساخت (کلانتری|مافیا) (.{1,20})$/,
(t,i,a)=>fi(t,i,a[1]==="کلانتری"?"police":"crime",a[2])],[/^(واریز|برداشت) خزانه (\d{1,6})$/,
(t,i,a)=>Ni(t,i,a[1]==="واریز"?"in":"out",Number(a[2]))],[/^فروش (.+) (\d{1,4})$/,
(t,i,a)=>ri(t,i,a[1],Number(a[2]))],[/^مسابقه (\d{1,3})$/,(t,i,a)=>Hi(t,i,
Number(a[1]))],[/^(اسلات|تاس|دارت|بولینگ|بسکتبال|فوتبال) ?(\d{1,3})$/,
(t,i,a,e,r)=>Ki(t,i,a[1],Number(a[2]),r.message_id)],[/^(لانگ|شورت) (\d{1,3}) (\d{1,2}) (\d)$/,
(t,i,a)=>Bi(t,i,a[1]==="لانگ"?1:-1,Number(a[2]),Number(a[3]),Number(a[4]))],
[/^(واریز|برداشت|سپرده|وام) ?(\d{1,9})$/,(t,i,a)=>Number(a[2])>
0?Fa[a[1]](t,i,Number(a[2])):null],[/^انتقال ?(\d{1,9})(?: (\d{4,15}))?$/,
(t,i,a,e)=>Number(a[1])>0?Yt(t,i,Number(a[1]),a[2]?Number(a[2]):e):null]],Ya=/^(پنل|آمار|رویداد|سکه \d+|(مسدود|رفع|ریست) \d+)$/,
Va=t=>Mt(t).replace(/^(\/\w+)@\w+/,"$1"),at=(t,i)=>({inline_keyboard:i.map(a=>a.
map(([e,r])=>({text:e,callback_data:`${t}:${r}`})))}),Ka=["jobs","job","jobget",
"mstart","patrol","secret","arrest","finish","assist","heist","rjoin"];async function aa(t,i,a,...e){
return Ka.includes(a)&&(await W.record(t,i.id)).jail_end>o()?W.jail(t,i):ra[a](t,
i,...e)}async function ea(t,i=[]){for(let a of i){let e={text:a.text,parse_mode:"HTML",reply_markup:at(a.any?0:a.to,a.kb)};await L(t,"sendMessage",{chat_id:t.CHAT,
...e}),a.to&&a.to!==t.CHAT&&await L(t,"sendMessage",{chat_id:a.to,...e})}}async function Xa(t,i){
let a=i.callback_query,e=a?a.message:i.message,r=a?a.from:e&&e.from;if(!e||!r||r.
is_bot)return;t={...t,CHAT:e.chat.id};let s=(O,B)=>L(t,"answerCallbackQuery",{callback_query_id:a.
id,text:O,show_alert:B}),E,l,d;if(a){let[O]=a.data.split(":");if(Number(O)&&Number(
O)!==r.id)return s("این منوی تو نیست؛ خودت «منو» بفرست.",
!0)}else{if(!e.text)return;E=Va(e.text),l=ja.find(([B])=>d=E.match(B));let O=Ya.
test(E)&&String(r.id)===String(t.ADMIN_ID).trim();if(!l&&!Object.hasOwn(It,E)&&!O)
return}let m=await xt(t,r);if(m.banned)return a&&s("مسدود شدی.",!0);if(t.
CHAT<0&&(await n(t,"INSERT OR IGNORE INTO g2_chats(chat) VALUES(?)",t.CHAT),await n(
t,"INSERT INTO g2_daily(id,day,k,v) VALUES(?,?,?,1) ON CONFLICT(id,day,k) DO UPDATE SET v=v+1",m.id,h(),"g"+t.CHAT)),a){let[O,B=""]=a.data.split(":"),[et,...Et]=B.
split(" ");if(!Object.hasOwn(ra,et))return s();let Y=await aa(t,m,et,...Et);return Y.
toast?s(Y.toast,!0):(await s(),await ea(t,Y.notify),O==="0"&&!Y.shared?L(t,"sendMessage",{chat_id:t.CHAT,text:Y.text,parse_mode:"HTML"}):L(t,"editMessageText",{
chat_id:t.CHAT,message_id:e.message_id,text:Y.text,parse_mode:"HTML",reply_markup:at(
Y.owner??r.id,Y.kb)}))}let I=e.reply_to_message,M=I&&!I.from.is_bot?I.from.id:0,
T;if(l?T=await l[1](t,m,d,M,e):Object.hasOwn(It,E)?T=await aa(t,m,It[E]):T=await ta(
t,m,E,at),!!T)return await ea(t,T.notify),L(t,"sendMessage",{chat_id:t.CHAT,text:T.
text,parse_mode:"HTML",reply_markup:at(T.owner??r.id,T.kb),reply_parameters:{message_id:e.
message_id,allow_sending_without_reply:!0}})}async function Ba(t){await Di(t),await Ci(
t);let i=await hi(t),a=new Date(Date.now()+126e5),{results:e}=await u(t,"SELECT * FROM g2_chats LIMIT 20").all();for(let r of e)a.getUTCHours()===21&&a.getUTCMinutes()<
10&&r.heist!==h()&&(await n(t,"UPDATE g2_chats SET heist=? WHERE chat=?",h(),r.chat),
await L(t,"sendMessage",{chat_id:r.chat,text:"🚨 سرقت بزرگ شروع شد! ۱۰ دقیقه فرصت دارید.",reply_markup:at(0,[[["🏦 شرکت","heist"]]])})),i.length&&await L(
t,"sendMessage",{chat_id:r.chat,text:i.join(`\n`),parse_mode:"HTML"}),a.getUTCHours()>=10&&o()-r.ev>6*3600&&(await n(t,"UPDATE g2_chats SET ev=? WHERE chat=?",o(),r.chat),await ht(t,r.chat,at))}var xe={async fetch(t,i){
let a=new URL(t.url);if(a.pathname==="/setup"){if(a.searchParams.get("key")!==i.
SECRET)return new Response("forbidden",{status:403});await Ot(i);for(let r of Wa)
await i.DB.prepare(r).run();let e=await L(i,"setWebhook",{url:a.origin+"/hook",secret_token:i.
SECRET,allowed_updates:["message","callback_query"]});return new Response(e.ok?"OK: ربات آماده است":"خطا: "+e.description)}if(a.pathname!=="/hook"||
t.method!=="POST")return new Response("NEXORA");if(t.headers.get("x-telegram-bot-api-secret-token")!==i.SECRET)return new Response("forbidden",{status:403});try{
let e=await t.json();await n(i,"INSERT OR IGNORE INTO g2_seen(u,t) VALUES(?,?)",
e.update_id,o())&&await Xa(i,e),e.update_id%500===0&&await n(i,"DELETE FROM g2_seen WHERE t<?",o()-86400)}catch(e){console.error(e.stack||e)}return new Response(
"ok")},async scheduled(t,i){await Ba(i)}};export{xe as default};

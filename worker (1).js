var ga=Object.defineProperty;var ge=(t,e)=>{for(var i in e)ga(t,i,{get:e[i],enumerable:!0})};var l=()=>Math.floor(Date.now()/1e3),k=()=>new Date(Date.now()+126e5).toISOString().
slice(0,10),X=t=>1+Math.floor(Math.sqrt(t/20)),p=t=>String(t).replace(/[&<>]/g,e=>({
"&":"&amp;","<":"&lt;",">":"&gt;"})[e]),pe=t=>String(t||"").replace(/[۰-۹]/g,e=>"۰۱۲۳۴۵۶۷۸۹".indexOf(e)).replace(/[٠-٩]/g,e=>"٠١٢٣٤٥٦٧٨٩".indexOf(
e)).replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/\u200c/g," ").replace(/\s+/g,
" ").trim();var d=t=>{let e=Math.abs(t),i=t<0?"-":"";return e>=1e9?i+ +(e/1e9).toFixed(2)+" میلیارد":e>=1e6?i+ +(e/1e6).toFixed(2)+" میلیون":e>=1e3?i+ +(e/1e3).
toFixed(1)+" هزار":i+Math.floor(e)},dt=(t,e,i,a)=>s(t,"INSERT INTO g2_daily(id,day,k,v) VALUES(?,?,?,?) ON CONFLICT(id,day,k) DO UPDATE SET v=v+?",e,k(),i,a,
a);async function V(t,e,i,a){return await s(t,"INSERT OR IGNORE INTO g2_cd(id,k,t) VALUES(?,?,0)",e,i),await s(t,"UPDATE g2_cd SET t=? WHERE id=? AND k=? AND t<=?",l()+a,e,i,l())?0:(await g(t,"SELECT t FROM g2_cd WHERE id=? AND k=?",e,i)).t-
l()}var I=t=>Math.ceil(t/60)+" دقیقه",w=(t,e,...i)=>t.DB.prepare(e).bind(...i),
s=async(t,e,...i)=>(await w(t,e,...i).run()).meta.changes,g=(t,e,...i)=>w(t,e,...i).
first(),pa=[`CREATE TABLE IF NOT EXISTS g2_players(id INTEGER PRIMARY KEY, name TEXT, coins INTEGER DEFAULT 10,\n   bank INTEGER DEFAULT 0, xp INTEGER DEFAULT 0, side TEXT, side_xp INTEGER DEFAULT 0, health INTEGER DEFAULT 100,\n   fame INTEGER DEFAULT 0, job TEXT, job_end INTEGER DEFAULT 0, workers INTEGER DEFAULT 1, tools INTEGER DEFAULT 10,\n   mine_end INTEGER DEFAULT 0, stone INTEGER DEFAULT 0, coal INTEGER DEFAULT 0, iron INTEGER DEFAULT 0,\n   gold INTEGER DEFAULT 0, diamond INTEGER DEFAULT 0, ore_rem INTEGER DEFAULT 0, dep INTEGER DEFAULT 0,\n   dep_end INTEGER DEFAULT 0, loan INTEGER DEFAULT 0, loan_due INTEGER DEFAULT 0, banned INTEGER DEFAULT 0)`,"CREATE TABLE IF NOT EXISTS g2_daily(id INTEGER, day TEXT, k TEXT, v INTEGER DEFAULT 0, PRIMARY KEY(id,day,k))","CREATE TABLE IF NOT EXISTS g2_seen(u INTEGER PRIMARY KEY, t INTEGER)"];async function we(t){for(let e of pa)
await w(t,e).run()}async function C(t,e,i){return(await fetch(`https://api.telegram.org/bot${t.TOKEN}/${e}`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i)})).json()}async function Re(t,e){return await s(t,
"INSERT OR IGNORE INTO g2_players(id,name,coins) VALUES(?,?,?)",e.id,e.first_name||
"بازیکن",1e4),g(t,"SELECT * FROM g2_players WHERE id=?",e.id)}var b=async(t,e,i)=>await s(
t,"UPDATE g2_players SET coins=coins-? WHERE id=? AND coins>=?",i,e,i)===1,ut=()=>Math.
floor((Date.now()+126e5+5*864e5)/6048e5);async function H(t,e,i){await s(t,"UPDATE g2_players SET xp=xp+?, side_xp=side_xp+? WHERE id=?",i,i,e),await s(t,"INSERT OR IGNORE INTO g2_active(id,day) VALUES(?,?)",e,k());let a=await g(t,"SELECT gang FROM g2_members WHERE id=?",e);a&&(await s(t,"UPDATE g2_gangs SET wpts=wpts+?, spts=spts+? WHERE id=?",i,i,a.gang),t.CHAT<0&&await s(t,`INSERT INTO g2_turf(chat,week,gang,pts) VALUES(?,?,?,?)\n    ON CONFLICT(chat,week,gang) DO UPDATE SET pts=pts+?`,t.CHAT,ut(),a.gang,i,i))}
async function B(t,e,i){let a=await g(t,"SELECT v FROM g2_daily WHERE id=? AND day=? AND k=?",e,k(),i);return a?a.v:0}async function gt(t,e,i,a,n){return await s(
t,"INSERT OR IGNORE INTO g2_daily(id,day,k) VALUES(?,?,?)",e,k(),i),await s(t,"UPDATE g2_daily SET v=v+? WHERE id=? AND day=? AND k=? AND v+?<=?",a,e,k(),i,a,n)===
1}async function $(t,e,i){let a=await g(t,"SELECT loan,loan_due FROM g2_players WHERE id=?",e),n=a.loan>0&&a.loan_due<l()?Math.min(i,a.loan):0;return await s(t,
"UPDATE g2_players SET coins=coins+?, loan=loan-? WHERE id=?",i-n,n,e),n?`\n⚠️ ${d(n)} سکه بابت وام عقب‌افتاده کم شد.`:""}var wa=[[["👤 پروفایل","profile"],["💰 کیف پول","wallet"]],[["🌆 استریت","street"]],[["💼 شغل","jobs"],["⛏ معدن","mine"]],[["🛒 مارکت","market"],["🕳 زیرزمین ۱۳","shop"]],[["🏪 مغازه‌ها",
"biz"],["🎰 کازینو","games"]],[["💹 ترید","trades"],["🕵️ شب مافیا",
"newmaf"]],[["🎯 مأموریت","quests"],["🏆 رتبه","top"]],[["🎁 روزانه","x:day"],["🏅 دستاوردها","x:ach"]],[["🏁 فصل هفته","x:week"],["🧭 راهنمای شروع","x:start"]],[["💻 ماینر","miner"],["📣 جایزه گروه","x:group"]],[["🛒 فروشگاه سکه","pay:home"]],[["📖 راهنما","help"]]],R=[[["🏠 منو","menu"]]],Ra={police:["سرباز","گروهبان",
"ستوان","سرگرد","سرهنگ"],crime:["پادو","سارق","دست راست",
"کاپو","پدرخوانده"]},ba=t=>Ra[t.side][Math.min(4,Math.floor(Math.sqrt(
t.side_xp/80)))],be=()=>({text:`🌆 <b>NEXORA</b>\nیکی رو انتخاب کن:`,kb:wa});function Ne(t,e){let i=e.side?(e.side===
"police"?"👮 پلیس":"🦹 خلافکار")+" — "+ba(e):"انتخاب نشده";
return{text:`👤 <b>${p(e.name)}</b>\n🆔 <code>${e.id}</code>\n⭐ لول ${X(e.xp)} (تجربه ${e.xp})\n❤️ سلامتی ${e.health}\n📣 شهرت ${e.fame}\n⚔️ ${i}\n💰 کیف ${d(e.coins)} | 🏦 بانک ${d(e.bank)}`,kb:R}}async function ht(t,e,i){let a={police:"police",پلیس:"police",crime:"crime",خلافکار:"crime"}[i],back=[[["🌆 استریت","street"]],...R];
if(!a||a===e.side)return{text:e.side?`🔁 پنل تغییر جبهه\nجبهه فعلی: ${e.side==="police"?"پلیس":"خلافکار"}\nهزینه ۱۰۰ هزار، هفته‌ای یک‌بار. رتبه جبهه صفر می‌شه و از دسته خارج می‌شی.`:"جبهه‌ات رو انتخاب کن.",kb:[[["👮 پلیس","side police"],["🦹 خلافکار","side crime"]],...R]};
if(e.side){if(await g(t,"SELECT 1 AS x FROM g2_gangs WHERE boss=?",e.id))return{text:"رئیس دسته نمی‌تونه جبهه عوض کنه.",kb:back};
let last=await g(t,"SELECT v FROM g2_kv WHERE id=? AND k='side'",e.id);if(last&&l()-last.v<604800)return{text:"هفته‌ای فقط یک بار می‌شه.",kb:back};
if(!await b(t,e.id,1e5))return{text:"۱۰۰ هزار سکه لازمه.",kb:back};
await s(t,"INSERT OR REPLACE INTO g2_kv(id,k,v) VALUES(?,'side',?)",e.id,l());await s(t,"DELETE FROM g2_members WHERE id=?",e.id)}
await s(t,"UPDATE g2_players SET side=?, side_xp=0 WHERE id=?",a,e.id);return{text:a==="police"?"👮 به پلیس خوش اومدی!":"🦹 به دنیای خلاف خوش اومدی!",kb:back}}function Ae(t,e){if(!e.side)return ht(t,e);let i=e.side===
"police"?[[["🏢 کلانتری","gang"],["🚨 تحت تعقیب و بونتی",
"station"]],[["🚓 گشت","patrol"],["🏦 دفاع از بانک","heist"]]]:
[[["🏴 گنگ","gang"],["🦹 عملیات خلاف","crime"]],[["🏦 سرقت بانک",
"heist"],["⛓ زندان","jail"]]];return{text:e.side==="police"?"🌆 <b>استریت</b> | 👮 پلیس":"🌆 <b>استریت</b> | 🦹 خلافکار",kb:[...i,
[["🏆 مسابقات","arena"],["🏙 محله","turf"]],[["🔁 تغییر جبهه","side"]],...R]}}var ye=()=>({text:`🏆 <b>مسابقات</b>\nمسابقه و بوکس توی گروه اجرا می‌شن و تماشاگرها می‌تونن شرط ببندن.`,
kb:[[["🚗 مسابقه ماشین","newrace"],["🥊 بوکس","newbox"]],[["💻 ماینر","miner"],["🅿️ پارکینگ","garage"]],[["🌆 استریت",
"street"]],...R]});async function he(t,e,m){let w_=m==="w",{results:r}=await w(t,`SELECT name,xp,(SELECT COUNT(*) FROM g2_kv k WHERE k.id=g2_players.id AND k.k LIKE 'a%') AS m,coins+bank+dep-loan AS w FROM g2_players WHERE banned=0 ORDER BY ${w_?"w DESC, xp DESC":"xp DESC, w DESC"} LIMIT 10`).all(),at=new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Tehran"});return{text:`🏆 <b>برترین‌ها (${w_?"ثروت":"لول"})</b>\n`+r.map((a,n)=>`${n+1}. ${p(a.name)}${a.m?" 🏅"+a.m:""} — لول ${X(a.xp)} | ${d(a.w)}`).join("\n")+`\n\n🕒 ${at}`,kb:[[["📈 لول","top x"],["💰 ثروت","top w"]],[["🔄 بروزرسانی",w_?"top w":"top x"]],...R]}}var G=t=>({text:t,kb:R});function $e(t,e){let i=`💰 کیف پول: ${d(e.coins)}\n🏦 بانک: ${d(e.bank)}`;e.dep&&(i+=`\n📦 سپرده: ${d(e.dep)} (${e.dep_end>l()?I(e.dep_end-l())+" مانده":"آماده برداشت"})`),e.loan&&(i+=`\n💳 بدهی وام: ${d(e.loan)}${e.loan_due<l()?" (عقب‌افتاده!)":""}`),
i+=`\n\nدستورها: واریز 5 هزار | برداشت 5 هزار | سپرده 20 هزار | وام 50 هزار | تسویه | انتقال 5 هزار`;let a=e.dep&&e.dep_end<=l()?[[["📦 برداشت سپرده",
"depget"]],...R]:R;return{text:i,kb:a}}async function Se(t,e,i){let a=await s(t,
"UPDATE g2_players SET coins=coins-?, bank=bank+? WHERE id=? AND coins>=?",i,i,e.
id,i);return G(a?`✅ ${d(i)} رفت بانک.`:"موجودی کیف کافی نیست.")}
async function _e(t,e,i){let a=await s(t,"UPDATE g2_players SET bank=bank-?, coins=coins+? WHERE id=? AND bank>=?",i,i,e.id,i);return G(a?`✅ ${d(i)} برداشت شد.`:"موجودی بانک کافی نیست.")}async function De(t,e,i){let a=await s(
t,"UPDATE g2_players SET coins=coins-?, dep=?, dep_end=? WHERE id=? AND coins>=? AND dep=0",i,i,l()+86400,e.id,i);return G(a?`📦 ${d(i)} سپرده شد؛ ۲۴ ساعت دیگه ۲٪ سود.`:"موجودی کم است یا سپرده فعال داری.")}
async function Ie(t,e){let i=e.dep+Math.floor(e.dep*.02),a=e.dep&&await s(t,"UPDATE g2_players SET coins=coins+?, dep=0 WHERE id=? AND dep=? AND dep_end<=?",i,e.
id,e.dep,l());return G(a?`✅ ${d(i)} برگشت به کیف.`:"سپرده آماده‌ای نداری.")}async function xe(t,e,i){let a=X(e.xp)*5e4;if(i>a)return G(`سقف وام تو ${d(a)} است (لول × ۵۰ هزار).`);let n=Math.ceil(i*11/10),r=await s(
t,"UPDATE g2_players SET coins=coins+?, loan=?, loan_due=? WHERE id=? AND loan=0",
i,n,l()+3*86400,e.id);return G(r?`💳 ${d(i)} وام گرفتی. تا ۳ روز ${d(
n)} پس بده.`:"اول وام قبلی رو تسویه کن.")}async function Oe(t,e){
if(!e.loan)return G("بدهی نداری.");let i=await s(t,"UPDATE g2_players SET coins=coins-?, loan=0 WHERE id=? AND loan=? AND coins>=?",e.loan,e.id,e.loan,
e.loan);return G(i?"✅ وام تسویه شد.":`برای تسویه ${d(e.loan)} لازمه.`)}async function Me(t,e,i,a){if(!a||a===e.id)return G("روی پیام طرف ریپلای کن: انتقال 5 هزار");let n=await g(t,"SELECT id,name,banned FROM g2_players WHERE id=?",a);if(!n||n.banned)return G("گیرنده ثبت‌نام نکرده.");let r=Math.max(1,Math.ceil(i/20));return await b(t,e.id,i+r)?(await s(t,
"UPDATE g2_players SET coins=coins+? WHERE id=?",i,n.id),G(`✅ ${d(i)} برای ${p(
n.name)} رفت (کارمزد ${d(r)}).`)):G(`با کارمزد ${d(i+r)} لازمه.`)}var ke=(t,e=[])=>({text:t,kb:[...e,...R]}),at=(t,e,i,a,n)=>({name:e,total:i,hourly:a,
license:i/5,devices:n.map(([r,o,c],u)=>({count:r,names:[o,c],keys:[`${t}_${u}a`,
`${t}_${u}b`],price:i*2/5/r}))}),Y={net:at("net","🎮 گیم‌نت",5e4,6e3,[[
10,"PS4","PS5"],[5,"کامپیوتر ساده","کامپیوتر گیمینگ"]]),
food:at("food","🍔 فست‌فود",15e4,16e3,[[4,"اجاق","فر صنعتی"],
[2,"فریزر","فریزر صنعتی"]]),cafe:at("cafe","☕ کافه",4e5,4e4,
[[2,"قهوه‌ساز","دستگاه اسپرسو"],[10,"میز ساده","میز چوبی"]]),shop:at("shop","🔧 تعمیرگاه",1e6,9e4,[[5,"جعبه آچار",
"دستگاه دیاگ"],[2,"جک","بالابر"]]),gym:at("gym","🏋️ باشگاه",
25e5,2e5,[[20,"دمبل","ست هالتر"],[8,"تردمیل","دستگاه بدنسازی"]]),
hotel:at("hotel","🏨 هتل",7e6,5e5,[[20,"تخت ساده","تخت لوکس"],
[10,"تلویزیون","سینمای خانگی"]]),mall:at("mall","🏬 مرکز خرید",
2e7,13e5,[[50,"قفسه","ویترین"],[10,"صندوق","پله‌برقی"]])},
He=9,ya=12,Le=["ساده","حرفه‌ای"],$t=t=>[Y[t.replace("+","")],t.endsWith(
"+")?1:0],pt=async(t,e)=>(await w(t,"SELECT * FROM g2_assets WHERE id=? AND kind='biz' AND lvl>0",e).all()).results.filter(i=>$t(i.item)[0]),Ue=t=>{let[e,i]=$t(
t.item);return e.hourly*(i+1)*t.lvl},We=t=>Ue(t)*Math.min(ya,(l()-t.t)/3600);async function St(t,e){
let i=0;for(let a of await pt(t,e.id)){let n=Math.floor(We(a));n>0&&await s(t,"UPDATE g2_assets SET t=? WHERE id=? AND kind='biz' AND item=? AND t=?",l(),e.id,a.
item,a.t)&&(i+=n)}return i?`💰 درآمد ${d(i)} واریز شد.`+await $(t,
e.id,i)+`\n\n`:""}async function nt(t,e,i=""){let a=await pt(t,e.id),n=a.map(r=>`• ${$t(r.item)[0].
name} ${Le[$t(r.item)[1]]} ×${r.lvl} — ساعتی ${d(Ue(r))}`).join(`\n`);return ke(`${typeof i=="string"?i:""}🏪 <b>مغازه‌ها</b>\n${n||"هنوز مغازه نداری."}\n\nآمادهٔ برداشت: ${d(a.reduce((r,o)=>r+We(o),0))} (تا ۱۲ ساعت جمع می‌شه)`,[[["💰 برداشت درآمد","bget"]],...Object.entries(Y).map(([r,o])=>[
[o.name,"bview "+r]])])}async function P(t,e,i,a=""){let n=Y[i];if(!n)return nt(
t,e);let r=Object.fromEntries((await pt(t,e.id)).map(E=>[E.item,E.lvl])),o=Object.
fromEntries((await w(t,"SELECT item,n FROM g2_items WHERE id=?",e.id).all()).results.
map(E=>[E.item,E.n])),c=[0,1].map(E=>`${Le[E]} (ساعتی ${d(n.hourly*(E+1))}):\n`+n.devices.map(f=>`  ${f.names[E]}: ${o[f.keys[E]]||0}/${f.count}`).join(`\n`)).join(`\n`),u=(r[i]||0)+(r[i+"+"]||0);return ke(`${a}${n.name} — ${u}/${He}\nمجوز: ${d(n.license)}\n\n${c}`,[[["🛒 خرید تجهیزات","dev "+i]],[["🏗 ساخت ساده",`bbuy ${i} 0`],["🏗 ساخت حرفه‌ای",`bbuy ${i} 1`]],...r[i]?[[["⬆️ ارتقای یکی به حرفه‌ای","bup "+i],["💸 فروش ساده",`bsell ${i} 0`]]]:[],...r[i+"+"]?[[["💸 فروش حرفه‌ای",`bsell ${i} 1`]]]:[],[[
"🏪 مغازه‌ها","biz"]]])}async function Ce(t,e,i,a){let n=[];for(let r of i.
devices){if(!await s(t,"UPDATE g2_items SET n=n-? WHERE id=? AND item=? AND n>=?",
r.count,e,r.keys[a],r.count)){for(let o of n)await s(t,"UPDATE g2_items SET n=n+? WHERE id=? AND item=?",o.count,e,o.keys[a]);return!1}n.push(r)}return n}var Ge=(t,e,i)=>s(
t,"INSERT INTO g2_assets(id,kind,item,t,lvl) VALUES(?,'biz',?,?,1) ON CONFLICT(id,kind,item) DO UPDATE SET lvl=lvl+1",e,i,l()),Pe=(t,e,i)=>s(t,"UPDATE g2_assets SET lvl=lvl-1 WHERE id=? AND kind='biz' AND item=? AND lvl>0",e,i);async function Fe(t,e,i,a){
let n=Y[i],r=Number(a)?1:0;if(!n)return nt(t,e);let o=await St(t,e);if((await pt(
t,e.id)).filter(E=>E.item.replace("+","")===i).reduce((E,f)=>E+f.lvl,0)>=He)return P(
t,e,i,o+`از این مغازه ۹ تا داری.\n\n`);if(e.coins<n.license)return P(t,e,i,o+`${d(n.license)} برای مجوز لازمه.\n\n`);let u=await Ce(t,e.id,n,r);if(!u)return P(t,e,i,o+`تجهیزات کامل نیست؛ از مارکت بخر.\n\n`);if(!await b(t,e.id,n.license)){for(let E of u)await s(t,"UPDATE g2_items SET n=n+? WHERE id=? AND item=?",E.count,e.id,E.keys[r]);return P(t,e,i,o+`موجودی کافی نیست.\n\n`)}return await Ge(t,e.id,r?i+"+":i),P(t,e,i,o+`🎉 مغازه ساخته شد!\n\n`)}async function je(t,e,i){let a=Y[i];if(!a)return nt(t,e);let n=await St(t,e);
return(await pt(t,e.id)).some(r=>r.item===i)?await Ce(t,e.id,a,1)?(await Pe(t,e.
id,i)&&await Ge(t,e.id,i+"+"),await s(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",a.total*.4,e.id),P(t,e,i,n+`⬆️ ارتقا شد؛ ${d(a.total*.4)} بابت وسایل قدیمی گرفتی.\n\n`)):P(t,e,i,n+`تجهیزات حرفه‌ای کامل نیست.\n\n`):P(t,e,i,n+`مغازهٔ ساده نداری.\n\n`)}async function Ye(t,e,i,a){let n=Y[i],r=Number(a)?1:0;if(!n)return nt(t,e);let o=await St(
t,e);if(!await Pe(t,e.id,r?i+"+":i))return P(t,e,i,o+`نداری.\n\n`);let c=Math.floor((n.license+n.total*.8*(r+1))*.6);return await s(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",c,e.id),P(t,e,i,o+`💸 ${d(c)} گرفتی.\n\n`)}async function Ke(t,e){let i=await St(t,e);return nt(t,e,i||`هنوز درآمدی نیست.\n\n`)}var ha={park:1e5,flat:8e5,store:15e5,land:3e6,house:6e6,tower:3e7};async function Xe(t){
await g(t,"SELECT 1 AS x FROM g2_meta WHERE k='noestate'")||await t.DB.batch([t.
DB.prepare("INSERT INTO g2_meta(k,v) VALUES('noestate',1)"),...Object.entries(ha).
map(([e,i])=>t.DB.prepare("UPDATE g2_players SET coins=coins+? WHERE id IN (SELECT id FROM g2_assets WHERE kind='est' AND item=?)").bind(i,e)),t.DB.prepare("DELETE FROM g2_assets WHERE kind='est'")])}var N=(t,e=[])=>({text:t,kb:[...e,...R]}),q={knuckle:["پنجه‌بوکس",8e3,
3,"cold"],knife:["چاقو",15e3,5,"cold"],bat:["چوب بیسبال",25e3,7,"cold"],machete:["قمه",4e4,10,"cold"],axe:["تبر",6e4,14,"cold"],katana:["کاتانا",9e4,20,"cold"],colt:["کلت",12e4,25,"hand"],revolver:["رولور",18e4,
35,"hand"],deagle:["دزرت",25e4,45,"hand"],uzi:["یوزی",3e5,50,"heavy"],shotgun:[
"شاتگان",4e5,60,"heavy"],mp5:["MP5",6e5,80,"heavy"],auto:["کلاش",1e6,120,
"heavy"],m4:["M4",15e5,170,"heavy"],lmg:["تیربار",25e5,250,"heavy"],sniper:[
"اسنایپر",3e6,300,"heavy"],gold:["اسنایپر طلایی",1e7,800,"heavy"],jacket:["کاپشن چرم",1e4,3,"body"],vest1:["جلیقهٔ ساده",5e4,
12,"body"],vest:["جلیقهٔ ضدگلوله",2e5,40,"body"],tactic:["جلیقهٔ تاکتیکی",8e5,100,"body"],armor:["زرهٔ سنگین",4e6,350,"body"],mask:["ماسک سیاه",3e4,5,"head"],helm:["کلاه‌خود",7e4,15,"head"],helm2:[
"کلاه ضدگلوله",3e5,50,"head"],glove:["دستکش",2e4,5,"other"],boot:[
"پوتین",35e3,8,"other"],shield:["سپر پلیس",5e5,70,"other"],radio:["بی‌سیم رمزدار",8e4,0,"util"],card:["کارت جعلی",4e4,0,"util"],
bag:["کیف مخفی",5e4,0,"util"],pick:["قفل‌شکن",6e4,0,"util"],pick1:[
"کلنگ آهنی (۲۵٪ سنگ بیشتر)",2e4,0,"mine"],pick2:["کلنگ فولادی (۵۰٪ بیشتر)",1e5,0,"mine"],drill:["مته برقی (دو برابر)",5e5,
0,"mine"],lamp:["چراغ معدن (طلا بیشتر)",6e4,0,"mine"],wagon:["واگن (معدن ۴ دقیقه)",15e4,0,"mine"],hat:["کلاه ایمنی (ابزار دیرتر خراب)",3e4,0,"mine"],tnt:["دینامیت (یک برداشت ×۳)",15e3,0,"mine"],kit:[
"ابزار تعمیر",3e3,0,"daily"],med:["کیت درمان",2e3,0,"daily"],toolbox:[
"جعبه‌ابزار (دستمزد ۱۰٪ بیشتر)",2e5,0,"daily"]};for(let t of Object.
values(Y))for(let e of t.devices)for(let i of[0,1])q[e.keys[i]]=[e.names[i],e.price*
(i+1),0,"dev"];var Sa=["pick1","pick2","drill","lamp","wagon","hat","toolbox"],M=async(t,e,i)=>!!await g(
t,"SELECT 1 AS x FROM g2_items WHERE id=? AND item=? AND n>0",e,i),lt=async(t,e,i,a=1)=>await s(
t,"UPDATE g2_items SET n=n-? WHERE id=? AND item=? AND n>=?",a,e,i,a)===1,Ve=(t,e,i,a=1)=>s(
t,"INSERT INTO g2_items(id,item,n) VALUES(?,?,?) ON CONFLICT(id,item) DO UPDATE SET n=n+?",e,i,a,a),Wt=async(t,e)=>(await w(t,"SELECT item,n FROM g2_items WHERE id=? AND n>0",e).all()).results,_t=async(t,e)=>(await Wt(t,e)).reduce((i,a)=>i+
(q[a.item]?.[2]||0)*a.n,0),Ut={cold:"🔪 سلاح سرد",hand:"🔫 کمری",
heavy:"💣 سنگین",body:"🦺 زره بدن",head:"⛑ سر و صورت",other:"🧤 متفرقه",util:"🗝 وسایل مخفی",mine:"⛏ ابزار معدن",
daily:"🧰 ابزار و درمان"},Be=t=>t.map(e=>[[Ut[e],"cat "+e]]);async function qe(t,e){
return N(`🕳 <b>زیرزمین ۱۳</b>\n💪 قدرت تو: ${await _t(t,e.id)}\n⚔️ نبرد قدرت: روی پیام حریف ریپلای کن و بنویس «نبرد»`,
[...Be(["cold","hand","heavy","body","head","other","util"]),[["🎒 وسایل من",
"bag"],["💪 قوی‌ترین‌ها","strong"]],[["🕶 مأموریت مخفی",
"secret"],["🤝 بازار بازیکنان","bazaar"]]])}var Ct=()=>N("🛒 <b>مارکت</b>",[...Be(["mine","daily"]),[["👷 استخدام کارگر معدن",
"mhire"]],[["🏪 تجهیزات مغازه‌ها","devs"]],[["🎒 وسایل من",
"bag"]]]);function Gt(){return N("🏪 تجهیزات کدوم مغازه؟",Object.
entries(Y).map(([t,e])=>[[e.name,"dev "+t]]))}async function Pt(t,e,i,a=""){let n=Y[i];
if(!n)return Gt();let r=Object.fromEntries((await Wt(t,e.id)).map(c=>[c.item,c.n])),
o=n.devices.flatMap(c=>[0,1].map(u=>[[`${c.names[u]} | ${d(c.price*(u+1))}`,`buy ${c.keys[u]} ${i}`],[`تا ${c.count} (${r[c.keys[u]]||0})`,`fill ${c.keys[u]} ${i} ${c.count}`]]));return N(`${a}🏪 تجهیزات ${n.name}\nبرای هر مغازه: ${n.devices.map(c=>`${c.count} × ${c.names[0]}`).join(
" + ")}`,[...o,[["🏗 برو به مغازه‌ها","biz"]]])}async function ze(t,e,i){
if(!Ut[i])return Ct();let a=Object.entries(q).filter(([,n])=>n[3]===i).map(([n,r])=>[
[`${r[0]} | ${d(r[1])}${r[2]?" | 💪"+r[2]:""}`,"buy "+n]]);return N(Ut[i],[...a,
["mine","daily"].includes(i)?[["🛒 مارکت","market"]]:[["🕳 زیرزمین",
"shop"]]])}async function Ft(t,e,i,a,n=1){let r=q[i];if(!r)return N("چنین جنسی نیست.");let o=Y[a]?c=>Pt(t,e,a,c+`\n\n`):c=>N(c,[[["↩️ برگشت","cat "+r[3]],["🎒 وسایل من","bag"]]]);
return Sa.includes(i)&&await M(t,e.id,i)?o("این ابزار رو داری."):n<
1?o("به‌اندازه داری."):await b(t,e.id,r[1]*n)?(await Ve(t,e.id,i,n),
o(`✅ ${n>1?n+" × ":""}${r[0]} خریدی.`)):o(`${d(r[1]*n)} لازمه.`)}async function Je(t,e,i,a,n){
let r=await g(t,"SELECT n FROM g2_items WHERE id=? AND item=?",e.id,i);return Ft(
t,e,i,a,Math.min(100,Number(n))-(r?r.n:0))}async function Ze(t,e){let i=await Wt(
t,e.id),a=[];return i.some(n=>n.item==="med")&&a.push([["💊 استفاده از کیت درمان",
"use med"]]),i.some(n=>n.item==="kit")&&a.push([["🔧 تعمیر ابزار معدن",
"use kit"]]),N(`🎒 وسایل تو:\n${i.map(n=>`• ${q[n.item]?.[0]||n.item} ×${n.n}`).join(`\n`)||"خالیه."}\n\n💪 قدرت: ${await _t(t,e.id)}\nفروش به بازیکنان: فروش چاقو 12 هزار`,a)}async function Qe(t,e,i){
return i!=="med"&&i!=="kit"?N("قابل استفاده نیست."):await lt(t,e.
id,i)?(await s(t,i==="med"?"UPDATE g2_players SET health=MIN(100,health+50) WHERE id=?":"UPDATE g2_players SET tools=10 WHERE id=?",e.id),N("✅ استفاده شد.")):
N("نداری.")}async function ve(t,e){return e.health>=100?N("سالمی."):await b(
t,e.id,3e3)?(await s(t,"UPDATE g2_players SET health=100 WHERE id=?",e.id),N("🏥 سلامتی کامل شد.")):N(`${d(3e3)} لازمه.`)}async function ti(t){
let{results:e}=await w(t,"SELECT i.id,p.name,i.item,i.n FROM g2_items i JOIN g2_players p ON p.id=i.id WHERE p.banned=0 AND i.n>0").all(),i={};for(let n of e)i[n.
id]=i[n.id]||{name:n.name,v:0},i[n.id].v+=(q[n.item]?.[2]||0)*n.n;let a=Object.values(
i).filter(n=>n.v).sort((n,r)=>r.v-n.v).slice(0,10);return N(`💪 <b>قوی‌ترین‌ها</b>\n`+(a.map((n,r)=>`${r+1}. ${p(n.name)} — ${n.v}`).join(`\n`)||"—"))}async function ei(t,e,i){let a=i&&i!==e.id&&await g(t,"SELECT id,name FROM g2_players WHERE id=? AND banned=0",i);if(!a)return N("روی پیام یک بازیکنِ ثبت‌نام‌کرده ریپلای کن: نبرد");let n=await V(t,e.id,
"duel",300);if(n)return N(`نبرد بعدی ${I(n)} دیگه.`);let r=await _t(
t,e.id),o=await _t(t,a.id),c=r+o?Math.min(.8,Math.max(.2,r/(r+o))):.5,u=Math.random()<
c?e:a;return await s(t,"UPDATE g2_players SET fame=fame+1 WHERE id=?",u.id),await H(
t,u.id,4),N(`⚔️ ${p(e.name)} (💪${r}) در برابر ${p(a.name)} (💪${o})\n🏆 ${p(u.name)} برد و ${d(2e3)} گرفت.`+await $(t,u.id,2e3))}async function ii(t,e,i,a){
let n=Object.keys(q).find(r=>q[r][0].replace(/\u200c/g," ")===i);return!n||a<1?N(
"اسم جنس یا قیمت درست نیست."):await lt(t,e.id,n)?(await s(t,
"INSERT INTO g2_offers(seller,item,price) VALUES(?,?,?)",e.id,n,a),N("📢 آگهی ثبت شد.",[[["🤝 بازار بازیکنان","bazaar"]]])):N("این جنس رو نداری.")}async function ai(t,e){let{results:i}=await w(t,"SELECT * FROM g2_offers ORDER BY oid DESC LIMIT 10").all(),a=i.map(n=>[[`${q[n.item][0]} | ${d(n.price)}${n.
seller===e.id?" (لغو)":""}`,"deal "+n.oid]]);return N(i.length?"🤝 آگهی‌ها:":
"آگهی‌ای نیست.",a)}async function ni(t,e,i){let a=await g(t,"SELECT * FROM g2_offers WHERE oid=?",Number(i));if(!a)return N("این آگهی دیگه نیست.");
let n=a.seller===e.id;return!n&&!await b(t,e.id,a.price)?N("موجودی کافی نیست."):
await s(t,"DELETE FROM g2_offers WHERE oid=?",a.oid)?(await Ve(t,e.id,a.item),n?
N("آگهی لغو شد."):(await s(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",a.price-Math.ceil(a.price/20),a.seller),N("✅ خریدی."))):(n||await s(
t,"UPDATE g2_players SET coins=coins+? WHERE id=?",a.price,e.id),N("فروخته شد."))}
async function ri(t,e){let i=await V(t,e.id,"secret",600);if(i)return N(`مأموریت بعدی ${I(i)} دیگه.`);if(Math.random()<.3)return N("🕶 مأموریت لو رفت.");
let a=(5+Math.floor(Math.random()*6))*1e3;return await H(t,e.id,8),N(`🕶 بسته تحویل داده شد: ${d(a)}.`+await $(t,e.id,a))}var F=(t,e=[])=>({text:t,kb:[...e,...R]}),wt={food:["🍔 فست‌فود",3e3],
bike:["🛵 پیک موتوری",3500],taxi:["🚕 تاکسی",4e3],build:["🏗 ساختمان",5e3],mech:["🔧 مکانیک",6e3],chef:["👨‍🍳 آشپز",7e3],
truck:["🚚 کامیون",8e3]},Da=600,Ia=()=>Object.entries(wt).map(([t,e])=>[
[`${e[0]} | ${d(e[1])}`,"job "+t]]);async function oi(t,e){if(!e.job||e.job_end>
l()||!await s(t,"UPDATE g2_players SET job=NULL WHERE id=? AND job=?",e.id,e.job))
return"";let[i,a]=wt[e.job];await H(t,e.id,Math.round(a/500));let n=await M(t,e.
id,"toolbox")?Math.round(a*1.1):a;return await dt(t,e.id,"qj",1),e.job=null,`💵 دستمزد ${i}: ${d(n)}`+await $(t,e.id,n)+`\n\n`}async function Kt(t,e){let i=await oi(t,e);return e.job?F(`${wt[e.job][0]}: ${I(
e.job_end-l())} دیگه. بعدش دوباره «شغل» بفرست.`,[[["🔄 بررسی","jobs"]]]):F(i+"💼 یه کار انتخاب کن (۱۰ دقیقه):",
Ia())}async function si(t,e,i){if(!wt[i])return F("شغل نامعتبر.");let a=await oi(
t,e),n=await s(t,"UPDATE g2_players SET job=?, job_end=? WHERE id=? AND job IS NULL",i,l()+Da,e.id);return F(a+(n?`${wt[i][0]} شروع شد؛ ۱۰ دقیقه دیگه «شغل» بفرست.`:"الان سر کاری."))}var ci=Kt,rt={stone:["🪨 سنگ",1,50],coal:[
"⚫ زغال",2,28],iron:["⛓ آهن",4,15],gold:["🥇 طلا",10,6],diamond:[
"💎 الماس",30,1]};function jt(t){if(t){let i=jt(),a=jt();return rt[i][1]>=
rt[a][1]?i:a}let e=Math.random()*100;for(let[i,a]of Object.entries(rt))if((e-=a[2])<
0)return i;return"stone"}var Ei=t=>3e4*2**(t-1),Yt=t=>t*150;async function Dt(t,e){
let i="";if(e.mine_end&&e.mine_end<=l()){if(await s(t,"UPDATE g2_players SET mine_end=0 WHERE id=? AND mine_end=?",e.id,e.mine_end)){let c=1;await M(t,e.id,"drill")?c=2:await M(t,e.id,"pick2")?c=1.5:await M(t,e.id,"pick1")&&(c=1.25),await lt(
t,e.id,"tnt")&&(c*=3);let u=await M(t,e.id,"lamp"),E=Math.round(e.workers*4*c),f=Math.
min(E,200),m={};for(let T=0;T<f;T++){let A=jt(u);m[A]=(m[A]||0)+1}for(let T of Object.
keys(m))m[T]=Math.round(m[T]*E/f),await s(t,`UPDATE g2_players SET ${T}=${T}+? WHERE id=?`,m[T],e.id),e[T]+=m[T];await H(t,e.id,3),await dt(t,e.id,"qm",1),i="📥 "+Object.entries(m).map(([T,A])=>`${rt[T][0]} ×${A}`).join("، ")+`\n`}e.mine_end=0}let a=await M(t,e.id,"wagon")?240:300;!e.mine_end&&e.tools>0&&await s(
t,"UPDATE g2_players SET mine_end=?, tools=tools-1 WHERE id=? AND mine_end=0 AND tools>0",l()+a,e.id)&&(e.mine_end=l()+a,e.tools-=1,await M(t,e.id,"hat")&&Math.
random()<.5&&(await s(t,"UPDATE g2_players SET tools=tools+1 WHERE id=?",e.id),e.
tools+=1),i+=`⛏ کارگرها رفتن معدن.\n`);let n=Object.entries(rt).map(([c,u])=>`${u[0]}: ${e[c]}`).join(" | "),r=e.mine_end>
l()?I(e.mine_end-l())+" مانده":"ابزار خرابه",o=Yt(Object.entries(
rt).reduce((c,[u,E])=>c+e[u]*E[1],e.ore_rem));return F(`${i}\n⛏ <b>معدن</b>\nکارگر: ${e.workers} | دوام ابزار: ${e.tools}\nوضعیت: ${r}\n${n}\nارزش انبار: ${d(o)}`,[[["🔄 معدن","mine"],["💰 فروش","msell"]],
[[`🧰 ابزار نو (${d(2e3)})`,"mtools"],[`👷 کارگر (${d(Ei(e.workers))})`,"mhire"]],[["🛒 ابزار معدن","cat mine"]]])}var di=Dt,ui=Dt;async function li(t,e){
let i=e.ore_rem+Object.entries(rt).reduce((n,[r,o])=>n+e[r]*o[1],0);return i<1?F(
"چیزی برای فروش نداری."):await s(t,`UPDATE g2_players SET stone=0,coal=0,iron=0,gold=0,diamond=0,ore_rem=0\n    WHERE id=? AND stone=? AND coal=? AND iron=? AND gold=? AND diamond=? AND ore_rem=?`,e.id,e.stone,e.coal,e.iron,e.gold,e.diamond,e.ore_rem)?F(`💰 ${d(Yt(i))} فروختی.`+await $(t,e.id,Yt(i)),[[["⛏ معدن","mine"]]]):F("دوباره امتحان کن.")}async function fi(t,e){return e.tools>=10?F("ابزارت نوئه."):
await b(t,e.id,2e3)?(await s(t,"UPDATE g2_players SET tools=10 WHERE id=?",e.id),
F("🧰 ابزار نو شد.",[[["⛏ معدن","mine"]]])):F(`${d(2e3)} لازمه.`)}
async function mi(t,e){let i=Ei(e.workers),a=await s(t,"UPDATE g2_players SET coins=coins-?, workers=workers+1 WHERE id=? AND workers=? AND coins>=?",i,e.id,e.workers,
i);return F(a?"👷 کارگر جدید استخدام شد.":`${d(i)} لازمه.`,
[[["⛏ معدن","mine"]]])}var Vt={};ge(Vt,{bail:()=>ka,crimes:()=>Oa,doCrime:()=>Ma,fakeId:()=>Ha,jail:()=>Xt,
record:()=>j});var x=(t,e=[])=>({text:t,kb:[...e,...R]}),j=async(t,e)=>(await s(t,"INSERT OR IGNORE INTO g2_crime(id) VALUES(?)",e),g(t,"SELECT * FROM g2_crime WHERE id=?",e)),
Ti={pick:["👛 جیب‌بری",.75,3e3,3],shop:["🏪 سرقت مغازه",.6,
7e3,8],car:["🚗 سرقت ماشین",.5,15e3,15],gem:["💍 جواهرفروشی",
.4,3e4,25]};async function Oa(t,e){if(e.side!=="crime")return x("این بخش مخصوص خلافکارهاست. اول «جبهه خلافکار» رو انتخاب کن.");
let i=await j(t,e.id);if(i.jail_end>l())return Xt(t,e);let a=Object.entries(Ti).
map(([n,r])=>[[`${r[0]} | ${d(r[2])}`,"do "+n]]);return x(`🦹 عملیات خلاف\nستاره تعقیب: ${"⭐".repeat(i.stars)||"نداری"}`,a)}async function Ma(t,e,i){
let a=Ti[i];if(!a||e.side!=="crime")return x("این عملیات برات باز نیست.");
if(e.health<20)return x("سلامتی‌ات کمه.",[[["🏥 بیمارستان",
"heal"]]]);let n=await j(t,e.id);if(n.jail_end>l())return Xt(t,e);if(n.cool>l())
return x(`${I(n.cool-l())} دیگه صبر کن.`);if(!await s(t,"UPDATE g2_crime SET cool=? WHERE id=? AND cool=?",l()+a[3]*60,e.id,n.cool))return x("دوباره امتحان کن.");let r=a[1]+(await M(t,e.id,"pick")?.1:0),o=await M(t,e.id,"mask")&&
Math.random()<.3;if(Math.random()<r){let c=a[2];return o||await s(t,"UPDATE g2_crime SET stars=MIN(5,stars+1) WHERE id=?",e.id),await H(t,e.id,a[3]),x(`✅ موفق شدی: ${d(c)}.${o?`\n🎭 کسی نشناختت.`:`\n⭐ یک ستاره تعقیب گرفتی.`}`+await $(t,e.id,c),[[["🦹 عملیات",
"crime"]]])}return await s(t,"UPDATE g2_players SET health=MAX(0,health-?) WHERE id=?",await M(t,e.id,"bag")?7:15,e.id),await s(t,"UPDATE g2_crime SET stars=MIN(5,stars+1) WHERE id=?",e.id),x("❌ شکست خوردی؛ سلامتی کم شد و یک ستاره گرفتی.",
[[["🦹 عملیات","crime"]]])}async function Xt(t,e){let i=await j(t,e.id);
return i.jail_end<=l()?x("آزادی! 🕊"):x(`⛓ توی زندانی؛ ${I(i.
jail_end-l())} مونده.\nوثیقه: ${d(i.bail)}`,[[["💸 وثیقه","bail"],["🪪 کارت جعلی",
"fakeid"]],[["🔄 بررسی","jail"]]])}async function ka(t,e){let i=await j(t,
e.id);return i.jail_end<=l()?x("زندان نیستی."):await b(t,e.id,i.bail)?
(await s(t,"UPDATE g2_crime SET jail_end=0 WHERE id=?",e.id),x("🕊 با وثیقه آزاد شدی.")):x(`${d(i.bail)} لازمه.`)}async function Ha(t,e){return(await j(
t,e.id)).jail_end<=l()?x("زندان نیستی."):await lt(t,e.id,"card")?(await s(
t,"UPDATE g2_crime SET jail_end=0 WHERE id=?",e.id),x("🕊 با کارت جعلی فرار کردی.")):x("کارت جعلی نداری.")}var Bt={};ge(Bt,{arrest:()=>Ca,assist:()=>Ga,bounty:()=>Wa,escape:()=>Pa,finish:()=>Fa,
patrol:()=>Ua,station:()=>La});var S=(t,e=[])=>({text:t,kb:[...e,...R]});async function La(t,e){let{results:i}=await w(
t,`SELECT c.id,c.stars,c.bounty,c.jail_end,p.name FROM g2_crime c\n    JOIN g2_players p ON p.id=c.id WHERE (c.stars>0 OR c.bounty>0) AND c.jail_end<? AND p.side='crime' AND p.banned=0\n    ORDER BY c.stars DESC, c.bounty DESC LIMIT 8`,l()).all(),a=i.map(r=>`• ${p(
r.name)} ${"⭐".repeat(r.stars)} | بونتی ${d(r.bounty)}`).join(`\n`),n=e.side==="police"?i.map(r=>[[`🚔 دستگیری ${r.name}`,"arrest "+r.id]]):
[];return e.side==="police"&&n.push([["🚓 گشت","patrol"]]),S(`🏢 <b>اداره پلیس</b> — تحت تعقیب:\n${a||"فعلاً کسی نیست."}\n\nبرای بونتی روی پیام طرف ریپلای کن: بونتی 10 هزار`,
n)}async function Ua(t,e){if(e.side!=="police")return S("فقط پلیس‌ها.");
let i=await j(t,e.id);if(i.cool>l())return S(`گشت بعدی ${I(i.cool-l())} دیگه.`);if(!await s(t,"UPDATE g2_crime SET cool=? WHERE id=? AND cool=?",l()+240,
e.id,i.cool))return S("دوباره امتحان کن.");let a=(2+Math.floor(Math.
random()*4))*1e3;return await H(t,e.id,4),S(`🚓 گشت تموم شد: ${d(a)}.`+
await $(t,e.id,a),[[["🚓 گشت دوباره","patrol"]]])}async function Wa(t,e,i,a){
if(i<1)return S("مبلغ نامعتبر.");let n=a&&a!==e.id&&await g(t,"SELECT id,name,side FROM g2_players WHERE id=?",a);return!n||n.side!=="crime"?S("روی پیام یک خلافکار ریپلای کن: بونتی 10 هزار"):await b(t,
e.id,i)?(await j(t,n.id),await s(t,"UPDATE g2_crime SET bounty=bounty+? WHERE id=?",i,n.id),S(`🎯 ${d(i)} بونتی روی ${p(n.name)} گذاشته شد.`)):
S("موجودی کافی نیست.")}async function Ca(t,e,i){let a=Number(i);if(e.
side!=="police")return S("فقط پلیس‌ها.");let n=await g(t,"SELECT id,name,xp FROM g2_players WHERE id=? AND side=?",a,"crime"),r=n&&await j(t,a);return!r||
!r.stars&&!r.bounty||r.jail_end>l()?S("این شخص الان قابل دستگیری نیست."):
r.cop&&r.since>l()-600?S("همین الان پلیس دیگه‌ای دنبالشه."):
await s(t,"UPDATE g2_crime SET cop=?, helper=0, since=? WHERE id=? AND since=?",
e.id,l(),a,r.since)?{...S(`🚔 تعقیب ${p(n.name)} شروع شد. ۶۰ ثانیه دیگه «تکمیل» رو بزن.`,[[["✅ تکمیل دستگیری","finish "+a]]]),notify:[
{to:a,text:`🚨 ${p(n.name)}، پلیس دنبالته! تا ۶۰ ثانیه می‌تونی فرار کنی.`,
kb:[[["🏃 فرار","escape"]]]},{to:0,text:"👮 دستگیری تیمی: همکارها کمک کنید!",kb:[[["🤝 همکاری","assist "+a]]],any:!0}]}:S("دوباره امتحان کن.")}
async function Ga(t,e,i){if(e.side!=="police")return S("فقط پلیس‌ها.");
let a=await s(t,"UPDATE g2_crime SET helper=? WHERE id=? AND helper=0 AND cop>0 AND cop<>? AND since>?",e.id,Number(i),e.id,l()-600);return S(a?"🤝 به تیم دستگیری پیوستی.":"همکاری ممکن نیست.")}async function Pa(t,e){let i=await j(
t,e.id);return!i.cop||i.since<l()-60?S("دیر شد یا تعقیبی نیست."):
await B(t,e.id,"esc"+i.since)?S("یک بار تلاش کردی."):(await gt(t,e.
id,"esc"+i.since,1,1),Math.random()<.35?(await s(t,"UPDATE g2_crime SET cop=0 WHERE id=?",e.id),S("🏃 فرار کردی!")):S("🚧 راه فرار بسته بود."))}
async function Fa(t,e,i){let a=Number(i),n=await j(t,a);if(n.cop!==e.id||n.since<
l()-600)return S("این پرونده دیگه باز نیست (شاید فرار کرده).");
let r=n.since+60-l();if(r>0)return S(`${r} ثانیه صبر کن.`,[[["✅ تکمیل دستگیری","finish "+a]]]);let o=await g(t,"SELECT name,xp FROM g2_players WHERE id=?",a),c=.6+(X(e.xp)-X(o.xp))*.04+(n.helper?.15:0)+(await M(t,e.id,"radio")?.1:0);if(!await s(t,"UPDATE g2_crime SET cop=0 WHERE id=? AND cop=? AND since=?",a,e.id,n.since))return S("بسته شد.");if(Math.random()>Math.min(.9,Math.
max(.25,c)))return S("💨 از دستت در رفت.");let u=Math.max(1,n.stars);
await s(t,"UPDATE g2_crime SET stars=0, bounty=0, jail_end=?, bail=? WHERE id=?",
l()+u*600,u*5e3,a);let E=u*8e3+Math.floor((X(e.xp)+X(o.xp))/4)*1e3;await B(t,e.id,
"got"+a)&&(E=0),await gt(t,e.id,"got"+a,1,9);let f=E+n.bounty,m=n.helper?Math.floor(
f/3):0;return m&&await $(t,n.helper,m),await H(t,e.id,u*5),await s(t,"UPDATE g2_players SET fame=fame+? WHERE id=?",u,e.id),S(`🎉 ${p(o.name)} دستگیر شد!\nجایزه: ${d(f-m)}${m?` (سهم همکار ${d(m)})`:""}`+await $(t,e.id,f-m))}var L=(t,e=[])=>({text:t,kb:[...e,...R]}),v=async(t,e,i,a)=>(await s(t,"INSERT OR REPLACE INTO g2_wait(chat,id,kind,t) VALUES(?,?,?,?)",t.CHAT,e.id,i,l()),L(`${a}\n💬 مبلغ رو پیام بده (مثلاً 5000 یا 2 هزار). توی گروه همین‌جا بفرست.`)),
ja=t=>{let e=t-1,i=[e&3,e>>2&3,e>>4&3],a=new Set(i).size;return a===1?i[0]===3?15:
5:a===2?i.filter(n=>n===3).length===2?1.5:.5:0},ot=(t,e)=>i=>t.includes(i)?e:0,gi=t=>t===
6?4:t===5?1.5:0,ft={slot:["اسلات","🎰",{x:["شانس",ja]}],dart:["دارت",
"🎯",{c:["وسط ×۵.۵",ot([6],5.5)],r:["قرمز ×۲.۷",ot([2,4],2.7)],w:["سفید ×۲.۷",ot([3,5],2.7)]}],basket:["بسکتبال","🏀",{i:["داخل ×۲.۲۵",ot([4,5],2.25)],o:["بیرون ×۱.۵",ot([1,2,3],1.5)]}],foot:["فوتبال",
"⚽",{i:["داخل ×۱.۵",ot([3,4,5],1.5)],o:["بیرون ×۲.۲۵",ot([1,2],
2.25)]}],dice:["تاس","🎲",{e:["زوج ×۱.۹",ot([2,4,6],1.9)],o:["فرد ×۱.۹",ot([1,3,5],1.9)]}],bowl:["بولینگ","🎳",
{x:["شانس",gi]}]},Ot=()=>L(`🎰 <b>کازینو</b>\nیک بازی رو انتخاب کن.\n\n🎰 سه تا ۷ ×۱۵ | سه تای دیگه ×۵ | دو تا ۷ ×۱.۵ | جفت دیگه ×۰.۵\n🎲 تاس: زوج یا فرد ×۱.۹ (مثلاً «تاس زوج 500»)\n🎳 بولینگ: بهترین ×۴ | دومی ×۱.۵`,
[[["🎰 اسلات","cg slot"],["🎯 دارت","cg dart"]],[["🏀 بسکتبال",
"cg basket"],["⚽ فوتبال","cg foot"]],[["🎲 تاس","cg dice"],["🎳 بولینگ","cg bowl"]],[["🔫 رولت روسی","newrr"]]]);function pi(t,e,i){if(!Object.
hasOwn(ft,i))return Ot();let[a,n,r]=ft[i];return r.x?v(t,e,`c ${i} x`,`${n} ${a}`):
L(`${n} <b>${a}</b>: پیش‌بینی‌ات؟`,[Object.entries(r).map(([o,c])=>[
c[0],`cw ${i} ${o}`])])}var wi=(t,e,i,a)=>ft[i]?.[2][a]?v(t,e,`c ${i} ${a}`,`${ft[i][1]} ${ft[i][2][a][0]}`):Ot();async function qt(t,e,i,a,n,r){if(n<1||!ft[i]?.[2][a])return L("مبلغ یا انتخاب نامعتبره.");if(!await b(t,e.id,n))return L(`موجودی کافی نیست (${d(
e.coins)} داری).`);let[,o,c]=ft[i],u=await C(t,"sendDice",{chat_id:t.CHAT,emoji:o,
reply_parameters:{message_id:r,allow_sending_without_reply:!0}});if(!u.ok||!u.result?.
dice)return await s(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",n,e.id),L(
"ارسال نشد؛ پولت برگشت.");let E=c[a][1](u.result.dice.value),f=Math.
floor(n*E);return f&&await s(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",
f,e.id),L(f>=n?`🎉 بردی: ${d(f)} (×${E})`:f?`↩️ ${d(f)} برگشت (×${E})`:`😅 باختی: ${d(n)}`,[[["🔁 دوباره",`cw ${i} ${a}`],["🎰 کازینو",
"games"]]])}var It=5e5,xt=6e4,Ya=.03;var MN=[[1e5,12e3,.03],[5e5,6e4,.03],[25e5,3e5,.035],[1e7,12e5,.04]],mnType=async(t,id)=>MN[(await g(t,"SELECT m FROM g2_mtype WHERE id=?",id))?.m??1];
async function st(t,e){let i=await g(t,"SELECT * FROM g2_miner WHERE id=? AND done=0",e.id);if(!i)return L("💻 <b>ماینر</b> (یک‌بار مصرف)\n"+MN.map(m=>`${d(m[0])}: هر ۵ ثانیه ${d(m[1])} | خطر ${m[2]*100}٪`).join("\n")+"\nبعدش ۶ ساعت داغه.",MN.map((m,n)=>[[`🔌 ${d(m[0])}`,"mnstart "+n]]));
let c=await mnType(t,e.id),a=Math.floor((l()-i.t)/5);return a>=i.raid?(await s(t,"UPDATE g2_miner SET done=1 WHERE id=?",e.id),L("🚨 پلیس ریخت! ماینر و پولش رفت.")):L(`💻 ماینر روشنه\nجمع شده: <b>${d(a*c[1])}</b>`,[[["🔄 بروزرسانی","miner"],["💰 برداشت","mnget"]]])}
async function Ri(t,e,k){let c=MN[Number(k)];if(!c||await g(t,"SELECT 1 AS x FROM g2_miner WHERE id=? AND done=0",e.id))return st(t,e);if(e.coins<c[0])return L(`${d(c[0])} لازمه.`);let i=await V(t,e.id,"miner",6*3600);if(i)return L(`دستگاه داغه؛ ${I(i)} دیگه.`);if(!await b(t,e.id,c[0]))return L("موجودی کافی نیست.");let a=1+Math.floor(Math.log(1-Math.random())/Math.log(1-c[2]));await s(t,"INSERT OR REPLACE INTO g2_mtype(id,m) VALUES(?,?)",e.id,Number(k));await s(t,"INSERT OR REPLACE INTO g2_miner(id,t,raid,done) VALUES(?,?,?,0)",e.id,l(),a);return st(t,e)}
async function bi(t,e){let i=await g(t,"SELECT * FROM g2_miner WHERE id=? AND done=0",e.id);if(!i)return st(t,e);let c=await mnType(t,e.id),a=Math.floor((l()-i.t)/5);return a>=i.raid||!await s(t,"UPDATE g2_miner SET done=1 WHERE id=? AND done=0",e.id)?st(t,e):L(`💰 ${d(a*c[1])} برداشت شد. ماینر سوخت.`+await $(t,e.id,a*c[1]))}var U=(t,e=[])=>({text:t,kb:[...e,...R]}),ct={pride:["پراید",2e5,30],p206:[
"پژو ۲۰۶",5e5,38],samand:["سمند",12e5,44],bmw:["BMW",8e6,60],benz:["بنز",2e7,66],porsche:["پورشه",6e7,76],lambo:["لامبورگینی",2e8,88],
bugatti:["بوگاتی",5e8,100]},Mt=t=>ct[t][1],Ni={eng:"موتور",turbo:"توربو",tire:"لاستیک",brake:"ترمز",nitro:"نیترو"},Rt=(t,e)=>g(t,"SELECT * FROM g2_cars WHERE id=?",e);async function zt(t,e){let i=await Rt(t,e.id);if(!i)return U("🅿️ پارکینگت خالیه. یک ماشین بخر:",Object.entries(ct).map(([n,r])=>[[`${r[0]} | ${d(r[1])}`,
"cbuy "+n]]));let a=Object.entries(Ni).map(([n,r])=>[`${r} ${i[n]}/3`,"cup "+n]);
return U(`🚗 ${ct[i.model][0]}\nسلامت: ${i.hp}٪\nارتقا: ${d(Mt(i.model)/10)} برای هر سطح\nمسابقه: استریت ← مسابقات`,[a.slice(0,3),a.slice(3),[["🔧 تعمیر","cfix"],["💸 فروش","csell"]]])}async function Ai(t,e,i){let a=ct[i];
return!a||await Rt(t,e.id)?U("الان ماشین داری یا مدل نامعتبره (اول بفروش)."):
await b(t,e.id,a[1])?(await s(t,"INSERT INTO g2_cars(id,model) VALUES(?,?)",e.id,
i),U(`🎉 ${a[0]} خریدی!`,[[["🚗 پارکینگ","garage"]]])):U(`${d(a[1])} لازمه.`)}async function yi(t,e,i){let a=await Rt(t,e.id);return!a||!Object.
hasOwn(Ni,i)||a[i]>=3?U("ارتقا ممکن نیست."):await b(t,e.id,Math.ceil(
Mt(a.model)/10))?(await s(t,`UPDATE g2_cars SET ${i}=MIN(3,${i}+1) WHERE id=?`,e.
id),zt(t,e)):U("موجودی کافی نیست.")}async function hi(t,e){let i=await Rt(
t,e.id);if(!i||i.hp>=100)return U("نیازی به تعمیر نیست.");let a=Math.
max(1,Math.ceil((100-i.hp)*Mt(i.model)/4e3));return await b(t,e.id,a)?(await s(t,
"UPDATE g2_cars SET hp=100 WHERE id=?",e.id),U(`🔧 تعمیر شد (${d(a)}).`)):
U(`${d(a)} لازمه.`)}async function $i(t,e,i){let a=await Rt(t,e.id);if(!a)return U(
"ماشین نداری.");let n=Math.floor(Mt(a.model)*.6*(a.hp/100));return i!==
"yes"?U(`${ct[a.model][0]} رو به ${d(n)} می‌فروشی؟`,[[["✅ بله",
"csell yes"]]]):await s(t,"DELETE FROM g2_cars WHERE id=?",e.id)?(await s(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",n,e.id),U(`💸 ${d(n)} گرفتی.`)):
U("فروخته شده.")}var Et=2e3,z=(t,e,i)=>s(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",Math.
floor(i),e),Jt=t=>({toast:t}),Ht=t=>Math.floor(Math.random()*t),et=(t,e)=>t.players.
find(i=>i.id===e),Va={race:"🚗 مسابقهٔ ماشین",box:"🥊 بوکس",
rr:"🔫 رولت روسی",maf:"🕵️ شب مافیا"},bt={race:[2,10],box:[
2,2],rr:[2,7],maf:[7,23]},Oi=t=>t.map((e,i)=>`${i+1}. ${p(e.name)}${e.pick?" ✅":
""}`).join(`\n`);async function Zt(t,e,i){let a=[[["✋ شرکت",`g ${e.id} join`],["▶️ شروع",
`g ${e.id} start`]],[["❌ لغو",`g ${e.id} cancel`]]];if(e.type==="race"||e.type===
"box")for(let n of i.players)a.push([[`🎲 شرط روی ${n.name}`,`g ${e.id} bet ${n.id}`]]);return{text:`${Va[e.type]}\n${i.fee?"ورودی: "+d(i.fee):"ورود رایگان"} | ${bt[e.type][0]} تا ${bt[e.
type][1]} نفر\n\n${Oi(i.players)}${i.bets.length?`\n\n🎲 شرط‌ها: ${i.bets.length} × ${d(Et)}`:""}`,kb:a,owner:0,shared:!0}}async function At(t,e,i,a){
if(!(t.CHAT<0))return{text:"این بازی فقط توی گروه اجرا می‌شه.",
kb:[]};if(await g(t,"SELECT 1 AS x FROM g2_games WHERE chat=? AND type=? AND done=0",t.CHAT,i))return{text:"یک بازی از همین نوع توی گروه بازه.",
kb:[]};if(i==="race"&&!await Mi(t,e.id))return{text:"اول یک ماشین سالم از پارکینگ تهیه کن.",kb:[[["🚗 پارکینگ","garage"]]]};if(a&&!await b(t,e.id,
a))return{text:"موجودی کافی نیست.",kb:[]};let n={fee:a,players:[{id:e.
id,name:e.name}],bets:[],on:!1},r=await w(t,"INSERT INTO g2_games(chat,type,data,t,owner) VALUES(?,?,?,?,?) RETURNING id,type",t.CHAT,i,JSON.stringify(n),l(),e.
id).first();return Zt(t,r,n)}var Mi=async(t,e)=>g(t,"SELECT * FROM g2_cars WHERE id=? AND hp>=20",e);async function ki(t,e,i,a,n){for(let r=0;r<4;r++){let o=await g(
t,"SELECT * FROM g2_games WHERE id=? AND done=0",Number(i));if(!o)return Jt("این بازی تموم شده.");let c=JSON.parse(o.data),u=[],E=await Ba(t,e,o,c,a,
n,u);if(E.stop)return E.stop;if(await s(t,"UPDATE g2_games SET data=?, ver=ver+1, t=?, done=? WHERE id=? AND ver=? AND done=0",JSON.stringify(c),l(),E.done?1:0,
o.id,o.ver)){for(let m of u)await m();return E.out}E.undo&&await E.undo()}return Jt(
"دوباره بزن.")}async function Ba(t,e,i,a,n,r,o){let c=E=>({stop:Jt(E)}),
u=et(a,e.id);if(!a.on){if(n==="join")return u?c("قبلاً وارد شدی."):a.
players.length>=bt[i.type][1]?c("ظرفیت پره."):a.bets.some(E=>E.id===e.id)?
c("تماشاگرِ شرط‌بسته نمی‌تونه بازی کنه."):i.type===
"race"&&!await Mi(t,e.id)?c("ماشین سالم نداری."):a.fee&&!await b(t,
e.id,a.fee)?c("موجودی کافی نیست."):(a.players.push({id:e.id,name:e.
name}),{out:await Zt(t,i,a),undo:()=>z(t,e.id,a.fee)});if(n==="bet")return u?c("بازیکن‌ها نمی‌تونن شرط ببندن."):a.bets.some(E=>E.id===
e.id)?c("یک شرط بستی."):et(a,Number(r))?await b(t,e.id,Et)?(a.bets.push(
{id:e.id,on:Number(r)}),{out:await Zt(t,i,a),undo:()=>z(t,e.id,Et)}):c(`${d(Et)} لازمه.`):c("نامعتبر.");if(n==="cancel"){if(i.owner!==e.id)return c(
"فقط سازنده.");for(let E of a.players)o.push(()=>z(t,E.id,a.fee));for(let E of a.
bets)o.push(()=>z(t,E.id,Et));return{done:!0,out:{text:"بازی لغو شد و پول‌ها برگشت.",kb:[],shared:!0}}}return n!=="start"?c("بازی هنوز شروع نشده."):
i.owner!==e.id?c("فقط سازنده می‌تونه شروع کنه."):a.players.
length<bt[i.type][0]?c(`حداقل ${bt[i.type][0]} نفر.`):(a.on=!0,a.ts=l(),
{out:Za[i.type](i,a)})}return!u&&n!=="next"?c("توی این بازی نیستی."):
Qa[i.type](t,e,i,a,u,n,r,o,c)}function ee(t,e,i,a){let n=e.bets.filter(r=>r.on===
i);for(let r of n.length?n:e.bets)a.push(()=>z(t,r.id,n.length?e.bets.length*Et/
n.length:Et))}function Qt(t,e,i){for(let a of e.players)i.push(()=>z(t,a.id,e.fee));
ee(t,e,0,i)}var Hi=[["🛣 اتوبان",["eng","turbo"]],["🌀 پیچ‌ها",
["brake","tire"]],["🏁 خط آخر",["nitro"]]],ie=(t,e,i="")=>({text:`${i}<b>مرحلهٔ ${e.stage+1}: ${Hi[e.stage][0]}</b>\nانتخاب کن (مخفیه):\n${Oi(e.players)}`,kb:[[["🔥 گاز کامل",`g ${t.id} pick F`],["⚖️ معمولی",
`g ${t.id} pick N`],["💨 نیترو",`g ${t.id} pick X`]],[["⏭ ادامه (بعد ۳۰ ثانیه)",`g ${t.id} next`]]],owner:0,shared:!0});async function Si(t,e,i,a){let n=Hi[i.
stage][1],r=[];for(let f of i.players){let m=await g(t,"SELECT * FROM g2_cars WHERE id=?",f.id),T=(m?ct[m.model][2]/2+n.reduce((Q,it)=>Q+m[it],0)*(n.length===1?
6:3):10)+Ht(20),A=f.pick||"N",D=A==="F"&&Math.random()<.25;T=Math.round(T+(A==="X"?55:A==="F"?D?5:45:30)),A==="X"&&(f.nitro=!0),f.score=(f.score||0)+T,delete f.
pick,r.push(`${p(f.name)} ${A==="X"?"💨":A==="F"?"🔥":"⚖️"}${D?" 💥 چپ کرد!":""} +${T}`)}let o=r.join(`\n`)+`\n\n`;if(i.stage+=1,i.ts=l(),i.stage<3)return{out:ie(e,i,o)};let c=[...i.players].sort(
(f,m)=>m.score-f.score),u=i.fee*c.length,E=c.length>=3?[u*.7,u*.3]:[u];E.forEach(
(f,m)=>a.push(()=>z(t,c[m].id,f)));for(let f of c)a.push(async()=>{await s(t,"UPDATE g2_cars SET hp=MAX(10,hp-8) WHERE id=?",f.id),await H(t,f.id,3)});return ee(
t,i,c[0].id,a),{done:!0,out:{text:`${o}🏁 <b>نتیجه</b>\n${c.map((f,m)=>`${m+1}. ${p(f.name)} — ${f.score}`).join(`\n`)}\n\n🏆 برنده: ${p(c[0].name)}${u?` | جایزه ${d(E[0])}`:""}`,kb:[],shared:!0}}}
var kt={q:"👊 مشت سریع",h:"💥 ضربه سنگین",g:"🛡 گارد"},
qa={q:"h",h:"g",g:"q"},vt=(t,e,i="")=>({text:`${i}🥊 راند ${e.round}\n${e.players.map(a=>`${p(a.name)}: ${a.wins||0} ${a.pick?"✅":"⏳"}`).join(`\n`)}\nانتخاب مخفیه.`,kb:[Object.entries(kt).map(([a,n])=>[n,`g ${t.id} pick ${a}`]),[["⏭ حریف نمی‌زنه (۲ دقیقه)",`g ${t.id} next`]]],owner:0,
shared:!0});function _i(t,e,i,a,n){return a.push(()=>z(t,i.id,e.fee*2)),a.push(()=>H(
t,i.id,6)),ee(t,e,i.id,a),{done:!0,out:{text:`${n}🏆 ${p(i.name)} برنده شد!${e.
fee?` (${d(e.fee*2)})`:""}`,kb:[],shared:!0}}}function te(t,e,i=""){let a=et(e,e.
turn),n=e.players.map((r,o)=>[r,o]).filter(([r])=>!r.out&&r.id!==e.turn);return{
text:`${i}🔫 نوبت <b>${p(a.name)}</b>\nگلوله: ۱ از ${6-e.spent}\n\n${e.players.map((r,o)=>`${o+1}. ${r.out?"💀 ":""}${p(r.name)}`).join(`\n`)}`,kb:[[["خودم",`g ${t.id} shot ${e.turn}`]],n.map(([r,o])=>[`نفر ${o+1}`,
`g ${t.id} shot ${r.id}`]),[["⏭ رد نوبت (۱ دقیقه)",`g ${t.id} next`]]],
owner:0,shared:!0}}var Di=t=>{let e=t.players.findIndex(i=>i.id===t.turn);for(let i=1;i<=
t.players.length;i++){let a=t.players[(e+i)%t.players.length];if(!a.out)return a.
id}},Li={god:"🤵 پدرخوانده (مافیا)",mafia:"🔪 مافیا",doc:"🩺 دکتر",det:"🔎 کارآگاه",sniper:"🎯 تک‌تیرانداز",tough:"🦾 رویین‌تن",mayor:"🎩 شهردار",guard:"🛡 نگهبان",town:"🙂 شهروند"},za={god:"شب قربانی رو انتخاب کن.",mafia:"شب قربانی رو انتخاب کن.",doc:"شب یک نفر رو نجات بده.",
det:"شب یک نفر رو استعلام کن (پدرخوانده شهروند نشون داده می‌شه).",
sniper:"یک بار شلیک داری؛ اگه شهروند بزنی خودت حذف می‌شی.",
tough:"اولین حملهٔ مافیا بهت اثر نداره.",mayor:"رأیت دو تا حساب می‌شه.",guard:"از یک نفر محافظت کن؛ به‌جاش حذف می‌شی.",
town:"روزها رأی بده."},tt=t=>t.role==="god"||t.role==="mafia";function Ja(t){
let e=t<=8?2:t<=11?3:t<=15?4:t<=19?5:6,i=["god",...Array(e-1).fill("mafia"),"doc",
"det"];for(t>=9&&i.push("sniper"),t>=12&&i.push("tough"),t>=16&&i.push("mayor"),
t>=20&&i.push("guard");i.length<t;)i.push("town");for(let a=i.length-1;a>0;a--){
let n=Ht(a+1);[i[a],i[n]]=[i[n],i[a]]}return i}var K=t=>t.players.filter(e=>!e.out);
function Nt(t,e,i=""){let a=[],n=e.players.map((o,c)=>[o,c]).filter(([o])=>!o.out);
for(let o=0;o<n.length;o+=2)a.push(n.slice(o,o+2).map(([c,u])=>[`${u+1}. ${c.name}`,
`g ${t.id} pick ${c.id}`]));a.push([["👁 نقش من",`g ${t.id} role`],["⏭ ادامه",`g ${t.id} next`]]);let r=e.night?`🌙 <b>شب ${e.day}</b>\nنقش‌دارها هدفشون رو انتخاب کنن.`:`☀️ <b>روز ${e.
day}</b>\nبحث کنید و رأی بدید (روی اسم بزنید).`;return{text:`${i}${r}\n\nزنده‌ها: ${K(e).length}`,kb:a,owner:0,shared:!0}}function Ui(t,e,i,a){let n=K(
e).filter(tt).length,r=n===0?"town":n>=K(e).length-n?"mafia":null;if(!r)return null;
for(let o of e.players.filter(c=>tt(c)===(r==="mafia")))i.push(async()=>{await V(
t,o.id,"mafwin",3600)||await $(t,o.id,2e4)});return{done:!0,out:{text:`${a}🏆 <b>${r==="town"?"شهر":"مافیا"} برنده شد!</b>\nجایزهٔ تیم برنده: ۲۰ هزار\n\n${e.players.map(o=>`${p(o.name)}: ${Li[o.role]}`).join(`\n`)}`,kb:[],shared:!0}}}function Ii(t,e,i,a){let n=m=>K(i).find(T=>T.role===m),r=[],
o={};for(let m of K(i).filter(tt))m.pick&&(o[m.pick]=(o[m.pick]||0)+(m.role==="god"?1.5:1));let c=et(i,Number(Object.keys(o).sort((m,T)=>o[T]-o[m])[0])),u=n("doc")?.pick;if(c&&c.id!==u){let m=n("guard");m&&m.pick===c.id?r.push(m):c.role==="tough"&&!c.hit?c.hit=!0:r.push(c)}let E=n("sniper");if(E?.pick&&!E.used){E.used=
!0;let m=et(i,E.pick);r.push(tt(m)?m:E)}for(let m of r)m.out=!0;for(let m of i.players)
delete m.pick;i.night=!1,i.ts=l();let f=r.length?`دیشب حذف شد: ${[...new Set(
r)].map(m=>p(m.name)).join("، ")}\n\n`:`دیشب کسی حذف نشد.\n\n`;return Ui(t,i,a,f)||{out:Nt(e,i,f)}}function xi(t,e,i,a){let n={};for(let u of K(
i))u.pick&&(n[u.pick]=(n[u.pick]||0)+(u.role==="mayor"?2:1));let r=Object.keys(n).
sort((u,E)=>n[E]-n[u]),o=r.length&&n[r[0]]!==n[r[1]]?et(i,Number(r[0])):null;o&&
(o.out=!0);for(let u of i.players)delete u.pick;i.night=!0,i.day+=1,i.ts=l();let c=o?
`با رأی شهر ${p(o.name)} حذف شد (${tt(o)?"مافیا بود":"مافیا نبود"}).\n\n`:`رأی‌ها مساوی شد؛ کسی حذف نشد.\n\n`;return Ui(t,i,a,c)||{out:Nt(e,i,c)}}var Za={race:(t,e)=>(e.stage=0,ie(t,e)),box:(t,e)=>(e.
round=1,vt(t,e)),rr:(t,e)=>(e.turn=e.players[Ht(e.players.length)].id,e.spent=0,
te(t,e)),maf:(t,e)=>{let i=Ja(e.players.length);return e.players.forEach((a,n)=>{
a.role=i[n]}),e.night=!0,e.day=1,Nt(t,e,`نقش‌ها پخش شد! «👁 نقش من» رو بزنید.\n\n`)}},Qa={async race(t,e,i,a,n,r,o,c,u){return r==="next"?l()-a.ts<30?u("هنوز ۳۰ ثانیه نشده."):Si(t,i,a,c):r!=="pick"||!["F","N","X"].includes(o)?u("نامعتبر."):n.pick?u("انتخابت ثبت شده."):o==="X"&&n.nitro?u("نیترو رو قبلاً زدی."):(n.pick=o,a.players.every(E=>E.pick)?Si(t,i,a,c):{out:{
...ie(i,a),toast:"ثبت شد ✅"}})},async box(t,e,i,a,n,r,o,c,u){let[E,f]=a.players;
if(r==="next")return l()-a.ts<120?u("هنوز ۲ دقیقه نشده."):!!E.pick==
!!f.pick?(Qt(t,a,c),{done:!0,out:{text:"بازی نیمه‌کاره موند؛ پول‌ها برگشت.",
kb:[],shared:!0}}):_i(t,a,E.pick?E:f,c,`حریف به‌موقع نزد.\n`);if(!n||r!=="pick"||!kt[o])return u("نامعتبر.");if(n.pick)return u("انتخابت ثبت شده.");if(n.pick=o,!E.pick||!f.pick)return{out:{...vt(i,a),toast:"ثبت شد ✅"}};let m=E.pick===f.pick?null:qa[E.pick]===f.pick?E:f;m&&(m.wins=
(m.wins||0)+1);let T=`${p(E.name)} ${kt[E.pick]} | ${p(f.name)} ${kt[f.pick]}\n${m?"راند برای "+p(m.name):"راند مساوی"}\n\n`;delete E.pick,delete f.pick,a.ts=l();let A=E.wins||0,D=f.wins||0;return a.round>=
5&&A!==D||Math.max(A,D)>=3?_i(t,a,A>D?E:f,c,T):a.round>=12?(Qt(t,a,c),{done:!0,out:{
text:T+"مساوی! پول‌ها برگشت.",kb:[],shared:!0}}):(a.round+=1,{out:vt(
i,a,T)})},async rr(t,e,i,a,n,r,o,c,u){if(r==="next")return l()-a.ts<60?u("هنوز ۱ دقیقه نشده."):(a.turn=Di(a),a.ts=l(),{out:te(i,a,`نوبت رد شد.\n\n`)});let E=et(a,Number(o));if(r!=="shot"||!E||E.out)return u("نامعتبر.");
if(e.id!==a.turn)return u("نوبت تو نیست.");a.ts=l();let f;if(Ht(6-a.spent)===
0){E.out=!0,a.spent=0,f=`💥 ${p(E.name)} تیر خورد و حذف شد!\n\n`;let m=K(a);if(m.length===1)return c.push(()=>z(t,m[0].id,a.fee*a.players.length)),
{done:!0,out:{text:`${f}🏆 ${p(m[0].name)} برنده شد!${a.fee?` (${d(a.fee*
a.players.length)})`:""}`,kb:[],shared:!0}};E.id===a.turn&&(a.turn=Di(a))}else a.
spent+=1,f=`🔘 خالی بود (${p(E.name)}).\n\n`,a.turn=E.id;return{out:te(i,a,f)}},async maf(t,e,i,a,n,r,o,c,u){if(r==="role"){
if(!n)return u("توی این بازی نیستی.");let T=tt(n)?`\nهم‌تیمی‌ها: `+a.players.filter(A=>tt(A)&&A!==n).map(A=>A.name).join(
"، "):"";return u(`${Li[n.role]}\n${za[n.role]}${T}`.slice(0,195))}if(r==="next")return l()-a.ts<60&&i.owner!==e.id?
u("یک دقیقه صبر کن (یا سازنده بزنه)."):a.night?Ii(t,i,a,
c):xi(t,i,a,c);if(!n||n.out)return u("حذف شدی یا توی بازی نیستی.");
let E=et(a,Number(o));if(r!=="pick"||!E||E.out)return u("نامعتبر.");if(!a.
night)return E.id===n.id?u("به خودت رأی نده."):(n.pick=E.id,K(a).every(
T=>T.pick)?xi(t,i,a,c):{out:{...Nt(i,a,`🗳 رأی‌ها: ${K(a).filter(T=>T.pick).
length}\n\n`),toast:`رأیت: ${E.name}`}});if(n.role==="town"||n.role==="tough"||n.role===
"mayor")return u("تو شب کاری نداری.");if(n.role==="det"){if(n.pick)
return u("امشب استعلام گرفتی.");n.pick=E.id}else{if(n.role==="sniper"&&n.used)return u("تیرت تموم شده.");n.pick=E.id}let f=n.role==="det"?`${E.name}: ${E.role==="mafia"?"مافیاست 🔪":"مافیا نیست"}`:
`ثبت شد: ${E.name}`;if(K(a).filter(T=>tt(T)||T.role==="doc"||T.role==="det"||
T.role==="guard").every(T=>T.pick)&&!K(a).some(T=>T.role==="sniper"&&!T.used&&!T.
pick)){let T=Ii(t,i,a,c);return T.out.toast=f,T}return{stopSave:!1,out:{...Nt(i,
a),toast:f}}}};async function Wi(t){let{results:e}=await w(t,"SELECT * FROM g2_games WHERE done=0 AND t<?",l()-1800).all();for(let i of e){if(!await s(t,"UPDATE g2_games SET done=1 WHERE id=? AND done=0",i.id))continue;let a=JSON.parse(i.data),
n=[];Qt(t,a,n);for(let r of n)await r()}}var y=(t,e=[])=>({text:t,kb:[...e,...R]}),ae={police:"کلانتری",crime:"گنگ"},
J=(t,e)=>g(t,"SELECT g.* FROM g2_members m JOIN g2_gangs g ON g.id=m.gang WHERE m.id=?",e);async function Ci(t,e,i,a){if(e.side!==i)return y(`اول جبهه ${i===
"police"?"پلیس":"خلافکار"} رو انتخاب کن.`);if(a=a.slice(0,20),
await J(t,e.id))return y("اول دستهٔ فعلی رو ترک کن.");if(await g(
t,"SELECT 1 AS x FROM g2_gangs WHERE name=? AND kind=?",a,i))return y("این اسم گرفته شده.");if(!await b(t,e.id,5e5))return y(`${d(5e5)} لازمه.`);let n=await w(
t,"INSERT INTO g2_gangs(name,kind,boss) VALUES(?,?,?) RETURNING id",a,i,e.id).first();
return await s(t,"INSERT INTO g2_members(id,gang) VALUES(?,?)",e.id,n.id),y(`🏴 ${ae[i]} «${p(a)}» ساخته شد!`,[[["دستهٔ من","gang"]]])}async function ne(t,e){
let i=await J(t,e.id);if(!i)return y(`دسته نداری.\nبساز (\${fmt(500000)}): «ساخت کلانتری ۱۳» یا «ساخت گنگ شب»\nیا رئیس با ریپلای روی پیامت «دعوت» بفرسته.`,[[
["🏅 رتبه دسته‌ها","gtop"]]]);let{results:a}=await w(t,"SELECT p.name,p.id FROM g2_members m JOIN g2_players p ON p.id=m.id WHERE m.gang=?",i.id).
all(),n=a.map(r=>`• ${r.id===i.boss?"👑 ":""}${p(r.name)}`).join(`\n`);return y(`🏴 ${ae[i.kind]} «${p(i.name)}» ${i.title?"🎖 "+i.title:""}\nخزانه: ${d(i.treasury)} | امتیاز هفته: ${i.wpts}\nاعضا (${a.length}):\n${n}\n\nواریز خزانه 10 هزار | ترک دسته\nرئیس: دعوت / اخراج (ریپلای) | برداشت خزانه 10 هزار`,
[[["🏅 رتبه دسته‌ها","gtop"]]])}var Gi=(t,e)=>ne(t,e);async function Pi(t,e,i){
let a=await J(t,e.id);if(!a||a.boss!==e.id)return y("فقط رئیس دسته می‌تونه دعوت کنه.");let n=i&&await g(t,"SELECT id,name,side FROM g2_players WHERE id=?",i);
return!n||n.side!==a.kind?y("روی پیام بازیکنی از همین جبهه ریپلای کن: دعوت"):
(await s(t,"INSERT OR REPLACE INTO g2_invites(id,gang,t) VALUES(?,?,?)",n.id,a.id,
l()),{text:`📨 ${p(n.name)}، به «${p(a.name)}» دعوت شدی.`,kb:[[["✅ قبول","join "+a.id]]],owner:n.id})}async function Fi(t,e,i){let a=await g(t,
"SELECT g.* FROM g2_invites i JOIN g2_gangs g ON g.id=i.gang WHERE i.id=? AND i.gang=? AND i.t>?",e.id,Number(i),l()-86400);return!a||a.kind!==e.side?y("دعوت معتبر نیست."):await J(t,e.id)?y("اول دستهٔ فعلی رو ترک کن."):
(await s(t,"INSERT INTO g2_members(id,gang) VALUES(?,?)",e.id,a.id),await s(t,"DELETE FROM g2_invites WHERE id=?",e.id),y(`🤝 عضو «${p(a.name)}» شدی.`))}
async function ji(t,e){let i=await J(t,e.id);if(!i)return y("دسته نداری.");
if(await s(t,"DELETE FROM g2_members WHERE id=?",e.id),i.boss===e.id){let a=await g(
t,"SELECT id FROM g2_members WHERE gang=?",i.id);a?await s(t,"UPDATE g2_gangs SET boss=? WHERE id=?",a.id,i.id):await s(t,"DELETE FROM g2_gangs WHERE id=?",i.id)}
return y("از دسته خارج شدی.")}async function Yi(t,e,i){let a=await J(
t,e.id);if(!a||a.boss!==e.id||!i||i===e.id)return y("رئیس باید روی پیام عضو ریپلای کنه: اخراج");let n=await s(t,"DELETE FROM g2_members WHERE id=? AND gang=?",i,a.id);return y(n?"اخراج شد.":"عضو دسته نیست.")}async function Ki(t,e,i,a){
let n=await J(t,e.id);if(!n||a<1)return y("دسته نداری.");if(i==="in"){if(!await b(
t,e.id,a))return y("موجودی کافی نیست.");await s(t,"UPDATE g2_gangs SET treasury=treasury+? WHERE id=?",a,n.id)}else{if(n.boss!==e.id)return y("فقط رئیس.");if(!await s(t,"UPDATE g2_gangs SET treasury=treasury-? WHERE id=? AND treasury>=?",a,n.id,a))return y("خزانه کافی نیست.");await s(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",a,e.id)}return y("✅ انجام شد.")}
async function Xi(t){let e="🏅 <b>دسته‌های برتر هفته</b>";for(let i of[
"police","crime"]){let{results:a}=await w(t,"SELECT name,wpts,title FROM g2_gangs WHERE kind=? ORDER BY wpts DESC LIMIT 3",i).all();e+=`\n\n${ae[i]}:\n`+(a.map((n,r)=>`${r+1}. ${p(n.name)} — ${n.wpts} ${n.title?"🎖":""}`).join(
`\n`)||"—")}return y(e)}async function Vi(t,e){if(!(t.CHAT<0))return y("محله مخصوص گروه‌هاست.");let i=await g(t,"SELECT g.id,g.name,t.pts FROM g2_turf t JOIN g2_gangs g ON g.id=t.gang WHERE t.chat=? AND t.week=? ORDER BY t.pts DESC LIMIT 1",t.CHAT,ut());if(!i)return y("این محله هنوز صاحب نداره. عضو دسته شو و توی همین گروه فعالیت کن.");let a="",n=await J(t,e.id);return n&&
n.id===i.id&&await s(t,"INSERT OR IGNORE INTO g2_daily(id,day,k,v) VALUES(?,?,'turf',1)",e.id,k())&&(a=`\n💰 ${d(1e4)} سهم محله گرفتی.`+await $(t,e.id,1e4)),y(`🏙 کنترل محله: «${p(i.name)}» (${i.pts} امتیاز)${a}`)}async function Bi(t,e){let i=await re(
t),a=i.length?i.join(`\n`)+`\n\n`:"",n=[[["🏦 پیوستن","heist"]]];if(e.side==="police"){let{results:E}=await w(
t,"SELECT rid FROM g2_raid WHERE done=0").all();if(!E.length)return y(a+"الان حمله‌ای در جریان نیست.");for(let f of E)await s(t,"INSERT OR IGNORE INTO g2_raiders(rid,id,gang) VALUES(?,?,0)",f.rid,e.id);return y(a+"🛡 به تیم دفاع پیوستی.")}let r=e.side==="crime"?await J(t,e.id):null;if(!r)return y(
a+"باید عضو مافیا یا پلیس باشی.");let o=await g(t,"SELECT * FROM g2_raid WHERE gang=? AND done=0",r.id),c=!o;if(c){let E=await V(t,-r.id,"heist",3600);if(E)return y(a+`حملهٔ بعدی دسته‌ات ${I(E)} دیگه.`)}
c&&(o=await w(t,"INSERT INTO g2_raid(gang,t) VALUES(?,?) RETURNING *",r.id,l()).
first()),await s(t,"INSERT OR IGNORE INTO g2_raiders(rid,id,gang) VALUES(?,?,?)",
o.rid,e.id,r.id);let u=(await g(t,"SELECT COUNT(*) AS n FROM g2_raiders WHERE rid=? AND gang>0",o.rid)).n;return{text:a+`🔫 ${c?"حمله شروع شد!":"یک نفر به حمله پیوست."} مهاجم‌ها: ${u} (حداقل ۳).\nپلیس‌ها ۱۰ دقیقه فرصت دفاع دارن.`,kb:n,owner:0}}async function re(t){
let{results:e}=await w(t,"SELECT * FROM g2_raid WHERE done=0 AND t<=?",l()-600).
all(),i=[];for(let a of e){if(!await s(t,"UPDATE g2_raid SET done=1 WHERE rid=? AND done=0",a.rid))continue;let n=(await w(t,"SELECT * FROM g2_raiders WHERE rid=?",a.rid).all()).results,r=n.filter(f=>f.gang),o=n.filter(f=>!f.gang),c=await g(
t,"SELECT name FROM g2_gangs WHERE id=?",a.gang);if(!c)continue;let u=Math.min(.85,
Math.max(.15,.5+(r.length-3)*.1-o.length*.08)),E=r.length>=3&&Math.random()<u;if(E){
for(let f of r)await $(t,f.id,Math.floor(Math.min(5e4,15e4/r.length)));await s(t,
"UPDATE g2_gangs SET wpts=wpts+50, spts=spts+50 WHERE id=?",a.gang)}else if(r.length>=
3)for(let f of o)await $(t,f.id,15e3);i.push(`🏦 «${p(c.name)}»: ${E?"سرقت موفق!":r.length<3?"کمتر از ۳ نفر بودن.":"سرقت شکست خورد."}`)}
return i}async function qi(t){let e=async(n,r)=>(await s(t,"INSERT OR IGNORE INTO g2_meta(k,v) VALUES(?,?)",n,r),(await g(t,"SELECT v FROM g2_meta WHERE k=?",n)).
v),i=await e("week",ut());if(i<ut()&&await s(t,"UPDATE g2_meta SET v=? WHERE k='week' AND v=?",ut(),i)){for(let n of["police","crime"]){let{results:r}=await w(t,
"SELECT id FROM g2_gangs WHERE kind=? AND wpts>0 ORDER BY wpts DESC LIMIT 3",n).
all();for(let[o,c]of r.entries())await s(t,"UPDATE g2_gangs SET treasury=treasury+? WHERE id=?",[5e6,3e6,15e5][o],c.id)}await s(t,"UPDATE g2_gangs SET wpts=0")}
let a=await e("season",l());if(!(l()-a<30*86400||!await s(t,"UPDATE g2_meta SET v=? WHERE k='season' AND v=?",l(),a))){for(let n of["police","crime"]){let{results:r}=await w(
t,"SELECT id FROM g2_gangs WHERE kind=? AND spts>0 ORDER BY spts DESC LIMIT 3",n).
all();for(let[o,c]of r.entries()){let u=(await w(t,"SELECT m.id FROM g2_members m JOIN g2_active a ON a.id=m.id WHERE m.gang=? GROUP BY m.id HAVING COUNT(*)>=10",
c.id).all()).results;for(let E of u)await $(t,E.id,Math.floor([2e7,12e6,7e6][o]/
u.length));o===0&&await s(t,"UPDATE g2_gangs SET title=? WHERE id=?","قهرمان فصل",
c.id)}}await s(t,"UPDATE g2_gangs SET spts=0"),await s(t,"DELETE FROM g2_active")}}var Z=(t,e=[])=>({text:t,kb:[...e,...R]}),zi=[2,5,10,20,50],oe=.004,en=()=>Math.
sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random()),se=(t,e)=>Math.
round(t.amt*(Math.max(-1,e*t.dir*t.lev)-.02)),ce=(t,e)=>`${t.dir>0?"📈 لانگ":
"📉 شورت"} | مبلغ ${d(t.amt)} | اهرم ${t.lev}\n${e>=0?"🟢 سود":"🔴 ضرر"}: ${d(Math.abs(e))} (${Math.round(e/t.amt*100)}٪)\nارزش الان: ${d(Math.max(0,t.amt+e))}`,Ji=[[["🔄 بروزرسانی","tref"],["❌ بستن","tclose"]]],mt=(t,e)=>g(t,"SELECT * FROM g2_pos WHERE id=? AND done=0",e);async function Zi(t,e){let i=l(),a=i-e.t;if(a<=0)return e;let n=e.
x+en()*oe*Math.sqrt(a),r=e.x*e.dir+1/e.lev,o=n*e.dir+1/e.lev;return o<=0||Math.random()<
Math.exp(-2*r*o/(oe*oe*a))?(await s(t,"UPDATE g2_pos SET done=1, pnl=?, t=? WHERE tid=? AND done=0",-e.amt,i,e.tid),null):await s(t,"UPDATE g2_pos SET x=?, t=? WHERE tid=? AND t=? AND done=0",n,i,e.tid,e.t)?{...e,x:n,t:i}:mt(t,e.id)}var Qi=t=>Z(
`💥 لیکویید شدی! کل ${d(t.amt)} از دست رفت.`,[[["📊 ترید",
"trades"]]]),Ee=()=>Z(`📚 <b>راهنمای ترید</b> (کاملاً مجازی و تصادفی)\n\nدکمهٔ ترید رو بزن، مبلغ رو بفرست، بعد لانگ یا شورت و اهرم رو انتخاب کن.\n\nلانگ: قیمت بالا بره سود می‌کنی. شورت: پایین بیاد سود می‌کنی.\nاهرم بالاتر = سود و ضرر تندتر.\n🔄 بروزرسانی: سود و ضرر لحظه‌ای\n❌ بستن: هر وقت خواستی\nاگه ضرر به کل مبلغت برسه، معامله خودش لیکویید می‌شه.\nکارمزد هر معامله ۲٪ مبلغ. همزمان یک معاملهٔ باز.`);
async function de(t,e,i,a,n){if(!zi.includes(n)||a<100)return Ee();if(await mt(t,
e.id))return Lt(t,e);if(!await b(t,e.id,a))return Z(`موجودی کافی نیست (${d(
e.coins)} داری).`);await s(t,"INSERT INTO g2_pos(id,dir,amt,lev,t) VALUES(?,?,?,?,?)",e.id,i,a,n,l());let o=await mt(t,e.id);return Z(`✅ معامله باز شد.\n`+ce(o,se(o,0)),Ji)}async function Lt(t,e){let i=await mt(t,e.id);if(!i)return yt(
t,e);let a=await Zi(t,i);return a?Z(ce(a,se(a,a.x))+`\n🕒 ${new Date(Date.now()+126e5).toISOString().slice(11,19)}`,Ji):Qi(i)}async function vi(t,e){
let i=await mt(t,e.id);if(!i)return yt(t,e);let a=await Zi(t,i);if(!a)return Qi(
i);let n=se(a,a.x),r=Math.max(0,a.amt+n);return await s(t,"UPDATE g2_pos SET done=1, pnl=? WHERE tid=? AND done=0",n,a.tid)?(await s(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",r,e.id),Z(`🔒 معامله بسته شد.\n${ce(a,n)}`,[[["📊 ترید","trades"]]])):yt(t,e)}async function yt(t,e){if(await mt(
t,e.id))return Lt(t,e);let{results:i}=await w(t,"SELECT * FROM g2_pos WHERE id=? ORDER BY tid DESC LIMIT 5",e.id).all(),a=i.map(r=>`${r.dir>0?"📈":"📉"} ${d(
r.amt)} ×${r.lev}: ${(r.pnl>=0?"+":"")+d(r.pnl)}`).join(`\n`),n=await v(t,e,"trade",`💹 <b>ترید</b>\n${a}`);return n.kb.unshift([["📚 راهنمای ترید","thelp"]]),n}var ta=(t,e,i)=>i<
100||i>e.coins?Z(`مبلغ باید بین ۱۰۰ و ${d(e.coins)} باشه.`,[[
["💹 دوباره","trades"]]]):Z(`مبلغ: ${d(i)}\nجهت؟`,[[["📈 لانگ",`tdir ${i} 1`],["📉 شورت",`tdir ${i} -1`]]]),
ea=(t,e,i,a)=>Z(`مبلغ: ${d(Number(i))} | ${a==="1"?"📈 لانگ":"📉 شورت"}\nاهرم؟`,[zi.map(n=>[`${n}×`,`tlev ${i} ${a} ${n}`])]),ia=(t,e,i,a,n)=>de(t,
e,a==="1"?1:-1,Number(i),Number(n));var _=(t,e=[])=>({text:t,kb:[...e,...R]}),na=async t=>(await g(t,"SELECT COALESCE(SUM(v),0) AS n FROM g2_daily WHERE day=? AND k=?",k(),"g"+t.CHAT)).n;async function ra(t,e){
let i=await B(t,e.id,"qj"),a=await B(t,e.id,"qm"),n=t.CHAT<0?await na(t):0,r=t.CHAT<
0?await B(t,e.id,"gq"+t.CHAT):0;return _(`🎯 مأموریت: ${Math.min(i,3)}/3 بار دستمزد و ${Math.min(a,3)}/3 برداشت معدن — ${d(1e4)}\n👥 گروهی: ${Math.max(0,Math.min(n-r*30,30))}/30 دستور — ${d(8e3)}`,
[[["🎁 دریافت","qget"],["🎁 دریافت گروهی","gqget"]]])}async function oa(t,e){
return await s(t,"UPDATE g2_daily SET v=v-3 WHERE id=? AND day=? AND k='qj' AND v>=3 AND EXISTS(SELECT 1 FROM g2_daily WHERE id=? AND day=? AND k='qm' AND v>=3)",
e.id,k(),e.id,k())?(await dt(t,e.id,"qm",-3),_(`🎁 ${d(1e4)}.`+await $(t,e.id,
1e4))):_("هنوز کامل نشده.")}async function sa(t,e){if(!(t.CHAT<0))return _(
"فقط توی گروه.");let i=await B(t,e.id,"gq"+t.CHAT);return await na(t)<
(i+1)*30||await B(t,e.id,"g"+t.CHAT)<3?_("هنوز کامل نشده یا سهم تو کمه (۳ دستور)."):(await dt(t,e.id,"gq"+t.CHAT,1),_(`🎁 ${d(8e3)}.`+await $(t,e.id,8e3)))}var aa=[
["💼 یک کیف پول وسط خیابون افتاده!",1,5],["🚚 بار کامیون ریخت؛ کمک کنید!",3,3],["🏁 مسابقه ویژه! ۳ نفر اول جایزه می‌گیرن.",
3,6]];async function ue(t,e,i){let[a,n,r]=aa[Math.floor(Math.random()*aa.length)],
o=await w(t,"INSERT INTO g2_events(slots,prize,t) VALUES(?,?,?) RETURNING id",n,
r*3e3,l()).first();await C(t,"sendMessage",{chat_id:e,text:a,reply_markup:i(0,[[
["✋ من!","grab "+o.id]]])})}async function ca(t,e,i){let a=await g(t,"SELECT * FROM g2_events WHERE id=? AND t>?",Number(i),l()-3600);return!a||!a.slots?{toast:"تموم شد!"}:await gt(t,e.id,"ev"+a.id,1,1)?await s(t,"UPDATE g2_events SET slots=slots-1 WHERE id=? AND slots>0",a.id)?(await $(t,e.id,a.prize),{toast:`${d(
a.prize)} گرفتی!`}):{toast:"تموم شد!"}:{toast:"گرفتی."}}async function Ea(t,e,i){
let a=i.toUpperCase(),n=await g(t,"SELECT * FROM g2_codes WHERE code=?",a);return n?
await s(t,"INSERT OR IGNORE INTO g2_redeem(code,id) VALUES(?,?)",a,e.id)?await s(
t,"UPDATE g2_codes SET uses=uses-1 WHERE code=? AND uses>0",a)?_(`🎄 ${d(n.amt)} هدیه گرفتی!`+await $(t,e.id,n.amt)):_("ظرفیت این کد تموم شده."):
_("این کد رو قبلاً زدی."):_("این کد وجود نداره.")}async function da(t,e,i,a){
if(String(e.id)!==String(t.ADMIN_ID).trim())return null;let n;if(n=i.match(/^ساخت کد (\S{3,20}) (\d{1,12}) (\d{1,6})$/)){
let r=n[1].toUpperCase(),o=await s(t,"INSERT OR IGNORE INTO g2_codes(code,amt,uses) VALUES(?,?,?)",r,Number(n[2]),Number(n[3]));return _(o?`🎁 کد <code>${p(
r)}</code> ساخته شد: ${d(Number(n[2]))} برای ${n[3]} نفر.\nبازیکن‌ها بنویسن: کد ${p(r)}`:"این کد از قبل هست.")}
if(n=i.match(/^حذف کد (\S{3,20})$/)){let r=await s(t,"UPDATE g2_codes SET uses=0 WHERE code=?",n[1].toUpperCase());return _(r?"✅ غیرفعال شد.":"پیدا نشد.")}if(i==="پنل")return _(`🛠 پنل مدیر:\nآمار\nسکه 1 میلیون\nساخت کد NOEL2027 50000 100\nحذف کد NOEL2027\nمسدود آیدی | رفع آیدی\nریست آیدی\nرویداد (توی گروه)`);if(i==="آمار"){let r=await g(t,"SELECT COUNT(*) AS n, COALESCE(SUM(coins+bank+dep),0) AS c, SUM(banned) AS b FROM g2_players"),o=await g(t,"SELECT COUNT(DISTINCT id) AS n FROM g2_daily WHERE day=?",k());
return _(`بازیکن: ${r.n}\nفعال امروز: ${o.n}\nسکه در گردش: ${d(r.c)}\nمسدود: ${r.b||0}`)}if((n=i.match(/^سکه (\d{1,16})$/))&&Number(n[1])<=1e15)
return await s(t,"UPDATE g2_players SET coins=coins+? WHERE id=?",Number(n[1]),e.
id),_("✅ اضافه شد.");if(n=i.match(/^(مسدود|رفع) (\d+)$/)){let r=await s(
t,"UPDATE g2_players SET banned=? WHERE id=?",n[1]==="مسدود"?1:0,Number(n[2]));
return _(r?"✅ انجام شد.":"پیدا نشد.")}if(n=i.match(/^ریست (\d+)$/)){
for(let r of["g2_players","g2_cars","g2_items","g2_assets","g2_crime","g2_members","g2_miner"])await s(t,`DELETE FROM ${r} WHERE id=?`,Number(n[1]));return _("✅ ریست شد.")}return i==="رویداد"&&t.CHAT<0?(await ue(t,t.CHAT,a),_("✅")):
null}var W={...Vt,...Bt},h=(t,e)=>`CREATE TABLE IF NOT EXISTS g2_${t}(${e})`,le=t=>t.
split(" ").map(e=>e+" INTEGER DEFAULT 0").join(","),sn=[h("crime","id INTEGER PRIMARY KEY,"+le("stars bounty cool jail_end bail cop helper since")),h("items","id INTEGER, item TEXT, n INTEGER DEFAULT 0, PRIMARY KEY(id,item)"),h("stock","day TEXT, item TEXT, sold INTEGER DEFAULT 0, PRIMARY KEY(day,item)"),h("offers","oid INTEGER PRIMARY KEY, seller INTEGER, item TEXT, price INTEGER"),h("fights","id INTEGER PRIMARY KEY, a INTEGER, b INTEGER, turn INTEGER, t INTEGER, on_ INTEGER DEFAULT 0, hpa INTEGER DEFAULT 100, hpb INTEGER DEFAULT 100, ga TEXT, gb TEXT"),
h("gangs","id INTEGER PRIMARY KEY, name TEXT, kind TEXT, boss INTEGER, title TEXT DEFAULT '', cap INTEGER DEFAULT 5,"+le("treasury wpts spts")),h("members","id INTEGER PRIMARY KEY, gang INTEGER"),h("invites","id INTEGER PRIMARY KEY, gang INTEGER, t INTEGER"),h("turf","chat INTEGER, week INTEGER, gang INTEGER, pts INTEGER, PRIMARY KEY(chat,week,gang)"),h("active","id INTEGER, day TEXT, PRIMARY KEY(id,day)"),h("heist","day TEXT, id INTEGER, gang INTEGER, done INTEGER DEFAULT 0, PRIMARY KEY(day,id)"),h("meta","k TEXT PRIMARY KEY, v INTEGER"),h("chats","chat INTEGER PRIMARY KEY, ev INTEGER DEFAULT 0, heist TEXT"),h("cars","id INTEGER PRIMARY KEY, model TEXT, hp INTEGER DEFAULT 100,"+le("park eng turbo tire brake nitro")),h("races","id INTEGER PRIMARY KEY, owner INTEGER, fee INTEGER, t INTEGER, done INTEGER DEFAULT 0"),h("entries","race INTEGER, id INTEGER, PRIMARY KEY(race,id)"),h("bets","race INTEGER, id INTEGER, pick INTEGER, PRIMARY KEY(race,id)"),
h("assets","id INTEGER, kind TEXT, item TEXT, lvl INTEGER DEFAULT 1, t INTEGER, PRIMARY KEY(id,kind,item)"),h("trades","tid INTEGER PRIMARY KEY, id INTEGER, dir INTEGER, amt INTEGER, lev INTEGER, t INTEGER, mins INTEGER, pnl INTEGER, done INTEGER DEFAULT 0"),h("cd","id INTEGER, k TEXT, t INTEGER, PRIMARY KEY(id,k)"),h(
"codes","code TEXT PRIMARY KEY, amt INTEGER, uses INTEGER"),h("redeem","code TEXT, id INTEGER, PRIMARY KEY(code,id)"),h("games","id INTEGER PRIMARY KEY, chat INTEGER, type TEXT, owner INTEGER, data TEXT, ver INTEGER DEFAULT 0, t INTEGER, done INTEGER DEFAULT 0"),h("wait","chat INTEGER, id INTEGER, kind TEXT, t INTEGER, PRIMARY KEY(chat,id)"),h("miner","id INTEGER PRIMARY KEY, t INTEGER, raid INTEGER, done INTEGER"),h("events","id INTEGER PRIMARY KEY, slots INTEGER, prize INTEGER, t INTEGER"),h("raid","rid INTEGER PRIMARY KEY, gang INTEGER, t INTEGER, done INTEGER DEFAULT 0"),h("raiders","rid INTEGER, id INTEGER, gang INTEGER, PRIMARY KEY(rid,id)"),h("pos","tid INTEGER PRIMARY KEY, id INTEGER, dir INTEGER, amt INTEGER, lev INTEGER, x REAL DEFAULT 0, t INTEGER, pnl INTEGER, done INTEGER DEFAULT 0")];async function cn(t){if(await g(t,"SELECT 1 AS x FROM g2_meta WHERE k='eco3'"))return;let e=a=>t.DB.prepare(a),i=["players","assets","cars","items","gangs"];await t.DB.batch([e("INSERT INTO g2_meta(k,v) VALUES('eco3',1)"),...i.map(
a=>e(`CREATE TABLE IF NOT EXISTS g2_old_${a} AS SELECT * FROM g2_${a}`)),e(`UPDATE g2_players SET coins=${1e4}, bank=0, dep=0, loan=0, job=NULL, workers=1, tools=10, mine_end=0,\n      stone=0, coal=0, iron=0, gold=0, diamond=0, ore_rem=0`),...["assets","cars",
"items","offers"].map(a=>e(`DELETE FROM g2_${a}`)),e("UPDATE g2_gangs SET treasury=0"),e("UPDATE g2_crime SET bounty=0, bail=0, stars=0, jail_end=0"),e("UPDATE g2_pos SET done=1, pnl=0 WHERE done=0"),e("UPDATE g2_trades SET done=1, pnl=0 WHERE done=0"),e("UPDATE g2_races SET done=1"),e("UPDATE g2_events SET slots=0")])}
var ua={pstart:`«منو» همه‌چیز رو داره.\nمبلغ: 5000 یا 5 هزار یا 2 میلیون\nواریز | برداشت | سپرده | وام | تسویه\nانتقال 5 هزار (ریپلای) | کد NOEL2027\n«شغل» و «معدن»: دوباره بفرستی درآمدش میاد`,pcrime:`🌆 استریت: جبهه فقط یک بار انتخاب می‌شه.\nخلافکار: گنگ، عملیات، سرقت بانک\nپلیس: کلانتری، بونتی، گشت، دفاع\nبونتی 10 هزار (ریپلای)\nنبرد (ریپلای): قدرت سلاح و زره`,pgang:`ساخت کلانتری اسم | ساخت گنگ اسم\nدعوت، اخراج (ریپلای) | ترک دسته\nواریز خزانه 10 هزار | برداشت خزانه 10 هزار`,pfun:`مسابقه و بوکس: استریت ← مسابقات (توی گروه)\nرولت روسی: کازینو | شب مافیا: منوی اصلی (۷ تا ۲۳ نفر)\nمغازه: اول تجهیزات از مارکت، بعد ساخت\nترید: دکمهٔ ترید`},En=()=>({text:`📖 <b>راهنمای NEXORA</b>\nیک بخش رو انتخاب کن. سکه فقط امتیاز بازیه.`,kb:[
[["🌱 شروع و پول","page pstart"],["🚔 پلیس و خلاف","page pcrime"]],[["🏴 دسته و محله","page pgang"],["🎮 ماشین و سرگرمی",
"page pfun"]],[["🎰 کازینو","games"],["📚 راهنمای ترید","thelp"]],...R]}),dn=(t,e,i)=>({text:Object.hasOwn(ua,i)?ua[i]:"—",kb:[[["📖 راهنما","help"]],...R]}),ma={menu:be,profile:Ne,side:ht,street:Ae,arena:ye,top:he,
help:En,page:dn,wallet:$e,depget:Ie,repay:Oe,jobs:Kt,job:si,jobget:ci,mine:Dt,mstart:di,
mget:ui,msell:li,mtools:fi,mhire:mi,crime:W.crimes,do:W.doCrime,jail:W.jail,bail:W.
bail,fakeid:W.fakeId,station:W.station,patrol:W.patrol,arrest:W.arrest,assist:W.
assist,escape:W.escape,finish:W.finish,shop:qe,market:Ct,cat:ze,devs:Gt,dev:Pt,buy:Ft,
fill:Je,bag:Ze,use:Qe,heal:ve,bazaar:ai,deal:ni,secret:ri,strong:ti,gang:ne,gup:Gi,
join:Fi,leave:ji,gtop:Xi,turf:Vi,heist:Bi,garage:zt,cbuy:Ai,cup:yi,cfix:hi,csell:$i,
biz:nt,bview:P,bbuy:Fe,bup:je,bsell:Ye,bget:Ke,games:Ot,cg:pi,cw:wi,miner:st,mnstart:Ri,
mnget:bi,trades:yt,tclose:vi,tref:Lt,thelp:Ee,tdir:ea,tlev:ia,quests:ra,qget:oa,
gqget:sa,grab:ca,g:ki,newrr:(t,e)=>v(t,e,"new rr","🔫 رولت روسی: ورودی هر نفر؟"),
newrace:(t,e)=>v(t,e,"new race","🚗 مسابقه: ورودی هر نفر؟"),newbox:(t,e)=>v(
t,e,"new box","🥊 بوکس: مبلغ شرط هر بوکسور؟"),newmaf:(t,e)=>At(
t,e,"maf",0)},fe={"/start":"menu","/help":"help",منو:"menu",شروع:"menu",راهنما:"help",پروفایل:"profile",کیف:"wallet","کیف پول":"wallet",بانک:"wallet",شغل:"jobs","شغل ها":"jobs",معدن:"mine",رتبه:"top","رتبه بندی":"top",جبهه:"side",تسویه:"repay",عملیات:"crime","اداره پلیس":"station",گشت:"patrol",زندان:"jail",زیرزمین:"shop",استریت:"street",مارکت:"market",کازینو:"games",مسابقات:"arena","شب مافیا":"newmaf",ماینر:"miner",بوکس:"newbox",رولت:"newrr","زیرزمین 13":"shop",وسایل:"bag",بیمارستان:"heal",دسته:"gang","ترک دسته":"leave",محله:"turf",سرقت:"heist",پارکینگ:"garage","کسب وکار":"biz",مغازه:"biz","مغازه ها":"biz",املاک:"estate",سرگرمی:"games",ترید:"trades",ماموریت:"quests",مأموریت:"quests","راهنمای ترید":"thelp"},un={واریز:Se,برداشت:_e,سپرده:De,وام:xe},
ln=[[/^تاس (زوج|فرد) ?(\d{1,16})$/,(t,e,i,a,n)=>qt(t,e,"dice",i[1]==="زوج"?"e":"o",Number(i[2]),n.message_id)],[/^کد (\S{3,20})$/,(t,e,i)=>Ea(t,e,i[1])],[/^جبهه (پلیس|خلافکار)$/,
(t,e,i)=>ht(t,e,i[1])],[/^(نبرد|مبارزه)$/,(t,e,i,a)=>ei(t,e,a)],[/^بوکس (\d{1,16})$/,
(t,e,i)=>At(t,e,"box",Number(i[1]))],[/^دعوت$/,(t,e,i,a)=>Pi(t,e,a)],[/^اخراج$/,
(t,e,i,a)=>Yi(t,e,a)],[/^بونتی (\d{1,16})$/,(t,e,i,a)=>W.bounty(t,e,Number(
i[1]),a)],[/^ساخت (کلانتری|مافیا|گنگ) (.{1,20})$/,(t,e,i)=>Ci(
t,e,i[1]==="کلانتری"?"police":"crime",i[2])],[/^(واریز|برداشت) خزانه (\d{1,16})$/,
(t,e,i)=>Ki(t,e,i[1]==="واریز"?"in":"out",Number(i[2]))],[/^فروش (.+) (\d{1,16})$/,
(t,e,i)=>ii(t,e,i[1],Number(i[2]))],[/^مسابقه (\d{1,16})$/,(t,e,i)=>At(t,e,
"race",Number(i[1]))],[/^(اسلات|بولینگ) ?(\d{1,16})$/,(t,e,i,a,n)=>qt(
t,e,{اسلات:"slot",تاس:"dice",بولینگ:"bowl"}[i[1]],"x",Number(i[2]),
n.message_id)],[/^(لانگ|شورت) (\d{1,16}) (\d{1,2})$/,(t,e,i)=>de(t,e,i[1]===
"لانگ"?1:-1,Number(i[2]),Number(i[3]))],[/^(واریز|برداشت|سپرده|وام) ?(\d{1,16})$/,
(t,e,i)=>Number(i[2])>0?un[i[1]](t,e,Number(i[2])):null],[/^انتقال ?(\d{1,16})(?: (\d{4,15}))?$/,
(t,e,i,a)=>Number(i[1])>0?Me(t,e,Number(i[1]),i[2]?Number(i[2]):a):null]],fn=/^(پنل|آمار|رویداد|سکه \d+|(مسدود|رفع|ریست) \d+|ساخت کد \S+ \d+ \d+|حذف کد \S+)$/,
mn={میلیارد:1e9,میلیون:1e6,هزار:1e3},Tn=t=>pe(t).replace(/^(\/\w+)@\w+/,
"$1").replace(/(\d+(?:[.٫]\d+)?) ?(میلیارد|میلیون|هزار)/g,(e,i,a)=>String(
Math.round(Number(i.replace("٫","."))*mn[a]))),Tt=(t,e)=>({inline_keyboard:e.map(
i=>i.map(([a,n])=>({text:a,callback_data:`${t}:${n}`})))}),gn=["jobs","job","jobget","mine","mget","mstart","patrol","secret","arrest","finish","assist","heist",
"rjoin"];async function la(t,e,i,...a){return gn.includes(i)&&(await W.record(t,
e.id)).jail_end>l()?W.jail(t,e):ma[i](t,e,...a)}async function fa(t,e=[]){for(let i of e){
let a={text:i.text,parse_mode:"HTML",reply_markup:Tt(i.any?0:i.to,i.kb)};await C(
t,"sendMessage",{chat_id:t.CHAT,...a}),i.to&&i.to!==t.CHAT&&await C(t,"sendMessage",{chat_id:i.to,...a})}}async function pn(t,e){let i=e.callback_query,a=i?i.message:
e.message,n=i?i.from:a&&a.from;if(!a||!n||n.is_bot)return;t={...t,CHAT:a.chat.id};
let r=(A,D)=>C(t,"answerCallbackQuery",{callback_query_id:i.id,text:A,show_alert:D}),
o,c,u;if(i){let[A]=i.data.split(":");if(Number(A)&&Number(A)!==n.id)return r("این منوی تو نیست؛ خودت «منو» بفرست.",!0)}else{if(!a.text||
(o=Tn(a.text),c=ln.find(([D])=>u=o.match(D)),c&&(o.match(/\d+/g)||[]).some(D=>!o.
startsWith("انتقال")&&Number(D)>1e15)))return;let A=fn.test(o)&&String(n.id)===
String(t.ADMIN_ID).trim();if(!c&&/^\d{1,15}$/.test(o)){let D=await g(t,"SELECT kind FROM g2_wait WHERE chat=? AND id=? AND t>?",t.CHAT,n.id,l()-180);if(D&&await s(
t,"DELETE FROM g2_wait WHERE chat=? AND id=?",t.CHAT,n.id)){let Q=Number(o);c=[null,
(it,O)=>{let[me,Te,Ta]=D.kind.split(" ");return me==="trade"?ta(it,O,Q):me==="c"?
qt(it,O,Te,Ta,Q,a.message_id):At(it,O,Te,Q)}]}}if(!c&&!Object.hasOwn(fe,o)&&!A)return}
let E=await Re(t,n);if(E.banned)return i&&r("مسدود شدی.",!0);if(t.CHAT<0&&
(await s(t,"INSERT OR IGNORE INTO g2_chats(chat) VALUES(?)",t.CHAT),await s(t,"INSERT INTO g2_daily(id,day,k,v) VALUES(?,?,?,1) ON CONFLICT(id,day,k) DO UPDATE SET v=v+1",E.id,k(),"g"+t.CHAT)),i){let[A,D=""]=i.data.split(":"),[Q,...it]=D.split(
" ");if(!Object.hasOwn(ma,Q))return r();let O=await la(t,E,Q,...it);return await r(
O.toast,!!O.toast),O.text?(await fa(t,O.notify),A==="0"&&!O.shared?C(t,"sendMessage",{chat_id:t.CHAT,text:O.text,parse_mode:"HTML",reply_markup:Tt(O.owner??n.id,
O.kb)}):C(t,"editMessageText",{chat_id:t.CHAT,message_id:a.message_id,text:O.text,
parse_mode:"HTML",reply_markup:Tt(O.owner??n.id,O.kb)})):void 0}let f=a.reply_to_message,
m=f&&!f.from.is_bot?f.from.id:0,T;if(c?T=await c[1](t,E,u,m,a):Object.hasOwn(fe,
o)?T=await la(t,E,fe[o]):T=await da(t,E,o,Tt),!!T)return await fa(t,T.notify),C(
t,"sendMessage",{chat_id:t.CHAT,text:T.text,parse_mode:"HTML",reply_markup:Tt(T.
owner??n.id,T.kb),reply_parameters:{message_id:a.message_id,allow_sending_without_reply:!0}})}
async function wn(t){await qi(t),await Wi(t);let e=await re(t),i=new Date(Date.now()+
126e5),{results:a}=await w(t,"SELECT * FROM g2_chats LIMIT 20").all();for(let n of a)
e.length&&await C(t,"sendMessage",{chat_id:n.chat,text:e.join(`\n`),parse_mode:"HTML"}),i.getUTCHours()>=10&&l()-n.ev>6*3600&&(await s(t,"UPDATE g2_chats SET ev=? WHERE chat=?",l(),n.chat),await ue(t,n.chat,Tt))}

var ACH=[["car","🚗 اولین ماشین",2e4,"SELECT 1 FROM g2_cars WHERE id=?"],["biz","🏪 کاسب",2e4,"SELECT 1 FROM g2_assets WHERE id=? AND kind='biz' AND lvl>0"],["gem","💎 اولین الماس",3e4,"SELECT 1 FROM g2_players WHERE id=? AND diamond>0"],["rich","💰 میلیونر",5e4,"SELECT 1 FROM g2_players WHERE id=? AND coins+bank>=1000000"],["pro","⭐ حرفه‌ای جبهه",5e4,"SELECT 1 FROM g2_players WHERE id=? AND side_xp>=320"]];
async function extra(t,u){
let send=(chat,text,kb)=>C(t,"sendMessage",{chat_id:chat,text,...kb&&{reply_markup:{inline_keyboard:kb}}}),mc=u.my_chat_member;
if(mc){let inside=a=>["member","administrator"].includes(a);if(mc.chat.type!=="private"&&inside(mc.new_chat_member.status)&&!inside(mc.old_chat_member.status)){let c=await C(t,"getChatMemberCount",{chat_id:mc.chat.id});if(c.ok&&c.result>=20){await Re(t,mc.from);await s(t,"INSERT OR IGNORE INTO g2_ref(chat,id) VALUES(?,?)",mc.chat.id,mc.from.id)}}return!0}
let cb=u.callback_query,m=cb?cb.message:u.message,from=cb?cb.from:m?.from;if(!m||!from||from.is_bot)return!1;
let chat=m.chat.id,day=Math.floor((l()+12600)/86400),wk=Math.floor((day+5)/7),x=cb&&cb.data.match(/x:(\w+)(?: (\w+))?$/),cmd=x?x[1]:{"جایزه گروه":"group",روزانه:"day",دستاوردها:"ach",فصل:"week","راهنمای شروع":"start"}[(m.text||"").trim()];
if(m.chat.type!=="private"){let r=await g(t,"SELECT id FROM g2_ref WHERE chat=? AND done=0",chat);if(r){let n=await g(t,"SELECT COUNT(DISTINCT id) AS n FROM g2_daily WHERE k=?","g"+chat);if(n.n>=5&&await s(t,"UPDATE g2_ref SET done=1 WHERE chat=? AND done=0 AND (SELECT COUNT(*) FROM g2_ref WHERE id=? AND done=1)<2",chat,r.id)){await $(t,r.id,5e4);await send(chat,"🎉 جایزه اضافه کردن ربات به گروه (۵۰ هزار سکه) به دعوت‌کننده داده شد.")}}}
if(await s(t,"INSERT OR IGNORE INTO g2_kv(id,k,v) VALUES(0,?,1)","w"+(wk-1))){let{results:top}=await w(t,"SELECT p.id FROM g2_week k JOIN g2_players p ON p.id=k.id WHERE k.wk=? AND p.xp>k.base AND p.banned=0 ORDER BY p.xp-k.base DESC LIMIT 3",wk-1).all();for(let n=0;n<top.length;n++){let z=[2e5,1e5,5e4][n];await $(t,top[n].id,z);await send(top[n].id,`🏁 رتبه ${n+1} فصل هفته شدی: ${d(z)} سکه`)}}
await s(t,"INSERT OR IGNORE INTO g2_week(id,wk,base) SELECT id,?,xp FROM g2_players WHERE id=?",wk,from.id);
if(!cmd)return!1;
let e=await Re(t,from);if(e.banned)return!0;if(cb)await C(t,"answerCallbackQuery",{callback_query_id:cb.id});
let once=k=>s(t,"INSERT OR IGNORE INTO g2_kv(id,k,v) VALUES(?,?,1)",e.id,k),say=(text,kb)=>send(chat,`${from.first_name}\n${text}`,kb).then(()=>!0);
if(cmd==="group"){let n=await g(t,"SELECT COUNT(*) AS n FROM g2_ref WHERE id=? AND done=1",e.id),me=await C(t,"getMe",{});return say(`📣 ربات رو به گروه اضافه کن و ۵۰ هزار سکه بگیر\n• گروه حداقل ۲۰ عضو داشته باشه\n• ۵ نفر توی گروه بازی کنن\n• هر گروه یک‌بار، هر نفر حداکثر ۲ بار\nجایزه‌های گرفته‌شده: ${n.n} از ۲`,me.ok?[[{text:"➕ افزودن به گروه",url:`https://t.me/${me.result.username}?startgroup=true`}]]:void 0)}
if(cmd==="day"){let last=await g(t,"SELECT v FROM g2_kv WHERE id=? AND k='day'",e.id);if(last&&Math.floor(last.v/10)===day)return say("جایزه امروز رو گرفتی؛ فردا بیا.");
let n=last&&Math.floor(last.v/10)===day-1?Math.min(7,last.v%10+1):1,v=day*10+n;
if(!await s(t,"INSERT INTO g2_kv(id,k,v) VALUES(?,'day',?) ON CONFLICT(id,k) DO UPDATE SET v=excluded.v WHERE v/10<?",e.id,v,day))return!0;
let z=3e3+n*2e3;return say(`🎁 روز ${n}: ${d(z)} سکه`+await $(t,e.id,z))}
if(cmd==="ach"){let out=[];for(let[k,name,z,sql]of ACH){let got=await g(t,"SELECT 1 AS x FROM g2_kv WHERE id=? AND k=?",e.id,"a_"+k);if(!got&&await g(t,sql,e.id)&&await once("a_"+k)){await $(t,e.id,z);got=1}out.push(`${got?"✅":"🔒"} ${name} — ${d(z)}`)}return say("🏅 دستاوردها\n"+out.join("\n"))}
if(cmd==="week"){let{results:top}=await w(t,"SELECT p.name,p.xp-k.base AS n FROM g2_week k JOIN g2_players p ON p.id=k.id WHERE k.wk=? AND p.xp>k.base AND p.banned=0 ORDER BY n DESC LIMIT 10",wk).all();return say("🏁 فصل این هفته (تجربه کسب‌شده)\nجایزه: ۲۰۰ / ۱۰۰ / ۵۰ هزار\n"+top.map((a,n)=>`${n+1}. ${a.name} — ${a.n}`).join("\n"))}
let steps=[["انتخاب جبهه («جبهه»)",!!e.side],["یک بار کار کن («شغل»)",e.xp>0],["پول بذار بانک («واریز 1000»)",e.bank>0]],ok=steps.every(a=>a[1]),paid=ok&&await once("start");if(paid)await $(t,e.id,15e3);
return say("🧭 راهنمای شروع\n"+steps.map(a=>(a[1]?"✅ ":"⬜ ")+a[0]).join("\n")+(paid?"\n🎉 ۱۵ هزار سکه گرفتی!":ok?"\nجایزه رو گرفتی.":"\nهمه رو انجام بده و دوباره بزن: ۱۵ هزار سکه"),[[{text:"🔄 بررسی",callback_data:"x:start"}]])}
var shopSql=["CREATE TABLE IF NOT EXISTS g2_kv(id INTEGER,k TEXT,v INTEGER,PRIMARY KEY(id,k))","CREATE TABLE IF NOT EXISTS g2_mtype(id INTEGER PRIMARY KEY,m INTEGER)","CREATE TABLE IF NOT EXISTS g2_ref(chat INTEGER PRIMARY KEY,id INTEGER,done INTEGER DEFAULT 0)","CREATE TABLE IF NOT EXISTS g2_week(id INTEGER,wk INTEGER,base INTEGER,PRIMARY KEY(id,wk))","CREATE TABLE IF NOT EXISTS g2_pay(charge TEXT PRIMARY KEY,id INTEGER,coins INTEGER,stars INTEGER,t INTEGER)","CREATE TABLE IF NOT EXISTS g2_order(oid INTEGER PRIMARY KEY AUTOINCREMENT,id INTEGER,pack INTEGER,status TEXT,t INTEGER)"],
packs=[[5e4,10,45e3],[2e5,30,135e3],[5e5,60,27e4],[12e5,120,54e4],[4e6,300,135e4]];
async function shop(t,u){
let admin=String(t.ADMIN_ID).trim(),send=(chat,text,kb)=>C(t,"sendMessage",{chat_id:chat,text,...kb&&{reply_markup:{inline_keyboard:kb}}});
let q=u.pre_checkout_query;
if(q){let k=packs[Number(q.invoice_payload.split(":")[1])],ok=!!k&&q.currency==="XTR"&&q.total_amount===k[1];await C(t,"answerPreCheckoutQuery",{pre_checkout_query_id:q.id,ok,...!ok&&{error_message:"بسته نامعتبر است."}});return!0}
let cb=u.callback_query,m=cb?cb.message:u.message,from=cb?cb.from:m?.from;if(!m||!from||from.is_bot)return!1;
let chat=m.chat.id,dm=m.chat.type==="private",text=(m.text||"").trim();
let paid=m.successful_payment;
if(!cb&&paid){let k=packs[Number(paid.invoice_payload.split(":")[1])],c=paid.telegram_payment_charge_id;if(!k)return!0;await Re(t,from);
await t.DB.batch([t.DB.prepare("UPDATE g2_players SET coins=coins+? WHERE id=? AND NOT EXISTS(SELECT 1 FROM g2_pay WHERE charge=?)").bind(k[0],from.id,c),t.DB.prepare("INSERT OR IGNORE INTO g2_pay(charge,id,coins,stars,t) VALUES(?,?,?,?,?)").bind(c,from.id,k[0],k[1],l())]);
await send(chat,`✅ ${d(k[0])} سکه واریز شد.\nکد پرداخت: ${c}`);return!0}
let x=cb&&cb.data.match(/pay:(\w+)(?::(\d+))?$/);
if(x){let[,act,arg]=x,n=Number(arg),ans=(a)=>C(t,"answerCallbackQuery",{callback_query_id:cb.id,text:a,show_alert:!!a});
if(act==="ok"||act==="no"){if(String(from.id)!==admin)return await ans("فقط مدیر."),!0;
let o=await g(t,"SELECT * FROM g2_order WHERE oid=? AND status='wait'",n);if(!o)return await ans("قبلاً بررسی شده."),!0;
let k=packs[o.pack],done=t.DB.prepare("UPDATE g2_order SET status=? WHERE oid=? AND status='wait'").bind(act,n);
await t.DB.batch(act==="ok"?[t.DB.prepare("UPDATE g2_players SET coins=coins+? WHERE id=(SELECT id FROM g2_order WHERE oid=? AND status='wait')").bind(k[0],n),done]:[done]);
await send(o.id,act==="ok"?`✅ سفارش ${n} تأیید شد؛ ${d(k[0])} سکه واریز شد.`:`❌ سفارش ${n} رد شد. برای پیگیری: /paysupport`);
await ans(act==="ok"?"تأیید شد":"رد شد");return!0}
if(!dm)return await ans("خرید فقط در پیوی ربات انجام می‌شود."),!0;
let pl=await Re(t,from);if(pl.banned)return await ans("مسدود شدی."),!0;await ans();
let k=packs[n];
if(act==="s"&&k)await C(t,"sendInvoice",{chat_id:chat,title:`${d(k[0])} سکه`,description:"سکه بازی NEXORA",payload:"p:"+n,currency:"XTR",prices:[{label:"سکه",amount:k[1]}]});
else if(act==="c"&&k){if(!t.CARD_NUMBER)return await send(chat,"کارت به کارت فعال نیست."),!0;
await s(t,"DELETE FROM g2_order WHERE id=? AND status='new'",from.id);await s(t,"INSERT INTO g2_order(id,pack,status,t) VALUES(?,?,'new',?)",from.id,n,l());
await send(chat,`💳 مبلغ ${d(k[2])} تومان را واریز کنید:\n${t.CARD_NUMBER}\n${t.CARD_NAME||""}\n\nبعد عکس رسید را همین‌جا بفرستید.`)}
else await shopMenu(send,chat);return!0}
if(cb)return!1;
if(dm&&m.photo){let o=await g(t,"SELECT * FROM g2_order WHERE id=? AND status='new' AND t>?",from.id,l()-86400);if(!o)return!1;
let k=packs[o.pack],r=await C(t,"sendPhoto",{chat_id:admin,photo:m.photo[m.photo.length-1].file_id,caption:`سفارش ${o.oid}\nکاربر: ${from.first_name} (${from.id})\n${d(k[0])} سکه | ${d(k[2])} تومان\nاول واریز را در بانک چک کنید.`,reply_markup:{inline_keyboard:[[{text:"✅ تأیید",callback_data:"pay:ok:"+o.oid},{text:"❌ رد",callback_data:"pay:no:"+o.oid}]]}});
if(r.ok)await s(t,"UPDATE g2_order SET status='wait' WHERE oid=?",o.oid);
await send(chat,r.ok?"رسید دریافت شد و بعد از بررسی نتیجه اعلام می‌شود.":"ارسال رسید ناموفق بود؛ دوباره بفرستید.");return!0}
if(["فروشگاه","خرید سکه","/buy"].includes(text)){if(!dm)return await send(chat,"برای خرید سکه به پیوی ربات بیایید."),!0;await shopMenu(send,chat);return!0}
if(text.startsWith("/paysupport")){await send(chat,"برای پیگیری خرید بنویسید:\nپشتیبانی و بعد توضیح و کد پرداخت");return!0}
if(dm&&text.startsWith("پشتیبانی ")){await send(admin,`پشتیبانی از ${from.id}:\n${text.slice(9)}`);await send(chat,"پیام شما ارسال شد.");return!0}
if(String(from.id)===admin&&text.startsWith("/refund ")){let r=await g(t,"SELECT * FROM g2_pay WHERE charge=?",text.slice(8).trim());if(!r)return await send(chat,"پرداخت پیدا نشد."),!0;
let a=await C(t,"refundStarPayment",{user_id:r.id,telegram_payment_charge_id:r.charge});
if(a.ok)await s(t,"UPDATE g2_players SET coins=MAX(0,coins-?) WHERE id=?",r.coins,r.id);
await send(chat,a.ok?"ستاره پس داده شد.":"خطا: "+a.description);return!0}
return!1}
function shopMenu(send,chat){return send(chat,"🛒 فروشگاه سکه\n⭐ استارز یا 💳 کارت به کارت:",packs.map((k,n)=>[{text:`${d(k[0])} | ${k[1]}⭐`,callback_data:"pay:s:"+n},{text:`💳 ${d(k[2])} تومان`,callback_data:"pay:c:"+n}]))}
var ar={async fetch(t,e){
let i=new URL(t.url);if(i.pathname==="/setup"){if(i.searchParams.get("key")!==e.
SECRET)return new Response("forbidden",{status:403});await we(e);for(let n of sn)
await e.DB.prepare(n).run();for(let n of shopSql)await e.DB.prepare(n).run();await cn(e),await Xe(e);let a=await C(e,"setWebhook",
{url:i.origin+"/hook",secret_token:e.SECRET,allowed_updates:["message","callback_query","pre_checkout_query","my_chat_member"]});return new Response(a.ok?"OK: ربات آماده است":"خطا: "+
a.description)}if(i.pathname!=="/hook"||t.method!=="POST")return new Response("NEXORA");if(t.headers.get("x-telegram-bot-api-secret-token")!==e.SECRET)return new Response(
"forbidden",{status:403});try{let a=await t.json();await s(e,"INSERT OR IGNORE INTO g2_seen(u,t) VALUES(?,?)",a.update_id,l())&&(await extra(e,a)||await shop(e,a)||await pn(e,a)),a.update_id%500===
0&&await s(e,"DELETE FROM g2_seen WHERE t<?",l()-86400)}catch(a){console.error(a.
stack||a)}return new Response("ok")},async scheduled(t,e){await wn(e)}};export{ar as default};

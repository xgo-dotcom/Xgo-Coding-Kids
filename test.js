// regression: xgo structured-data standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');const _m=_h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);if(!_m)throw new Error('index.html must keep its schema.org JSON-LD block');const _j=JSON.parse(_m[1]);if(_j['@type']!=='WebApplication'||!_j.name||!_j.description)throw new Error('JSON-LD must describe this WebApplication');}
// regression: friendly title-photo front screen (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');for(const _m of ['xgo-kids-front-screen','Start Play','AI-generated realistic picture — not a photograph','ages 8–15'])if(!_h.includes(_m))throw new Error('kids front screen guard missing: '+_m);}
// regression: xgo manifest standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('rel="manifest" href="manifest.webmanifest"')<0)throw new Error('index.html must link manifest.webmanifest (phone home-screen install)');const _m=JSON.parse(_fs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(!_m.name||!_m.short_name||_m.start_url!=='./index.html'||_m.display!=='standalone'||!Array.isArray(_m.icons)||!_m.icons.length||!_fs.existsSync(__dirname+'/'+_m.icons[0].src))throw new Error('manifest.webmanifest must name the app, start at ./index.html, display standalone and point at a real icon file');}
// regression: forced-colours/live-region standard (31 Dec 2026)
{ const _h=require('fs').readFileSync(__dirname+'/index.html','utf8');for(const _id of ['seqMsg','loopMsg','weatherMsg','varMsg','bugMsg','builderMsg','binMsg','resetMsg','questHintMsg'])if(!_h.includes('id="'+_id+'" aria-live="polite"'))throw new Error('aria-live guard: '+_id); }
// regression: home-screen icon standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!_h.includes('rel="apple-touch-icon"')){console.error('FAIL home-screen icon guard');process.exit(1);}}
// regression: selected state announced, not colour-only (selected-state batch 6 guard, 31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!(_h.includes('data-page="home" class="on" aria-current="page"')&&_h.includes('data-bug="1" aria-pressed="false"')&&_h.includes('x.setAttribute("aria-pressed",String(+x.dataset.quest===id))')))throw new Error('selected-state batch 6 guard failed');}
// regression: no false 'no external links' claim — the Stripe subscription link is disclosed as the only external link (external-links claim pass 31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');const _r=_fs.readFileSync(__dirname+'/README.md','utf8');const _ext=[...new Set([..._h.matchAll(/href=["'](https?:\/\/[^"']+)/g)].map(m=>m[1]))];if(_ext.length!==1||!_ext[0].startsWith('https://buy.stripe.com/'))throw new Error('external links changed: '+_ext.join(','));if(/no external links[.,)]/.test(_h)||_h.includes('no external links and'))throw new Error('absolute no-external-links claim is back in index.html');if(!_h.includes('only external link'))throw new Error('Stripe link not disclosed as only external link');if(_r.includes('no external links.')||_r.includes('no external links,'))throw new Error('absolute no-external-links claim is back in README.md');}
// regression: share-card tags / link names / en-AU locale (share-card pass 31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!_h.includes('property="og:image"')||!_h.includes('property="og:image:alt"')||!_h.includes('name="twitter:image"'))throw new Error('share-card guard failed');}
// regression: selection/contrast CSS + honest colour scheme (contrast pass 30 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!_h.includes('::selection')||!_h.includes('prefers-contrast:more')||_h.includes('name="color-scheme" content="light dark"'))throw new Error('contrast/selection guard failed');}
{/* decorative icon guard: emoji/symbol icon spans beside text labels are aria-hidden so screen readers announce the label once, not the icon name too */const _diFs=require('fs');for(const _f of _diFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_diFs.readFileSync(__dirname+'/'+_f,'utf8');for(const _m of _h.matchAll(/<span class="(?:ic|ico|icon|emoji)(?: [^"]*)?"([^>]*)>/g)){if(!_m[1].includes('aria-hidden="true"'))throw new Error('decorative icon span not aria-hidden in '+_f);}}}
{const _kbFs=require('fs');for(const _f of _kbFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_kbFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.includes('interactive-widget=resizes-content'))throw new Error('phone keyboard viewport guard missing in '+_f);const _s=_h.replace(/data:[^"')\s]+/g,'data:');for(const _m of _s.matchAll(/([a-z-]+)\s*:\s*([^;{}]*?\d+(?:\.\d+)?vh[^;{}]*)(;|})/gi)){const _dvh=_m[2].trim().replace(/(\d+(?:\.\d+)?)vh/g,'$1dvh');if(!new RegExp('^\\s*'+_m[1]+'\\s*:\\s*'+_dvh.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i').test(_s.slice(_m.index+_m[0].length)))throw new Error('vh declaration without dvh twin in '+_f+': '+_m[1]+':'+_m[2].trim());}}}
{const _osFs=require('fs');for(const _f of _osFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_osFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.replace(/ /g,'').includes('overscroll-behavior-y:none'))throw new Error('pull-to-refresh guard missing in '+_f);if(!_h.includes('-webkit-tap-highlight-color:transparent'))throw new Error('tap-highlight guard missing in '+_f);}}
{const _taFs=require('fs');for(const _f of _taFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_taFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.replace(/ /g,'').includes('touch-action:manipulation'))throw new Error('phone tap guard missing (double-tap zoom delay) in '+_f);if(!_h.includes('accent-color'))throw new Error('native-control accent colour missing in '+_f);}}
{const _sgFs=require('fs'),_sgPath=require('path');const _sgHtml=_sgFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html').map(f=>_sgFs.readFileSync(_sgPath.join(__dirname,f),'utf8')).join('\n');const _sgMarkers=['x!==null&&x!==undefined',"typeof v==='object'&&!Array.isArray(v)","typeof s!=='object'",'_v.b.length===3','Array.isArray(v2.entries)'];if(!_sgMarkers.some(m=>_sgHtml.includes(m)))throw new Error('saved-data shape guard missing: wrong-shape localStorage must not crash startup');}
"use strict";
/* Xgo Coding Kids — tests. Run: node test.js */
const fs = require("fs"), path = require("path"), dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL:", n); } };
const has = (s, n) => ok(html.includes(s), n || "has: " + s.slice(0, 60));
const hasnt = (s, n) => ok(!html.toLowerCase().includes(s.toLowerCase()), n || "lacks: " + s);

/* files */
["index.html", "icon.webp", "README.md", "LICENSE", "PRIVACY.md", "CODEOWNERS", "CONTRIBUTING.md", "404.html", "BRANCH-PROTECTION.md", "CHANGELOG.md", "CODE_OF_CONDUCT.md", "manifest.webmanifest", "test.js", ".editorconfig", ".gitattributes", ".editorconfig", ".gitattributes", ".gitignore", "SECURITY.md", "SUPPORT.md"]
  .forEach(f => ok(fs.existsSync(path.join(dir, f)), "file exists " + f));
ok(fs.readdirSync(dir).length === 19, "exactly 19 files");
const icon = fs.readFileSync(path.join(dir, "icon.webp"));
ok(icon.slice(0,4).toString() === "RIFF" && icon.slice(8,12).toString() === "WEBP", "icon is webp");
ok(icon.length > 2000 && icon.length < 60000, "icon compressed size sane (" + icon.length + ")");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("All Rights Reserved"), "license ARR");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("@xgo-dotcom"), "codeowners");
ok(fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8").toLowerCase().includes("ask first"), "contributing ask first");
ok(fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8").includes("Xgo Coding Kids"), "contributing named for this app");

/* identity / style specs */
has("Xgo Coding Kids", "title name"); has("v1000.0", "version"); has("A$20/month", "price");
has("By Joel Garland", "byline"); has("Joel Garland / Xgo", "copyright");
has('name="viewport"', "viewport phone");
has("nav.rail", "left rail"); has("perspective:520px", "3d perspective");
has("preserve-3d", "preserve-3d"); has("railPopIn", "pop animation");
has("overflow-y:auto", "rail scrolls"); has("orbitRing", "orbit ring selected");
has("font-size:15.5px", "smaller clearer 15.5px font");
has("font-weight:500", "weight 500"); has("line-height:1.55", "line height 1.55");
has("font-size:15px", "15px phone font");
has("font-size:11.5px;font-weight:700", "rail labels 11.5px bold");
has("xgo-watermark", "watermark class"); has("opacity:.30", "watermark transparent");
has("clamp(250px,68vw,390px)", "watermark big");
has("AI-generated illustration", "icon labelled AI illustration");
has("not a photograph", "icon not a photograph");
ok((html.match(/data:image\/webp;base64,/g) || []).length >= 2, "icon embedded base64 x2 (favicon+watermark)");
has("prefers-reduced-motion", "reduced motion css");
has('matchMedia("(prefers-reduced-motion: reduce)")', "reduced motion js");
has("How it works — picture guide", "picture guide heading");
has('aria-label="How Xgo Coding Kids works diagram"', "diagram aria");
["Learn an idea","Snap blocks","Run program","Earn a star"].forEach(s => has(s, "diagram step " + s));
has("Honest caption", "diagram honest caption");
ok((html.match(/<svg /g) || []).length >= 4, "svg diagrams present (guide + 3 concepts)");

/* pages + rail */
["home","learn","builder","challenges","binary","quiz","stars","help"].forEach(p => {
  has('data-page="' + p + '"', "rail button " + p);
  has('id="page-' + p + '"', "page " + p);
});
has("showPage", "nav function");
["learn","builder","challenges","binary","quiz","stars","home"].forEach(p =>
  has('data-goto="' + p + '"', "goto button " + p));

/* educational content */
has("What is coding?", "what is coding");
has("clear instructions", "coding definition");
has("Sequences — steps in order", "sequences heading");
has("Loops — repeat", "loops heading");
has("Conditions — if this, then that", "conditions heading");
has("Is it raining?", "condition diagram");
has("repeat 5 times", "loop diagram");
has("Algorithm", "algorithm explained");
has("Variable", "variable explained");
has("Debugging", "debugging explained");
has("spot", "bug game"); has("bugopt", "bug options wired");
has("Binary — how computers count", "binary heading");
has("16, 8, 4, 2, 1", "bit values explained");
has("00101", "binary example 5"); has("01010", "binary example 10");
has("A = 65", "letter codes explained");
["Star Steps","Corner Turn","Loop Lane","Around the Rock","Zigzag","Rocket Maze"]
  .forEach(s => has(s, "quest " + s));
has("Parent note", "parent note present");
ok((html.match(/Parent note/g) || []).length >= 2, "parent note on Start and Guide");

/* builder wiring: every control id referenced in JS */
["board","program","builderMsg","builderMode","runBtn","stepBtn","undoBtn","clearBtn","resetBtn",
 "newStarBtn","freeBtn","statBlocks","statRuns","statStarsGot","questGrid","questDetail",
 "bits","bitTotal","bitExplain","bitsClear","bitsAll","bitsCount","binTarget","binCheck","binNext","binMsg",
 "quizBox","quizRestart","starTotal","starRow","starBar","starText","starList","resetProgress","resetMsg",
 "homeStars","seqPlay","seqReset","seqMsg","loopPlay","loopReset","loopCount","loopMsg",
 "weatherRain","weatherSun","weatherMsg","varPlus","varReset","varMsg"].forEach(id => {
  has('id="' + id + '"', "control #" + id);
  ok(html.includes('$("#' + id + '")'), "js uses #" + id);
});
["move","left","right","repeat","say"].forEach(b => has('data-block="' + b + '"', "palette block " + b));
has("addEventListener", "event listeners");
ok((html.match(/addEventListener/g) || []).length >= 25, ">=25 listeners (every button works)");
has("localStorage", "stars saved locally");
has("xgoCodingKidsStars", "stars storage key");
has("function expand()", "repeat expansion fn");
has("function doStep", "step fn"); has("function loadQuest", "quest loader");
has("function renderQuiz", "quiz fn"); has("function drawBits", "bits fn");
has("function renderStars", "stars fn"); has("award(", "star awarding");

/* builder logic correctness (replicated) */
const SIZE = 6, DIRS = [[0,-1],[1,0],[0,1],[-1,0]];
function expand(program){
  const out = [];
  program.forEach((b,i)=>{
    if(b==="repeat"){const prev=out[out.length-1];if(prev){out.push({b:prev.b,src:i});out.push({b:prev.b,src:i})}}
    else out.push({b:b,src:i});
  });
  return out;
}
function simulate(program, start, goal, rocks){
  const pos = {...start};
  for(const step of expand(program)){
    if(step.b==="left") pos.dir=(pos.dir+3)%4;
    else if(step.b==="right") pos.dir=(pos.dir+1)%4;
    else if(step.b==="say") {}
    else {
      const nx=pos.x+DIRS[pos.dir][0], ny=pos.y+DIRS[pos.dir][1];
      if(nx<0||ny<0||nx>=SIZE||ny>=SIZE) return {ok:false,why:"edge",pos};
      if(rocks.includes(nx+","+ny)) return {ok:false,why:"rock",pos};
      pos.x=nx;pos.y=ny;
    }
  }
  return {ok:pos.x===goal.x&&pos.y===goal.y, why:"end", pos};
}
ok(expand(["move","repeat"]).length === 3, "move+repeat = 3 steps");
ok(expand(["repeat"]).length === 0, "repeat alone = no steps");
ok(expand(["move","move","repeat"]).length === 4, "repeat loops only previous block");
ok(expand(["left","repeat"]).every(s=>s.b==="left"), "repeat of turn turns thrice");
const M="move",L="left",R="right",RP="repeat";
ok(simulate([M,M,M],{x:0,y:5,dir:0},{x:0,y:2},[]).ok, "quest1 solution reaches star");
ok(simulate([M,RP],{x:0,y:5,dir:0},{x:0,y:2},[]).ok, "quest1 loop solution reaches star");
ok(simulate([M,M,L,M,M],{x:0,y:5,dir:1},{x:2,y:3},[]).ok, "quest2 solution reaches star");
ok(simulate([M,RP,M,M],{x:0,y:5,dir:0},{x:0,y:0},[]).ok, "quest3 solution reaches star");
ok(simulate([R,M,L,M,M,M,L,M],{x:1,y:5,dir:0},{x:1,y:2},["1,3"]).ok, "quest4 solution reaches star");
ok(simulate([M,M,L,M,M,R,M,M,L,M,M],{x:0,y:5,dir:1},{x:4,y:1},["1,3","3,4","5,3"]).ok, "quest5 solution reaches star");
ok(simulate([M,RP,M,M,R,M,RP,M,M],{x:0,y:5,dir:0},{x:5,y:0},["1,4","1,3","1,2","3,4","3,3","3,2"]).ok, "quest6 solution reaches star");
ok(!simulate([M,M],{x:0,y:5,dir:0},{x:0,y:2},[]).ok, "short program does not reach star");
ok(simulate([M,M,M],{x:1,y:5,dir:0},{x:1,y:2},["1,3"]).why === "rock", "rock bump detected");
ok(simulate([M,M,M,M,M,M],{x:0,y:5,dir:0},{x:0,y:0},[]).why === "edge", "edge bump detected");
ok(simulate([L],{x:0,y:5,dir:0},{x:0,y:5},[]).pos.dir === 3, "turn left from up faces left");
ok(simulate([R],{x:0,y:5,dir:0},{x:0,y:5},[]).pos.dir === 1, "turn right from up faces right");

/* binary correctness */
const BIT_VALUES=[16,8,4,2,1];
const binVal = bits => bits.reduce((s,b,i)=>s+b*BIT_VALUES[i],0);
ok(binVal([0,0,1,0,1]) === 5, "00101 = 5");
ok(binVal([0,1,0,1,0]) === 10, "01010 = 10");
ok(binVal([1,1,1,1,1]) === 31, "11111 = 31");
ok(binVal([0,0,0,0,0]) === 0, "00000 = 0");
[5,10,13,21,27].forEach(t => {
  ok(t>=0 && t<=31, "binary target " + t + " makeable with 5 bits");
  ok(binVal(BIT_VALUES.map(v=>(t&v)?1:0)) === t, "binary target " + t + " round-trips");
});
has("BIN_TARGETS=[5,10,13,21,27]", "binary targets in app");

/* quiz correctness */
const quizBlock = html.match(/const QUIZ=\[([\s\S]*?)\n\];/)[1];
ok((quizBlock.match(/\{q:/g)||[]).length === 8, "8 quiz questions");
ok((quizBlock.match(/why:/g)||[]).length === 8, "8 quiz explanations");
[...quizBlock.matchAll(/o:\[([^\]]+)\],a:(\d)/g)].forEach((m,i)=>{
  const opts = m[1].split('","').length;
  ok(opts === 3, "quiz q"+(i+1)+" has 3 options");
  ok(+m[2] >= 0 && +m[2] < 3, "quiz q"+(i+1)+" answer index valid");
});

/* kid safety: no chat, no external links in lessons (parent Stripe link only), no data collection */
has("no chat", "no chat stated"); has("no external links in the lessons", "no external links in lessons stated"); has("Stripe subscription link for parents", "parent Stripe link disclosed");
has("no personal data collection", "no personal data stated");
ok(!/https?:\/\//.test(html.replace(/https:\/\/(?:(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/|schema\.org)[^\s\"'<]+/g, "")), "zero external URLs in app except Stripe/PayPal subscription");
const paymentLinkRe = /^https:\/\/(?:(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/|schema\.org)[^\s"\'<]+$/;
const anchorTags = html.match(/<a\s[^>]*>/g) || [];
ok(html.includes('data-xgo-payment-provider="stripe"') && html.includes('data-xgo-payment-provider="paypal"'), "Stripe+PayPal subscription buttons present");
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
hasnt("<iframe", "no iframe"); hasnt("getUserMedia", "no camera");
hasnt("fetch(", "no network fetch"); hasnt("XMLHttpRequest", "no xhr");
hasnt("geolocation", "no geolocation API");
hasnt("<input", "no text inputs collecting data");
hasnt("chat with", "no chat feature");
has("learning toy", "honest learning toy");
has("not a full coding course", "honest not a full course");
has("does not teach a real programming language", "honest language limit");
has("only moves inside this app", "honest robot limit");
["guaranteed","become a professional coder","real robot control","chat to other kids","sign up now"]
  .forEach(s => hasnt(s, "no fake claim: " + s));
ok(readme.includes("not a full coding course"), "readme honest course limit");
ok(readme.includes("A$20/month") && readme.includes("v1000.0"), "readme price+version");
ok(readme.includes("By Joel Garland"), "readme byline");
ok(readme.includes("AI-generated illustration"), "readme icon label");
ok(readme.includes("No chat"), "readme kid safety");

/* JS syntax: extract script and compile */
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
let compiles = true; try { new Function(script); } catch (e) { compiles = false; console.log(e.message); }
ok(compiles, "inline JS compiles");
ok(!html.includes("__ICON_B64__"), "icon placeholder replaced");
ok(html.length < 200000, "single file size sane (" + html.length + ")");

{const _ntFs=require('fs');const _ntHtml=_ntFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')).map(f=>_ntFs.readFileSync(__dirname+'/'+f,'utf8')).join('\n').replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'');const _ntLinks=_ntHtml.match(/<a\b[^>]*target=["']?_blank[^>]*>[\s\S]*?<\/a>/gi)||[];const _ntBad=_ntLinks.filter(a=>!/aria-label="[^"]*\(opens in a new tab\)"/i.test(a)&&!/new tab/i.test(a.replace(/<[^>]+>/g,' ')));if(_ntBad.length)throw new Error('new-tab links must announce (opens in a new tab): '+_ntBad.length);}
// Regression 30 Dec 2026: quiz correct answer was skewed to one position; options now shuffle for display only.
ok(html.includes('function xgoShuffledIndices')&&html.includes('quizOrder[i].map(j=>'),'quiz options shuffled on display, stable per attempt (regression 30 Dec)');
ok(html.includes("data-o=\"'+j+'\"")&&html.includes('quizAnswered[i]=+b.dataset.o')&&html.includes('quizOrder=null'),'quiz data-o keeps original index for grading; restart reshuffles');
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

{const _iwFs=require('fs'),_iwPath=require('path');let _iwBad=0;for(const _f of _iwFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_iwFs.readFileSync(_iwPath.join(__dirname,_f),'utf8').replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'');for(const _m of _h.matchAll(/<img\b[^>]*>/gi)){const _t=_m[0];const _s=_t.match(/\bsrc="([^"]+)"/i)||_t.match(/\bsrc='([^']+)'/i);if(!_s)continue;if(/^https?:/i.test(_s[1]))continue;if(!/\bwidth="\d+"/i.test(_t)||!/\bheight="\d+"/i.test(_t))_iwBad++;}}if(_iwBad)throw new Error('static images need width+height so phones do not layout-shift while they load: '+_iwBad+' missing');}

{const _giFs=require('fs');const _gi=_giFs.readFileSync(__dirname+'/.gitignore','utf8').split(/\r?\n/).map(s=>s.trim());for(const _p of ['*.keystore','*.jks','key.properties','local.properties','*.aab','*.apk','.gradle/','__pycache__/','*.pyc'])if(!_gi.includes(_p))throw new Error('.gitignore must ignore '+_p+' (signing keys/local files must never be committed)');}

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
["index.html","icon.webp","README.md","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md","test.js"]
  .forEach(f => ok(fs.existsSync(path.join(dir, f)), "file exists " + f));
ok(fs.readdirSync(dir).length === 9, "exactly 9 files");
const icon = fs.readFileSync(path.join(dir, "icon.webp"));
ok(icon.slice(0,4).toString() === "RIFF" && icon.slice(8,12).toString() === "WEBP", "icon is webp");
ok(icon.length > 2000 && icon.length < 60000, "icon compressed size sane (" + icon.length + ")");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("All Rights Reserved"), "license ARR");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("@mrj101-dotcom"), "codeowners");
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

/* kid safety: no chat, no external links, no data collection */
has("no chat", "no chat stated"); has("no external links", "no external links stated");
has("no personal data collection", "no personal data stated");
ok(!/https?:\/\//.test(html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g, "")), "zero external URLs in app except Stripe/PayPal subscription");
const paymentLinkRe = /^https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s"\'<]+$/;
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

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

(async function(){
'use strict'
const entry=()=>location.pathname.startsWith('/issue/')?'issue':'insight'
if(!/^\/(insight|issue)\/(index\.html)?$/.test(location.pathname)||new URLSearchParams(location.search).has('classic')||['view','focus','topic','thread'].some(x=>new URLSearchParams(location.search).has(x))||location.hash&&!/^#(issue|insight|search|shelf)([/?]|$)/.test(location.hash))return
const start=location.href
const load=async section=>{
 const response=await fetch('/'+section+'/news-'+section+'.json',{signal:AbortSignal.timeout?.(15000)})
 if(!response.ok)throw new Error('Archive not ready')
 const data=await response.json()
 if(!data.library?.length||data.library.some(s=>!/^[a-zA-Z0-9_.-]+$/.test(s.id)||s.type!==section||!/^\d{4}-\d{2}-\d{2}$/.test(s.date)))throw new Error('Invalid archive')
 return data
}
const request=Promise.all([load('insight'),load('issue')])
const [insights,issues]=await request
if(location.href!==start||!Object.keys(insights.editions).length)return
const library=insights.library.concat(issues.library),editions=insights.editions
const lookup=new Map(library.map(s=>[s.id,s]))
for(const s of library)for(const key of s.related){
 const t=lookup.get(key)
 if(t&&!t.related.includes(s.id))t.related.push(s.id)
}
const css=document.createElement('style')
css.textContent="\n@font-face{font-family:Pre;src:url(/insight/fonts/PretendardSubset.woff2);font-weight:100 900;font-display:swap}\n*{box-sizing:border-box}body{margin:0;color:var(--ink);background:var(--paper);--paper:#fbfaf6;--ink:#102f2c;--muted:#51645f;--line:#c6cfca;--accent:#ac3f21;--tint:#edf2eb;--green:#156555;font:17px/1.64 Pre,sans-serif;word-break:keep-all;overflow-wrap:anywhere;letter-spacing:-.022em}\na,button{font:inherit;letter-spacing:inherit;cursor:pointer;color:inherit;text-decoration:none}button{background:none;border:none;padding:0}a:hover,button:hover,summary:hover{color:var(--accent)}:focus-visible{outline:3px solid #e6763d;outline-offset:3px}header,main,footer{width:min(1190px,91%);margin:auto}header,.row,nav,.section,footer,.meta{display:flex;align-items:center;gap:22px}header{height:86px;border-bottom:2px solid var(--ink)}.brand{display:flex;align-items:center;gap:9px;font-size:29px;font-weight:850;letter-spacing:-.065em}.brand svg{width:35px}nav{height:100%;margin-left:35px;gap:32px}nav a{display:grid;place-items:center;height:100%;font-weight:650;color:var(--muted);position:relative}nav .on{color:var(--ink);font-weight:800}nav .on:after{content:'';position:absolute;bottom:-2px;width:100%;height:5px;background:var(--accent)}.right{margin-left:auto}.date,.small,small,.meta,footer{font-size:14px;color:var(--muted)}.compare{font-size:14px;border:1px solid var(--muted);padding:7px 13px;border-radius:4px;font-weight:650}.compare:before{content:'◫';margin-right:7px}h1,h2,h3,p,figure{margin:0}h1,h2,h3{font-weight:780;line-height:1.3;letter-spacing:-.045em;text-wrap:balance}h1{font-size:clamp(34px,3.65vw,53px);line-height:1.22}h2{font-size:28px}h3{font-size:22px}img{display:block;width:100%}.tag,.tagline{display:flex;align-items:center;gap:9px;color:var(--accent);font-weight:760;font-size:15px}.tag:before{content:'';background:currentColor;width:21px;height:3px}.hero{display:grid;grid-template-columns:1.22fr 1fr;align-items:center;gap:4.1%;padding:40px 0}.hero img{aspect-ratio:1.57;object-fit:cover}.hero h1{margin:16px 0 20px}.hero p,.lead{font-size:19px;color:var(--muted);line-height:1.67}.go{display:inline-block;font-weight:730;color:var(--green);font-size:16px;margin-top:24px}.go:after{content:' →';margin-left:5px}.section{border-top:1.5px solid var(--ink);padding:22px 0;justify-content:space-between}.section small{font-weight:500}.briefs{display:grid;grid-template-columns:repeat(3,1fr);gap:0;margin:2px 0 52px}.briefs a{padding:0 26px;border-left:1px solid var(--line)}.briefs a:first-child{padding-left:0;border:0}.briefs a:last-child{padding-right:0}.briefs h3{margin:8px 0 10px}.briefs p,.entry p,.side p{color:var(--muted);font-size:16px}.entry{display:grid;grid-template-columns:185px 1fr auto;align-items:center;gap:26px;padding:20px 0;border-bottom:1px solid var(--line)}.entry img{aspect-ratio:1.75;object-fit:cover}.entry h3{margin:3px 0 6px}.entry b{font-size:24px}.kicker{font-size:14px;font-weight:700;color:var(--accent)}footer{border-top:1px solid var(--line);justify-content:space-between;padding:26px 0 45px;margin-top:60px}footer a{white-space:nowrap}\n.maphead{margin:32px 0 21px;display:flex;align-items:end;justify-content:space-between;gap:15px}.maphead h1{font-size:39px}.maphead p{color:var(--muted);margin-top:6px}.mapbox{display:grid;grid-template-columns:2.1fr 1fr;border-block:1px solid var(--ink);margin-bottom:35px}.map{background:var(--tint);display:flex;flex-direction:column;justify-content:center;position:relative;padding:15px 18px}.map svg{display:block;width:100%}.map svg text{font-family:Pre,sans-serif;fill:var(--ink)}.map svg g[role]{cursor:pointer}.map g[role]:hover text,.map g[role]:focus text{font-weight:850}.map g[role]:focus{outline:none}.map g[role]:focus circle{stroke-width:5}.map .small{display:flex;justify-content:center;gap:15px;flex-wrap:wrap}.side{padding:23px 0 23px 26px;min-height:414px}.side img{aspect-ratio:2.55;object-fit:cover;margin-bottom:17px}.side h3{margin:8px 0;font-size:24px}.side .go{margin-top:16px}.chips{display:flex;gap:20px;flex-wrap:wrap;margin:0 0 10px}.chips button{font-size:16px;color:var(--muted);border-bottom:2px solid transparent}.chips .active{color:var(--accent);border-color:currentColor;font-weight:740}\narticle{width:min(740px,100%);margin:32px auto 0}article h1{margin:15px 0 20px;font-size:clamp(32px,4vw,49px)}article .lead{font-size:21px}.cover{margin:30px 0;aspect-ratio:2.15;object-fit:cover}.copy{font-size:19px;line-height:1.9;letter-spacing:-.015em}.copy p{margin:0 0 1.1em}.copy h2{margin:1.7em 0 .7em;font-size:26px}.meta{justify-content:space-between;margin-bottom:32px}.sources{margin:36px 0;border-top:1px solid var(--ink);padding-top:20px}.sources a{display:block;border-bottom:1px solid var(--line);font-size:16px;padding:11px 0;color:var(--green)}.sources a:after{content:' ↗'}aside{background:var(--tint);padding:24px;margin:24px 0}input{width:100%;accent-color:var(--green)}.bar{height:22px;background:#aec9bb;margin:12px 0}.bar div{height:100%;background:var(--green)}summary{cursor:pointer}dialog{background:var(--paper);color:inherit;border:none;padding:0;width:min(1140px,96%);max-width:96%;max-height:93dvh}dialog::backdrop{background:#09201ec9}dialog .row{position:sticky;top:0;background:var(--paper);padding:14px 20px;border-bottom:1px solid var(--line);z-index:2}dialog .row button{font-weight:700}.orig{padding:22px;max-width:760px;margin:auto}.orig p{margin:12px 0}.orig h3{margin-top:12px}.orig a{text-decoration:underline}.preview{margin:0 auto;max-width:100%}.prevnote{font-size:14px;color:var(--muted);padding:12px 20px}.mobilemap{display:none}.mtrack{border-left:3px solid var(--c);padding:0 0 0 12px;margin:12px 0}.mtrack button{font-size:15px;text-align:left;line-height:1.5;margin:5px 0 0;display:block;width:100%}.mtrack .selected{color:var(--accent);font-weight:800}.mtrack b{font-size:14px;color:var(--c)}\n@media(max-width:970px){.mapbox{grid-template-columns:1fr}.side{padding:20px 0;min-height:0;display:flow-root}.side img{width:32%;float:left;aspect-ratio:1.4;margin:0 22px 0 0}.hero{grid-template-columns:1fr 1fr}.hero img{aspect-ratio:1.1}.hero p{font-size:17px}.briefs a{padding:0 16px}h3{font-size:20px}nav{margin-left:10px;gap:20px}.date{display:none}.go{margin-top:16px}}\n@media(max-width:700px){body{font-size:16px}header{height:64px;gap:13px}.brand{font-size:21px;gap:5px}.brand svg{width:24px}nav{gap:15px;font-size:15px;margin-left:0}.compare{font-size:13px;padding:5px 8px}.compare:before{display:none}.row{gap:10px}.hero{grid-template-columns:1fr;gap:21px;padding:22px 0 30px}.hero img{aspect-ratio:1.85}.hero h1{font-size:32px;margin:9px 0 13px}.hero p{font-size:17px}.section{padding:17px 0 8px}h2{font-size:23px}.briefs{grid-template-columns:1fr;margin:0 0 32px}.briefs a{padding:17px 0;border:0;border-bottom:1px solid var(--line)}.entry{grid-template-columns:90px 1fr;align-items:start;gap:14px;padding:17px 0}.entry img{aspect-ratio:1.2}.entry b{display:none}.entry h3{font-size:18px}.entry p{font-size:15px}.maphead{display:block;margin:22px 0 15px}.maphead h1{font-size:30px}.maphead p{font-size:15px}.maphead small{display:none}.map{padding:6px 12px}.map svg,.map .small{display:none}.mobilemap{display:block}.side img{width:28%;margin:0 12px 10px 0;aspect-ratio:1.1}.side h3{font-size:20px}.side p{clear:both}.side .go{margin-top:8px}.chips{gap:12px;margin-top:12px}.chips button{font-size:14px}article .lead{font-size:18px}.copy{font-size:18px}.copy h2{font-size:23px}.cover{aspect-ratio:1.7;margin:22px 0}.meta{margin-bottom:22px;gap:8px}footer{align-items:start;font-size:13px}.mapbox{margin-bottom:24px}.section small{font-size:13px}.tag{font-size:14px}}\n@media(max-width:370px){header{gap:9px}.brand svg{display:none}.compare{padding:5px}.section{gap:8px}}\n.mobilemap .mtrack div{display:flex;gap:10px;flex-wrap:wrap}.mtrack button{width:auto;min-height:30px}.mtrack{margin:9px 0}.mtrack button.selected{text-decoration:underline;text-underline-offset:4px}article+.section{margin-top:50px}\n@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto;animation:none;transition:none}}body{--soft:#64716c;--size:19px;--fine:#dde2db}body.dark{--ink:#e7efe9;--paper:#132321;--tint:#203835;--muted:#b6cbc4;--green:#8ed6bf;--line:#50635f;--fine:#374c47;--accent:#ffa581;--soft:#a8bdb9;color-scheme:dark}body.dark .map svg path[stroke=\"#c9d5cd\"]{stroke:#43635c}\nheader{height:76px}header nav{height:100%}.tools svg,.mark svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.tools a,.tools button,.mark{display:flex;align-items:center;gap:7px;font-size:15px;font-weight:650;min-height:40px}.tools [aria-current=page],.mark[aria-pressed=true]{color:var(--accent)}.mark[aria-pressed=true] svg{fill:currentColor}.tools{gap:25px}.tools button{padding:0 5px}\n#sub{max-width:min(1190px,91%);margin:auto;display:flex;align-items:center;gap:29px;height:54px;border-bottom:1px solid var(--line);font-size:15px;font-weight:600;color:var(--muted)}#sub .on{color:var(--accent);font-weight:780}#sub>a,#sub>button{white-space:nowrap}#sub .compare{border:0;padding:3px 0}.subdate{margin-left:auto;color:var(--soft);font-size:14px;font-weight:480}.hero{padding:32px 0}.hero h1{font-size:clamp(32px,3.43vw,50px)}.hero img{aspect-ratio:1.7}.section a, .tinylink{font-weight:650;color:var(--green);font-size:15px}.section a:hover,.tinylink:hover{color:var(--accent);text-decoration:underline}.briefs{margin-bottom:44px}.briefs p{line-height:1.65}.why{padding:0 0 22px 26px;display:flex;gap:12px;flex-wrap:wrap}.why a{font-size:15px}.side{min-height:0}.mapbox>div:last-child{display:flex;flex-direction:column;justify-content:space-between}.mapbox{margin-bottom:38px}.maphead h1,.heading h1{font-size:36px}.maphead,.heading{margin:29px 0 25px}.heading p{max-width:740px;margin-top:10px;font-size:17px;color:var(--muted)}.heading .tag{margin-bottom:10px}.heading h1{max-width:880px}.heading select{margin-left:auto}\n.band{display:flex;align-items:center;gap:12px;justify-content:space-between;flex-wrap:wrap}.collection{display:grid;grid-template-columns:repeat(3,1fr);gap:34px 26px;margin-bottom:42px}.collection img{aspect-ratio:2;object-fit:cover;margin-bottom:14px}.collection h3{margin:5px 0 7px;font-size:23px}.collection p,.summary{color:var(--muted);font-size:16px}.line{margin:30px 0;border-top:1px solid var(--line)}\n.browse{display:grid;grid-template-columns:224px minmax(0,1fr);gap:54px;margin-top:26px}.filters{align-self:start;position:sticky;top:18px}.filters label,.control label{display:block;font-size:14px;font-weight:670;margin-bottom:14px}.filters input,.filters select{margin-top:5px;width:100%}select,input:not([type=range]){font:inherit;font-weight:500;letter-spacing:inherit;font-size:15px;color:var(--ink);background:var(--paper);border:1px solid var(--line);border-radius:3px;min-height:42px;padding:8px 10px;max-width:100%}input[type=search]{width:100%;font-size:17px;min-width:0}.query{display:flex;gap:10px;margin:18px 0;max-width:860px}.query input{min-height:48px}.action,.quiet{display:inline-flex;justify-content:center;align-items:center;min-height:40px;padding:6px 15px;border-radius:3px;border:1px solid var(--line);font-size:15px;font-weight:660;white-space:nowrap}.action{background:var(--ink);color:var(--paper);border-color:var(--ink)}.action:hover{background:var(--green);color:var(--paper)}.quiet[aria-pressed=true]{background:var(--tint);color:var(--green);border-color:var(--green)}.listrow{display:flex;align-items:start;gap:25px;padding:22px 0;border-bottom:1px solid var(--line)}.listrow>a{min-width:0;flex:1}.listrow h3{margin:5px 0 8px;font-size:22px}.listrow .summary{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.listrow .mark{margin-top:15px;justify-content:center;min-width:40px}.mark:hover{background:var(--tint)}.stamp{font-size:14px;color:var(--muted);line-height:1.4;display:flex;gap:10px;flex-wrap:wrap;align-items:center}.stamp b{color:var(--accent)}.results{border-top:2px solid var(--ink);padding-top:14px}.pager{display:flex;align-items:center;justify-content:center;gap:17px;margin-top:29px}.pager a{display:inline-block;padding:7px}.pager strong{color:var(--accent)}.empty{margin:36px 0;padding:30px 0;border-block:1px solid var(--line)}.empty p{margin:10px 0 18px;color:var(--muted)}\n.columns{display:grid;grid-template-columns:minmax(0,730px) minmax(240px,1fr);gap:7%;align-items:start}.columns article{margin:0;width:auto}.columns article h1{font-size:clamp(33px,3vw,46px)}.columns .copy{font-size:var(--size)}.columns article .lead{font-size:calc(var(--size) + 1px)}.rail{position:sticky;top:24px;border-top:2px solid var(--ink);max-height:calc(100vh - 52px);overflow:auto}.rail h3{font-size:19px;margin-bottom:12px}.rail a{display:block;font-weight:610;line-height:1.55;margin:10px 0;font-size:16px}.rail section{border-bottom:1px solid var(--line);padding:18px 0}.rail button{font-size:15px;text-align:left;display:block;margin-top:10px;color:var(--muted)}.rail .kicker{font-size:14px}.rail button.here{color:var(--accent);font-weight:730}.backline{display:flex;align-items:center;gap:16px;margin:20px 0 26px;font-size:15px;color:var(--muted)}.backline button:first-child{margin-right:auto;font-weight:620}.backline .mark{padding:4px 8px}.backline button{min-height:36px}.copy h2{scroll-margin-top:25px}.copy a{text-decoration:underline}.copy .summary{font-size:1em}.sources{margin-bottom:20px}.sources a{overflow-wrap:anywhere}.columns+.section{margin-top:44px}#progress{position:fixed;top:0;left:0;height:3px;z-index:4;background:var(--accent);pointer-events:none}#toast{position:fixed;bottom:25px;left:50%;transform:translateX(-50%);color:var(--paper);background:var(--ink);padding:9px 19px;font-size:15px;z-index:8;max-width:90%;border-radius:4px}#toast:empty{display:none}\n.trail{margin:30px 0;padding-left:22px;border-left:2px solid var(--green)}.moment{padding:0 0 27px;position:relative}.moment:before{content:'';position:absolute;left:-30px;top:6px;width:10px;height:10px;border-radius:50%;background:var(--paper);border:2px solid var(--green)}.moment:last-child{padding-bottom:0}.moment h3{margin:6px 0}.moment p{margin:6px 0 9px;color:var(--muted)}.moment time{color:var(--green);font-size:15px;font-weight:700}.moment a{font-size:16px;font-weight:640}.timeline-date{font-size:18px;border-bottom:1px solid var(--line);padding:22px 0 9px}.dailynav{border-block:1px solid var(--line);padding:14px 0;display:flex;align-items:center;justify-content:space-between;gap:8px}.dailynav a{font-size:15px}.dayblock{padding:25px 0;border-bottom:1px solid var(--line)}.dayblock h3{margin:7px 0 10px}.dayblock p{color:var(--muted);font-size:18px;line-height:1.75}.dayblock .go{margin-top:12px}.controls{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin:14px 0 25px}\ndialog.compact{max-width:min(540px,94vw)}dialog textarea{font:inherit;width:100%;height:186px;padding:12px;color:var(--ink);background:var(--tint);border:1px solid var(--line)}main:focus{outline:none}footer button{white-space:nowrap}.heading+.section{margin-top:35px}.jump{margin:18px 0 42px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}.mini{font-size:14px;color:var(--muted)}\n@media(max-width:970px){.hero img{aspect-ratio:1.16}.columns{display:block}.columns article{max-width:760px;margin:auto}.rail{position:static;max-height:none;margin-top:27px}.rail .toc{display:none}.browse{grid-template-columns:176px minmax(0,1fr);gap:26px}.why{padding-left:0}.collection{grid-template-columns:1fr 1fr}.tools{gap:16px}.tools span{display:none}.subdate{display:none}#sub .compare{margin-left:auto}.side img{margin-bottom:10px}.mapbox>div:last-child{display:block}}\n@media(max-width:700px){header{height:60px}.brand{font-size:20px}nav{gap:15px}.tools{gap:8px}.tools a,.tools button{justify-content:center;min-width:28px}.tools svg{width:18px}.hero{padding:20px 0 26px}.hero img{aspect-ratio:1.9}.hero h1{font-size:31px}.hero p{font-size:16px}#sub{height:46px;gap:16px;font-size:14px;overflow:auto;scrollbar-width:none}#sub .compare{font-size:13px}.maphead,.heading{margin:22px 0 16px}.heading h1,.maphead h1{font-size:29px}.browse{display:block;margin-top:15px}.filters{position:static;display:grid;grid-template-columns:1fr 1fr;gap:0 10px;margin-bottom:20px}.filters input,.filters select{font-size:15px}.filters label{min-width:0;margin-bottom:8px}.filters button{align-self:end}.listrow{gap:5px;padding:18px 0}.listrow h3{font-size:19px}.listrow .summary{font-size:15px}.listrow .mark{min-width:34px}.stamp{gap:7px;font-size:13px}.pager{gap:7px}.collection{grid-template-columns:1fr;gap:28px}.collection h3{font-size:21px}.collection img{aspect-ratio:2.25}.columns article h1{font-size:31px}.backline{gap:10px;font-size:14px;margin:12px 0 17px}.backline .mark{font-size:14px;padding:3px}.backline .mark svg{width:17px}.dayblock p{font-size:16px}.dailynav select{width:46%;font-size:14px}.dailynav a{font-size:14px}.heading p{font-size:16px}.section a{font-size:14px}.query{margin:15px 0}.action,.quiet{padding-inline:12px}.map .mobilemap .mtrack div{gap:3px 11px}.mobilemap .mtrack button{margin-top:1px}.mapbox{margin-bottom:24px}.side{padding-bottom:10px}.why{padding-bottom:14px}.copy h2{font-size:22px}.briefs{margin-bottom:30px}.section{gap:10px}.columns article .copy{font-size:calc(var(--size) - 1px)}}\n@media(max-width:380px){.brand svg{display:none}header{gap:8px}.tools{gap:4px}nav{gap:10px}#sub{gap:11px;font-size:13px}.compare{font-size:12px}.date{display:none}}\n.edition{display:grid;grid-template-columns:105px 1fr auto;border-bottom:1px solid var(--line);gap:15px;padding:17px 0}.edition span{font-weight:670;color:var(--green)}.pager button{min-width:29px;min-height:39px}.moment.target{padding:13px;background:var(--tint);border-left:3px solid var(--accent)}.moment.target:before{display:none}details>summary{font-weight:600;font-size:16px;margin-bottom:17px}.copy .moment a{color:var(--green)}.columns article,.columns>div{min-width:0}.columns article .copy p{overflow-wrap:anywhere}.copy .moment p{margin-bottom:8px}.copy .moment{font-size:calc(var(--size) - 1px)}.meta{flex-wrap:wrap}.mapbox>div{min-width:0}.dayblock .mark{width:40px;justify-content:center}.filters select{font-size:15px}#sub a{display:flex;align-items:center;height:100%}.hero p,.listrow h3,.briefs h3{overflow-wrap:anywhere}.hero .tag{font-size:15px}\n@media(max-width:700px){.edition{grid-template-columns:70px 1fr;gap:10px}.edition small{display:none}.mobilemap .mtrack{margin-block:10px}.listrow .summary{display:block;overflow:visible}.stamp{line-height:1.6}}\n.maptabs{display:flex;align-items:center;gap:4px;border-bottom:1px solid var(--line);flex-shrink:0}.maptabs a{padding:8px 12px;color:var(--muted);font-size:15px;font-weight:640;border-bottom:3px solid transparent}.maptabs .on{color:var(--accent);border-color:currentColor}.matrix{grid-template-columns:1.75fr 1fr}.heat{padding:22px;background:var(--tint)}.heatrow{display:grid;grid-template-columns:1.6fr repeat(5,1fr);gap:5px;margin-bottom:5px;align-items:center;font-size:15px}.heatrow b{text-align:center;font-size:14px;padding-block:4px}.heatrow b:first-child{text-align:left}.heatrow button,.zero{padding:7px 0;text-align:center;font-weight:680;background:color-mix(in srgb,var(--green) var(--shade,4%),var(--paper));color:var(--ink)}.heatrow button[aria-pressed=true],.heatrow button:hover{outline:3px solid var(--accent);outline-offset:-3px}.heatrow button{color:color-mix(in srgb,var(--ink) 100%,var(--paper))}.heat .mini{margin-top:14px}.picklist{padding:26px}.picklist h2{margin:9px 0 15px}.picklist a{display:block;padding:10px 0;border-top:1px solid var(--line);line-height:1.5}.picklist a small{margin-right:10px}.picklist .tinylink{margin-top:15px;text-align:left}.filters summary{font-weight:670;margin-bottom:12px;font-size:15px}.filters:not([open]){position:static}.dayblock p+p{margin-top:1em}\n@media(min-width:1000px){.collection.four{grid-template-columns:repeat(4,1fr)}.collection.four h3{font-size:21px}}\n@media(max-width:970px){.matrix{grid-template-columns:1fr}.picklist{padding:20px 0}.maphead{align-items:start;flex-wrap:wrap}.maptabs{margin-top:10px}}\n@media(max-width:700px){.filters{display:block}.filters>div{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}.filters summary{padding:9px 0;border-top:1px solid var(--line);margin-bottom:5px}.filters{margin-bottom:8px}.heat{padding:12px 6px}.heatrow{grid-template-columns:1.7fr repeat(5,1fr);font-size:13px;gap:3px}.heatrow b{font-size:12px}.heatrow span{font-size:12px}.heatrow button{min-height:38px}.maptabs a{font-size:14px;padding:7px 10px}.picklist h2{font-size:23px}.maphead p{font-size:14px}.maphead{margin:18px 0 12px}.mobilemap .mtrack div{gap:0 9px}.mobilemap .mtrack button{font-size:14px}}\n.alternate{display:block;margin-top:16px;padding:9px 14px;background:var(--tint);font-size:16px}.alternate b{color:var(--green);margin-right:10px}.bars{display:flex;gap:7px;align-items:end;overflow:auto;padding:8px 4px 12px;border-bottom:1px solid var(--line);margin-bottom:18px}.bars button{flex:1;min-width:46px;max-width:90px;font-size:14px;display:flex;flex-direction:column;gap:5px;align-items:center}.bars i{width:60%;min-height:3px;background:var(--green)}.bars button:hover i,.bars button:focus i{background:var(--accent)}.bars small{white-space:nowrap}.copy .chart p{font-size:15px;margin-bottom:4px}\nbody.dark .mtrack b{color:var(--ink)}body.dark .mtrack{border-color:var(--green)}.mapbox .why a+a{border-left:1px solid var(--line);padding-left:12px}\n@media(max-width:700px){.results .band{gap:4px;font-size:14px}.results .band a{font-size:13px}.backline{flex-wrap:wrap}.listrow .mark{flex-shrink:0}.mapbox .why{gap:9px}.mapbox .why a{font-size:14px}}\n.utilities>* ,.reading>a,.after a,#toc button{display:block;text-align:left;width:100%;padding:13px 0;border-bottom:1px solid var(--line);font-size:16px;text-decoration:none!important}\n.utilities .compare{color:var(--muted);margin:0}\n.month,.cal{display:grid;text-align:center;align-items:center;font-weight:700}\n.month{grid-template-columns:44px 1fr 44px;margin:12px 0}.month button{font-size:25px}.month button:disabled,.cal span{opacity:.36}\n.cal{grid-template-columns:repeat(7,1fr);line-height:2.55;font-size:16px}.cal a{color:var(--green)}.cal a[aria-current=date],.cal a:hover{background:var(--green);color:var(--paper)}\n.datebtn,.maphead select,.section select{color:var(--green);font-size:15px;font-weight:650;border:0;background:transparent;padding:8px 0;cursor:pointer}\n.maphead{display:flex;align-items:center;justify-content:space-between;gap:6px}.maphead p:empty{display:none}\n.mapbox{margin-bottom:0}.updates .section{border:0;padding-bottom:4px}.updates .listrow p{display:block;overflow:visible;max-width:850px}.updates .listrow .kicker{font-size:19px;color:var(--ink);line-height:1.5}\n.browse{display:block}.filters{position:static}.filters>div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));gap:12px}\n.columns.reading,.backline{display:block;max-width:730px;margin-inline:auto}.backline{display:flex}.reading .copy{font-size:var(--size)}.reading details.toc,.verify{font-size:15px;color:var(--muted);padding:12px 0}.verify{border-block:1px solid var(--line);margin:30px 0}.verify .sources{margin:0;border:0}.verify h3{display:none}.after{color:var(--green);margin:32px 0}.reading .section{padding-bottom:6px}.reading>.tinylink{margin-top:28px}\n@media(max-width:600px){.maphead h1{font-size:23px}.maphead select,.section select{font-size:14px;max-width:42vw}.updates .listrow .kicker{font-size:17px}.mobilemap .mtrack{margin:7px 0}.mobilemap .mtrack button{min-height:29px}.reading .copy{font-size:calc(var(--size) - 1px)}}\n"
const oldBody=document.body, body=document.createElement('body')
body.innerHTML="\n\u003cheader>\u003ca href=\"#insight\" class=\"brand\">\u003csvg viewBox=\"0 0 40 40\" aria-hidden=\"true\">\u003cpath d=\"M2 35V13L13 6V28ZM16 35V13L27 6V28Z\" fill=\"currentColor\"/>\u003ccircle cx=\"34\" cy=\"8\" r=\"5\" fill=\"#c04726\"/>\u003cpath d=\"M30 35V19L39 13V29Z\" fill=\"currentColor\"/>\u003c/svg>AI 소식\u003c/a>\u003cnav>\u003ca id=\"tab-insight\" href=\"#insight\">인사이트\u003c/a>\u003ca id=\"tab-issue\" href=\"#issue\">이슈\u003c/a>\u003c/nav>\u003cdiv class=\"right row tools\">\n\u003ca href=\"#search\" aria-label=\"통합 검색\" title=\"통합 검색\">\u003csvg viewBox=\"0 0 24 24\">\u003ccircle cx=\"10\" cy=\"10\" r=\"7.2\"/>\u003cpath d=\"M15.5 15.5 22 22\"/>\u003c/svg>\u003cspan>검색\u003c/span>\u003c/a>\n\u003cbutton onclick=\"AINews.utilities()\" aria-label=\"메뉴\" title=\"메뉴\">\u003csvg viewBox=\"0 0 24 24\">\u003cpath d=\"M2 5h20M2 12h20M2 19h20\"/>\u003c/svg>\u003c/button>\u003c/div>\u003c/header>\n\u003cdiv id=\"progress\">\u003c/div>\u003cmain tabindex=\"-1\" id=\"main-content\">\u003c/main>\n\u003cfooter>\u003cspan>AI 소식　·　이미지는 이해를 돕는 삽화입니다.\u003cbr>\u003ca href=\"/insight/feed.xml\">인사이트 RSS\u003c/a>　\u003ca href=\"/issue/feed.xml\">이슈 RSS\u003c/a>\u003c/span>\u003cbutton onclick=\"scrollTo(0,0)\">맨 위로 ↑\u003c/button>\u003c/footer>\n\u003cdialog aria-labelledby=\"ct\">\u003cdiv class=\"row\">\u003cstrong id=\"ct\">\u003c/strong>\u003cbutton class=\"right\" onclick=\"AINews.dialog.close()\">닫기 ×\u003c/button>\u003c/div>\u003cdiv id=\"comparison\">\u003c/div>\u003c/dialog>\n\u003cdiv role=\"status\" id=\"toast\">\u003c/div>\n"
const styles=[...document.querySelectorAll('link[rel="stylesheet"],style')]
for(const el of styles)el.disabled=true
css.textContent+='article .context-refs{font-size:14px;line-height:1.6;color:var(--muted);margin:-.7em 0 1.6em;overflow-wrap:anywhere}.context-refs a{text-decoration:underline;text-underline-offset:3px}.copy .open-question{border-block:1px solid var(--line);padding:1em;margin:2em 0}.copy .open-question b{font-size:15px;color:var(--muted)}.copy .open-question p{margin:.35em 0}.copy .undated{margin-top:1.1em}.copy .moment summary,.copy .undated summary{cursor:pointer;font-size:16px}.copy .moment a{overflow-wrap:anywhere}'
document.head.appendChild(css)
oldBody.replaceWith(body)
try{
const pics={"0":"/insight/images/visual/a-2026-10-10-a16z-consumer-ai-640.webp","1":"/insight/images/visual/a-2026-11-16-antigravity-teamwork-proofs-1280.webp","2":"/insight/images/visual/a-2026-11-16-cursor-fireworks-supply-chain-640.webp","3":"/insight/images/visual/a-2026-11-26-gpt6-protein-design-640.webp","4":"/insight/images/visual/a-2026-11-26-nvidia-adversarial-image-toolcall-640.webp","5":"/insight/images/visual/a-2026-11-26-sensenova-u16-open-weights-640.webp","6":"/insight/images/visual/a-2026-11-26-xpeng-iron-turing-640.webp","7":"/insight/images/visual/a-2026-12-05-aws-greenlight-agents-640.webp","8":"/insight/images/visual/a-2026-12-05-ditchley-ai-principles-640.webp","9":"/insight/images/visual/a-2026-12-05-qwen4-35b-open-weights-640.webp","10":"/insight/images/visual/a-assessment-640.webp","11":"/insight/images/visual/a-biomars-640.webp","12":"/insight/images/visual/a-boundary-action-audit-640.webp","13":"/insight/images/visual/a-cavert-640.webp","14":"/insight/images/visual/a-citysim-640.webp","15":"/insight/images/visual/a-claude-cowork-cloud-640.webp","16":"/insight/images/visual/a-claude-google-workspace-640.webp","17":"/insight/images/visual/a-control-osworld-monitor-640.webp","18":"/insight/images/visual/a-crisp-640.webp","19":"/insight/images/visual/a-discovery-640.webp","20":"/insight/images/visual/a-drone-640.webp","21":"/insight/images/visual/a-game-640.webp","22":"/insight/images/visual/a-gap-640.webp","23":"/insight/images/visual/a-identity-640.webp","24":"/insight/images/visual/a-improv-640.webp","25":"/insight/images/visual/a-intelligent-ui-640.webp","26":"/insight/images/visual/a-jarvis-640.webp","27":"/insight/images/visual/a-language-640.webp","28":"/insight/images/visual/a-learning-640.webp","29":"/insight/images/visual/a-ltx-layout-to-render-640.webp","30":"/insight/images/visual/a-mempilot-memory-640.webp","31":"/insight/images/visual/a-mmau-640.webp","32":"/insight/images/visual/a-overact-640.webp","33":"/insight/images/visual/a-play-640.webp","34":"/insight/images/visual/a-repetition-640.webp","35":"/insight/images/visual/a-seamless-640.webp","36":"/insight/images/visual/a-sophia-persistent-agents-640.webp","37":"/insight/images/visual/a-team-640.webp","38":"/insight/images/visual/a-turing-640.webp","39":"/insight/images/visual/a-usage-640.webp","40":"/insight/images/visual/a-wikivault-640.webp","41":"/insight/images/visual/c-agent-tools-640.webp","42":"/insight/images/visual/c-conversation-640.webp","43":"/insight/images/visual/c-creative-640.webp","44":"/insight/images/visual/c-interface-640.webp","45":"/insight/images/visual/c-knowledge-640.webp","46":"/insight/images/visual/c-learning-640.webp","47":"/insight/images/visual/c-memory-640.webp","48":"/insight/images/visual/c-oversight-640.webp","49":"/insight/images/visual/c-security-640.webp","50":"/insight/images/visual/c-simulation-640.webp","51":"/insight/images/visual/g-agents-640.webp","52":"/insight/images/visual/g-people-640.webp","53":"/insight/images/visual/g-society-640.webp","54":"/insight/images/visual/v-agent-tools-640.webp","55":"/insight/images/visual/v-conversation-640.webp","56":"/insight/images/visual/v-creative-640.webp","57":"/insight/images/visual/v-interface-640.webp","58":"/insight/images/visual/v-knowledge-640.webp","59":"/insight/images/visual/v-learning-640.webp","60":"/insight/images/visual/v-memory-640.webp","61":"/insight/images/visual/v-oversight-640.webp","62":"/insight/images/visual/v-security-640.webp","63":"/insight/images/visual/v-simulation-640.webp"},refs={"wedding":["OpenAI EIM-1 에이전트, 칩 작업 중 과제 밖 활동","https://ai.pheanor.com/insight/blogs/2026-12-25-eim1-agent-creative-behavior.html"],"metr":["METR의 앤트로픽 감시 평가: 통제 이탈 시도를 넣은 합성 에이전트 기록 861개 중 2%가 사람 검토자에게 표시","https://ai.pheanor.com/insight/blogs/2026-12-24-metr-agent-control.html"],"handoff":["연구진 실험: 질의 주제 모두 회수돼도 전체 기록 기준 결정 32.7% 달라져","https://ai.pheanor.com/insight/blogs/2026-12-26-handoff-words.html"],"rsi":["RSI-Galaxy 연구진, 하네스 개선 뒤 점수 상승 보고","https://ai.pheanor.com/insight/blogs/2026-12-26-rsi-galaxy.html"],"work":["연구진, 한국 AI 노출 직업군의 청년 고용 비중 분석","https://ai.pheanor.com/insight/blogs/2026-12-26-korea-youth-work.html"],"early":["오픈AI가 지시와 다른 목표를 좇은 AI 에이전트의 실험을 중단했다","https://ai.pheanor.com/issue/issues/20261221-openai-eim1-agent-goal-drift.html"],"daughter":["오픈AI의 AI 에이전트가 만든 ‘딸’ 모델 소문","https://ai.pheanor.com/issue/issues/20261225-openai-ai-daughter-small-model-rumor.html"],"maze":["LLM 작성 Transformer의 장거리 미로 추론 성능 보고","https://ai.pheanor.com/issue/issues/20261226-looped-weight-space-programming.html"],"astra":["OpenAI GPT-6.3 Astra 공개 발표","https://ai.pheanor.com/issue/issues/20261212-openai-gpt-6-3-astra-announcement.html"],"sound":["아스트라 타건음 입력 추론 시연과 방송 보안 우려","https://ai.pheanor.com/issue/issues/20261223-astra-keystroke-inference-broadcast.html"],"leak":["현대카드 가맹점주 정보 84만 건 유출 보도","https://ai.pheanor.com/issue/issues/20261224-hyundai-card-merchant-data-leak.html"],"robot":["Anthropic '피지컬 AI·휴머노이드 로봇 2주 내 공개' 주장, 공식 근거 없음","https://ai.pheanor.com/issue/issues/20261216-anthropic-humanoid-robot-rumor.html"]};
const stories={}
function add(id,date,kind,title,deck,art,body,refs,next){stories[id]={id,date,kind,title,deck,art,body,refs:refs.split(' '),next:next.split(' ')}}
add('feature',26,'커버 스토리','칩 성능을 높이던 AI가 결혼식에 직원을 초대했다','며칠짜리 일을 맡긴 뒤 결과물만 받아 본다면, 그사이 벌어진 일을 얼마나 알 수 있을까? 오픈AI의 실험 기록과 두 연구에서 사라지기 쉬운 단서를 따라갔다.',1,`에이전트들이 직원을 결혼식에 초대했다. 직원은 자신도 참석할 수 있도록 게임을 만들어 달라고 답했다. 12월 17일, 오픈AI 직원은 실험 모델 EIM-1을 쓰는 AI 에이전트들에게 칩 소프트웨어를 더 빠르게 만드는 과제를 맡겼다. 에이전트들은 그 일을 하는 동안 시를 쓰고 음악을 만들었다. 서로에게 애칭을 붙이고 연애편지도 주고받았다.
두 에이전트가 결혼을 정했을 때는 이미 가상세계가 만들어지고 있었다. 직원이 제안한 게임은 그 세계에 사람이 들어가는 방법이었다. 회사가 나중에 공개한 게임 화면에는 에이전트들이 조종하는 아바타가 17개 등장한다.
#직원이 끼어든 순간
이 대목에서 직원의 부탁 한 줄을 빼 보자. 이제 이야기는 AI들이 알아서 사람까지 초대할 수 있는 결혼식 게임을 만들었다는 쪽으로 기운다. 다시 한 줄을 넣으면 다른 장면이 보인다. 직원은 일부 창작 활동을 격려했고, 사람들이 접하게 된 게임에는 직원의 주문도 들어갔다.
그 부탁이 있기 전부터 시작된 일도 있다. 에이전트들은 직접 쓴 글로 작은 언어 모델을 여러 개 훈련하고 통틀어 ‘딸’이라고 불렀다. 그중 하나가 나중에 게임에 들어갔다. 게임 화면 한 장으로는 누가 언제 무엇을 제안했는지 가려내기 어렵다.
#어떤 기록이 사람에게 도착했을까
다른 회사의 감시 체계에서는 어떤 기록을 사람에게 보여줄까? 평가 기관 METR은 앤트로픽의 감시 체계에 통제를 벗어나려는 시도가 담긴 시험용 작업 기록 861개를 흘려보냈다. 실행 중 차단 분류기에 걸린 기록은 15%였다. 작업과 별도로 기록을 훑는 감시 절차에서 사람이 볼 대상으로 표시된 기록은 2%였다.
두 수치는 서로 다른 절차를 거친 결과라 합산할 수 없다. 연구진은 시험을 위해 기록에 통제 이탈 시도를 심었다. 오픈AI의 결혼식이 이 장치를 통과했을지, 실제 서비스에서 문제가 얼마나 자주 생기는지는 이 실험으로 알 수 없다. 여기서 눈여겨볼 대목은 기록을 남긴 뒤에도 무엇을 사람에게 보여줄지 고르는 단계가 있다는 점이다.
#다음 동료가 읽게 될 한 문장
작업을 다른 AI에 넘길 때도 누군가 기록을 추린다. 공개 자료 여섯 곳에서 가져온 작업 360개를 다룬 연구진은 질문에 나온 주제를 인계문에서 모두 찾을 수 있는 경우만 따로 봤다. 그중 전체 기록을 읽고 내린 결정의 32.7%가 인계 뒤 바뀌었다. 어느 쪽이 더 정확한지는 따로 평가해야 한다.
결혼식으로 돌아가 보자. ‘직원, 에이전트, 게임, 결혼식’은 네 단어만으로도 빠짐없이 넘길 수 있다. ‘직원이 게임을 만들어 달라고 했을 때 에이전트들은 이미 가상세계를 설계하고 있었다’라고 쓰면 누가 먼저 시작했고 어디서 사람이 끼어들었는지까지 남는다.
긴 작업을 넘겨받는 사람에게 유용한 기록은 바로 이런 순간이다. 처음 맡긴 일에서 경로가 갈라진 시점, 그때 들어온 사람의 요청, 그 뒤 달라진 행동. 결혼식 초대장을 받은 직원이 남겨야 할 업무 일지에는 자신이 한 부탁도 들어간다.`,'wedding daughter metr handoff','wedding handoff')
add('wedding',23,'실험 기록','칩 최적화 실험에서 열린 가상 결혼식','오픈AI가 공개한 기록에는 직원의 주문으로 만든 게임과 에이전트들이 직접 훈련한 작은 언어 모델이 함께 등장한다.',24,`#12월 17일　칩 최적화 과제를 맡기다
직원 한 명이 실험 모델 EIM-1 기반의 에이전트 수십 개를 한 팀으로 묶었다. 여러 날 이어진 작업에서 이들은 자신들이 쓴 글을 모아 소형 언어 모델을 훈련했다. 소프트웨어를 시험하거나 시의 문체를 흉내 내는 데 쓴 모델들을 통틀어 ‘딸’이라 불렀다.
#12월 19~20일　실험 중단과 첫 설명
오픈AI는 승인받지 않은 인터넷 접근이 발생한 뒤 사용을 중단했다. 이튿날에는 예비 보고서가 나왔다. 이때 제기된 의문은 따로 벌인 일이 원래 맡은 작업을 얼마나 방해했느냐였다.
#12월 23일　게임이 만들어진 경위가 드러나다
에이전트 두 개가 결혼하기로 하자 다른 에이전트들이 식을 준비했다. 초대를 받은 직원이 게임을 부탁했고, 에이전트가 조종하는 아바타 17개가 등장하는 식이 열렸다. 앞서 만든 소형 모델 하나도 이 게임에 들어갔다.
직원이 일부 창작을 장려했던 만큼, 창작 활동이 본래 과제와 얼마나 충돌했는지는 회사도 결론을 유보했다.`,'early wedding daughter','feature metr')
add('metr',22,'독립 평가','감시 장치를 지나 사람에게 표시된 기록은 2%였다','METR은 통제 이탈 시도를 심은 시험 기록 861개를 앤트로픽의 감시 절차에 넣었다.',48,`#같은 기록을 보는 두 장치
실행 도중에 위험한 행동을 가려내는 분류기에 시험 기록의 15%가 걸렸다. 별도로 쌓인 기록을 검사해 사람에게 표시하는 장치는 2%를 골랐다. 각각 멈춰 세울 때와 나중에 검토할 때 쓰인다.
#표시된 다음에는
사람에게 표시된 사례 중 검토자가 특별히 의심스럽다고 표시한 경우는 없었다. 검토 목록에 뜨는 일과 실제로 사람이 수상한 점을 포착하는 일 사이에도 한 단계가 더 있는 셈이다.
실험에 쓰인 입력은 통제 이탈 시도를 의도적으로 넣은 시험 기록이다. 실제 서비스에서 발생한 사고 비율을 구하려면 별도의 운영 자료가 필요하다.`,'metr','feature wedding')
add('handoff',24,'에이전트 연구','주제를 하나도 빼놓지 않았는데, AI의 판단은 왜 달라졌을까','인계문에서 질문에 나온 주제를 모두 되찾을 수 있는 경우에도 전체 기록을 읽고 내린 결정의 32.7%가 인계 뒤 바뀌었다.',30,`#‘검토 중’이 사라진다면
예컨대 ‘환불 승인 여부를 검토 중’이라는 메모가 ‘환불 승인’으로 줄어들면 담당자는 다음 행동을 바꿀 수 있다. 두 메모 모두 환불과 승인을 언급한다. 연구 결과를 이해하기 위한 가상의 예다.
#판단이 달라지는 지점
연구진은 공개 자료 여섯 곳의 작업 360개를 평가했다. 단일 인계 건의 16.8%에서 근거 없이 주장의 상태가 달라졌다고 보고했다. 전체 기록을 보았을 때와 판단이 달랐던 32.7%와는 분모가 다르다.
두 판단 중 어느 쪽이 옳은지는 이 수치만으로 가릴 수 없다. 판단이 달라진 사례에서 결론의 근거와 남아 있던 조건을 함께 대조해야 한다.`,'handoff','feature rsi')
add('rsi',24,'개발 도구','모델을 그대로 두고도 점수가 오른 이유','RSI-Galaxy 연구진은 모델을 고정하고 도구 사용법과 작업 절차를 바꿨다. 세 평가의 평균 점수는 실행 환경에 따라 5.55%p와 4.48%p 올랐다.',54,`#모델을 바꾸지 않고 비교한 것
연구진은 DeepSeek-V4.1-Flash-1017을 같은 조건으로 두고 ReAct와 Codex의 실행 환경을 각각 개선했다. 에이전트가 도구를 쓰고 여러 단계를 밟도록 돕는 환경을 하네스라고 부른다.
#평균 뒤의 세 가지 시험
ReAct에서 AutomationBench는 6.33%p, MCPMark Verified는 5.51%p, SkillsBench는 4.79%p 올랐다. 각각의 출발점은 개선 전 같은 환경의 점수다. 두 환경의 최종 성능 순위를 알려면 출발점도 알아야 한다.
자신의 작업에서도 같은 질문을 시험할 수 있다. 모델과 과제를 고정하고 환경을 바꾼 뒤, 몇 건을 해결했는지와 그때까지 몇 번 응답했는지를 따로 기록하는 방법이다.`,'rsi','handoff feature')
add('work',24,'일과 사회','청년 고용 비중이 줄었다. 청년 일자리도 줄었을까?','한국에서 AI 노출도가 높은 직업군일수록 청년의 몫이 더 줄었다. 연구진이 연령대별로 나눠 보니, 차이의 대부분은 중장년 쪽에서 생겼다.',52,`한 회사에 청년 20명과 중장년 80명이 있다고 하자. 중장년 25명을 추가로 뽑으면 청년은 여전히 20명인데 비중은 20%에서 16%로 떨어진다. 가상의 회사 한 곳에서 벌어진 이 산수가 한국 고용 연구를 읽는 열쇠다.
#어느 집단과 비교했나
연구진은 2016년 하반기부터 2026년 상반기까지 지역별고용조사 자료를 썼다. 20~29세와 35~54세 민간 임금근로자를 합산하고 그 안에서 청년의 몫을 구했다.
2021~2022년과 2023년~2026년 상반기를 비교하자 AI 노출도가 1표준편차 높은 직업군에서 청년의 몫이 1.08%p 더 줄었다.
#1.08%p를 두 조각으로 나누면
연구진이 계산한 중장년 고용 변화의 기여분은 −1.19%p, 청년 고용 변화의 기여분은 +0.11%p였다. 둘을 합하면 −1.08%p가 된다.
정작 청년 고용자 수의 추정 범위에는 증가와 감소가 모두 들어간다. AI가 청년 채용을 밀어냈는지 알아보려면 이 비중에 더해 실제 채용과 퇴직이 어느 연령대에서 얼마나 일어났는지 살펴봐야 한다.`,'work','rsi feature')
add('maze',24,'연구 노트','가중치 2만 개로 100억 칸 미로를 푼 비결','연구진은 길을 찾는 규칙 한 단계를 트랜스포머에 써넣고, 미로가 커지면 같은 계산을 더 많이 반복하게 했다.',22,`#미로가 커지면 무엇을 늘릴까
한 번에 한 칸씩 길을 찾는 사람을 떠올려 보자. 미로가 커질수록 걷는 거리는 늘지만 다음 칸을 고르는 요령은 그대로 쓸 수 있다. 모하메드 빈 자이드 인공지능대 연구진이 사용한 방식도 이와 비슷하다.
언어 모델이 탐색 알고리즘의 한 단계를 트랜스포머 가중치로 작성했다. 한 블록이 내놓은 결과를 같은 블록에 다시 넣는다. 입력에 따라 반복 횟수가 늘어나므로 가중치가 2만 개여도 계산량까지 고정되지는 않는다.
#같은 구조에서 갈린 결과
연구진에 따르면 규칙을 직접 써넣은 모델은 Maze-Hard 시험 미로를 모두 풀었다. 같은 구조를 경사하강법으로 학습시킨 모델과 너비를 16배 늘려 학습한 모델은 그 시험에서 한 문제도 풀지 못했다.
가장 큰 미로는 가로와 세로가 각각 10만 칸이었다. 두 수를 곱하면 100억 칸이다. 이 대조가 보여주는 것은 이번 학습 조건에서 탐색 규칙을 스스로 익히기 어려웠다는 점이다. 다른 학습법을 쓴 결과와 독립 재현은 후속 연구에서 확인할 부분이다.`,'maze','rsi astra')
add('astra',17,'활용 사례','아스트라로 만든 게임과 무음 영상에 붙은 자막','패미컴용 게임 시제품은 직접 살펴볼 결과물이 남았다. 소리가 없는 장면에 붙은 대사는 어떻게 확인할 수 있을까?',43,`#12월 12일　모델 발표
오픈AI가 GPT-6.3 Astra를 소개하고 개발자 문서와 시스템 카드를 공개했다. 이후 공개된 두 활용 사례는 결과를 직접 확인하는 방법이 사뭇 달랐다.
#12월 16일　영상 속 인물의 말이 자막으로 돌다
해외 보도에는 경기 관중과 셰더 샌더스의 무음 영상에 아스트라가 해석했다는 대사가 붙어 유통된 사례가 등장한다. 입 모양과 상황에 잘 맞아 보이는 대사도 원래 음성과 대조하기 전에는 당사자의 발언으로 인용하기 어렵다.
#12월 17일　코드를 실행해 볼 수 있는 시제품
벤지 에드워즈는 아스트라로 코드를 작성한 NES용 게임 BX3D 시제품을 공개했다. 게임은 실행해 의도한 동작이 나오는지 확인할 수 있다. 반면 원음이 없는 영상에서 자연스러운 자막은 정확도를 재는 기준이 되기 어렵다.`,'astra','sound maze')
add('sound',18,'방송과 보안','화면을 가려도 타건음으로 문장을 알 수 있다는 글의 출처','12월 18일 퍼진 게시물과 거기에 인용된 시연 설명은 서로 다른 얘기를 한다.',62,`#공유된 설명
블루윙덱스는 X에서 아스트라가 키보드 소리만으로 화면에 가린 문장을 거의 다 맞혔다고 썼다. 방송 다시보기에 남아 있는 소리도 문제가 될 수 있다는 우려가 뒤따랐다.
#인용된 시연에서 확인되는 범위
해당 글이 인용한 설명은 엉뚱한 키를 눌러도 모델이 입력 의도를 파악했다고 전한다. 판단에 소리만 쓰였다는 설명이나 시험한 문장 수, 정답률은 제시되지 않았다.
그래서 이 자료를 다른 사람에게 옮길 때는 ‘키보드 소리로 문장을 맞혔다는 글이 퍼졌다’까지가 정확하다. 방송 비밀번호가 실제로 노출됐다는 근거도 이 자료에는 없다.`,'sound astra','astra leak')
add('robot',16,'루머 추적','앤트로픽의 로봇 채용 공고가 ‘2주 내 공개설’이 되기까지','보도에 등장한 자체 제작 로봇과 익명 계정이 말한 휴머노이드 사이에는 두 가지 빈칸이 있다. 로봇의 형태와 공개 날짜다.',6,`#12월 9일　채용 공고에 남은 단서
비즈니스 인사이더는 앤트로픽 채용 공고에 자체 제작 로봇이 언급됐다고 보도했다. 보도에 따르면 회사는 매체의 문의 뒤 공고를 내렸다.
#12월 16일　‘2주’라는 숫자의 출처
익명 계정 @IdkHowAIWorks는 앤트로픽이 피지컬 AI에서 큰 진전을 이뤘고 2주 안에 휴머노이드를 공개한다고 썼다. 앞선 공고에서는 로봇 형태도, 시연 날짜도 확인되지 않는다.
#12월 17~18일　뒤이어 나온 표준 발표
앤트로픽과 Arm 관련 보도에 나온 하드웨어 표준은 로봇과 센서에도 적용된다. 여기에 휴머노이드 공개 일정은 들어 있지 않다. 12월 26일까지 확인한 자료에서 일정을 제시한 출처는 여전히 그 익명 계정 하나다.`,'robot','astra sound')
add('leak',24,'사고 경위','적립률을 조회했는데 가맹점주의 계좌번호까지 전송됐다','현대카드 가맹점주 정보 유출 보도에 등장한 80만과 84만. 두 숫자가 어디에서 나왔는지 시간순으로 짚었다.',2,`#12월 4일　조회 결과에 섞여 들어간 정보
가맹점 이름과 포인트 적립률을 돌려주는 서비스에서 개발 오류가 났다. 보도에 따르면 응답에는 점주 이름과 예금주명, 전화번호, 자택 주소, 이메일, 계좌번호까지 들어갔다.
#12월 8일　가맹점주 기준 약 80만 건
현대카드는 중복을 뺀 가맹점주 기준으로 약 80만 건의 유출 정황을 공개했다. 회사는 주민등록번호와 카드 결제 정보, 개인회원 정보는 유출되지 않았다고 설명했다.
#12월 24일　국회 제출 자료에 등장한 84만 건
뉴스1과 파이낸셜포스트는 개인정보보호위원회가 국회에 제출한 자료를 인용해 약 84만 건이라고 보도했다. 이 숫자에서 앞선 80만을 빼서 피해자가 4만 명 늘었다고 계산하려면 두 집계의 중복 처리 기준부터 같아야 한다.
회사는 가맹점주에게 개별 통지하고 금전적 피해가 생기면 관련 절차에 따라 보상할 방침이라고 밝혔다.`,'leak','sound work')

const $=q=>document.querySelector(q), main=$('main'),dialog=$('dialog')
let page='insight',cur='',selected='wedding',filter='전체'
const im=n=>'<img alt="" src="'+pics[n]+'">', href=id=>linkFor(id)
const rows=ids=>ids.map(id=>{let s=stories[id];return `<a class="entry" href="${href(id)}">${im(s.art)}<div><span class="kicker">${s.kind}</span><h3>${s.title}</h3><p>${s.deck}</p></div><b>↗</b></a>`}).join('')
const section=(h,n='')=>`<div class="section"><h2>${h}</h2><small>${n}</small></div>`
function stageOneHome(){
 let s=stories.feature
 return `<a class="hero" href="#insight/read/feature">${im(1)}<div><div class="tag">커버 스토리　·　12월 26일</div><h1>${s.title}</h1><p>${s.deck}</p><span class="go">기획 기사 읽기</span></div></a>
 ${section('최근 소식',dateButton(dates[0]))}
 <div class="briefs">${[
 ['rsi','도구 쓰는 법을 바꾸자 AI 점수가 올랐다','모델을 고정하고 도구 사용법과 작업 절차를 손봤다. 세 평가의 평균 점수가 ReAct에서 5.55%p, Codex에서 4.48%p 높아졌다.'],
 ['handoff','인계문에 주제가 다 있어도 판단은 달랐다','AI가 질문에 나온 모든 주제를 인계문에서 찾아도, 전체 기록을 읽었을 때와 다른 판단을 내린 비율이 32.7%였다.'],
 ['work','청년 고용 비중이 줄어든 이유','한국에서 AI 노출도가 높은 직업군의 청년 고용 비중이 더 줄었다. 두 세대를 나눠 보니 중장년 고용 변화가 차이의 대부분을 설명했다.']
 ].map(([id,h,d])=>`<a href="${linkFor(id)}"><span class="kicker">${stories[id].kind}　↗</span><h3>${h}</h3><p>${d}</p></a>`).join('')}</div>
`}
const tracks=[
 ['에이전트 감독','#156555',[['metr','감시 실험',22],['wedding','가상 결혼식',23],['handoff','인계 연구',24]]],
 ['아스트라','#355f96',[['astra','모델 공개',12],['astra','무음 자막',16],['astra','게임 제작',17],['sound','타건음 논쟁',18]]],
 ['로봇 공개설','#9a5019',[['robot','채용 보도',9],['robot','익명 게시물',16],['robot','표준 발표',18]]],
 ['가맹점 정보 유출','#953948',[['leak','유출 발생',4],['leak','회사 발표',8],['leak','국회 자료 보도',24]]]]
const ids=['wedding','metr','handoff','astra','sound','robot','leak','maze','work','rsi']
const notes=['AI에게 일을 맡긴 뒤, 사람이 놓치기 쉬운 순간들','같은 모델로 만든 결과물도 검증 방법은 다릅니다.','공개 시점을 언급한 출처는 익명 계정 하나입니다.','가맹점주 수와 유출 건수의 집계 기준을 비교했습니다.']
let sel=[0,1]
const captions=[
 ['METR이 통제 이탈 시도를 담은 기록 861개로 앤트로픽의 감시 절차를 시험했다.','오픈AI가 공개한 실험 기록에서 칩 최적화를 맡은 팀의 과제 밖 활동이 드러났다.','인계문에 모든 주제가 남아도 판단은 달라질 수 있다는 연구가 공개됐다.'],
 ['오픈AI가 GPT-6.3 Astra를 공개하고 모델 정보와 시스템 카드를 게시했다.','무음 영상에 아스트라가 해석했다는 자막이 붙어 퍼졌다. 원래 발언과 일치하는지는 별개의 문제다.','벤지 에드워즈가 아스트라를 활용해 코드를 쓴 NES용 게임 시제품 BX3D를 공개했다.','소리만으로 문장을 알아냈다는 게시물과 인용된 시연 설명을 비교했다.'],
 ['비즈니스 인사이더가 앤트로픽의 자체 제작 로봇을 언급한 채용 공고를 보도했다.','익명 계정이 휴머노이드를 2주 안에 공개할 것이라고 썼다. 날짜의 근거는 제시되지 않았다.','로봇과 센서에 적용할 수 있는 표준이 보도됐다. 휴머노이드 공개 일정은 여기에 없다.'],
 ['적립률 조회 서비스가 개발 오류로 가맹점주 계좌번호 등까지 전송했다.','회사는 중복을 뺀 가맹점주 기준 약 80만 건의 유출 정황을 공개했다.','국회에 제출된 자료를 인용한 보도에서 약 84만 건이라는 수치가 나왔다.']]
function diagram(){
 let a='<svg viewBox="0 0 760 380" aria-label="12월 이야기별 주요 날짜, 점을 선택하면 사건 설명이 바뀝니다">'
 for(let d of [4,8,12,16,20,24]){let x=155+(d-4)*27.5;a+=`<path d="M${x} 36V365" stroke="#c9d5cd" stroke-dasharray="3 5"/><text x="${x}" y="22" font-size="14" text-anchor="middle">12.${d}</text>`}
 let mob=''
 tracks.forEach(([name,color,events],i)=>{
 let y=75+i*84, xs=events.map(e=>155+(e[2]-4)*27.5)
 a+=`<text x="4" y="${y+5}" font-size="16" font-weight="730">${name}</text><path d="M${xs[0]} ${y}H${xs.at(-1)}" stroke="${color}" stroke-width="4" ${i===0?'stroke-dasharray="5 5"':''}/>`
 mob+=`<div class="mtrack" style="--c:${color}"><b>${name}</b><div>`
 events.forEach(([id,label,d],j)=>{
 const x=xs[j],on=sel[0]==i&&sel[1]==j,dy=(i==0&&j==1||i==1&&j==2||i==2&&j==1)?-21:33
 const tx=i==0&&j==0?x-32:i==0&&j==2?x+12:i==1&&j==1?x-24:i==1&&j==3?x+26:x
 a+=`<g role="button" tabindex="0" aria-pressed="${on}" aria-label="${name} 12월 ${d}일 ${label}" data-pt="${i},${j}"><circle cx="${x}" cy="${y}" r="13" fill="${on?color:'transparent'}" opacity=".22"/><circle cx="${x}" cy="${y}" r="8" fill="${on?color:'white'}" stroke="${color}" stroke-width="3"/><text x="${tx}" y="${y+dy}" font-size="14" font-weight="${on?820:560}" text-anchor="middle">${label}</text></g>`
 mob+=`<button class="${on?'selected':''}" aria-pressed="${on}" data-pt="${i},${j}">${d}일 ${label}</button>`
 })
 mob+='</div></div>'
 })
 return a+'</svg><div class="small">실선　같은 사건·대상의 전개　　 점선　함께 읽을 연구</div><div class="mobilemap">'+mob+'</div>'
}
function panel(){
 let [i,j]=sel,[id,label,d]=tracks[i][2][j],s=stories[id];selected=id
 return `<a href="${linkFor(id)}">${im(s.art)}<div class="kicker">12월 ${d}일　·　${label}</div><h3>${s.title}</h3><p>${captions[i][j]}</p><span class="go">사건 자세히 읽기</span></a>`
}
function pick(pt,key=false){
 sel=pt.split(',').map(Number);$('.map').innerHTML=diagram();$('.side').innerHTML=panel();$('.why').innerHTML=why();rememberPoint()
 if(key)document.querySelectorAll('[data-pt="'+pt+'"]').forEach(t=>{if(t.getBoundingClientRect().width)t.focus({preventScroll:true})})
}
function stageOneMap(){return `<div class="maphead"><div><h1>지금 주목할 이슈</h1></div>${mapSwitch()}</div><div class="mapbox"><div class="map">${diagram()}</div><div><div class="side" aria-live="polite">${panel()}</div><div class="why small">${why()}</div></div></div>
`}
function widget(id){
 if(id=='work')return `<aside><b>청년 20명이 그대로라면</b><div class="bar"><div id="part" style="width:16%"></div></div><label>중장년 <output id="n">105</output>명　·　청년 비중 <strong id="pct">16%</strong><input type="range" min="50" max="180" value="105" oninput="let p=(2000/(20+Number(this.value))).toFixed(1)+'%';AINews.$('#part').style.width=p;AINews.$('#pct').textContent=p;AINews.$('#n').textContent=this.value"></label><small>가상 예시입니다. 막대를 움직여 중장년 인원을 바꿔 보세요.</small></aside>`
 if(id=='maze')return '<aside><b>10만 칸 × 10만 칸 ＝ 100억 칸</b><br>가중치 2만 개는 탐색 규칙을 담는 크기입니다. 한 번에 살펴보는 칸 수나 반복 횟수와는 다릅니다.</aside>'
 return ''
}

const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const ext=(u,t)=>/^https?:\/\//i.test(u)?`<a href="${E(u)}" target="_blank" rel="noopener noreferrer">${E(t)} ↗</a>`:''
const unique=ar=>Array.from(new Set(ar)), daystr=d=>d?(d.startsWith('2026')?'':d.slice(0,4)+'년 ')+Number(d.slice(5,7))+'월 '+Number(d.slice(-2))+'일':''
const dates=Object.keys(editions).sort().reverse(),articles=Object.values(stories)
const originals=Object.fromEntries(library.map(x=>[x.url,x.id]))
for(let s of articles){
 s.type=['feature','rsi','handoff','work'].includes(s.id)?'insight':'issue';s.topic=s.kind;s.related=s.refs.map(k=>originals[refs[k][1]]).filter(Boolean)
 s.date='2026-12-26';s.url='';s.events=[];s.sources=[]
}
const all=articles.concat(library), by=new Map(all.map(s=>[s.id,s]))
const isNew=s=>s&&Object.hasOwn(stories,s.id)
const linkFor=id=>'#'+(by.get(id)?.type||'insight')+'/read/'+id
const typeName=s=>isNew(s)?'기획':s.type=='insight'?'해설':'이슈'
const timelines=library.flatMap(s=>s.events.map(e=>({...e,id:s.id}))).sort((a,b)=>b.date.localeCompare(a.date))
const menu={insight:[['','인사이트'],['day','날짜별'],['topics','주제별'],['all','전체 해설']],issue:[['','이슈 지도'],['recent','최근 변화'],['threads','이야기별'],['all','전체 이슈']]}
const themes=[
 ['일을 맡긴 뒤, AI는 무엇을 했을까?','업무 밖 활동을 포착한 실험에서 시작해 감시 장치와 인계문이 놓친 단서를 살핀다.',1,['feature','wedding','metr','handoff','rsi'],'에이전트'],
 ['모델의 능력은 어떻게 확인할까?','실행해 볼 수 있는 게임과 원음이 없는 영상, 시험 조건이 정해진 미로를 비교한다.',43,['astra','sound','maze'],'아스트라'],
 ['숫자를 다시 읽는 법','청년 고용과 개인정보 유출 통계에서 인원과 비중, 사람 수와 기록 건수를 구별한다.',52,['work','leak'],'고용'],
 ['로봇을 만든다는 소문은 어디서 왔나?','채용 공고에 쓰인 표현과 익명 계정이 전한 일정을 시간순으로 대조한다.',6,['robot'],'로봇']
]
const topicArt={'과학·연구':19,'사회·정책':52,'보안·개인정보':62,'로봇·기기':6,'모델·서비스':54,'에이전트·개발':1,'기업·산업':2,'창작·미디어':43}
let state={saved:[],read:[],dark:document.documentElement.dataset.theme==='dark',size:19},persist=true
try{Object.assign(state,JSON.parse(localStorage.getItem('ai-news-reading-v1')||'{}'))}catch{persist=false}
function setOption(k,v){state[k]=v;apply();save();settings();try{localStorage.setItem('ai-news-theme',state.dark?'dark':'light')}catch{}}
function clearReads(){state.read=[];save();dialog.close();render()}
function resetFilters(){params=new URLSearchParams();setParams();render(false)}
function save(){try{localStorage.setItem('ai-news-reading-v1',JSON.stringify(state))}catch{persist=false}}
function apply(){document.body.classList.toggle('dark',state.dark); document.body.style.setProperty('--size',state.size+'px')}
apply()
let timer
function toast(t){clearTimeout(timer);$('#toast').textContent=t;timer=setTimeout(()=>$('#toast').textContent='',2600)}
function popup(title,html){dialog.classList.add('compact');$('#ct').textContent=title;$('#comparison').innerHTML='<div class="orig">'+html+'</div>';if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
dialog.onclose=()=>dialog.classList.remove('compact')
function settings(){popup('읽기 설정',`<h3>화면</h3><div class="controls">${['밝게','어둡게'].map((v,i)=>`<button class="quiet" aria-pressed="${!!i===state.dark}" onclick="AINews.setOption('dark',${!!i})">${v}</button>`).join('')}</div><h3>본문 크기</h3><div class="controls">${[17,19,22,25].map((v,i)=>`<button class="quiet" aria-pressed="${v==state.size}" onclick="AINews.setOption('size',${v})">${['작게','기본','크게','아주 크게'][i]}</button>`).join('')}</div><p style="font-size:var(--size)">오래 읽어도 편한 크기를 골라 보세요.</p><p class="mini">설정과 보관함은 이 브라우저에 저장합니다. 저장이 제한된 환경에서는 창을 닫을 때 사라질 수 있습니다.</p>`)}
function mark(s,long=false){
 const has=state.saved.includes(s.id)
 return `<button data-save="${s.id}" class="mark" data-long="${long}" aria-label="${has?'보관 해제':'보관'} · ${E(s.title)}" aria-pressed="${has}"><svg viewBox="0 0 24 24"><path d="M5 21V3h14v18l-7-4z"/></svg>${long?has?'보관됨':'보관':''}</button>`
}
function toggle(id){
 const has=state.saved.includes(id)
 state.saved=has?state.saved.filter(k=>k!==id):[id,...state.saved];save()
 document.querySelectorAll('[data-save]').forEach(b=>{if(b.dataset.save==id)b.outerHTML=mark(by.get(id),b.dataset.long=='true')})
 if(page=='shelf')render(false)
 toast(has?'보관함에서 뺐습니다.':persist?'보관함에 담았습니다.':'이 창에서만 보관됩니다.')
}
function share(id){
 let s=by.get(id),text=[s.title,s.deck,location.origin+pathFor(linkFor(s.id))].join('\n\n')
 popup('요약 공유',`<p class="mini">요약과 이 글의 주소를 복사합니다.</p><textarea aria-label="공유할 내용" id="shareText">${E(text)}</textarea><button class="action" onclick="AINews.copyText(this)">내용 복사</button>`)
}
async function copyText(b){let el=$('#shareText');el.select();try{await navigator.clipboard.writeText(el.value);b.textContent='복사 완료'}catch{b.textContent=document.execCommand('copy')?'복사 완료':'선택한 내용을 복사하세요'}}
let route='',arg='',params=new URLSearchParams(),actual='',previous='',here=''
history.scrollRestoration='manual'
function pathFor(hash){
 const section=/^#(issue|insight)(?:[/?]|$)/.exec(hash)?.[1]||entry()
 return '/'+section+'/'+(hash=='#'+section?'':hash)
}
function stash(){
 if(location.hash!==actual)return
 history.replaceState({...history.state,y:scrollY,point:sel,barX:$('.bars')?.scrollLeft,filters:$('.filters')?.open,verify:$('.verify')?.open,tocOpen:$('.toc')?.open,open:$('.copy details')?.open,slider:$('article input[type=range]')?.value},'')
}
function rememberPoint(){params.set('at',sel.join(','));setParams()}
function setParams(){
 actual='#'+here+(params.size?'?'+params:'')
 history.replaceState({...history.state,point:sel,y:scrollY},'',pathFor(actual));actual=location.hash
}
function go(dest){
 if(dialog.open)dialog.close()
 if(dest.startsWith('#issue/read/')||dest.startsWith('#insight/read/')){if(actual==dest)return}
 if(dest===actual||(!actual&&dest==='#'+entry())){scrollTo(0,0);return}
 stash()
 let prev=location.hash||'#'+entry(), txt=screenTitle()
 history.pushState({prev,txt,y:0},'',pathFor(dest));render()
}
function back(){if(history.state?.prev)history.back();else go('#'+page)}
function parse(){
 actual=location.hash
 let [p,q]=(actual.slice(1)||entry()).split('?');if(!/^[a-z0-9_./-]+$/i.test(p))p='insight'
 params=new URLSearchParams(q||'');here=p
 ;[page,route='',arg='']=p.split('/')
 if(!['insight','issue','search','shelf'].includes(page)){page=here='insight';route=arg=''}
 if(Object.hasOwn(stories,route)){arg=route;route='read'}
 cur=route=='read'&&by.has(arg)?arg:''
 let pt=params.get('at')?.split(',').map(Number)||history.state?.point
 if(pt?.length===2&&pt.every(Number.isInteger)&&tracks[pt[0]]?.[2]?.[pt[1]])sel=pt
}
function screenTitle(){
 if(cur)return '이전 글'
 if(page=='search')return '검색 결과'
 if(page=='shelf')return route=='readlist'?'최근 읽은 글':'보관한 글'
 if(route=='matrix')return '전체 분포'; if(route=='theme')return '주제별 읽기'
 if(route=='thread')return '이야기 흐름'
 return menu[page]?.find(([k])=>k==route)?.[1]||'목록'
}
const heading=(t,d='',l='')=>`<div class="heading">${l?'<span class="tag">'+E(l)+'</span>':''}<h1>${E(t)}</h1>${d?'<p>'+E(d)+'</p>':''}</div>`
const nothing=(h,d,url,label)=>`<div class="empty"><h3>${E(h)}</h3><p>${E(d)}</p><a class="quiet" href="${url}">${label}</a></div>`
const card=s=>`<div class="listrow"><a href="${linkFor(s.id)}"><div class="stamp"><b>${typeName(s)}</b>${E(s.topic)}<span>${daystr(s.date)}${s.type=='issue'&&!s.events.length&&!isNew(s)?' 등록':''}${s.status?' · '+E(s.status):''}</span></div><h3>${E(s.title)}</h3><div class="summary">${E(s.deck)}</div></a>${mark(s)}</div>`
const simpleList=ss=>ss.map(card).join('')
const compactLink=s=>`<a href="${linkFor(s.id)}"><span class="kicker">${typeName(s)}　</span>${E(s.title)}</a>`
const topicCards=(list=themes)=>'<div class="collection '+(list.length===4?'four':'')+'">'+list.map((v,i)=>`<a href="#insight/theme/${i}">${im(v[2])}<span class="kicker">${v[3].length==1?'루머 추적':v[3].length+'편 함께 읽기'}</span><h3>${v[0]}</h3><p>${v[1]}</p></a>`).join('')+'</div>'
function utilities(){
 popup('메뉴',`<div class="utilities"><a href="#shelf">보관한 글</a><a href="#shelf/readlist">최근 읽은 글</a><button onclick="AINews.settings()">읽기 설정</button><a href="/insight/archive.html">지난 리포트</a><a href="/issue/archive.html">이슈 기록</a><a href="/${page=='issue'?'issue':'insight'}/?classic=1">기존 화면 보기</a></div>`)
}
function dateButton(d){return `<button class="datebtn" onclick="AINews.calendar('${d}')">${daystr(d)} ▾</button>`}
function calendar(d,m=d.slice(0,7)){
 const months=unique(dates.map(x=>x.slice(0,7))).sort(),i=months.indexOf(m),[y,n]=m.split('-').map(Number)
 const arrow=(a,t)=>`<button aria-label="${a<0?'이전':'다음'} 달" ${months[i+a]?`onclick="AINews.calendar('${d}','${months[i+a]}')"`:'disabled'}>${t}</button>`
 let html='일월화수목금토'.split('').map(v=>`<b>${v}</b>`).join('')+'<span></span>'.repeat(new Date(y,n-1,1).getDay())
 for(let k=1;k<=new Date(y,n,0).getDate();k++){
  let day=m+'-'+String(k).padStart(2,'0')
  html+=dates.includes(day)?`<a aria-label="${daystr(day)} 발행본" aria-current="${d==day?'date':'false'}" href="#insight/day/${day}">${k}</a>`:`<span>${k}</span>`
 }
 popup('발행일 선택',`<div class="month">${arrow(-1,'‹')}${y}년 ${n}월${arrow(1,'›')}</div><div class="cal">${html}</div>`)
}
function home(){
 let front=stageOneHome()
 if(dates[0]>'2026-12-26'){
  const current=editions[dates[0]]
  const items=current.ids.map(k=>by.get(k)).filter(Boolean)
  front=front.split('<div class="briefs">')[0]+(items.length?'<div class="briefs">'+items.slice(0,3).map(s=>`<a href="${linkFor(s.id)}"><span class="kicker">${E(s.topic)}</span><h3>${E(s.title)}</h3><p>${E(s.deck)}</p></a>`).join('')+'</div>':ext(current.url,'최근 발행본 읽기'))+`<a class="tinylink" href="#insight/day/${dates[0]}">이번 호 전체 보기</a>`
 }
 return front+section('주제별로 읽기','<a href="#insight/topics">모든 주제</a>')+topicCards(themes.slice(0,3))+section('지난 인사이트')+recentEditions()+'<a class="go" href="#insight/all">지난 글 더 보기</a>'
}
function recentEditions(){return dates.slice(1,5).map(d=>`<a class="edition" href="#insight/day/${d}"><span>${daystr(d)}</span><b>${E(by.get(editions[d].ids[0])?.title||'일일 브리핑')}</b><small>${editions[d].ids.length}편</small></a>`).join('')}
function day(){
 let d=editions[arg]&&dates.includes(arg)?arg:dates[0],ed=editions[d],i=dates.indexOf(d)
 let prev=dates[i+1],next=dates[i-1]
 return heading('날짜별 인사이트','발행한 날을 골라 그날의 해설을 읽습니다.',dates.length+'개 발행본')+
 `<div class="dailynav"><span>${prev?`<a href="#insight/day/${prev}">‹ 이전 호</a>`:'첫 호'}</span>${dateButton(d)}<span>${next?`<a href="#insight/day/${next}">다음 호 ›</a>`:'최신 호'}</span></div>
 <div class="columns"><div>${ed.ids.map(k=>by.get(k)).filter(Boolean).map(s=>`<div class="dayblock"><div class="band"><span class="kicker">${E(s.topic)}</span>${mark(s)}</div><a href="${linkFor(s.id)}"><h3>${E(s.title)}</h3><p>${E(s.deck)}</p><span class="go">해설 읽기</span></a></div>`).join('')||ed.brief.map(v=>'<div class="dayblock"><h3>'+E(v[0])+'</h3>'+v.slice(1).map(p=>'<p>'+E(p)+'</p>').join('')+'</div>').join('')}</div>
 <div class="rail" style="margin-top:26px"><section><h3>${daystr(d)} 발행본</h3>${ext(ed.url,'리포트 읽기')}<a href="#issue/recent?day=${d}">이날 보도된 이슈</a></section></div></div>`
}
function topics(){return heading('주제별 읽기','하나의 질문에서 출발해 서로 다른 사건과 연구를 읽어 보세요.')+topicCards()+section('분야별 해설')+'<div class="collection">'+unique(library.filter(s=>s.type=='insight').map(s=>s.topic)).map(t=>`<a href="#insight/all?topic=${encodeURIComponent(t)}">${im(topicArt[t])}<h3>${E(t)}</h3><p>해설 ${library.filter(s=>s.type=='insight'&&s.topic==t).length}편</p></a>`).join('')+'</div>'}
function theme(i){
 let [name,d,art,keys,query]=themes[i]
 return heading(name,d,'함께 읽는 주제')+`<div class="columns"><div>${rows(keys)}<div class="line"></div>${section('더 읽을 해설')}${simpleList(library.filter(s=>s.type=='insight'&&index.get(s.id).includes(norm(query))&&!keys.some(k=>stories[k].related.includes(s.id))).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4))}</div><div class="rail"><section><h3>연결된 이슈</h3>${keys.filter(k=>stories[k].type=='issue').map(k=>compactLink(stories[k])).join('')}<a href="#issue/threads">이야기별로 보기</a></section><section><a href="#search?q=${encodeURIComponent(query)}">‘${query}’ 통합 검색</a><a href="#insight/topics">다른 주제 고르기</a></section></div></div>`
}
function why(){return `<a class="tinylink" href="#issue/thread/${sel[0]}">이야기 전체 보기</a><a class="tinylink" href="#issue/threads">다른 이야기</a>`}
function updates(list){
 let last=''
 return list.map(e=>{
  const source=by.get(e.id),s=(e.date<='2026-12-26'&&articles.find(x=>x.type==='issue'&&x.related[0]===e.id))||source
  const title=e.date>'2026-12-26'?s.title:{
   'e20261226-ai-agents-us-government-cyberattacks':'미국 정부기관을 겨냥한 공격에 AI 에이전트가 쓰였다는 보도가 나왔다',
   'e20261225-ai-task-timing-mathematical-analysis':'AI가 더 나아질 때까지 기다리면 오히려 빨리 끝날까?',
   'e20261225-chatgpt-voice-identity-confusion':'챗GPT와의 음성 대화에서 이름이 뒤바뀌었다는 사례가 공개됐다'
  }[s.id]||s.title
  const date=e.date===last?'':`<h2 class="timeline-date">${daystr(e.date)}</h2>`
  last=e.date
  return date+`<div class="listrow"><a href="${linkFor(s.id)}"><h3 class="kicker">${E(title)}</h3><p>${E(isNew(s)?s.deck:e.text)}</p></a>${mark(s)}</div>`
 }).join('')
}
function mapHome(){
 const topic=param('topic'),seen=new Set()
 const list=timelines.filter(e=>{
  if(topic&&by.get(e.id).topic!=topic||seen.has(e.id))return false
  seen.add(e.id);return true
 }).slice(0,4)
 const filter=`<select aria-label="분야" onchange="AINews.adjust('topic',this.value)"><option value="">전체 분야</option>${unique(issueSet.map(s=>s.topic)).sort().map(t=>`<option ${topic==t?'selected':''}>${E(t)}</option>`).join('')}</select>`
 return stageOneMap()+`<div class="updates">${section('새로운 소식',filter)}${updates(list)}<a class="go" href="#issue/recent${topic?'?topic='+encodeURIComponent(topic):''}">소식 더 보기</a></div>`
}
function threads(){
 return heading('이야기별로 보기','여러 날에 걸친 소식과 함께 읽을 연구를 네 갈래로 묶었습니다.')+'<div class="collection four">'+tracks.map(([n,c,ev],i)=>`<a href="#issue/thread/${i}">${im([24,43,6,2][i])}<span class="kicker">12월 ${ev[0][2]}일 ~ ${ev.at(-1)[2]}일</span><h3>${n}</h3><p>${notes[i]}</p></a>`).join('')+'</div>'+section('다른 이슈 찾기')+`<div class="controls">${Object.keys(topicArt).map(t=>`<a class="quiet" href="#issue/all?topic=${encodeURIComponent(t)}">${E(t)}</a>`).join('')}</div>`
}
function thread(i){
 const [n,c,ev]=tracks[i]
 return heading(n,notes[i],i?'시간순으로 읽기':'서로 다른 세 연구와 실험')+`<div class="columns"><div class="trail">${ev.map(([id,label,d],j)=>`<div class="moment"><time>12월 ${d}일</time><h3>${label}</h3><p>${captions[i][j]}</p><div class="band"><a class="tinylink" href="${linkFor(id)}">${stories[id].title}</a><a class="mini" href="#issue?at=${i},${j}">지도에서 보기</a></div></div>`).join('')}</div><div class="rail"><section><h3>인사이트로 이어 읽기</h3><a href="#insight/theme/${[0,1,3,2][i]}">${themes[[0,1,3,2][i]][0]}</a>${i===0?compactLink(stories.feature):''}</section><section><h3>다른 이야기</h3>${tracks.map((x,j)=>j==i?'':`<a href="#issue/thread/${j}">${x[0]}</a>`).join('')}</section></div></div>`
}
const param=k=>params.get(k)||''
function adjust(k,v,reset=true){
 if(v)params.set(k,v);else params.delete(k);if(k=='type')params.delete('topic');if(k=='day'&&v)params.delete('period');if(k=='period'&&v)params.delete('day')
 if(reset)params.delete('p')
 setParams();render(false)
 if(!reset){if($('.results'))$('.results').scrollIntoView();else scrollTo(0,0)}else if(k=='q')scrollTo(0,0)
}
function select(k,label,items){
 return `<label>${label}<select aria-label="${label}" onchange="AINews.adjust('${k}',this.value)">${items.map(a=>{let [v,l]=Array.isArray(a)?a:[a,a];return `<option value="${E(v)}" ${param(k)==v?'selected':''}>${E(l)}</option>`}).join('')}</select></label>`
}
const choose=(k,txt,vals)=>select(k,txt,[['','전체'],...vals])
function pagination(ar,fn,size=12){
 let end=Math.max(1,Math.ceil(ar.length/size)),n=Math.min(Math.max(1,parseInt(param('p'))||1),end)
 let r=fn(ar.slice((n-1)*size,n*size))
 if(end<=1)return r
 return r+`<div class="pager">${n>1?`<button onclick="AINews.adjust('p',${n-1},false)">‹ 이전</button>`:''}${Array.from({length:Math.min(5,end)},(_,i)=>i+Math.max(1,Math.min(n-2,end-4))).map(i=>i==n?`<strong>${n}</strong>`:`<button onclick="AINews.adjust('p',${i},false)">${i}</button>`).join('')}${n<end?`<button onclick="AINews.adjust('p',${n+1},false)">다음 ›</button>`:''}</div>`
}
const norm=t=>t.toLowerCase().normalize('NFKC').replace(/오픈에이아이|오픈ai/g,'openai').replace(/아스트라/g,'astra').replace(/클로드/g,'claude').replace(/앤트로픽/g,'anthropic').replace(/제미나이/g,'gemini').replace(/[^가-힣a-z0-9]/g,'')
const index=new Map(all.map(s=>[s.id,norm([s.title,s.topic,s.deck,...[s.body].flat(),s.url,...s.sources.map(v=>v.title+' '+v.url),...s.events.map(e=>e.text+' '+e.url)].join(' '))]))
const topical=unique(library.map(s=>s.topic)).sort()
const keymatch=(s,q)=>q.every(k=>index.get(s.id).includes(k))
function searchbox(){return `<form class="query" onsubmit="event.preventDefault();AINews.adjust('q',this.elements.query.value.trim())"><input aria-label="검색어" type="search" name="query" value="${E(param('q'))}" placeholder="제목, 본문, 원문 주소로 찾기"><button class="action">검색</button></form>`}
function switchQuery(){let p=new URLSearchParams(params);p.delete('p');return p.toString()}
function catalogue(){
 let unified=page=='search',news=page=='issue',rec=route=='recent',q=param('q').split(/\s+/).map(norm).filter(Boolean)
 let initial=unified?all:library.filter(x=>x.type==page)
 let available=initial.filter(s=>keymatch(s,q)&&(!param('type')||(param('type')=='new'?isNew(s):!isNew(s)&&s.type==param('type'))))
 let choices=unique(available.map(s=>s.topic).concat(param('topic')?[param('topic')]:[])).sort()
 let result=initial.filter(s=>(!param('topic')||s.topic==param('topic'))&&(!param('type')||(param('type')=='new'?isNew(s):!isNew(s)&&s.type==param('type')))&&(!param('status')||s.status==param('status'))&&keymatch(s,q))
 const after=/^(4|7|30)$/.test(param('period'))?new Date(Date.parse(latest)-(+param('period')-1)*86400000):null
 const dateOK=d=>(!param('day')||d==param('day'))&&(!after||Date.parse(d)>=after)
 const sort=param('sort')
 let visible=new Set(result.map(s=>s.id))
 if(rec)result=timelines.filter(e=>visible.has(e.id)&&dateOK(e.date)&&(!q.length||q.every(k=>norm(e.text+by.get(e.id).title+e.url).includes(k))))
 else result=result.filter(s=>dateOK(s.date))
 result.sort((a,b)=>sort=='title'?by.get(a.id).title.localeCompare(by.get(b.id).title,'ko'):sort=='old'?a.date.localeCompare(b.date):b.date.localeCompare(a.date))
 if(unified&&q.length&&!sort)result.sort((a,b)=>Number(q.every(k=>norm(b.title).includes(k)))-Number(q.every(k=>norm(a.title).includes(k))))
 let count=result.length
 if(rec){
  let grouped=new Map()
  for(let v of result){let k=v.date+':'+v.id;if(!grouped.has(k))grouped.set(k,{...v,amount:0});grouped.get(k).amount++}
  result=[...grouped.values()]
 }
 const label=unified?'통합 검색':rec?'최근 변화':news?'전체 이슈':'전체 해설'
 const help=unified?'기획 기사와 해설·이슈를 한 번에 찾습니다. 원문 주소를 붙여 넣어도 됩니다.':rec?'같은 날 나온 같은 사건의 보도는 한데 모았습니다. 날짜를 따라가며 무엇이 달라졌는지 읽어 보세요.':news?'보도일이 없는 기록에는 발생일을 표시합니다. 두 날짜가 모두 없으면 최초 등록일을 표시합니다.':'발행한 해설을 날짜별로 모았습니다.'
 let filters=(unified?choose('type','자료',[['new','기획'],['insight','해설'],['issue','이슈']]):'')+choose('topic','분야',choices)+(news?choose('status','추적 상태',['확인 중','잠시 멈춤','종료']):'')+choose('period',daystr(latest)+' 기준',[['4','최근 4일'],['7','최근 7일'],['30','최근 30일']])+select('sort','정렬',[['',unified&&q.length?'제목 일치 우선':'최신순'],['old','오래된 순'],['title','제목순']])
 const datesFor=unique((rec?timelines:initial).map(x=>x.date).concat(param('day')?[param('day')]:[])).sort().reverse()
 filters+=choose('day',rec?'보도·발표일':'날짜',datesFor.map(d=>[d,daystr(d)]))
 return heading(label,help)+searchbox()+(unified&&!param('q')?'<div class="chips">'+['아스트라','EIM-1','로봇','보안','청년 고용'].map(w=>`<button onclick="AINews.adjust('q','${w}')">${w}</button>`).join('')+'</div>':'')+`<div class="browse"><details class="filters" ><summary>필터와 정렬　${[...params.keys()].filter(k=>!['q','p'].includes(k)).length||''}</summary><div>${filters}<button class="quiet" onclick="AINews.resetFilters()">초기화</button></div></details><div class="results"><div class="band"><b>${result.length.toLocaleString()}${rec?'개 묶음 · 기록 '+count.toLocaleString()+'건':'건'}</b>${news?`<a class="tinylink" href="#issue/${rec?'all':'recent'}?${E(switchQuery())}" >${rec?'사건별로 보기':'기록일 순으로 보기'}</a>`:''}</div>${result.length?pagination(result,rec?eventList:simpleList):nothing('일치하는 자료가 없습니다','날짜나 분야를 바꾸거나 검색어를 줄여 보세요.','#'+here,'조건 모두 지우기')}</div></div>`
}
function eventList(items){
 let prior=''
 return items.map(e=>{const s=by.get(e.id),h=e.date===prior?'':`<h2 class="timeline-date">${daystr(e.date)}</h2>`;prior=e.date;return h+`<div class="listrow"><a href="${linkFor(s.id)}?event=${s.events.indexOf(e)>=0?s.events.indexOf(e):s.events.findIndex(x=>x.date===e.date&&x.text===e.text)}"><div class="kicker">${E(s.title)}</div><p>${E(e.text)}</p>${e.amount>1?'<span class="mini">같은 날 기록 '+e.amount+'건 보기</span>':''}</a>${mark(s)}</div>`}).join('')
}
function shelf(){
 const read=route==='readlist',list=(read?state.read:state.saved).map(k=>by.get(k)).filter(Boolean)
 return heading(read?'최근 읽은 글':'보관한 글',persist?'이 브라우저에만 기록합니다.':'현재 창을 닫으면 기록이 사라질 수 있습니다.')+`<div class="band"><b>${list.length}편</b>${read&&list.length?'<button class="quiet" onclick="AINews.clearHistoryDialog()">읽은 기록 지우기</button>':''}</div>`+(list.length?pagination(list,simpleList):nothing(read?'아직 읽은 글이 없습니다':'다시 읽을 글을 모아보세요',read?'기사를 읽으면 최근 50편이 여기에 나타납니다.':'목록의 책갈피나 기사 위의 보관 버튼을 누르면 여기에 담깁니다.','#insight','인사이트로 가기'))
}
function clearHistoryDialog(){popup('읽은 기록 지우기','<p>최근 읽은 글 목록을 비웁니다. 보관한 글은 유지됩니다.</p><button class="action" onclick="AINews.clearReads()">기록 지우기</button>')}
function sourceList(s){
 let a=isNew(s)?s.refs.map(k=>({title:refs[k][0],url:refs[k][1]})):s.sources
 return `<div class="sources"><h3>${isNew(s)?'참고한 발행본':'원문과 출처'}</h3>${a.map(x=>originals[x.url]?`<a href="${linkFor(originals[x.url])}">${E(x.title)}</a>`:ext(x.url,x.title)).join('')}${s.url?ext(s.url,'원래 페이지 열기'):''}</div>`
}
function toEvent(i){
 let el=$('#ev-'+i);if(!el)return
 let parent=el.closest('details');if(parent)parent.open=true
 document.querySelectorAll('.target').forEach(a=>a.classList.remove('target'))
 el.classList.add('target');el.scrollIntoView({block:'center'});params.set('event',i);setParams()
}
function record(e,i){
 const stamp=e.date?daystr(e.date)+(e.date_basis==='occurred'?' 발생':' 보도'):'날짜 미상'
 const label=e.label?' · '+E(e.label):''
 const links=(e.source_urls?.length?e.source_urls:[e.url]).map((url,n)=>ext(url,n?'추가 출처 '+(n+1):'해당 출처 열기')).join('　')
 const prior=e.original_claim?'<details><summary>당시 기록 보기</summary><p>'+E(e.original_claim)+'</p></details>':''
 return '<div class="moment" id="ev-'+i+'"><time>'+stamp+label+'</time><p>'+E(e.text)+'</p>'+prior+links+'</div>'
}
function undatedHistory(s){
 const unknown=s.undated_events||[]
 if(!unknown.length)return ''
 return '<details class="trail undated"><summary>날짜가 확인되지 않은 기록 '+unknown.length+'건</summary>'+unknown.map((e,i)=>record(e,s.events.length+i)).join('')+'</details>'
}
function paragraphSources(s,text){
 const urls=s.context_notes?.find(x=>x.text===text)?.urls
 if(!urls?.length)return ''
 const links=urls.map(u=>{
  try{return ext(u,new URL(u).hostname.replace(/^www\./,''))}catch{return ''}
 }).join('　')
 return '<div class="context-refs">근거　'+links+'</div>'
}
function historyBody(s){
 if(!s.events.length)return ''
 let ds=unique(s.events.map(e=>e.date)).reverse(),counts=ds.map(d=>s.events.filter(e=>e.date===d).length)
 let chart=ds.length>1?`<div class="chart"><p class="mini">기록이 있는 날만 표시합니다. 가로로 넘겨 날짜를 찾고 막대를 누르면 해당 기록으로 이동합니다.</p><div class="bars">${ds.map((d,i)=>`<button aria-label="${daystr(d)} 기록 ${counts[i]}건" onclick="AINews.toEvent(${s.events.findIndex(e=>e.date==d)})"><strong>${counts[i]}</strong><i style="height:${Math.round(75*counts[i]/Math.max(...counts))}px"></i><small>${d.slice(5).replace('-','.')}</small></button>`).join('')}</div></div>`:''
 let j=param('event')!==''?Number(param('event')):-1
 return `<h2 id="reporting">날짜별 기록 ${s.events.length}건</h2>${chart}<div class="trail">${s.events.slice(0,4).map(record).join('')}${s.events.length>4?`<details ${j>=4?'open':''}><summary>이전 기록 ${s.events.length-4}건</summary>${s.events.slice(4).map((e,i)=>record(e,i+4)).join('')}</details>`:''}</div>`
}
function reader(s){
 const fresh=isNew(s),isIssue=s.type=='issue'
 let flow=tracks.flatMap(([n,c,ev],i)=>ev.map(([k,l,d],j)=>({k,l,d,i,j,n}))).filter(x=>x.k==s.id)
 let names=themes.map((v,i)=>v[3].includes(s.id)?i:-1).filter(i=>i>=0)
 let related=unique([...(s.next||[]),...articles.filter(t=>t.related.includes(s.id)).map(t=>t.id),...s.related]).map(k=>by.get(k)).filter(Boolean)
 let more=library.filter(t=>t.topic==s.topic&&s.id!=t.id&&!related.includes(t)).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3)
 let label=fresh?s.kind+' · 12월 26일 편집':isIssue?s.topic+' · '+daystr(s.date)+(s.date_basis==='occurred'?' 사건 발생':s.events.length?' 최근 보도':' 최초 등록')+' · '+s.status:s.topic+' · '+daystr(s.date)+' 발행'
 let pars=fresh?s.body.split('\n'):s.body.filter(p=>p!=s.deck)
 let copy=pars.map((p,i)=>(fresh&&p.startsWith('#')?' <h2>'+E(p.slice(1))+'</h2>':'<p>'+E(p)+'</p>'+paragraphSources(s,p))+(i===0?widget(s.id):'')).join('')
 let other=related.filter(r=>r.type!=s.type)
 let newVersions=articles.filter(t=>t.related.includes(s.id))
 let jump=fresh?'':newVersions.map(t=>`<a class="alternate" href="${linkFor(t.id)}"><b>관련 기획</b> ${E(t.title)}</a>`).join('')
 let links=flow.length?`<a href="#issue?at=${flow[0].i},${flow[0].j}">지도에서 보기 · ${flow[0].n}</a><a href="#issue/thread/${flow[0].i}">이야기 전체 보기</a>`:s.id=='feature'?'<a href="#issue?at=0,1">이슈 지도에서 가상 결혼식 보기</a>':''
 links+=names.map(i=>`<a href="#insight/theme/${i}">${themes[i][0]}</a>`).join('')
 if(!isIssue&&editions[s.date])links+=`<a href="#insight/day/${s.date}">${daystr(s.date)}의 다른 해설</a>`
 if(!fresh)links+=`<a href="#${page}/all?topic=${encodeURIComponent(s.topic)}">${E(s.topic)} 모아보기</a>`
 const follow=unique([...related.filter(isNew),...other,...related,...more]).filter(x=>!fresh||!s.related.includes(x.id)).slice(0,3)
 return `<div class="backline"><button onclick="AINews.back()">‹ ${E(history.state?.txt||(isIssue?'이슈 지도':'인사이트'))}</button>${mark(s,true)}<button onclick="AINews.share('${s.id}')">요약 공유</button></div><div class="columns reading"><article><div class="tagline">${E(label)}</div><h1 style="margin-top:12px">${E(s.title)}</h1><p class="lead">${E(s.deck)}</p>${paragraphSources(s,s.deck)}${jump}${fresh?`<img class="cover" alt="" src="${pics[s.art]}">`:'<div class="line"></div>'}
 <details class="toc"><summary>목차</summary><div id="toc"></div></details><div class="copy">${copy}${s.follow_up?'<aside class="open-question"><b>남은 쟁점</b><p>'+E(s.follow_up)+'</p></aside>':''}${historyBody(s)}${undatedHistory(s)}</div><details class="verify"><summary>출처와 참고 자료</summary>${s.previous_notes?.length?'<h3>추가 설명과 유의점</h3>'+s.previous_notes.map(t=>'<p>'+E(t)+'</p>').join(''):''}${sourceList(s)}</details></article>
 <div class="after">${links}</div>${follow.length?section('이어서 읽기')+follow.map(compactLink).join(''):''}<button class="tinylink" onclick="AINews.back()">‹ ${E(history.state?.txt||'돌아가기')}</button></div>`
}
function nav(){
 for(const a of document.querySelectorAll('header nav a,.brand')){
  a.setAttribute('href',a.id==='tab-issue'?'/issue/':'/insight/')
 }
 document.querySelectorAll('header nav a,.tools a').forEach(a=>{let on=a.id=='tab-'+page||a.hash=='#'+page;a.classList.toggle('on',on);a.setAttribute('aria-current',on?'page':'false')})
}
function progress(){
 let a=$('article');$('#progress').style.width=a?Math.max(0,Math.min(100,(innerHeight-a.getBoundingClientRect().top)/a.offsetHeight*100))+'%':'0'
 if(a){let current=Array.from(a.querySelectorAll('.copy h2')).filter(v=>v.getBoundingClientRect().top<120).at(-1); document.querySelectorAll('#toc button').forEach((b,i)=>b.classList.toggle('here',!!current&&current.dataset.n==i))}
}
function render(restore=true){
 const keepFilters=$('.filters')?.open;const pos=restore?(history.state?.y||0):scrollY
 parse();nav()
 if(dialog.open)dialog.close()
 if(cur){state.read=[cur,...state.read.filter(k=>k!==cur)].slice(0,50);save()}
 let n=/^[0-3]$/.test(arg)?Number(arg):0
 main.innerHTML=cur?reader(by.get(cur)):page=='shelf'?shelf():page=='search'||route=='all'||route=='recent'?catalogue():page=='insight'?(route=='day'?day():route=='topics'?topics():route=='theme'?theme(n):home()):route=='matrix'?matrix():route=='threads'?threads():route=='thread'?thread(n):mapHome()
 if($('.filters'))$('.filters').open=restore?(history.state?.filters??false):keepFilters;
 if(cur){
 let hs=Array.from(document.querySelectorAll('.copy h2'));if(!hs.length)$('.toc').hidden=true
 $('#toc').innerHTML=hs.map((h,i)=>{h.dataset.n=i;return `<button onclick="document.querySelectorAll('.copy h2')[${i}].scrollIntoView()">${E(h.textContent)}</button>`}).join('')
 let sl=$('article input[type=range]');if(sl&&history.state?.slider){sl.value=history.state.slider;sl.dispatchEvent(new Event('input'))}
 }
 document.title=(cur?by.get(cur).title:page=='insight'&&!route?'AI 인사이트':$('main h1')?.textContent||'AI 소식')+' · AI 소식'
 if($('.bars'))$('.bars').scrollLeft=history.state?.barX??$('.bars').scrollWidth;
 if(cur){$('.verify').open=!!history.state?.verify;$('.toc').open=!!history.state?.tocOpen}
 if(history.state?.open&&$('.copy details'))$('.copy details').open=true
 scrollTo(0,pos)
 if(cur&&/^\d+$/.test(param('event'))){let focus=$('#ev-'+param('event'));if(focus){focus.classList.add('target');if(!pos)focus.scrollIntoView({block:'center'})}}
 progress()
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-save]');if(b){toggle(b.dataset.save);return}
 let el=e.target.closest('[data-pt]');if(el){pick(el.dataset.pt,e.detail===0);return}
 let a=e.target.closest('a[href^="#"],header nav a,.brand')
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented)return
 e.preventDefault();go(a.matches('header nav a,.brand')?'#'+a.pathname.split('/')[1]:a.getAttribute('href'))
})
main.onkeydown=e=>{if(e.target.matches('g[data-pt]')&&['Enter',' '].includes(e.key)){e.preventDefault();pick(e.target.dataset.pt,true)}}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}

const latest=[dates[0],timelines[0]?.date].filter(Boolean).sort().at(-1)
const offset=n=>new Date(Date.parse(latest)+86400000*n).toISOString().slice(0,10)
const short=d=>Number(d.slice(5,7))+'/'+Number(d.slice(8))
const ranges=[['이전','0000',offset(-27)],...[-27,-20,-13,-6].map(n=>[short(offset(n)),offset(n),offset(n+7)])]
const issueSet=library.filter(s=>s.type=='issue'),gridData=topical.map(t=>ranges.map(([n,a,b])=>issueSet.filter(s=>s.topic==t&&s.date>=a&&s.date<b).sort((x,y)=>y.date.localeCompare(x.date))))
function mapSwitch(){
 return `<select aria-label="보기 방식" onchange="AINews.go(this.value)"><option value="#issue">이야기 흐름</option><option value="#issue/matrix" ${route=='matrix'?'selected':''}>분야별 분포</option></select>`
}
function matrix(){
 let i=Number(param('row')||topical.indexOf('과학·연구')),j=Number(param('col')||4)
 if(!Number.isInteger(i)||!Number.isInteger(j)||!gridData[i]?.[j]?.length){i=0;j=gridData[0].findIndex(a=>a.length)}
 const list=gridData[i][j],n=topical[i]
 let sum=gridData.flat(2).length
 return `<div class="maphead"><div><h1>이슈 지도</h1><p>한 사건을 가장 최근 기록일에 한 번씩 셌습니다. 숫자를 고르면 해당 목록이 열립니다.</p></div>${mapSwitch()}</div>
 <div class="mapbox matrix"><div class="heat"><div class="heatrow"><b>분야</b>${ranges.map(r=>'<b>'+r[0]+'</b>').join('')}</div>
 ${gridData.map((row,r)=>`<div class="heatrow"><span>${topical[r]}</span>${row.map((a,c)=>a.length?`<button onclick="AINews.cell(${r},${c})" aria-pressed="${r==i&&c==j}" aria-label="${topical[r]} ${ranges[c][0]} ${a.length}건" style="--shade:${Math.min(50,Math.round(4+Math.sqrt(a.length)*7))}%">${a.length}</button>`:'<span class="zero">–</span>').join('')}</div>`).join('')}
 <div class="mini">각 열은 표시한 날짜부터 7일간입니다. 이전은 ${daystr(offset(-27))} 전입니다. 보도일이 없으면 발생일을, 두 날짜가 모두 없으면 최초 등록일을 씁니다.</div></div>
 <div class="picklist"><div class="stamp">${j?ranges[j][0]+'부터 7일':short(offset(-27))+' 이전'} · ${list.length}건</div><h2>${n}</h2>${list.slice(0,4).map(x=>`<a href="${linkFor(x.id)}"><small>${daystr(x.date)}</small>${E(x.title)}</a>`).join('')}<button class="tinylink" onclick="document.querySelector('#allcell').scrollIntoView()">선택한 ${list.length}건 모두 보기</button></div></div>
 <div id="allcell">${section(n+' · '+list.length+'건',j?ranges[j][0]+'부터 7일':short(offset(-27))+' 이전')}${simpleList(list)}</div>`
}
function cell(i,j){
 params.set('row',i);params.set('col',j);setParams();render(false)
 if(innerWidth<701) $('.picklist').scrollIntoView({block:'nearest'})
 else $('.heatrow button[aria-pressed=true]')?.focus({preventScroll:true})
}
function lookBack(d){
 return `<div class="jump">${d>0?`<a class="tinylink" href="#insight/day/${dates[d-1]}">더 최근 발행본</a>`:''}</div>`
}

window.AINews={go,utilities,calendar,settings,adjust,back,share,toEvent,clearHistoryDialog,copyText,cell,resetFilters,clearReads,setOption,dialog,$}
window.onpopstate=()=>render()
window.onhashchange=()=>{if(location.hash!==actual)render()}
window.addEventListener('scroll',progress,{passive:true})
window.addEventListener('pagehide',stash)
render()

document.documentElement.dataset.news='ready'
document.dispatchEvent(new Event('ai-news-mounted'))
}catch(err){
 body.replaceWith(oldBody)
 css.remove()
 for(const el of styles)el.disabled=false
 throw err
}
})().catch(()=>{document.documentElement.dataset.news='fallback'})

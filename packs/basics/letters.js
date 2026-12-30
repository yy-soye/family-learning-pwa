import{letterPicture as e}from"./word-art.js";const t=`ABCDEFGHIJKLMNOPQRSTUVWXYZ`,n=[[`apple`,`苹果`,`píng guǒ`,`🍎`],[`ball`,`球`,`qiú`,`⚽`],[`cat`,`猫`,`māo`,`🐱`],[`dog`,`狗`,`gǒu`,`🐶`],[`elephant`,`大象`,`dà xiàng`,`🐘`],[`fish`,`鱼`,`yú`,`🐟`],[`grapes`,`葡萄`,`pú tao`,`🍇`],[`hat`,`帽子`,`mào zi`,`👒`],[`ice cream`,`冰淇淋`,`bīng qí lín`,`🍦`],[`juice`,`果汁`,`guǒ zhī`,`🧃`],[`kite`,`风筝`,`fēng zheng`,`🪁`],[`lion`,`狮子`,`shī zi`,`🦁`],[`moon`,`月亮`,`yuè liang`,`🌙`],[`nose`,`鼻子`,`bí zi`,`👃`],[`orange`,`橙子`,`chéng zi`,`🍊`],[`panda`,`熊猫`,`xióng māo`,`🐼`],[`queen`,`女王`,`nǚ wáng`,`👸`],[`rabbit`,`兔子`,`tù zi`,`🐰`],[`sun`,`太阳`,`tài yáng`,`☀️`],[`tree`,`树`,`shù`,`🌳`],[`umbrella`,`雨伞`,`yǔ sǎn`,`☂️`],[`violin`,`小提琴`,`xiǎo tí qín`,`🎻`],[`whale`,`鲸鱼`,`jīng yú`,`🐳`],[`xylophone`,`木琴`,`mù qín`,``],[`yo-yo`,`悠悠球`,`yōu yōu qiú`,`🪀`],[`zebra`,`斑马`,`bān mǎ`,`🦓`]],r=`<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l6-5v16l-6-5H3zM17 8q4 4 0 8M20 5q6 7 0 14"/></svg>`,i=t=>`<span aria-hidden="true" class="abc-object">`+e(t)+`</span>`,a=e=>t[e].toLowerCase(),o=(e,t)=>new URL(`./audio/`+a(e)+(t?`-word`:``)+`.mp3`,import.meta.url).href,s=(e,t,n=``,r=``)=>`<button type="button" data-abc="`+e+`" class="abc-`+(n||`plain`)+`" `+r+`>`+t+`</button>`,c=e=>{let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},l={learn:`点读`,listen:`听音找`,pair:`配对`,trace:`描字母`,initial:`补单词`},u=`M23 104L60 16L97 104|M38 70H82.M29 16V104|M29 16H60C100 16 100 58 60 58H29|M29 58H64C106 58 106 104 64 104H29.M95 30C72 2 22 15 22 60S72 118 95 90.M29 16V104|M29 16H51C111 16 111 104 51 104H29.M29 16V104|M29 16H91|M29 58H80|M29 104H91.M29 16V104|M29 16H91|M29 58H80.M96 29C72 2 22 16 22 60S73 116 96 91V63H62.M27 16V104|M93 16V104|M27 58H93.M60 16V104|M33 16H87|M33 104H87.M82 16V75C82 113 24 117 24 78|M51 16H102.M28 16V104|M92 16L28 72|M55 49L95 104.M29 16V104H93.M18 104V16L60 81L102 16V104.M28 104V16L92 104V16.M60 16C8 16 8 104 60 104S112 16 60 16.M29 16V104|M29 16H62C105 16 105 65 62 65H29.M58 16C8 16 8 101 58 101S108 16 58 16|M68 77L99 106.M29 16V104|M29 16H62C103 16 103 62 62 62H29|M57 62L93 104.M91 28C73 8 29 13 29 36C29 64 92 49 92 81C92 109 45 113 25 91.M22 16H98|M60 16V104.M26 16V70C26 116 94 116 94 70V16.M22 16L60 104L98 16.M14 16L36 104L60 39L84 104L106 16.M26 16L94 104|M94 16L26 104.M24 16L60 60L96 16|M60 60V104.M25 16H95L25 104H95`.split(`.`);export function mountLetters(e,f){let p=Number(f.age)||3,m=p<4?[3,3,3,3,3,3,3,3,2]:[4,4,4,4,4,3,3],h=0,g=m.map(e=>Array.from({length:e},()=>h++)),_=f.progress||{},v=e=>new Set(Array.isArray(e)?e.filter(e=>Number.isInteger(e)&&t[e]):[]),y=v(_.seen),b=v(_.matched),x=v(_.traced),S=Number.isInteger(_.letter)&&t[_.letter]?_.letter:0,C=g.findIndex(e=>e.includes(S)),w=p<3?`parent`:`learn`,T=[],E=[],D=!1,O=-1,k=0,A=!1,j=!1,M=0,N,P=document.createElement(`div`);P.className=`abc-pack`;let F=document.createElement(`style`);F.textContent=d,e.replaceChildren(F,P);let I=e=>P.querySelector(e),L=e.getRootNode().host,R=()=>f.muted,z=()=>f.saveProgress?.({letter:S,seen:[...y],matched:[...b],traced:[...x]}),B=()=>{A||(A=!0,f.complete())};function V(){M++,f.stopAudio(),delete P.dataset.playing}async function H(e,n=`letter`){if(V(),j||R())return;let r=M;for(let i of n===`both`?[!1,!0]:[n===`word`]){if(j||r!==M||R())return;P.dataset.playing=i?`word`:`letter`;let n=!1;try{n=await f.playAudio(o(e,i))!==!1}catch{}if(j||r!==M)return;if(!n){let n=I(`.abc-hint`);n&&!R()&&(n.textContent=w===`listen`?`找一找 `+t[e]:`暂时没有声音，看看图吧`);break}}M===r&&delete P.dataset.playing}let U=()=>{let e=[`learn`,`listen`];return p>=4&&e.push(`pair`),p>=5&&e.push(`trace`),p>=6&&e.push(`initial`),`<div class="abc-tabs">`+e.map(e=>s(e,R()&&e===`listen`?`找字母`:l[e],`tab`,`aria-pressed="`+(w===e)+`"`)).join(``)+`</div>`},W=e=>{let[,t,r]=n[e];return f.lang===`en`?``:`<small>`+(f.pinyin?r+` · `:``)+t+`</small>`};function G(e){return e.map(e=>s(`pick`,`<span lang="en">`+t[e]+`<b>`+a(e)+`</b></span>`+(w===`all`?i(e):``)+((w===`trace`?x:y).has(e)?`<i aria-hidden="true">✓</i>`:``),`chip`,`data-letter="`+t[e]+`" aria-pressed="`+(e===S)+`" aria-label="`+t[e]+(y.has(e)?`，看过`:``)+`"`)).join(``)}let K=()=>{let e=n[S][0],r=`<span class="abc-type" lang="en">`+t[S]+`<b>`+a(S)+`</b></span>`,o=i(S)+`<strong lang="en"><b>`+e[0]+`</b>`+e.slice(1)+`</strong>`+W(S),c=(e,t,n)=>R()?`<div class="abc-`+n+`">`+t+`</div>`:s(n,t+`<small class="abc-audio"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l6-5v16l-6-5H3zM17 8q4 4 0 8M20 5q6 7 0 14"/></svg>`+e+`</small>`,n);return`<div class="abc-scene">`+c(`听字母`,r,`letter`)+c(`听单词`,o,`word`)+`</div><div role="status" class="abc-hint">`+(R()?`看一看，指一指`:`点字母或图片，听一听`)+`</div>`};function q(){let e=g[C];return`<div class="abc-tiles" style="--n:`+e.length+`">`+G(e)+`</div><div class="abc-nav">`+s(`prev`,`‹`,`arrow`,`aria-label="上一组"`)+`<span>第 `+(C+1)+` / `+g.length+` 组</span>`+s(`next`,`›`,`arrow`,`aria-label="下一组"`)+`</div>`}function J(){if(j)return;N?.(),N=null;let e=``;e=w===`parent`?`<div class="abc-scene abc-question"><strong lang="en">A a</strong>`+i(0)+`</div><p>给家长 · 看完放下屏幕</p><p>拿个苹果给孩子看，轻声说 “A，apple”。孩子想摸一摸时，和他一起说 “apple”。</p>`+s(`done`,`玩好啦`,`go`):w===`all`?`<div class="abc-alphabet">`+G([...t].map((e,t)=>t))+`</div>`:w===`done`?`<div class="abc-scene abc-question"><span aria-hidden="true">🌟</span><strong>`+(p<3?`玩好啦！`:`这一组完成啦！`)+`</strong></div><div class="abc-nav">`+(p<3?s(`back`,`返回目录`,`go`):s(`learn`,`再练一练`)+s(`next`,`下一组 ›`,`go`))+`</div>`:U()+(w===`learn`?K()+q():w===`trace`?function(){let e=u[S].split(`|`).map(e=>`<path d="`+e+`"/>`).join(``);return`<div class="abc-trace"><svg class="abc-board" viewBox="0 0 120 120" role="img" aria-label="用手指描写大写字母 `+t[S]+`"><path stroke="#e6ccb5" stroke-width="1" stroke-dasharray="4 2" d="M0 16H120M0 60H120M0 104H120"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><g class="abc-outline" stroke="#ffcf72" stroke-width="15">`+e+`</g><g stroke="#9b6b32" stroke-width="1.5" stroke-dasharray="2 4">`+e+`</g><g class="abc-ink" stroke="#11826f" stroke-width="7"/></g></svg><div class="abc-tools">`+s(`demo`,`看示范`)+s(`clear`,`重描`)+`</div></div><div class="abc-hint" role="status">从绿点开始，描一描 `+t[S]+`</div>`}()+q():function(){let e=n[S][0],o=w===`listen`,c=w===`pair`,l=w===`pair`&&p>=5&&k%2==1||o&&p>=5&&k%2==1,u=c&&l?a(S):t[S],d=D?`找到了！`:O===-1?o?R()?`找出相同的字母`:`听一听，是哪个字母？`:c?l?`哪个是它的大写？`:`哪个是它的小写？`:`开头少了哪个字母？`:`再试一次吧`,f=o&&!R()&&!D?s(`hear`,r+`再听一次`,`hear`):`<strong lang="en">`+u+`</strong>`;w===`initial`&&(f=i(S)+`<strong lang="en">`+(D?e:`_`+e.slice(1))+`</strong>`+(R()?``:s(`hear`,r,`hear`,`aria-label="听单词"`))),D&&(f=i(S)+`<strong lang="en">`+t[S]+` `+a(S)+` · `+e+`</strong>`);let m=c?!l:o?!R()&&l:p>=5,h=E.map(e=>s(`answer`,m?a(e):t[e],`answer`+(e===O?` abc-wrong`:``),`lang="en" data-letter="`+t[e]+`"`)).join(``),g=k===T.length-1;return`<div class="abc-progress">第 `+(k+1)+` / `+T.length+` 题</div><div class="abc-scene abc-question">`+f+`</div><div role="status" class="abc-hint">`+d+`</div>`+(D?s(g?`done`:`advance`,g?`完成这一组`:`下一题 ›`,`go`):`<div class="abc-tiles" style="--n:`+E.length+`">`+h+`</div>`)}()),P.dataset.mode=w,P.innerHTML=function(){let e=w===`trace`?x.size:w===`learn`||w===`all`?y.size:b.size,t=w===`trace`?`描过`:w===`learn`||w===`all`?`看过`:`找到`;return`<div class="abc-head">`+s(`back`,`‹ 目录`,`back`,`aria-label="返回目录"`)+`<div>字母乐园`+(p<3?``:`<small>`+t+` `+e+` / 26</small>`)+`</div>`+(p<3?`<span></span>`:s(w===`all`?`learn`:`all`,w===`all`?`点读`:`A–Z`,`all`,`aria-label="`+(w===`all`?`返回点读`:`全部字母`)+`"`))+`</div>`}()+e,w===`trace`&&(N=function(){let e=I(`.abc-board`),n=I(`.abc-ink`),r=I(`.abc-hint`),i=[...I(`.abc-outline`).children].map(e=>{let t=e.getTotalLength(),n=Math.ceil(t/3);return Array.from({length:n+1},(r,i)=>{let{x:a,y:o}=e.getPointAtLength(t*i/n);return{x:a,y:o}})}),a=i.flat(),o,s,c,l=!1;function u(e){let t=``,r,a=0;for(let n of i){let i=!1;for(let o of n){let n=e==null?o.hit:a<e;a++,n?(t+=(i?`L`:`M`)+o.x.toFixed(1)+` `+o.y.toFixed(1),i=!0):(r??=o,i=!1)}}n.innerHTML=`<path d="`+t+`"/>`+(r&&!l?`<circle fill="#178772" stroke="white" stroke-width="1.5" cx="`+r.x+`" cy="`+r.y+`" r="5"/>`:``)}function d(n){let o=e.getBoundingClientRect(),c=(n.clientX-o.left)*120/o.width,d=(n.clientY-o.top)*120/o.height,f=s?Math.ceil(Math.hypot(c-s.x,d-s.y)/4):1;(!s||f>30)&&(s={x:c,y:d});for(let e=1;e<=Math.min(f,30);e++){let t=s.x+(c-s.x)*e/f,n=s.y+(d-s.y)*e/f;for(let e of a)Math.hypot(t-e.x,n-e.y)<9&&(e.hit=!0)}s={x:c,y:d};let p=a.filter(e=>e.hit).length/a.length;if(p>=.91&&i.every(e=>e.filter(e=>e.hit).length>=.76*e.length)){l=!0;for(let e of a)e.hit=!0;let e=S;x.add(e),z(),r.textContent=`✓ 描好 `+t[e]+` 啦！`,H(e),g[C].every(e=>x.has(e))&&B();let n=I(`[data-letter="`+t[e]+`"]`);n.querySelector(`i`)||n.insertAdjacentHTML(`beforeend`,`<i aria-hidden="true">✓</i>`),I(`.abc-head small`).textContent=`描过 `+x.size+` / 26`}else p>0&&(r.textContent=`跟着绿点继续描 · `+Math.round(p*100)+`%`);u()}return e.addEventListener(`pointerdown`,t=>{l||o!=null||t.button!==0||(cancelAnimationFrame(c),o=t.pointerId,e.setPointerCapture(o),d(t))}),e.addEventListener(`pointermove`,e=>{!l&&o===e.pointerId&&d(e)}),e.addEventListener(`lostpointercapture`,e=>{o===e.pointerId&&(o=s=null)}),e.addEventListener(`abc-demo`,function(){cancelAnimationFrame(c);let e=performance.now();H(S);let t=n=>{let r=(n-e)/2200;r>1.25?u():(u(Math.ceil(a.length*r)),c=requestAnimationFrame(t))};c=requestAnimationFrame(t)}),u(),()=>cancelAnimationFrame(c)}())}function Y(e,t=`learn`){w=t,S=e,C=g.findIndex(t=>t.includes(e)),y.add(e),z(),J(),H(e,w===`learn`?`both`:`letter`)}function X(){S=T[k],D=!1,O=-1;let e=p<=3?2:p===4?3:4,t=c(g[C].filter(e=>e!==S));E=c([S,...t.slice(0,e-1)]),J(),H(S,w===`initial`?`word`:`letter`)}function Z(e){let n=e.target.closest(`button[data-abc]`);if(!n||j||!P.contains(n))return;let r=n.dataset.abc,i=t.indexOf(n.dataset.letter);switch(r){case`back`:Q(),f.back();return;case`letter`:case`word`:H(S,r);break;case`hear`:H(S,w===`initial`?`word`:`letter`);break;case`all`:V(),w=`all`,J();break;case`learn`:case`trace`:Y(S,r);break;case`pick`:Y(i,w===`trace`?`trace`:`learn`);break;case`prev`:case`next`:{let e=(C+(r===`prev`?-1:1)+g.length)%g.length;Y(g[e][0],w===`trace`?`trace`:`learn`);break}case`listen`:case`pair`:case`initial`:w=r,k=0,T=c(g[C]),X();break;case`answer`:if(D)return;if(i!==S){O=i,J(),H(S,w===`initial`?`word`:`letter`);break}D=!0,b.add(i),y.add(i),z(),J(),H(S,`both`);break;case`advance`:k++,X();break;case`done`:V(),w=`done`,J(),B();break;case`clear`:J();break;case`demo`:I(`.abc-board`).dispatchEvent(new Event(`abc-demo`))}e.detail===0&&!n.isConnected&&!j&&(n.dataset.letter&&I(`[data-letter="`+n.dataset.letter+`"]`)||I(`.abc-go,.abc-answer,.abc-letter,.abc-chip,.abc-tools button`)||I(`.abc-back`))?.focus({preventScroll:!0})}function Q(){j||(j=!0,N?.(),$.disconnect(),P.removeEventListener(`click`,Z),V(),P.remove(),F.remove())}let $=new MutationObserver(()=>{j||w===`trace`||(V(),J())});return L&&$.observe(L,{attributes:!0,attributeFilter:[`data-muted`]}),P.addEventListener(`click`,Z),p<3?J():Y(S),Q}const d=`
.abc-pack {
  --ink: var(--kids-ink,#253954);
  --teal: #0e736f;
  --paper: var(--kids-paper,#fffef8);
  --lift: 0 4px #64512d21, 0 8px 22px #546f860b;
  color: var(--ink);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(10px,1.8svh,20px);
  margin: auto;
  text-align: center;
  font: 700 clamp(17px,2.2vw,23px)/1.35 "PingFang SC","Microsoft YaHei",sans-serif;
  width: min(100%,820px);
}
.abc-pack button, .abc-pack .abc-letter, .abc-pack .abc-word {
  border: none;
  border-radius: 21px;
  box-shadow: var(--lift);
  background: var(--paper);
  min-height: 64px;
  min-width: 64px;
  padding: 7px 12px;
  font: inherit;
  color: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .28em;
}
.abc-pack button {cursor:pointer;touch-action:manipulation;transition:transform .14s}
.abc-pack button:active {transform:scale(.96)}
.abc-pack button:focus-visible {outline:4px solid var(--kids-focus,#3547b3);outline-offset:2px}
.abc-pack .abc-head {
  display:grid;
  grid-template-columns:1fr auto 1fr;
  align-items:center;
  width:100%;
  font-size:1.14em;
}
.abc-pack .abc-head button {font-size:.85em;padding-inline:8px}
.abc-pack .abc-back {justify-self:start}
.abc-pack .abc-all {justify-self:end;background:#ffe096}
.abc-pack small {display:block;font-weight:600;font-size:.77em;color:#445c6f}
.abc-pack .abc-tabs, .abc-pack .abc-nav {
  display:flex;
  align-items:center;
  justify-content:center;
  gap:clamp(6px,1.2vw,12px);
  flex-wrap:wrap;
  width:100%;
}
.abc-pack .abc-nav {gap:clamp(14px,5vw,36px)}
.abc-pack .abc-nav span {font-variant-numeric:tabular-nums}
.abc-pack .abc-tab {padding:6px 9px;font-size:.93em;flex:1 1 64px;max-width:150px}
.abc-pack .abc-tab[aria-pressed=true] {background:var(--teal);color:white;box-shadow:0 4px #185754}
.abc-pack .abc-scene {
  display:flex;
  justify-content:center;
  align-items:stretch;
  width:100%;
  border-radius:32px;
  padding:clamp(10px,2.7svh,32px) clamp(9px,2.6vw,24px);
  gap:clamp(8px,2.5vw,28px);
  background:
    radial-gradient(ellipse 75% 40% at 100% 112%,#91c875 98%,transparent 100%),
    radial-gradient(ellipse 65% 32% at 5% 106%,#b4d97f 98%,transparent 100%),
    radial-gradient(ellipse 20% 11% at 8% 0%,#fffffa 98%,transparent 100%),
    radial-gradient(ellipse 20% 14% at 92% 5%,#fffffa 98%,transparent 100%),
    linear-gradient(#91dbf8,#e2f8f2);
  border:3px solid #fff;
  box-shadow:var(--lift);
}
.abc-pack .abc-letter, .abc-pack .abc-word {
  flex:1;
  flex-direction:column;
  padding:clamp(8px,2svh,20px) 3px;
  gap:clamp(6px,1.2svh,14px);
  background: #fffef6ee;
  word-break:normal;
  overflow-wrap:anywhere;
}
.abc-pack .abc-letter {
  background:
   radial-gradient(circle 6px at 15% 14%, #ffc448 98%, transparent 100%),
   radial-gradient(circle 3px at 22% 9%, #fc9756 98%, transparent 100%),
   radial-gradient(circle 4px at 87% 82%, #e9af41 98%, transparent 100%),#fff2cb;
}
.abc-pack .abc-type {
  font: 900 clamp(61px,17vw,140px)/1.1 "Arial Rounded MT Bold","Trebuchet MS",sans-serif;
  text-shadow:0 3px white,0 5px #dca8444d;
  letter-spacing:-.05em;
  color:#b74222;
}
.abc-pack b {color:var(--teal)}
.abc-pack .abc-object {
  display:grid;
  place-items:center;
  font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;
  font-size:clamp(68px,min(18vw,15svh),158px);
  line-height:1.12;
  filter:drop-shadow(0 5px 2px #6945121f);
}
.abc-pack .abc-xylo {width:1.08em;height:1.08em}
.abc-pack .abc-word strong {font:bold clamp(21px,6vw,40px)/1.13 "Trebuchet MS",sans-serif}
.abc-pack .abc-word small {font-size:clamp(14px,2vw,20px)}
.abc-pack .abc-audio {
  display:inline-flex;
  align-items:center;
  gap:4px;
  background:white;
  border-radius:25px;
  padding:5px 9px;
  color:var(--teal);
  box-shadow:0 2px #37696614;
}
.abc-pack[data-playing=word] .abc-word .abc-audio, .abc-pack[data-playing=letter] .abc-letter .abc-audio {
  background:var(--teal);
  color:white;
}
.abc-pack[data-playing=word] .abc-object, .abc-pack[data-playing=letter] .abc-type {animation:abc-hop .55s ease both}
.abc-pack .abc-tiles,.abc-pack .abc-alphabet {
  display:grid;
  gap:clamp(7px,1.6vw,16px);
  grid-template-columns:repeat(var(--n),minmax(0,1fr));
  width:min(100%,660px);
}
.abc-pack .abc-alphabet {width:100%;grid-template-columns:repeat(auto-fit,minmax(64px,1fr))}
.abc-pack .abc-chip,.abc-pack .abc-answer {
  position:relative;
  font: bold clamp(24px,7vw,46px)/1.25 "Trebuchet MS",sans-serif;
  padding: 7px 2px;
  color:#8c3f24;
}
.abc-pack .abc-chip[aria-pressed=true] {background:#ffe698;box-shadow:inset 0 0 0 3px #d46d23,0 4px #f3c758}
.abc-pack .abc-chip i {font: 900 .55em/1 sans-serif;position:absolute;right:6px;top:4px;color:var(--teal)}
.abc-pack .abc-alphabet .abc-chip {flex-direction:column;font-size:24px}
.abc-pack .abc-alphabet .abc-object {font-size:32px}
.abc-pack .abc-arrow {font-size:35px;line-height:1}
.abc-pack .abc-answer {font-size:clamp(46px,12vw,80px);color:var(--teal)}
.abc-pack .abc-answer.abc-wrong {background:#fff2da;outline:3px dashed #c35425;outline-offset:-2px;animation:abc-tip .38s}
.abc-pack .abc-question {
  align-items:center;
  min-height:clamp(170px,29svh,355px);
  flex-wrap:wrap;
  font-size:clamp(25px,7.8vw,56px);
}
.abc-pack .abc-question strong {overflow-wrap:anywhere}
.abc-pack .abc-question .abc-object {font-size:clamp(52px,13vw,138px)}
.abc-pack .abc-hear {color:var(--teal);font-size:clamp(20px,4vw,38px)}
.abc-pack .abc-hear svg {width:1.8em;height:1.8em}
.abc-pack .abc-go {background:var(--kids-action,#ffd05c);padding-inline:24px;border:2px solid var(--ink);box-shadow:0 3px var(--ink)}
.abc-pack .abc-trace {display:flex;gap:clamp(8px,2vw,20px);align-items:center;max-width:100%}
.abc-pack .abc-board {
  touch-action:none;
  cursor:crosshair;
  user-select:none;
  width:min(64vw,35svh,400px);
  aspect-ratio:1;
  border-radius:24px;
  background:#fffcf3;
  box-shadow:var(--lift);
}
.abc-pack .abc-tools {display:grid;gap:12px}
.abc-pack .abc-tools button {padding-inline:8px}
.abc-pack p {max-width:28em;margin:0;font-size:1.05em;line-height:1.7}
@media (max-width:480px){
 .abc-pack .abc-tab {font-size:15px;padding-inline:2px}
 .abc-pack .abc-tabs {gap:6px}
 .abc-pack .abc-tiles {gap:7px}
 .abc-pack .abc-chip {border-radius:16px}
 .abc-pack .abc-word strong {font-size:clamp(19px,5.1vw,24px)}
 .abc-pack .abc-chip i {top:5px;right:5px}
}
@media (max-height:830px) {
 .abc-pack {gap:11px}
 .abc-pack .abc-board {width:min(63vw,32svh)}
 .abc-pack .abc-letter,.abc-pack .abc-word {gap:6px;padding-block:8px}
 .abc-pack .abc-scene {padding-block:12px}
 .abc-pack .abc-object {font-size:clamp(54px,min(17vw,13svh),104px)}
}
@media (max-height: 833px) and (max-width: 379px) {
 .abc-pack .abc-alphabet {gap:6px}
 .abc-pack .abc-alphabet .abc-chip {font-size:21px;gap:0;padding-block:3px}
 .abc-pack .abc-alphabet .abc-object {font-size:24px}
}
@media (max-height: 720px) {
 .abc-pack {gap:7px}
 .abc-pack .abc-tabs {gap:5px}
 .abc-pack .abc-board {width:min(57vw,28svh)}
 .abc-pack .abc-scene {padding-block:8px}
 .abc-pack .abc-letter,.abc-pack .abc-word {gap:4px;padding-block:5px}
 .abc-pack .abc-hint {font-size:16px}
 .abc-pack .abc-alphabet {row-gap:3px}
}
@media (hover:hover) { .abc-pack button:hover {filter:brightness(.97)} }
@keyframes abc-hop { 40% {transform:translateY(-5%) scale(1.04)} }
@keyframes abc-tip { 33% { transform:rotate(-3deg) } 67% { transform:rotate(3deg) } }
@media(prefers-reduced-motion:reduce){ .abc-pack *{animation:none!important;transition:none!important} }
`;
const e=[[`红色`,`red`,`#fb6557`,`#ae3327`],[`蓝色`,`blue`,`#48a4ee`,`#125895`],[`黄色`,`yellow`,`#ffcc32`,`#b07409`],[`绿色`,`green`,`#54c990`,`#167152`]],t=[[`圆形`,`circle`,`M50 9a41 41 0 1 0 .01 0`],[`正方形`,`square`,`M20 12H80Q88 12 88 20V80Q88 88 80 88H20Q12 88 12 80V20Q12 12 20 12Z`],[`三角形`,`triangle`,`M44 12Q50 3 56 12L93 80Q97 88 88 88H12Q3 88 7 80Z`],[`星星`,`star`,`M50 5L64 33L95 37L72 59L78 91L50 75L22 91L28 59L5 37L36 33Z`]],n=([n,r])=>{let[,,i,a]=e[n];return`<svg class="pattern-shape" aria-hidden="true" viewBox="0 0 100 100">
    <path d="${t[r][2]}" stroke-linejoin="round" fill="${i}" stroke="${a}" stroke-width="5"/>
    <ellipse cx="44" cy="40" rx="6" ry="4" fill="white" opacity=".6" transform="rotate(-25 44 40)"/>
  </svg>`},r={back:`M16 4l-8 8 8 8`,next:`M8 4l8 8-8 8`,check:`M3 12l6 6L21 5`,sound:`M3 9h4l6-5v16l-6-5H3ZM17 9q3 3 0 6M20 5q6 7 0 14`,redo:`M4 10a8 8 0 1 1 1 7M4 4v6h6`,clue:`M8 17C8 13 5 13 5 9a7 7 0 0 1 14 0c0 4-3 4-3 8ZM9 21h6`},i=e=>`<svg viewBox="0 0 24 24" class="pattern-icon" aria-hidden="true"><path d="`+r[e]+`"/></svg>`,a=(e,t,n=`plain`,r=``)=>`<button type="button" data-pattern="`+e+`" class="pattern-`+n+`" `+r+`>`+t+`</button>`,o=()=>Math.floor(Math.random()*1e6)+1;function s(e,t,n){let r=t+n*3819;function i(e){let t=[...e];for(let e=t.length-1;e>0;e--){r=r*16807%0x7fffffff;let n=r%(e+1);[t[e],t[n]]=[t[n],t[e]]}return t}let a=i([0,1,2,3]),o=i([0,1,2,3]),s=[`012`,`001`,`011`],c,l,u;if(e<=3)c=l=`0`,u=1;else if(e===4)c=n===0?`0`:`01`,l=n===1?`0`:`01`,u=4+n%2;else if(e===5)c=l=s[n%3],u=6+n%2;else{let e=s[n%3];c=n%2?`01`:e,l=n%2?e:`01`,u=6+n%2}let d=Array.from({length:u+1},(e,t)=>[a[c[t%c.length]],o[l[t%l.length]]]),f=d.pop(),[p,m]=f,h=a.find(e=>e!==p),g=o.find(e=>e!==m),_=[h,g];return{sequence:d,answer:f,options:i([f,...e<=3?n===0?[[p,g]]:n===1?[[h,m]]:[[p,g],[h,m]]:e===4?[[...d.at(-1)],...i([[p,g],[h,m],_]).filter(e=>String(e)!==String(d.at(-1))).slice(0,1)]:[[p,g],[h,m],_]]),colorCycle:c,shapeCycle:l}}export function mountPatterns(r,l){let u=l.age||3,d=u<3,f=d?1:u===3?4:u===4?5:6,p=l.progress||{},m=document.createElement(`div`);m.className=`pattern-app`,r.replaceChildren(m);let h=e=>Number.isSafeInteger(e)&&e>=0,g=h(p.seed)&&p.seed>0&&p.seed<=1e6?p.seed:o(),_=h(p.round)&&p.round<f?p.round:0,v=h(p.trips)?p.trips:0,y=l.lang||`zh`,b=!1,x=!1,S=-1,C=!1,w=!1,T=s(u,g,_),E=(e,t)=>y===`en`?t:e,D=([n,r])=>E(e[n][0]+t[r][0],e[n][1]+` `+t[r][1]);function O(){if(l.muted||d||w)return;let e=x||b?`good`:S>=0?`again`:u===3?`match`:`pattern`;(y===`both`?[`zh`,`en`]:[y]).forEach((t,n)=>l.playAudio(new URL(`./audio/`+e+`-`+t+`.mp3`,import.meta.url).href,{append:n>0,language:+(t===`en`)}))}function k(){let e=[...T.sequence,x||b?T.answer:null];return`<div class="pattern-scene"><svg class="pattern-valley" viewBox="0 0 800 390" aria-hidden="true" preserveAspectRatio="none">
  <defs>
    <linearGradient id="ptSky" x2="0" y2="1">
      <stop stop-color="#76ccff"/><stop offset="1" stop-color="#fffcd9"/>
    </linearGradient>
    <g id="ptTree">
      <path d="M-5 0L-4-48H5L6 0" fill="#986139"/>
      <path d="M-8-19C-46-14-39-46-28-56Q-18-101 9-94Q31-85 30-53C44-39 32-11-8-19" fill="#369975"/>
      <ellipse cx="-8" cy="-62" rx="22" ry="30" fill="#75bf58"/>
      <path d="M0-10V-54M0-22L-15-36M0-33L13-45" fill="none" stroke="#166955" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g id="ptHouse">
      <path d="M0 0V-56L42-91L82-56V0Z" fill="#fff6cd"/><path d="M-8-49L42-96L90-49" fill="#ffd68d" stroke="#c9522d" stroke-width="10" stroke-linejoin="round"/>
      <path d="M29 0V-30Q41-44 53-30V0" fill="#90532e"/><rect x="8" y="-35" rx="4" width="12" height="17" fill="#64b9cd"/>
      <circle cx="42" cy="-57" r="8" fill="#7ad9ee" stroke="#dd7c3e" stroke-width="4"/>
    </g>
    <path id="ptCloud" d="M0 0Q-12-42 32-40C42-88 111-82 118-36Q164-44 166 0Z" fill="#fffdf3"/>
  </defs>
  <rect width="800" height="390" fill="url(#ptSky)"/>
  <circle cx="646" cy="86" r="61" fill="#ffe390" opacity=".6"/>
  <circle cx="646" cy="86" r="49" fill="#ffcf49"/>
  <g fill="#763519"><circle cx="631" cy="80" r="4"/><circle cx="661" cy="80" r="4"/></g>
  <path d="M635 91Q646 107 657 91" fill="none" stroke="#a34423" stroke-width="5" stroke-linecap="round"/>
  <use href="#ptCloud" transform="translate(68 97) scale(.88)"/>
  <use href="#ptCloud" transform="translate(447 85) scale(.52)"/>
  <use href="#ptCloud" transform="translate(705 122) scale(.8)"/>
  <path fill="#74c0b2" d="M0 220Q96 56 208 179Q380-29 512 190Q655 82 800 199V310H0Z"/>
  <path fill="#a2d266" d="M0 141Q185 119 325 244Q557 106 800 172V390H0Z"/>
  <use href="#ptHouse" transform="translate(488 205) scale(.92)"/>
  <use href="#ptHouse" transform="translate(569 202) scale(.68)"/>
  <use href="#ptTree" transform="translate(87 228) scale(1.2)"/>
  <use href="#ptTree" transform="translate(666 238) scale(1.36)"/>
  <use href="#ptTree" transform="translate(723 225) scale(.85)"/>
  <path fill="#7fc458" d="M0 210Q215 169 530 226Q653 242 800 211V390H0Z"/>
  <path d="M0 335H800" stroke="#a26738" stroke-width="27" stroke-dasharray="35 15"/>
  <path d="M0 324H800" stroke="#625359" stroke-width="13"/>
  <path d="M0 319H800" stroke="#ffe7af" stroke-width="4"/>
  <path d="M4 377H800" stroke="#fffaac" stroke-linecap="round" stroke-width="10" stroke-dasharray="2 42 2 114"/>
</svg><div class="pattern-train"><svg class="pattern-engine" aria-hidden="true" viewBox="0 0 138 126">
  <rect x="26" y="28" width="19" height="38" fill="#24485e"/>
  <rect x="19" y="19" width="33" height="16" rx="4" fill="#305d72"/>
  <rect x="67" y="11" width="64" height="86" rx="10" fill="#e45b36"/>
  <rect x="58" y="1" width="80" height="15" rx="6" fill="#274e73"/>
  <rect x="78" y="26" width="41" height="42" rx="8" fill="#b3f0ff" stroke="#8d3a25" stroke-width="5"/>
  <path fill="#fff" d="M85 31H105L83 53V39Z"/>
  <rect x="13" y="51" width="68" height="43" rx="10" fill="#167587"/>
  <rect x="9" y="53" width="17" height="39" rx="6" fill="#ffbc36"/>
  <circle cx="12" cy="70" r="8" fill="#ffe67a"/>
  <path d="M15 90H135V105H8Z" fill="#c83223"/>
  <g fill="#ffc43d" stroke="#213f52" stroke-width="10">
    <circle cx="31" cy="109" r="12"/><circle cx="64" cy="109" r="12"/><circle cx="108" cy="103" r="18"/>
  </g>
</svg>`+e.map((t,r)=>`<div class="pattern-car`+(t?r===e.length-1?` pattern-arrived`:``:` pattern-gap`)+`" role="img" aria-label="`+(t?D(t):`?`)+`">`+(t?n(t):`<b>?</b>`)+`</div>`).join(``)+`</div></div>`}function A(){let e=m.querySelector(`button:focus-visible`)?.dataset.pattern;m.lang=d?`zh`:E(`zh`,`en`);let t=E(`规律小火车`,`Pattern train`),r=`<div class="pattern-row pattern-top">`+a(`back`,i(`back`),`plain`,`aria-label="`+E(`返回目录`,`Back`)+`"`)+`<strong>`+t+`</strong>`+(d?``:a(`lang`,y===`both`?`双语`:E(`中文`,`EN`),`lang`,`aria-label="`+E(`切换语言`,`Switch language`)+`"`))+`</div>`,o=`<div class="pattern-row pattern-steps">`+Array.from({length:f},(e,t)=>`<i class="`+(b||t<_||t===_&&x?`pattern-past`:t===_?`pattern-current`:``)+`"></i>`).join(``)+`<b>`+(b?f:_+1)+` / `+f+`</b></div>`,s=u===3?E(`找一找，哪一个和它一样？`,`Which one is the same?`):E(`接下来，是哪一个？`,`Which one comes next?`),p=T.options.map((e,t)=>{let r=C&&e===T.answer;return a(`choose-`+t,n(e),`choice`+(t===S?` pattern-retry`:``)+(r?` pattern-hint`:``),`aria-label="`+D(e)+`" data-color="`+e[0]+`" data-shape="`+e[1]+`"`)}).join(``),h=x?E(`答对啦！`,`You got it!`):s,g=C?function(){if(u===3)return E(`颜色和形状都要一样。`,`Match both the color and the shape.`);if(u===4)return E(`两个一组，轮流出现。`,`Look for pairs that repeat.`);if(u===5)return E(T.shapeCycle===`012`?`三个一组，从头再来。`:`三个一组，看看哪两个一样。`,`Look at each group of three.`);let e=T.colorCycle.length,t=T.shapeCycle.length;return E(`颜色每 `+e+` 节重复，形状每 `+t+` 节重复。`,`Colors repeat every `+e+`. Shapes repeat every `+t+`.`)}():S>=0?E(`仔细看看，再试一次。`,`Look again. Give it another try.`):``,w=_===f-1?E(`到站啦`,`Finish`)+i(`check`):E(`下一题`,`Next`)+i(`next`),O;O=b?`<h2>`+E(`小火车到站啦！`,`We made it!`)+`</h2>`+k()+`<div>`+E(`完成了 `+v+` 趟旅程`,v+` `+(v===1?`trip`:`trips`)+` completed`)+`</div>`+a(`again`,i(`redo`)+E(`再玩一次`,`Play again`),`primary`):d?`<div class="pattern-parent"><h2>家长陪玩 · 找一双</h2><p>放下屏幕，拿两双颜色不同的袜子，打乱后递给孩子一只。一起找出和它一样的另一只，再把两只放在一起。</p></div>`+k()+a(`finish`,i(`check`)+`一起找到了`,`primary`):o+`<h2 aria-live="polite">`+h+`</h2>`+k()+`<div class="pattern-note" role="status">`+g+`</div><div class="pattern-row pattern-choices">`+(x?a(`next`,w,`primary`):p)+`</div><div class="pattern-row">`+(l.muted?``:a(`listen`,i(`sound`)+E(`重听`,`Listen`),`listen`))+(x?``:a(`hint`,i(`clue`)+E(`提示`,`Hint`),`help`,`aria-pressed="`+C+`"`))+`</div>`,m.innerHTML=`<style>`+c+`</style>`+r+O,e&&(m.querySelector(`[data-pattern="`+e+`"]`)||m.querySelector(`.pattern-primary,.pattern-choice`))?.focus({preventScroll:!0})}function j(){T=s(u,g,_),x=C=!1,S=-1,l.saveProgress?.({round:_,seed:g,trips:v}),A(),O()}function M(e){let t=e.target.closest(`[data-pattern]`);if(!t||w)return;let[n,r]=t.dataset.pattern.split(`-`);if(n===`back`)return l.stopAudio(),l.back();if(n===`listen`)return O();if(n===`lang`)return y=y===`zh`?`en`:y===`en`?`both`:`zh`,A(),O();if(n===`hint`)return C=!C,A();if(n===`choose`){let e=Number(r);return(x=T.options[e]===T.answer)?(S=-1,C=!1):(C=S>=0||C,S=e),A(),O()}if(n===`again`)return b=!1,_=0,g=o(),j();if(n===`finish`||n===`next`&&x){if(_+1<f)return _++,j();b=!0,v++,l.saveProgress?.({trips:v}),l.complete(),A()}}let N=r.getRootNode().host,P=new MutationObserver(()=>{w||A()});return N&&P.observe(N,{attributes:!0,attributeFilter:[`data-muted`]}),m.addEventListener(`click`,M),j(),()=>{w=!0,P.disconnect(),m.removeEventListener(`click`,M),m.remove(),l.stopAudio()}}const c=`
.pattern-app,.pattern-app *{box-sizing:border-box}
.pattern-app{display:flex;align-items:center;flex-direction:column;gap:clamp(11px,2.1svh,25px);width:min(100%,780px);padding:8px 0 14px;margin:auto;text-align:center;color:var(--kids-ink,#203c56);font:700 clamp(18px,2.4vw,24px)/1.3 "PingFang SC","Microsoft Yahei",sans-serif}
.pattern-app h2{font-size:clamp(21px,3.5vw,32px);margin:0;text-wrap:balance}
.pattern-app button{display:inline-flex;justify-content:center;align-items:center;cursor:pointer;touch-action:manipulation;font:inherit;color:inherit;min-width:64px;min-height:64px;border:0;padding:6px 14px;gap:6px;border-radius:24px;background:#fffdf5;box-shadow:0 4px #bad5cf,0 9px 14px #325e6512}
.pattern-app button:focus-visible{outline:4px solid var(--kids-focus,#334aa7);outline-offset:4px}
.pattern-app button:active{box-shadow:none;transform:translateY(2px)}
.pattern-row{display:flex;align-items:center;justify-content:center;gap:clamp(8px,2.2vw,18px)}
.pattern-app .pattern-top{justify-content:space-between;width:100%}
.pattern-top strong{font-size:1.15em;flex:1}
.pattern-app .pattern-lang{padding:0;color:#134967;background:#e2f6ff}
.pattern-icon{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;flex:none}
.pattern-app .pattern-primary{padding:6px 26px;background:#ffcf55;box-shadow:0 4px #d9922e;color:#553204}
.pattern-app .pattern-listen{background:#fff2c3;color:#6e4718;box-shadow:0 4px #eac978}
.pattern-app .pattern-help[aria-pressed=true]{background:#206967;color:#fff}
.pattern-steps{gap:7px}
.pattern-steps i{height:12px;width:clamp(16px,4vw,32px);background:#fffdf1;border-radius:10px}
.pattern-steps b{margin-left:7px;font-size:.9em}
.pattern-steps .pattern-past{background:#188066}
.pattern-steps .pattern-current{background:#f7af33}
.pattern-parent{max-width:540px;text-align:left;background:#fff7e1;line-height:1.65;padding:18px;border-radius:25px}
.pattern-parent p{margin:9px 0 0}
.pattern-note{min-height:1.3em;max-width:100%;text-wrap:balance;font-size:clamp(16px,2.4vw,22px);color:#784116}
.pattern-scene{width:100%;height:clamp(194px,min(56vw,34svh),350px);position:relative;border-radius:clamp(25px,4vw,40px);box-shadow:0 0 0 5px #fff,0 9px 0 #a6c6a04a;overflow:hidden;isolation:isolate;container-type:inline-size}
.pattern-valley{position:absolute;inset:0;height:100%;width:100%;z-index:-1}
.pattern-train{display:flex;position:absolute;align-items:flex-end;justify-content:center;gap:.75%;width:98%;left:1%;bottom:17.7%;height:66%}
.pattern-train::before{content:"";position:absolute;left:4%;right:4%;height:5%;bottom:11%;z-index:-1;background:#573f31}
.pattern-engine{display:block;width:22%;height:auto;max-height:100%;min-width:11.5%;flex:1.3 1 auto}
.pattern-car{position:relative;display:grid;place-items:center;width:19%;max-width:19%;flex:1 1 auto;background:#fffbef;aspect-ratio:1/1.1;margin-bottom:2.2%;border:clamp(2px,.54cqw,5px) solid #a96131;box-shadow:inset 0 -1.3cqw #ea9249;border-radius:19% 19% 12% 12%;padding:0 0 1.3cqw}
.pattern-car::before,.pattern-car::after{content:"";position:absolute;top:96%;width:35%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#ffce5d 38%,#24435d 42%);z-index:1}
.pattern-car::before{left:5%}
.pattern-car::after{right:5%}
.pattern-car .pattern-shape{display:block;width:96%;height:96%;max-height:100%}
.pattern-car.pattern-gap{background:#fff1a4;border-style:dashed;color:#744622}
.pattern-car b{position:absolute;left:50%;top:45%;translate:-50% -50%;font-size:clamp(24px,6cqw,50px)}
.pattern-choices{min-height:clamp(75px,min(20vw,14svh),140px);width:100%}
.pattern-app .pattern-choice{position:relative;padding:clamp(6px,1vw,12px);width:clamp(64px,min(21vw,14svh),140px);aspect-ratio:1;box-shadow:0 5px #e1c694,0 10px 22px #935f191a;border:3px solid white;flex-shrink:1}
.pattern-choice svg{width:100%;height:auto;min-width:0;display:block;pointer-events:none}
.pattern-choice.pattern-retry{border-color:#a95327;border-style:dashed}
.pattern-choice.pattern-hint{outline:4px dashed #147f65;outline-offset:3px}
.pattern-hint::after{content:"↓";position:absolute;top:-19px;left:50%;translate:-50%;color:#fff;background:#157654;border-radius:50%;width:29px;height:29px;line-height:29px}
.pattern-app .pattern-train:has(>.pattern-car:nth-child(6)){justify-content:space-around}
.pattern-train:has(>.pattern-car:nth-child(6)) .pattern-car{flex-basis:13%;margin-bottom:2.2%}
.pattern-train:has(>.pattern-car:nth-child(6)) .pattern-engine{flex-basis:17%}
.pattern-train:has(>.pattern-car:nth-child(8)) .pattern-car{flex-basis:10%;margin-bottom:1.3%}
.pattern-train:has(>.pattern-car:nth-child(8)) .pattern-engine{flex-basis:14%}
.pattern-train:has(>.pattern-car:nth-child(8))::before{bottom:6%}
.pattern-train:not(:has(>.pattern-car:nth-child(6))){width:84%;left:8%}
.pattern-train:not(:has(>.pattern-car:nth-child(6))) .pattern-engine{max-width:33%}
.pattern-train:not(:has(>.pattern-car:nth-child(6)))::before{left:24%;right:24%}
@media(prefers-reduced-motion:no-preference){
 .pattern-arrived{animation:pt-bounce .5s ease-out}
 .pattern-gap b{animation:pt-question 1.5s ease-in-out 3}
 .pattern-retry{animation:pt-wiggle .32s ease-in-out}
 .pattern-train:has(.pattern-arrived){animation:pt-roll 1s ease-in-out .45s}
}
@keyframes pt-bounce{0%{translate:0 -100%;opacity:0}70%{translate:0 7%}85%{translate:0 -8%}}
@keyframes pt-question{0%,100%{rotate:-6deg}50%{rotate:7deg}}
@keyframes pt-wiggle{33%{rotate:-4deg}66%{rotate:4deg}}
@keyframes pt-roll{0%,100%{translate:0 0}25%{translate:-1% 0}55%{translate:0 -2%}80%{translate:1% 0}}
@media(orientation:landscape) and (max-height:880px){
 .pattern-app{gap:11px;padding-block:4px}
 .pattern-app .pattern-scene{height:min(32svh,245px);max-width:620px}
}
@media(max-height:750px){
 .pattern-app{gap:10px;padding-block:4px}
 .pattern-app .pattern-scene{height:clamp(150px,28svh,196px)}
 .pattern-app .pattern-note{font-size:15px}
}
@media(max-width:360px){.pattern-app .pattern-choice{padding:5px}}
@media(prefers-reduced-motion:reduce){.pattern-app button:active{transform:none}}
`;
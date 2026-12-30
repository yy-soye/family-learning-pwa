const e=`líng yī èr sān sì wǔ liù qī bā jiǔ`.split(` `),t=`zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen`.split(` `),n=`zero ten twenty thirty forty fifty sixty seventy eighty ninety`.split(` `),r=(e,t)=>Array.from({length:t-e+1},(t,n)=>e+n);function i(r,i){if(r===100)return{zh:`一百`,en:`one hundred`,py:`yì bǎi`}[i];let a=Math.floor(r/10),o=r%10;if(i===`en`)return t[r]||n[a]+(o?`-`+t[o]:``);let s=i===`py`,c=s?e:`零一二三四五六七八九`;return[a>=2&&c[a],a&&(s?`shí`:`十`),o&&c[o]].filter(Boolean).join(s?` `:``)}function a(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}const o={back:`M16 4l-8 8 8 8`,next:`M8 4l8 8-8 8`,down:`M4 8l8 8 8-8`,play:`M7 4l12 8-12 8Z`,stop:`M6 6h12v12H6Z`,sound:`M3 9h4l6-5v16l-6-5H3ZM17 9q3 3 0 6M20 5q6 7 0 14`,search:`M4 10a6.5 6.5 0 1 0 13 0 6.5 6.5 0 1 0-13 0M15 15l6 6`,missing:`M7 8a5 5 0 0 1 10 0c0 4-5 4-5 7M12 20v.2`,check:`M4 12l5 5L21 5`},s=e=>`<svg aria-hidden="true" viewBox="0 0 24 24" class="num-icon"><path d="`+o[e]+`"/></svg>`,c=(e,t,n=``,r=``)=>`<button type="button" class="num-`+n+`" data-num="`+e+`" `+r+`>`+t+`</button>`,l=e=>`aria-pressed="`+e+`"`;function u(e){let t=e<=10?2:e<=20?4:Math.ceil(e/10),n=e<=20?5:10,i=n*20+(n===10?4:0),a=t*20+(t===4&&n===5?4:0),o=r(0,t*n-1).map(t=>{let r=t%n,i=Math.floor(t/n),a=10+20*r+(r>=5?4:0),o=10+20*i+(n===5&&i>=2?4:0);if(t>=e)return`<circle cx="`+a+`" cy="`+o+`" r="6.8" fill="#dfebce" stroke="#b4cf97" stroke-width=".7"/>`;let s=[`#fc8256`,`#ffbb32`,`#ff6d91`,`#a284eb`][Math.floor(t/5)%4];return`<g transform="translate(${a} ${o})" class="num-bloom" style="--delay:${Math.min(12,t)*16}ms">
      <path fill="${s}" stroke="#763410" stroke-opacity=".25" stroke-width=".6" d="M-3-5C-3-10 3-10 3-5Q10-5 7 1Q10 6 4 6Q0 11-4 6Q-10 6-7 1Q-10-5-3-5Z"/>
      <circle cy=".3" r="3.9" fill="#fff5b0"/><circle cx="-1.5" r=".65" fill="#713609"/><circle cx="1.5" r=".65" fill="#713609"/>
      <path d="M-1.3 1.6Q0 3.2 1.3 1.6" stroke="#713609" stroke-width=".6" fill="none"/></g>`}).join(``);return`<svg class="num-flowers" viewBox="0 0 `+i+` `+a+`" aria-hidden="true">`+o+`</svg>`}export function mountNumbers(e,t){let n=document.createElement(`div`);n.className=`num-app`,e.replaceChildren(n);let o=t.age<3,f=t.progress||{},p=new Set(Array.isArray(f.seen)?f.seen.filter(e=>Number.isInteger(e)&&e>=1&&e<=(o?3:100)):[]),m=o?3:t.age===3?5:t.age===4?10:t.age===5?20:100;!o&&[5,10,20,100].includes(f.scope)&&(m=f.scope);let h=t.age===3||m===5||f.pageSize===5?5:10,g=Number.isInteger(f.start)&&f.start>=1&&f.start<=m&&(f.start-1)%h==0?f.start:1,_=g,v=`read`,y=t.lang||`zh`,b=!1,x=`find`,S=()=>t.saveProgress?.({seen:[...p],scope:m,start:g,pageSize:h}),C=[],w=0,T=[],E=0,D=!1,O=!1,k=!1,A=0,j=null,M=(e,t)=>y===`en`?t:e,N=()=>r(g,Math.min(g+h-1,m)),P=()=>C[w],F=()=>{b||(b=!0,t.complete())};function I(){++A,j=null,O=!1,t.stopAudio()}function L(e,r=!1){if(t.muted||k)return;let i=A;for(let a of y===`both`?[`zh`,`en`]:[y]){let o=j,s=new URL(`./audio/n`+e+`-`+a+`.mp3`,import.meta.url).href,c=Promise.resolve(t.playAudio(s,{append:!!o,language:+(a===`en`)}));j=c;let l=()=>{!k&&i===A&&r&&(_!==e&&(_=e,U()),n.querySelectorAll(`[data-num-word]`).forEach(e=>e.classList.toggle(`num-active`,e.dataset.numWord===a)))};o?o.then(e=>{e&&l()}):l(),c.then(()=>{k||A!==i||c!==j||(j=null,O&&(O=!1,U()),n.querySelectorAll(`.num-active`).forEach(e=>e.classList.remove(`num-active`)))})}}function R(e){return`<div class="num-land"><svg class="num-bee" aria-hidden="true" viewBox="0 0 90 68">
<g transform="rotate(-12 45 34)" stroke-linecap="round">
<path d="M47 30Q2 19 29 5Q43 0 47 30M46 30Q44 2 64 7Q79 22 46 30" fill="#fff" stroke="#87cadd" stroke-width="2"/>
<path d="M24 40L8 44L24 49" fill="#584127"/><ellipse cx="42" cy="41" rx="27" ry="20" fill="#ffbc39" stroke="#694521" stroke-width="3"/>
<path d="M29 25Q20 42 32 58M43 23Q33 41 45 59" stroke="#684126" stroke-width="7" fill="none"/>
<ellipse cx="61" cy="40" rx="19" ry="18" fill="#ffdd79" stroke="#734925" stroke-width="2"/>
<path d="M57 23l-3-8M68 23l6-6" stroke="#734925" stroke-width="2.5"/>
<g fill="#482d20"><circle cx="56" cy="37" r="2.6"/><circle cx="70" cy="37" r="2.6"/></g>
<path d="M60 44q3 5 7 0" fill="none" stroke="#682519" stroke-width="2.4"/>
<ellipse cx="53" cy="44" rx="4" ry="2" fill="#f59679"/></g></svg><div class="num-scene">`+e+`</div></div>`}function z(e){return R(`<div class="num-name"><b>${e}</b><div class="num-words"><span data-num-word="zh" lang="zh">${t.pinyin?`<small>`+i(e,`py`)+`</small>`:``}${i(e,`zh`)}</span><span data-num-word="en" lang="en">${i(e,`en`)}</span></div></div><div class="num-bed">`+u(e)+`</div>`)}function B(e){return`<div class="num-digits">`+e.map(e=>c(`digit-`+e,e,`digit`+(p.has(e)?` num-seen`:``),l(_===e))).join(``)+`</div>`}function V(e){v=x=e,w=0;let n=t.age===3?3:t.age===4?4:5;C=a(r(1,m)).slice(0,n),H()}function H(){E=0,D=!1;let e=P(),n=Math.min(t.age-1,4),i=r(1,m).filter(t=>t!==e),o=i.filter(t=>Math.abs(t-e)<=3);T=a([e,...a(v===`missing`?o:i).slice(0,n-1)]),U(),v===`find`&&w%2==0&&L(e)}function U(){let e=n.querySelector(`button:focus-visible`)?.dataset.num;n.lang=y===`en`?`en`:`zh`;let i=v===`done`?`<h2>`+M(o?`一起数完啦！`:`花园里的数字都找到了！`,`You did it!`)+`</h2>`+z(_)+`<div class="num-row">`+c(`read`,s(`back`)+M(`返回点读`,`Numbers`),`return`)+c(`again`,s(`play`)+M(`再玩一次`,`Again`),`primary`)+`</div>`:o?`<div class="num-parent"><h2>和家长一起数</h2><p>拿三条小毛巾。和孩子一起摸一摸，每摸一条，慢慢说一个数。读完放下屏幕，再轮流递毛巾。</p></div>`+z(_)+B([1,2,3])+c(`finish`,s(`check`)+`一起数完啦`,`primary`):v===`read`?function(){let e=N(),n=e.filter(e=>p.has(e)).length,r=`<div class="num-progress"><span style="width:${100*n/e.length}%"></span></div>`;return`<div class="num-row num-pager">`+c(`prev`,s(`back`),`arrow`,`aria-label="`+M(`上一组`,`Previous`)+`" `+(g===1?`disabled`:``))+c(`groups`,M(`换组 `,`Range `)+g+`–`+e.at(-1)+s(`down`),`groups`)+c(`next`,s(`next`),`arrow`,`aria-label="`+M(`下一组`,`Next`)+`" `+(e.at(-1)===100?`disabled`:``))+`</div>`+z(_)+`<div class="num-meter"><strong>`+M(`范围 `,`Range `)+`1–`+m+`</strong>`+r+`<span>`+n+` / `+e.length+`</span></div>`+B(e)+`<div class="num-row num-actions">`+(t.muted?``:c(`series`,s(O?`stop`:`play`)+(O?M(`停止`,`Stop`):M(`连读`,`Read`)),`series`))+c(`find`,s(`search`)+M(`找数字`,`Find`),`primary`)+c(`missing`,s(`missing`)+M(`缺了谁`,`Gap`),`puzzle`)+`</div>`}():v===`groups`?function(){let e=[5,10,20,100].map(e=>c(`scope-`+e,`1–`+e,`scope`,l(m===e))).join(``),t=r(0,100/h-1).map(e=>{let t=e*h+1;return c(`jump-`+t,t+`–`+(t+h-1),`jump`,l(g===t))}).join(``);return`<h2>`+M(`挑战范围`,`Challenge range`)+`</h2><div class="num-row">`+e+`</div><h2>`+M(`跳到这一组`,`Jump to a group`)+`</h2><div class="num-jumps">`+t+`</div>`+c(`read`,s(`back`)+M(`返回点读`,`Back`),`primary`)}():function(){let e=P(),n=v===`missing`,i=!n&&w%2==0&&!t.muted,a=C.map((e,t)=>`<i class="`+(t<w||t===w&&D?`num-finished`:t===w?`num-now`:``)+`"></i>`).join(``),o;if(D)o=z(e);else if(n){let n=t.age>=5?5:3,i=Math.max(1,Math.min(m-n+1,e-(t.age>=5?1+w%(n-2):1)));o=R(`<div class="num-order">`+r(i,i+n-1).map(t=>`<b class="`+(t===e?`num-blank`:``)+`">`+(t===e?`?`:t)+`</b>`).join(``)+`</div>`)}else o=R(i&&E<2?c(`repeat`,s(`sound`)+M(`再听一次`,`Listen again`),`speaker`):`<div class="num-bed num-task">`+u(e)+`</div>`);let l=D?M(`答对啦！`,`You got it!`):n?M(`缺了哪个数？`,`Which number is missing?`):i&&E<2?M(`听一听，找数字`,`Listen and find the number`):M(`数一数，有几朵花？`,`How many flowers?`),d=E&&!D?M(`再试一次，慢慢来。`,`Take another look.`):``;return`<div class="num-row"><strong>${w+1} / ${C.length}</strong><div class="num-steps">${a}</div></div>
      <h2 aria-live="polite">${l}</h2>${o}
      <div class="num-note" role="status">${d}</div>
      <div class="num-row num-options">${D?c(`advance`,w+1===C.length?M(`完成`,`Finish`):M(`下一题`,`Next`)+s(`next`),`primary`):T.map(t=>c(`answer-`+t,t,`digit`+(E>=2&&t===e?` num-hint`:``))).join(``)}</div>
      ${c(`read`,s(`back`)+M(`返回点读`,`Back to numbers`),`return`)}`}();n.innerHTML=`<style>`+d+`</style>`+function(){let e=[`zh`,`en`,`both`].map((e,t)=>c(`lang-`+e,[`中文`,`EN`,`双语`][t],`language`,l(e===y))).join(``);return`<div class="num-top">`+c(`back`,s(`back`),`back`,`aria-label="`+M(`返回目录`,`Back`)+`"`)+`<div class="num-languages">`+e+`</div></div>`}()+i,e&&(n.querySelector(`[data-num="`+e+`"]:enabled`)||n.querySelector(`.num-options button,.num-digits button,.num-primary`))?.focus({preventScroll:!0})}function W(e){(g=e)>m&&(m=[5,10,20,100].find(e=>e>=g)),_=g,v=`read`,S(),U()}function G(e){let n=e.target.closest(`[data-num]`);if(!n||n.disabled||k)return;let[r,i]=n.dataset.num.split(`-`),a=Number(i);if(r===`digit`){O&&I(),p.add(a),S(),(!j||t.muted)&&(_=a),U(),L(a,!0),!o&&N().every(e=>p.has(e))&&F();return}let s=O;switch(I(),r){case`back`:return t.back();case`lang`:y=i,U(),v===`read`||v===`done`?L(_,!0):(v===`find`||v===`missing`)&&(D||v===`find`&&w%2==0)&&L(P());return;case`series`:if(s||t.muted)return U();O=!0,U();for(let e of N())L(e,!0);return;case`groups`:v=`groups`;break;case`scope`:return m=a,h=a===5||t.age===3?5:10,W(1);case`jump`:return W(a);case`prev`:return W(g-h);case`next`:return W(g+h);case`read`:v=`read`,_=g;break;case`find`:case`missing`:return V(r);case`repeat`:return L(P());case`answer`:a===P()?(D=!0,_=a,p.add(a),S()):E++,U(),(D||v===`find`&&w%2==0)&&L(P());return;case`advance`:if(++w<C.length)return H();v=`done`,F();break;case`finish`:v=`done`,F();break;case`again`:if(o){v=`read`,_=1;break}return V(x)}U()}let K=e.getRootNode().host,q=new MutationObserver(()=>{k||(I(),U())});return K&&q.observe(K,{attributes:!0,attributeFilter:[`data-muted`]}),n.addEventListener(`click`,G),U(),()=>{k=!0,q.disconnect(),n.removeEventListener(`click`,G),I(),n.remove()}}const d=`
.num-app{display:flex;align-items:center;flex-direction:column;gap:clamp(10px,1.7svh,20px);width:min(100%,720px);margin:0 auto;padding:6px 0 12px;font:700 clamp(17px,2vw,23px)/1.25 "PingFang SC","Microsoft Yahei",sans-serif;color:var(--kids-ink,#21344c);text-align:center;font-variant-numeric:tabular-nums;-webkit-user-select:none;user-select:none}
.num-app *{box-sizing:border-box}
.num-app h2,.num-app p{margin:0}
.num-app h2{font-size:clamp(20px,3.5vw,30px)}
.num-app button{display:inline-flex;justify-content:center;align-items:center;gap:5px;border:0;min-width:64px;min-height:64px;font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;padding:5px clamp(9px,2vw,18px);background:var(--kids-paper,#fffdf7);border-radius:22px;box-shadow:0 4px #cfdecf,0 7px 15px #27553710;transition:transform .12s}
.num-app button:focus-visible{outline:4px solid var(--kids-focus,#2541b4);outline-offset:3px}
.num-app button:disabled{opacity:.42;cursor:default}
.num-app button:enabled:active{transform:translateY(3px);box-shadow:none}
.num-app button[aria-pressed=true],.num-app .num-primary{background:#ffcf50;color:#533311;box-shadow:0 4px #df8931,0 7px 14px #c48f3226}
.num-app .num-icon{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:2.7;stroke-linecap:round;stroke-linejoin:round;flex:none}
.num-top,.num-languages,.num-row,.num-meter,.num-steps{display:flex;align-items:center;justify-content:center;gap:clamp(6px,1.7vw,13px)}
.num-top,.num-meter{justify-content:space-between;width:100%}
.num-languages{padding:0 4px;background:#b9e4ea78;border-radius:24px}
.num-app .num-language{background:transparent;box-shadow:none}
.num-app .num-language[aria-pressed=true]{background:#166f74;color:white;box-shadow:0 3px #105862}
.num-app .num-back,.num-app .num-arrow{border-radius:50%}
.num-app .num-groups{min-width:min(44vw,196px);background:#fff9e5}
.num-app .num-pager{gap:clamp(10px,3vw,36px)}
.num-land{width:100%;height:clamp(196px,29svh,334px);border-radius:clamp(26px,4.5vw,44px);isolation:isolate;position:relative;overflow:hidden;box-shadow:0 0 0 4px #fff,0 6px 0 3px #94ba733c;background:
radial-gradient(ellipse 48% 25% at 96% 103%,#72b877 98%,transparent 100%),
radial-gradient(ellipse 72% 24% at 26% 106%,#94ce6f 98%,transparent 100%),
radial-gradient(ellipse 54% 26% at 66% 105%,#c2e479 98%,transparent 100%),
radial-gradient(ellipse 17% 7% at 8% 20%,#fff 97%,transparent 100%),
radial-gradient(ellipse 11% 13% at 6% 19%,#fff 97%,transparent 100%),
radial-gradient(circle at 78% 4%,#ffed9d 11%,#fff3c2aa 11.5% 14%,transparent 14.5%),
linear-gradient(150deg,#77d9fb,#e2f8ff 58%,#a7ecdc)}
.num-bee{width:clamp(52px,10vw,86px);position:absolute;top:2%;left:21%;z-index:-1;transform-origin:center}
.num-scene{display:flex;align-items:center;justify-content:center;gap:2%;height:100%;padding:3%}
.num-name{width:39%;padding-top:4%;text-align:center}
.num-name>b{font:900 clamp(56px,13vw,112px)/1.04 ui-rounded,"Arial Rounded MT Bold","PingFang SC",sans-serif;color:#174d76;letter-spacing:-.035em;text-shadow:0 3px white}
.num-words span{display:block;margin-top:4px;font-size:clamp(18px,3.6vw,30px)}
.num-words [lang=en]{font-size:clamp(16px,2.8vw,23px);overflow-wrap:anywhere;color:#0c6656}
.num-words small{display:block;font-size:.7em}
.num-words .num-active{color:#a43d11;text-decoration:underline;text-underline-offset:4px}
.num-bed{display:grid;place-items:center;width:57%;height:94%;background:#fffcebf0;border:3px solid #fff;box-shadow:0 4px #a2693c36,inset 0 -6px #f3d89a55;border-radius:22px;padding:6px}
.num-bed.num-task{width:min(68%,410px)}
.num-flowers{display:block;width:100%;height:100%;min-height:0}
.num-meter{width:min(100%,555px);font-size:clamp(15px,2vw,18px);color:#355c62;padding-top:6px}
.num-progress{flex:1;background:#d0e5d8;border-radius:20px;height:10px;overflow:hidden}
.num-progress span{background:#138275;height:100%;display:block;border-radius:inherit}
.num-digits{display:grid;grid-template-columns:repeat(5,1fr);width:min(100%,555px);gap:clamp(8px,1.6vw,14px)}
.num-app .num-digit{font:900 clamp(25px,4vw,40px)/1 ui-rounded,"Arial Rounded MT Bold",sans-serif;color:#17476a;min-height:clamp(64px,8.5svh,91px);padding:0;position:relative;background:#fffcf1;box-shadow:0 4px #dfc994,0 8px 14px #644e1b13}
.num-app .num-digit.num-seen::after{content:"";width:9px;height:9px;background:#09836b;border-radius:50%;position:absolute;top:7px;right:8px}
.num-app .num-digit[aria-pressed=true]{background:#147970;color:white;box-shadow:0 4px #0a5445}
.num-app .num-digit.num-seen[aria-pressed=true]::after{background:#ffdf52}
.num-app .num-series{background:#d4f0ff;color:#144766;box-shadow:0 4px #a2ccdd}
.num-app .num-puzzle{background:#f1e5ff;color:#613582;box-shadow:0 4px #d7b4ef}
.num-app .num-actions{padding-top:4px}
.num-app .num-jumps{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;width:100%}
.num-app .num-jump{padding-inline:4px}
.num-app .num-scope{padding-inline:6px}
.num-steps i{width:clamp(16px,4vw,28px);height:13px;background:white;border-radius:12px}
.num-steps .num-now{background:#efa628}
.num-steps .num-finished{background:#138275}
.num-order{display:flex;gap:5px;width:100%;justify-content:center}
.num-order b{flex:1;max-width:110px;border-radius:20px;background:#fffef7;box-shadow:0 4px #91b5a8;font-size:clamp(25px,5vw,50px);line-height:2.4}
.num-order .num-blank{background:#ffde83;border:3px dashed #a55417;box-shadow:none}
.num-note{min-height:1.25em;color:#96431a}
.num-options .num-digit{width:clamp(64px,16vw,120px)}
.num-app .num-hint{outline:4px dashed #137962;outline-offset:2px}
.num-app .num-speaker{background:#ffdb72;min-height:100px;border:4px solid white;border-radius:30px;box-shadow:0 6px #cb8435;padding:10px 24px}
.num-speaker .num-icon{width:40px;height:40px}
.num-parent{background:#fff9e5;padding:16px 20px;border-radius:24px;max-width:490px}
.num-parent p{font-size:17px;line-height:1.65;text-align:left;margin-top:8px}
.num-digits:has(>button:nth-child(3):last-child){grid-template-columns:repeat(3,1fr);max-width:330px}
@media(prefers-reduced-motion:no-preference){
 .num-bee{animation:num-fly 3s ease-in-out infinite}
 .num-bloom{transform-box:fill-box;animation:num-pop .38s ease-out var(--delay) backwards;transform-origin:center}
 .num-speaker .num-icon{animation:num-fly 1.1s ease-in-out 2}
}
@keyframes num-fly{0%,100%{translate:-3px 0}50%{translate:5px 5px}}
@keyframes num-pop{0%{scale:.2;opacity:.2}60%{scale:1.14}100%{scale:1}}
@media(max-width:520px){
 .num-app .num-jumps{grid-template-columns:repeat(4,1fr);font-size:16px;gap:8px}
 .num-name>b{font-size:clamp(51px,14vw,66px)}
 .num-app .num-actions button{padding-inline:8px;font-size:16px;gap:3px}
 .num-name{padding-top:8%}
 .num-app .num-bee{left:22%;width:48px}
}
@media(max-width:379px){
 .num-digits,.num-app .num-jumps{gap:6px clamp(0px,calc(25vw - 80px),6px);width:min(100vw,344px)}
 .num-app .num-jumps{grid-template-columns:repeat(5,1fr)}
 .num-app .num-digits .num-digit,.num-app .num-jump{min-width:0;width:100%;padding:0}
 .num-app .num-actions button{padding-inline:5px;font-size:15px}
 .num-app .num-row .num-icon{width:20px}
 .num-app .num-jump{font-size:14px}
}
@media(max-height:780px){
 .num-app{gap:9px;padding-block:2px}
 .num-land{height:clamp(144px,25svh,190px)}
 .num-app .num-digit{min-height:64px}
 .num-app .num-words span{margin-top:2px}
 .num-app .num-name>b{font-size:49px}
 .num-app .num-bee{width:42px;top:0}
}
@media(prefers-reduced-motion:reduce){.num-app button{transition:none;transform:none}}
`;
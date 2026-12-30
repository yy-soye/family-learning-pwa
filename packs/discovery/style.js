export const css=`
.dp-pack{width:100%;max-width:800px;margin:auto;color:var(--kids-ink, #21344C);text-align:center;font:700 clamp(18px,2.6vw,23px)/1.35 "PingFang SC","Microsoft Yahei",sans-serif}
.dp-pack button{color:inherit;background:var(--kids-paper, #FFFDF8);display:inline-flex;align-items:center;justify-content:center;min-height:64px;min-width:64px;padding:6px 14px;gap:5px;cursor:pointer;border:0;border-radius:24px;box-shadow:0 5px #2356651c,0 8px 20px #2859600c;font:inherit;touch-action:manipulation}
.dp-pack button:active{transform:scale(.95)}
.dp-pack button:focus-visible{outline:4px solid var(--kids-focus, #21344C);outline-offset:2px}
.dp-pack img{display:block;object-fit:contain;border-radius:0;width:100%;height:100%;min-height:0}
.dp-pack .dp-bar,.dp-pack .dp-grid,.dp-pack .dp-progress,.dp-pack .dp-goal{display:flex;align-items:center;justify-content:center;gap:10px;width:100%}
.dp-pack .dp-title{color:inherit;flex:1;font-size:1.12em;margin:0;min-width:0;text-wrap:balance}
.dp-pack .dp-progress{margin:18px auto 4px;gap:6px}
.dp-pack .dp-progress i{background:var(--kids-paper, #FFFDF8);height:10px;border-radius:8px;width:28px}
.dp-pack .dp-progress .dp-now{width:42px;background:#ffae3f}
.dp-pack .dp-progress .dp-full{background:var(--kids-success, #14786D)}
.dp-pack .dp-stage{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(12px,2svh,22px);min-height:min(74svh,780px);padding:12px 0}
.dp-pack .dp-question,.dp-pack .dp-word,.dp-pack .dp-goal{font-size:clamp(22px,3.5vw,33px);text-wrap:balance}
.dp-pack .dp-py{display:block;font-size:.72em;color:#457286}
.dp-pack .dp-hero{width:min(84%,35svh,340px);height:min(26svh,245px);}
.dp-pack .dp-grid{align-items:stretch}
.dp-pack .dp-grid button{flex:1;max-width:260px;min-width:0;flex-direction:column;padding:10px 3px;font-size:clamp(16px,2.4vw,22px);overflow-wrap:anywhere}
.dp-pack .dp-grid img{height:min(23vw,17svh,155px)}
.dp-pack .dp-go{background:var(--kids-action, #3151A6);color:var(--kids-on-action, #FFFFFF);padding-inline:30px;box-shadow:0 5px #14214133}
.dp-pack .dp-feedback{min-height:1.4em;color:#954511}
.dp-pack .dp-entry{border-top:2px solid #cde8e4;padding:14px 0;margin-top:10px;color:#1a5f66}
.dp-pack>.dp-parent{margin:18px auto}
.dp-pack .dp-parent{max-width:550px;background:#ffffffbd;padding:16px;border-radius:20px;text-align:left;font-size:17px;line-height:1.6}
.dp-pack .dp-odd4,.dp-pack .dp-odd6{display:grid;grid-template-columns:repeat(2,1fr);gap:13px;width:min(100%,540px)}
.dp-pack .dp-odd6{grid-template-columns:repeat(3,1fr)}
.dp-pack .dp-odd4 img,.dp-pack .dp-odd6 img{height:min(27vw,19svh,170px)}
.dp-pack .dp-odd6 button{padding:4px}
.dp-pack .dp-tank{width:min(92%,430px);height:min(38svh,300px);border:7px solid white;border-radius:32px;position:relative}
.dp-pack .dp-tank img{position:absolute;left:30%;width:40%;height:32%;top:1%}
.dp-pack .dp-tank .dp-up{top:22%}
.dp-pack .dp-tank .dp-down{top:68%}
.dp-pack button svg{width:26px;height:26px;stroke:currentColor;fill:none;stroke-width:2.5}
.dp-pack button .dp-symbol{stroke:var(--kids-ink, #21344C);stroke-linecap:round;stroke-linejoin:round}
.dp-pack .dp-go .dp-symbol{stroke:var(--kids-on-action, #FFFFFF)}
.dp-pack .dp-success{color:var(--kids-success, #14786D)}
.dp-pack button.dp-demo{outline:3px dashed var(--kids-focus, #21344C);outline-offset:-4px;position:relative}
.dp-pack .dp-demo::after{content:"↓";position:absolute;top:-15px;left:calc(50% - 15px);border-radius:50%;background:var(--kids-ink, #21344C);color:white;font-size:23px;width:30px;height:30px}
.dp-pack button.dp-demo:focus-visible{box-shadow:0 0 0 4px var(--kids-focus, #21344C)}
.dp-pack .dp-feedback:has(span:empty){display:none}
.dp-pack .dp-title,.dp-pack button{overflow-wrap:anywhere}
.dp-pack [data-dp=guide]{font-size:16px;box-shadow:none;background:transparent;text-decoration:underline;text-underline-offset:5px}
@media(hover:hover){.dp-pack button:enabled:hover{filter:brightness(.94)}}
@media(prefers-reduced-motion:reduce){.dp-pack button{transition:none}.dp-pack button:active{transform:none}}
@media(max-height:860px){.dp-pack .dp-stage{gap:12px}.dp-pack .dp-hero{height:22svh}}

/* A fixed orchard. Picked fruit leave their neighbours where they were. */
.dp-pack .dp-controls{display:flex;align-items:center;justify-content:center;gap:clamp(6px,2vw,12px);width:100%;min-height:64px}
.dp-pack .dp-controls button{padding-inline:clamp(8px,2.5vw,20px);font-size:clamp(16px,2.6vw,21px)}
.dp-pack .dp-controls .dp-along{background:#e0f6ff;color:#125972}
:host([data-muted]) .dp-pack .dp-along{display:none}
.dp-pack .dp-stage:has(.dp-orchard){gap:clamp(9px,1.65svh,20px)}
.dp-pack .dp-goal{font-size:clamp(18px,2.8vw,25px);gap:clamp(5px,1.5vw,12px);font-variant-numeric:tabular-nums}
.dp-pack .dp-goal span{display:grid;place-items:center;border-radius:50%;width:clamp(34px,9.5vw,48px);aspect-ratio:1;background:#fffdf4;color:#755e39;box-shadow:0 2px #9d825135;border:2px dashed #caac7c}
.dp-pack .dp-goal .dp-filled{color:#fff;background:#147c68;border-style:solid;border-color:#146855}
.dp-pack .dp-goal [role=status]{width:auto;min-width:3.7em;background:#fff;aspect-ratio:auto;border-radius:40px;padding:4px 10px;border:none;color:var(--kids-ink,#24415b)}
.dp-pack .dp-orchard{position:relative;isolation:isolate;width:min(100%,max(320px,46svh),550px);aspect-ratio:1;border-radius:clamp(22px,4vw,36px);box-shadow:0 0 0 5px #fff,0 10px 0 #c3a45942,0 18px 32px #54732e17;user-select:none;-webkit-user-select:none}
.dp-pack .dp-landscape{position:absolute;inset:0;object-fit:cover;border-radius:inherit;pointer-events:none}
.dp-pack .dp-tree{position:absolute;inset:0}
.dp-pack .dp-tree>*{--x:50%;--y:28%;position:absolute;left:var(--x);top:var(--y);translate:-50% -50%;width:27%;height:23%}
.dp-pack .dp-tree[data-size="2"]>*:first-child{--x:30%}
.dp-pack .dp-tree[data-size="2"]>*:last-child{--x:70%}
.dp-pack .dp-tree[data-size="3"]>*:first-child{--y:20%}
.dp-pack .dp-tree[data-size="3"]>*:nth-child(2){--x:23%;--y:43%}
.dp-pack .dp-tree[data-size="3"]>*:last-child{--x:77%;--y:43%}
.dp-pack .dp-tree:is([data-size="4"],[data-size="5"])>*:first-child{--x:33%;--y:21%}
.dp-pack .dp-tree:is([data-size="4"],[data-size="5"])>*:nth-child(2){--x:67%;--y:21%}
.dp-pack .dp-tree:is([data-size="4"],[data-size="5"])>*:nth-child(3){--x:17%;--y:46%}
.dp-pack .dp-tree:is([data-size="4"],[data-size="5"])>*:nth-child(4){--x:83%;--y:46%}
.dp-pack .dp-tree[data-size="5"]>*:nth-child(5){--y:45%}
.dp-pack .dp-tree button,.dp-pack .dp-basket button{padding:0;box-shadow:none;background:transparent}
.dp-pack .dp-tree button.dp-demo{position:absolute}
.dp-pack .dp-tree button:focus-visible,.dp-pack .dp-basket button:focus-visible{outline:4px solid #fff;box-shadow:0 0 0 8px var(--kids-ink,#24415b)}
.dp-pack .dp-tree img{filter:drop-shadow(0 1px 1.5px #fff) drop-shadow(0 3px 2px #482a1980)}
.dp-pack .dp-tree button:enabled:hover img{scale:1.08}
.dp-pack .dp-tree button:disabled img{opacity:.55}
.dp-pack .dp-basket{display:flex;align-items:center;justify-content:center;position:absolute;inset:66% 0 13%;border-radius:100% 100% 0 0}
.dp-pack .dp-basket::before{content:"";position:absolute;bottom:5%;width:88%;height:39%;border:5px solid #dd9036;background:#80401e;border-radius:50%;box-shadow:0 -3px #ffc464}
.dp-pack .dp-weave{position:absolute;bottom:2%;left:2%;width:96%;height:17%;pointer-events:none}
.dp-pack .dp-picked{width:20%;height:100%;display:grid;place-items:center;position:relative;flex-shrink:0}
.dp-pack .dp-basket .dp-picked img{object-fit:fill;filter:drop-shadow(0 2px 2px #85471633);pointer-events:none;width:111%;height:90%}
.dp-pack .dp-picked b,.dp-pack .dp-basket em{position:absolute;font-style:normal;top:108%;left:50%;transform:translate(-50%,-50%);background:#fff8da;box-shadow:0 3px #8c4e22;border:2px solid #a45d21;color:#6d3410;border-radius:40px;font-size:clamp(16px,2.7vw,25px);min-width:1.7em;line-height:1.55;z-index:1;pointer-events:none}
.dp-pack .dp-basket em{padding:0 1em;white-space:nowrap}
.dp-pack .dp-shine{position:absolute;color:#ffe044;text-shadow:0 2px #c76d03,0 0 4px #fff;font-size:3em;left:45%;top:32%;font-style:normal;pointer-events:none}
.dp-pack .dp-shine::before,.dp-pack .dp-shine::after{content:"✦";position:absolute;font-size:.64em;color:#fff2b6}
.dp-pack .dp-shine::before{left:-1.2em;top:1.2em}
.dp-pack .dp-shine::after{right:-1.2em;bottom:.9em}
.dp-pack[data-state="less"] .dp-question,.dp-pack[data-state="more"] .dp-question{font-size:clamp(16px,2.5vw,23px);color:#8e4216}

/* Storybook stages. Keep answer pictures unmasked for the comparison. */
.dp-pack .dp-hero{position:relative;border-radius:40% 40% 26% 26% / 45% 45% 20% 20%;display:grid;place-items:center;background:radial-gradient(ellipse 95% 30% at 80% 100%,#9ad25b 97%,transparent 99%),radial-gradient(ellipse 92% 40% at 0 104%,#c4e57b 97%,transparent 99%),radial-gradient(ellipse 21% 8% at 78% 29%,#fff9ef 96%,transparent 99%),radial-gradient(ellipse 18% 11% at 21% 23%,#fff9ef 95%,transparent 99%),linear-gradient(#83d3fc,#e8fbff);box-shadow:0 0 0 5px #fff,0 6px 0 4px #d5e9df;filter:none}
.dp-pack .dp-hero img{padding:5%;filter:drop-shadow(0 5px 2px #644b2338)}
.dp-pack .dp-hero .dp-dark{filter:brightness(0) saturate(100%) invert(23%) sepia(9%) saturate(2246%) hue-rotate(156deg)}
.dp-pack .dp-hero:has(.dp-dark){background:radial-gradient(ellipse at 50% 70%,#fffdf4 36%,#feebbc 72%,#f7cd74)}
.dp-pack .dp-hero:has(.dp-peek){background:radial-gradient(circle at 43% 40%,#fff 26%,#b88143 27%,#ffd996 28% 33%,transparent 34%),repeating-linear-gradient(0deg,#d5934e 0 2px,#f1b96d 3px 24px,#ffd28a 25px 29px);border-radius:27px}
.dp-pack .dp-peek{clip-path:circle(26% at 43% 40%);background:#fff}
.dp-pack .dp-grid button,.dp-pack .dp-odd4 button,.dp-pack .dp-odd6 button{border:3px solid #fff;background:linear-gradient(#fff,#fff6df);box-shadow:0 4px #ebd9ad,0 10px 16px #92672216}
.dp-pack .dp-tank{background:radial-gradient(ellipse 10% 4% at 18% 98%,#7b9aa8 96%,transparent 98%),radial-gradient(ellipse 10% 7% at 93% 99%,#91a5b4 95%,transparent 98%),radial-gradient(ellipse 78% 10% at 27% 105%,#ffd892 97%,transparent 99%),linear-gradient(#fffc 37%,#2dadd7 37% 38%,#ebfffe 38% 39%,#9ff1ff 39%,#48afcf);box-shadow:0 5px #7dbac359}
.dp-pack .dp-tank::before,.dp-pack .dp-tank::after{content:"";position:absolute;left:18%;bottom:19%;width:13px;height:13px;border:2px solid white;border-radius:50%;box-shadow:12px -26px 0 -4px white,-8px -64px 0 -5px white}
.dp-pack .dp-tank::after{left:87%;bottom:26%;scale:.72}
@media(prefers-reduced-motion:no-preference){
  .dp-pack .dp-tree button:enabled img{transform-origin:50% 0;animation:dp-sway 3.1s ease-in-out 2}
  .dp-pack .dp-tree button:nth-child(even) img{animation-delay:-1.4s}
  .dp-pack .dp-hero .dp-peek{animation:dp-peek 2.6s ease-in-out 2}
  .dp-pack:is([data-state="yes"],[data-state="done"]) .dp-hero img,.dp-pack .dp-shine{animation:dp-hop .55s ease-out}
  .dp-pack .dp-tank .dp-up{animation:dp-float .95s ease-out}
  .dp-pack .dp-tank .dp-down{animation:dp-sink 1.15s ease-in}
  .dp-pack .dp-tank::after,.dp-pack .dp-tank::before{animation:dp-rise 3s ease-in infinite}
  .dp-pack .dp-tank::after{animation-delay:-1.7s}
  .dp-pack .dp-demo::after{animation:dp-hop .8s ease-out 3}
}
@keyframes dp-hop{0%{transform:scale(.8)}45%{transform:translateY(-14%) scale(1.08)}75%{transform:translateY(3%) scale(.98)}}
@keyframes dp-sway{0%,100%{rotate:-3deg}50%{rotate:4deg}}
@keyframes dp-peek{0%,100%{clip-path:circle(26% at 43% 40%)}50%{clip-path:circle(26% at 48% 43%)}}
@keyframes dp-float{0%{top:1%}45%{top:34%}65%{top:16%}80%{top:26%}100%{top:22%}}
@keyframes dp-sink{0%{top:1%}38%{top:28%}90%{top:67%}96%{top:65%}100%{top:68%}}
@keyframes dp-rise{0%{transform:translateY(10px);opacity:0}30%{opacity:.8}100%{transform:translateY(-40px);opacity:0}}
@media(max-width:360px){
  .dp-pack .dp-controls button{font-size:15px;padding-inline:6px}
  .dp-pack .dp-controls button svg{max-width:21px}
}
@media(max-height:750px){
  .dp-pack .dp-stage:has(.dp-orchard){gap:8px}
  .dp-pack .dp-goal span{width:32px}
  .dp-pack .dp-orchard{width:min(100%,max(300px,44svh))}
  .dp-pack .dp-question{font-size:19px}
}

/* The number strip doubles as a reading game after the last round. */
.dp-pack .dp-goal .dp-speaking{color:#583407;background:#ffcf56;outline:3px solid white;scale:1.13;border-color:#c58316}
.dp-pack .dp-review{position:relative;width:min(100%,460px);height:min(21svh,220px);border-radius:28px;box-shadow:0 0 0 4px #fff,0 8px #dfbb7c54}
.dp-pack .dp-harvest{position:absolute;display:flex;align-items:center;justify-content:center;inset:0;border-radius:inherit;background:linear-gradient(#eefafb52,#f1fce380)}
.dp-pack .dp-harvest img{width:20%;height:100%;filter:drop-shadow(0 1px 2px white) drop-shadow(0 4px 2px #6d521e65)}
.dp-pack .dp-digits{display:flex;gap:clamp(4px,1.5vw,12px);justify-content:center;flex-wrap:wrap}
.dp-pack .dp-digits button{font-size:1.65em;min-width:64px;min-height:64px;border-radius:50%;padding:0;background:#fffdf7;color:#145775}
.dp-pack .dp-digits [aria-pressed=true]{background:#137a67;color:white;box-shadow:0 4px #15574c}
.dp-pack .dp-digits .dp-speaking{outline:4px solid #f7ae29;outline-offset:2px}
.dp-pack .dp-word .dp-py{display:inline;margin-right:5px}
@media(max-height:750px){
  .dp-pack .dp-review{height:13svh}
  .dp-pack .dp-tank{height:31svh}
  .dp-pack .dp-stage:has(.dp-digits),.dp-pack[data-game=bamboo] .dp-stage{gap:7px}
}
.dp-pack .dp-basket{left:50%;right:auto;translate:-50% 0;width:min(100vw,max(320px,100%))}
.dp-pack .dp-basket::before{width:83%}
.dp-pack .dp-basket .dp-picked img{max-width:100%}
`;
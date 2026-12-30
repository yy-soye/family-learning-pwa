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
.dp-pack .dp-question,.dp-pack .dp-word,.dp-pack .dp-total,.dp-pack .dp-goal{font-size:clamp(22px,3.5vw,33px);text-wrap:balance}
.dp-pack .dp-py{display:block;font-size:.72em;color:#457286}
.dp-pack .dp-hero{width:min(84%,35svh,340px);height:min(26svh,245px);filter:drop-shadow(0 8px 0 #45635212)}
.dp-pack .dp-dark{filter:brightness(0) saturate(100%) invert(23%) sepia(9%) saturate(2246%) hue-rotate(156deg)}
.dp-pack .dp-peek{clip-path:circle(27% at 43% 40%);background:#fff}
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
.dp-pack .dp-tree,.dp-pack .dp-basket{display:flex;flex-wrap:wrap;justify-content:center;align-content:center;width:min(100%,520px);padding:14px 4px;min-height:104px;border-radius:55px;background:radial-gradient(circle at 20% 12%,#fff5 2%,transparent 2.5%),linear-gradient(#b5e69d,#68bf89);box-shadow:inset 0 -8px #27494612}
.dp-pack .dp-basket{border-radius:18px 18px 48px 48px;background:repeating-linear-gradient(110deg,#ffe1a2 0 13px,#ffdb92 13px 26px);border-top:9px solid #d09046}
.dp-pack .dp-tree button,.dp-pack .dp-basket button{position:relative;background:transparent;box-shadow:none;width:30%;height:clamp(70px,12svh,125px);padding:0}
.dp-pack .dp-picked img{opacity:.45}
.dp-pack .dp-picked span{position:absolute;background:#fff;border-radius:100%;width:1.6em;line-height:1.6;font-size:1.4em}
.dp-pack .dp-total{font-size:2.6em}
.dp-pack .dp-goal img{width:100%;height:100%}
.dp-pack .dp-tank{width:min(92%,430px);height:min(38svh,300px);background:linear-gradient(#fff8 37%,#40b2dd 37% 39%,#a7eafe 39%,#64c3df);border:7px solid white;border-radius:32px;position:relative}
.dp-pack .dp-tank img{position:absolute;left:30%;width:40%;height:32%;top:1%}
.dp-pack .dp-tank .dp-up{top:22%}
.dp-pack .dp-tank .dp-down{top:68%}
.dp-pack button svg{width:26px;height:26px;stroke:currentColor;fill:none;stroke-width:2.5}
.dp-pack button .dp-symbol{stroke:var(--kids-ink, #21344C);stroke-linecap:round;stroke-linejoin:round}
.dp-pack .dp-go .dp-symbol{stroke:var(--kids-on-action, #FFFFFF)}
.dp-pack .dp-success{color:var(--kids-success, #14786D)}
.dp-pack .dp-goal span:first-child,.dp-pack .dp-goal span:not(:last-child){position:relative;width:min(11vw,60px);height:min(11vw,60px)}
.dp-pack .dp-goal b{position:absolute;bottom:0;right:0;border-radius:50%;font-size:18px;background:var(--kids-success, #14786D);color:white;width:25px}
.dp-pack .dp-orchard{display:grid;grid-template-columns:repeat(5,1fr);align-items:center;justify-items:center;min-height:130px;border-radius:32px}
.dp-pack .dp-basket.dp-orchard{display:flex;align-items:center;border-radius:14px 14px 46px 46px}
.dp-pack .dp-basket.dp-orchard button,.dp-pack .dp-basket.dp-orchard>img{width:20%;height:76px;min-width:0}
.dp-pack .dp-tree.dp-orchard button{width:100%;min-width:0;height:76px}
.dp-pack .dp-empty{height:30px;width:30px;border:2px dashed #236348;border-radius:100%}
.dp-pack button.dp-demo{outline:3px dashed var(--kids-focus, #21344C);outline-offset:-4px;position:relative}
.dp-pack .dp-demo::after{content:"↓";position:absolute;top:-15px;left:calc(50% - 15px);border-radius:50%;background:var(--kids-ink, #21344C);color:white;font-size:23px;width:30px;height:30px}
.dp-pack button.dp-demo:focus-visible{box-shadow:0 0 0 4px var(--kids-focus, #21344C)}
.dp-pack .dp-feedback:has(span:empty){display:none}
.dp-pack .dp-title,.dp-pack button{overflow-wrap:anywhere}
.dp-pack [data-dp=guide]{font-size:16px;box-shadow:none;background:transparent;text-decoration:underline;text-underline-offset:5px}
@media(hover:hover){.dp-pack button:enabled:hover{filter:brightness(.94)}}
@media(prefers-reduced-motion:reduce){.dp-pack button{transition:none}.dp-pack button:active{transform:none}}
@media(max-height:860px){.dp-pack .dp-tree button,.dp-pack .dp-basket button{height:72px}.dp-pack .dp-stage{gap:12px}.dp-pack .dp-hero{height:22svh}}
`;
export const styles=`
.life-panel{width:min(100%,680px);margin:auto;text-align:center;color:var(--kids-ink, #21344C);font:700 clamp(17px,2.3vw,22px)/1.35 "PingFang SC",sans-serif;display:grid;gap:clamp(12px,2vh,22px);align-content:center;user-select:none}
.life-panel *{box-sizing:border-box}
.life-panel button{background:var(--kids-paper, #FFFDF8);border-radius:24px;min-height:64px;border:none;padding:8px 12px;font:inherit;color:inherit;display:flex;align-items:center;justify-content:center;box-shadow:0 5px #26485718;cursor:pointer;touch-action:manipulation;transition:transform .12s}
.life-panel button:active,.life-panel .life-hit{transform:scale(.91);box-shadow:inset 0 0 0 4px var(--kids-focus, #21344C)}

.life-panel button:disabled{opacity:.5}
.life-panel .life-primary{background:var(--kids-action, #3151A6);color:var(--kids-on-action, #FFFFFF);flex:1}
.life-panel .life-speak{background:var(--kids-paper, #FFFDF8);color:var(--kids-ink, #21344C)}
.life-panel .life-row{display:flex;gap:10px;justify-content:center;align-items:stretch}
.life-panel [role=status]:empty{display:none}
.life-panel .life-bar{justify-content:space-between;gap:5px;align-items:center}
.life-panel .life-bar button{padding:6px;gap:2px}
.life-panel button .life-icon{height:22px;width:22px;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;fill:none;flex-shrink:0}
.life-panel button.life-speak{gap:3px}
.life-panel .life-ink{font-family:Arial,sans-serif}
.life-panel .life-ink .life-icon{height:28px;width:28px}
.life-panel .life-title{color:inherit;margin:0;font-weight:800;font-size:clamp(23px,3.5vw,32px);line-height:1.3;text-wrap:balance}
.life-panel small{display:block;color:#396977;font-size:.8em;font-weight:600}
.life-panel .life-scene{width:min(100%,52svh,460px);margin:auto;position:relative}
.life-panel img{display:block;margin:auto;width:100%;height:auto;object-fit:contain;border-radius:0}
.life-panel .life-hero{aspect-ratio:5/3;object-fit:cover;border:5px solid white;border-radius:30px;box-shadow:0 6px 0 #26485714}
.life-panel .life-overlay-face{width:min(100%,31svh,260px)}
.life-panel .life-shelf{position:absolute;inset:auto 0 6%;display:flex;justify-content:center}
.life-panel .life-shelf img{background:#fff;border-radius:50%;margin:0 2px;width:15%}
.life-panel .life-card{flex:1;min-width:0;flex-direction:column;padding:6px 2px;overflow-wrap:anywhere}
.life-panel .life-card img{height:clamp(68px,12svh,112px)}
.life-panel .life-pad{width:100%;aspect-ratio:5/3;background:var(--kids-paper, #FFFDF8);border:5px solid #a6ddcf;border-radius:24px;touch-action:none;cursor:crosshair;display:block}
.life-panel .life-ink{min-width:64px;width:64px;border:5px solid white;border-radius:50%;color:white;font-size:28px}
.life-panel .life-ink[aria-pressed=true]{outline:3px solid var(--kids-ink, #21344C)}
.life-panel .life-note{font-size:.93em;line-height:1.55;background:#ffffffca;border-radius:20px;padding:11px;text-wrap:balance}
.life-panel .life-pattern img{margin:0;width:clamp(46px,10vw,76px);border-radius:16px;background:#fff}
.life-panel .life-pattern .life-target{outline:4px solid var(--kids-action, #3151A6)}
.life-panel .life-pattern .life-past{opacity:.38}
.life-panel .life-flash{transform:scale(1.15);border:3px dashed var(--kids-ink, #21344C);background:#ffdf73!important}
.life-panel .life-done{background:var(--kids-success, #14786D);color:var(--kids-on-action, #FFFFFF);border-radius:100%;width:40px;line-height:40px;font-size:26px}
.life-panel [data-paper]{position:relative}
.life-panel .life-pen{position:absolute;inset:0;width:22%;pointer-events:none}
.life-panel .life-preview{position:absolute;bottom:0;right:0;width:21%;background:var(--kids-paper, #FFFDF8);border-radius:50%;border:2px dashed var(--kids-action, #3151A6)}
.life-panel .life-cue{position:absolute;top:6%;left:4%;width:20%;background:var(--kids-paper, #FFFDF8);border:3px dashed var(--kids-action, #3151A6);border-radius:50%}
.life-panel button:focus-visible,.life-panel h2:focus-visible{outline:4px solid var(--kids-focus, #21344C);outline-offset:4px}
.life-panel .life-ink[aria-pressed=true]{box-shadow:inset 0 0 0 3px var(--kids-ink, #21344C)}
@media(hover:hover){.life-panel button:enabled:hover{box-shadow:0 4px var(--kids-action, #3151A6)}}
@media(prefers-reduced-motion:reduce){.life-panel button{transition:none}.life-panel button:active,.life-panel .life-hit,.life-panel .life-flash{transform:none}}
@media(max-height:850px) and (min-width:700px){
.life-panel{gap:12px}
.life-panel .life-scene{width:370px}
.life-panel .life-pad{width:540px;margin:auto}
}
@media(max-width:370px){.life-panel .life-row{gap:6px}.life-panel button{padding:6px}}
`;
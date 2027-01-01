@import url('data:text/css,');

:root {
    color-scheme: light;
    --ink: #202342;
    --muted: #7c829a;
    --purple: #6b55dd;
    --purple-dark: #5541c5;
    --border: #ececf4;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
    margin: 0;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    background: #f8f8fc;
    color: var(--ink);
    -webkit-font-smoothing: antialiased;
}
button, input { font: inherit; }
button { cursor: pointer; }
button:focus-visible, input:focus-visible, a:focus-visible { outline: 3px solid #b9acff; outline-offset: 3px; }

.header { background: #fff; border-bottom: 1px solid #ededf4; }
.header-inner { max-width: 1120px; margin: auto; min-height: 72px; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.brand { display: inline-flex; align-items: center; gap: 11px; text-decoration: none; color: var(--ink); font-size: 16px; font-weight: 800; letter-spacing: -.5px; }
.brand-icon { display: grid; place-items: center; width: 35px; height: 35px; border-radius: 10px; background: var(--purple); color: white; font-size: 13px; letter-spacing: -1px; box-shadow: 0 5px 12px #6b55dd36; }
.brand-accent { color: var(--purple); }
.header-badge { display: flex; align-items: center; gap: 8px; color: #8a8da3; font-size: 10px; font-weight: 800; letter-spacing: 1.1px; }
.header-badge span, .eyebrow-dot { width: 7px; height: 7px; border-radius: 50%; background: #54c69d; }

.container { max-width: 1120px; margin: 0 auto; padding: 0 24px 70px; }
.intro { padding: 65px 0 42px; text-align: center; }
.eyebrow { display: inline-flex; align-items: center; gap: 8px; padding: 7px 11px; border-radius: 99px; background: #eeebff; color: #6d5acd; font-size: 10px; font-weight: 800; letter-spacing: 1.2px; }
.eyebrow-dot { background: #8874ed; }
.intro h1 { margin: 19px 0 12px; font-size: clamp(32px, 5vw, 48px); line-height: 1.15; letter-spacing: -2px; }
.intro h1 span { color: var(--purple); }
.intro p { margin: 0; color: var(--muted); font-size: 15px; line-height: 1.7; }

.workspace { background: #fff; border: 1px solid #ededf5; border-radius: 20px; padding: 30px; box-shadow: 0 14px 50px rgba(42, 37, 90, .055); }
.workspace-heading, .panel-heading, .visual-heading { display: flex; justify-content: space-between; align-items: center; gap: 15px; }
.section-kicker { color: #9a9db1; font-size: 10px; font-weight: 800; letter-spacing: 1.2px; }
.workspace-heading h2 { margin: 6px 0 0; font-size: 20px; letter-spacing: -.6px; }
.workspace-hint { color: #aaaec0; font-size: 12px; }
.workspace-hint span { color: var(--purple); font-size: 16px; margin-left: 5px; }
.tabs { display: flex; gap: 7px; margin: 24px 0 28px; padding: 6px; background: #f7f7fb; border: 1px solid #f0f0f6; border-radius: 12px; }
.tab { flex: 1; min-width: 0; padding: 12px 8px; border: 0; border-radius: 8px; background: transparent; color: #85899e; font-size: 13px; font-weight: 700; transition: background .2s, color .2s, box-shadow .2s; }
.tab:hover { color: var(--purple); }
.tab.active { background: #fff; color: var(--purple); box-shadow: 0 2px 8px rgba(42, 37, 90, .09); }
.tab-icon { margin-right: 6px; font-size: 16px; }
.panel { display: none; }
.panel.active { display: block; }
.panel-heading h2 { margin: 6px 0 0; font-size: 23px; letter-spacing: -.8px; }
.concept-badge { padding: 7px 10px; border-radius: 6px; background: #f3f1ff; color: #7764d8; font-size: 10px; font-weight: 800; letter-spacing: .6px; white-space: nowrap; }
.description { margin: 10px 0 24px; color: var(--muted); font-size: 13px; line-height: 1.7; }
.controls { display: flex; align-items: end; flex-wrap: wrap; gap: 12px; padding: 20px; background: #fafafe; border: 1px solid #f0f0f6; border-radius: 12px; }
.controls label { display: flex; flex-direction: column; gap: 8px; min-width: 130px; flex: 1; }
.controls label > span { color: #777d95; font-size: 10px; font-weight: 800; letter-spacing: .8px; }
.controls label small { color: #b0b3c2; font-size: 10px; font-weight: 500; letter-spacing: 0; text-transform: none; }
.controls input { width: 100%; height: 43px; padding: 0 12px; border: 1px solid #e6e6f0; border-radius: 8px; background: #fff; color: var(--ink); font-size: 13px; }
.controls input::placeholder { color: #b6bacb; }
.control-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.control-actions button { min-height: 43px; padding: 0 17px; border: 1px solid var(--purple); border-radius: 8px; background: var(--purple); color: #fff; font-size: 12px; font-weight: 700; transition: background .2s, border-color .2s, transform .2s; }
.control-actions button:hover { background: var(--purple-dark); border-color: var(--purple-dark); }
.control-actions button:active { transform: translateY(1px); }
.control-actions button span { margin-left: 5px; }
.control-actions .button-secondary { background: #fff; border-color: #e4e4ee; color: #555b74; }
.control-actions .button-secondary:hover { background: #f2efff; border-color: #d6cffb; color: var(--purple-dark); }
.sort-label { flex: 2 !important; }
.visual-heading { margin: 26px 2px 10px; color: #a1a4b6; font-size: 10px; font-weight: 800; letter-spacing: 1px; }
.visual-area { min-height: 176px; display: flex; align-items: center; justify-content: center; gap: 10px; flex-wrap: wrap; padding: 24px; background: #fafafe; border: 1px dashed #e5e3f1; border-radius: 12px; }
.array-item { text-align: center; min-width: 0; }
.array-box, .queue-item { min-width: 58px; min-height: 58px; padding: 10px; display: flex; align-items: center; justify-content: center; border: 1px solid #d9d1fa; border-radius: 10px; background: #ede9ff; color: #5c49bd; font-size: 15px; font-weight: 800; overflow-wrap: anywhere; }
.index { margin-top: 8px; color: #a3a6b9; font-size: 10px; font-weight: 600; }
.stack-box { width: 170px; min-height: 200px; display: flex; flex-direction: column-reverse; align-items: center; justify-content: flex-start; gap: 6px; padding: 8px; border: 2px solid #c7bdf3; border-top: 0; border-radius: 0 0 10px 10px; }
.stack-item { width: 100%; padding: 10px; border-radius: 7px; background: #e9e4ff; color: #5c49bd; text-align: center; font-weight: 800; overflow-wrap: anywhere; }
.queue-item { background: #e9e4ff; }
.message { display: flex; align-items: center; gap: 9px; min-height: 20px; margin: 16px 2px 0; color: #858aa0; font-size: 12px; line-height: 1.5; }
.message::before { content: ''; flex: 0 0 7px; height: 7px; border-radius: 50%; background: #76cba8; box-shadow: 0 0 0 3px #e7f7ef; }
.bars { align-items: flex-end; flex-wrap: nowrap; min-height: 230px; overflow-x: auto; justify-content: safe center; }
.bar { flex: 0 0 45px; display: flex; justify-content: center; align-items: flex-start; padding: 4px 2px 0; border-radius: 7px 7px 2px 2px; background: #9381ec; color: #fff; font-size: 11px; font-weight: 700; overflow: hidden; overflow-wrap: anywhere; transition: height .3s, background .2s; }
.bar.compare { background: #efa954; }
.bar.sorted { background: #55bd95; }
.legend { display: flex; flex-wrap: wrap; gap: 12px; font-size: 10px; font-weight: 600; letter-spacing: 0; }
.legend span { display: inline-flex; align-items: center; gap: 5px; }
.legend i { width: 7px; height: 7px; border-radius: 50%; }
.legend-compare { background: #efa954; }
.legend-sorted { background: #55bd95; }

.info { display: flex; align-items: flex-start; gap: 16px; margin-top: 22px; padding: 23px 25px; border: 1px solid #e8e4fa; border-radius: 15px; background: #f1effd; }
.info-icon { flex: 0 0 38px; height: 38px; display: grid; place-items: center; border-radius: 10px; background: #e2dcfc; color: var(--purple); font-size: 18px; }
.info .section-kicker { color: #998dd2; }
.info h3 { margin: 5px 0 5px; font-size: 15px; letter-spacing: -.2px; }
.info p { max-width: 750px; margin: 0; color: #85869e; font-size: 12px; line-height: 1.7; }
footer { max-width: 1120px; margin: 0 auto; padding: 0 24px 30px; display: flex; justify-content: space-between; gap: 15px; color: #aaaec0; font-size: 11px; }
footer > span:first-child { color: #777c92; font-weight: 800; }
footer > span:last-child span { color: #a99ae9; }

@media (max-width: 650px) {
    .header-inner { min-height: 62px; padding: 0 18px; }
    .header-badge { font-size: 9px; letter-spacing: .5px; }
    .container { padding: 0 14px 45px; }
    .intro { padding: 46px 5px 32px; }
    .intro h1 { letter-spacing: -1.3px; }
    .workspace { padding: 20px 16px; border-radius: 16px; }
    .workspace-hint { display: none; }
    .tabs { gap: 3px; }
    .tab { font-size: 11px; padding: 11px 3px; }
    .tab-icon { display: block; margin: 0 0 3px; }
    .panel-heading { align-items: flex-start; }
    .panel-heading h2 { font-size: 20px; }
    .concept-badge { font-size: 8px; white-space: normal; text-align: center; }
    .controls { padding: 14px; }
    .controls label { flex-basis: 40%; }
    .control-actions { width: 100%; }
    .control-actions button { flex: 1; padding: 0 8px; }
    .visual-area { padding: 18px 12px; }
    .info { padding: 19px; }
}

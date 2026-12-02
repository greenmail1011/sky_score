/* ── 富志科技｜版本號與更新紀錄（計分板.html、觀眾計分板.html 共用） ──
   每次新增或修改功能：改 APP_VERSION，並在 CHANGELOG 最上面加一筆（新版在前）。
   版本號格式：年.月.日.當天第幾版，方便對照交接紀錄追溯哪一版加了什麼。 */
const APP_VERSION = '2026.12.02.4';
const CHANGELOG = [
  { v:'2026.12.02.4', date:'2026-12-02', notes:'右下角改為「© 富志科技 版權所有｜關於」，字放大、加深色底，計分畫面與觀眾畫面（含全螢幕）都清楚可見。' },
  { v:'2026.12.02.3', date:'2026-12-02', notes:'連線計分器時，序列埠清單只列出 USB 轉序列裝置（CH340、CP210x、FTDI 等），不再出現藍牙、debug-console；提示橫幅加上「選哪一個」說明與「清單沒有？顯示全部」。連線成功時顯示接收器的 USB 晶片編號。' },
  { v:'2026.12.02.2', date:'2026-12-02', notes:'選擇賽場頁（首頁）加上台灣無人機競技發展協會（TUCDA）logo，並加上右下角版權／關於。' },
  { v:'2026.12.02.1', date:'2026-12-02', notes:'新增右下角「© 富志科技｜關於」，關於視窗可查版本號與更新紀錄（計分板、觀眾計分板共用）。開賽倒數「3-2-1」後的「GO」語音改成響亮哨聲。時長輸入框拿掉「(分)」。' },
];

(function(){
  function init(){
    if(document.getElementById('fzAboutModal')) return;
    const css = document.createElement('style');
    css.textContent = `
      .fz-footer{position:fixed;right:10px;bottom:6px;z-index:9500;font-size:13px;font-weight:700;color:#cbd5e1;
        background:rgba(7,7,26,.72);padding:3px 10px;border-radius:8px;letter-spacing:.3px;
        pointer-events:none;user-select:none;font-family:inherit}
      .fz-footer a{pointer-events:auto;color:inherit;text-decoration:underline;cursor:pointer;margin-left:6px}
      .fz-footer a:hover{color:#e2e8f0}
      .fz-about{position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;
        z-index:100500;opacity:0;pointer-events:none;transition:opacity .2s}
      .fz-about.open{opacity:1;pointer-events:auto}
      .fz-about-box{background:#0e0e24;border:1px solid #1e1e40;border-radius:16px;padding:20px;max-width:380px;width:90%;
        display:flex;flex-direction:column;gap:12px;color:#e2e8f0}
      .fz-about-title{font-size:16px;font-weight:900}
      .fz-about-label{font-size:11px;font-weight:900;color:#64748b;letter-spacing:.8px}
      .fz-about-ver{font-size:15px;font-weight:900;color:#60a5fa}
      .fz-about-log{display:flex;flex-direction:column;gap:10px;max-height:40vh;overflow-y:auto}
      .fz-about-item{border-left:2px solid #1e1e40;padding-left:10px}
      .fz-about-item b{font-size:12px}
      .fz-about-item span{font-size:11px;color:#64748b;margin-left:6px}
      .fz-about-item div{font-size:12px;color:#94a3b8;line-height:1.6;margin-top:2px}
      .fz-about-close{align-self:flex-end;background:#16162e;border:1px solid #1e1e40;color:#94a3b8;padding:6px 18px;
        border-radius:8px;cursor:pointer;font-size:13px;font-weight:700}`;
    document.head.appendChild(css);

    const foot = document.createElement('div');
    foot.className = 'fz-footer';
    foot.innerHTML = '© 富志科技 版權所有<a id="fzAboutLink">關於</a>';
    document.body.appendChild(foot);

    const m = document.createElement('div');
    m.className = 'fz-about'; m.id = 'fzAboutModal';
    m.innerHTML = `<div class="fz-about-box">
      <div class="fz-about-title">關於本計分板</div>
      <div><div class="fz-about-label">目前版本</div><div class="fz-about-ver">v${APP_VERSION}</div></div>
      <div><div class="fz-about-label">更新紀錄</div><div class="fz-about-log">${
        CHANGELOG.map(c=>`<div class="fz-about-item"><b>v${c.v}</b><span>${c.date}</span><div>${c.notes}</div></div>`).join('')
      }</div></div>
      <div style="font-size:11px;opacity:.7">富志科技版權所有</div>
      <button class="fz-about-close">關閉</button></div>`;
    document.body.appendChild(m);

    const close = ()=>m.classList.remove('open');
    document.getElementById('fzAboutLink').onclick = ()=>m.classList.add('open');
    m.onclick = e=>{ if(e.target===m) close(); };
    m.querySelector('.fz-about-close').onclick = close;
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

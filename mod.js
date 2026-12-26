(function () {
  if (document.getElementById('rb-mod-root')) return;
  const css = "#rb-mod-root *{box-sizing:border-box;font-family:monospace;user-select:none}#rb-mod-toggle{position:fixed;top:10px;right:10px;z-index:999999;background:#111318;color:#ffcc00;border:2px solid #ffcc00;padding:8px 12px;font-size:11px;font-weight:bold;cursor:pointer;border-radius:4px}#rb-mod-bar{position:fixed;top:48px;right:10px;z-index:999998;width:330px;max-width:94vw;background:rgba(17,19,24,0.96);border:2px solid #ffcc00;padding:10px;color:#fff;font-size:11px;display:flex;flex-direction:column;gap:8px;max-height:80vh;overflow-y:auto;border-radius:6px}#rb-mod-bar.hidden{display:none}.rbm-sec{background:#1c2029;border:1px solid #353b48;padding:8px;border-radius:4px}.rbm-title{color:#ffcc00;margin-bottom:6px;font-size:10px;font-weight:bold}.rbm-row{display:flex;flex-wrap:wrap;gap:5px}.rbm-btn{background:#2b303b;color:#fff;border:1px solid #555e70;padding:5px 7px;font-size:10px;font-weight:bold;cursor:pointer;border-radius:3px}.rbm-btn:hover,.rbm-btn.active{background:#ffcc00;color:#000;border-color:#fff}.rbm-sel,.rbm-inp{width:100%;background:#2b303b;color:#fff;border:1px solid #555e70;padding:6px;font-size:10px;margin-bottom:5px;border-radius:3px}#rbm-scorebug{position:fixed;bottom:14px;left:50%;transform:translateX(-50%);display:flex;align-items:center;height:38px;border:2px solid #fff;z-index:999990;font-size:13px;white-space:nowrap;cursor:move}#rbm-scorebug.hidden{display:none}.rbm-tm{display:flex;align-items:center;padding:0 12px;height:100%;gap:10px;font-weight:bold}.rbm-sc{background:rgba(0,0,0,0.5);padding:3px 7px;line-height:1.1;min-width:26px;text-align:center}.rbm-inf{background:#111;color:#fff;padding:0 12px;height:100%;display:flex;align-items:center;gap:10px;font-size:10px}.rbm-net{padding:0 10px;height:100%;display:flex;align-items:center;font-size:11px;font-weight:bold}.net-CBS .rbm-net{background:#0033a0;color:#fff}.net-ESPN .rbm-net{background:#cc0000;color:#fff}.net-FOX .rbm-net{background:#002244;color:#ffcc00}.net-ABC .rbm-net{background:#005596;color:#ffd700}.net-CW .rbm-net{background:#008000;color:#fff}.net-CFP .rbm-net{background:#222;color:#d4af37;border-left:2px solid #d4af37}#rbm-td-banner{position:fixed;top:38%;left:-100%;width:100%;z-index:999995;background:linear-gradient(90deg,#000,#b71c1c 20%,#b71c1c 80%,#000);border-top:4px solid #ffcc00;border-bottom:4px solid #ffcc00;padding:18px 0;text-align:center;font-size:32px;font-weight:bold;color:#fff;letter-spacing:4px;transition:left 0.35s ease-out;pointer-events:none}#rbm-td-banner.show{left:0}#rbm-td-sub{font-size:12px;color:#ffcc00;margin-top:6px;letter-spacing:1px}#rbm-ticker{position:fixed;top:10px;left:10px;z-index:999990;max-width:320px;background:rgba(0,0,0,0.85);border-left:4px solid #00e676;padding:8px 10px;color:#fff;font-size:10px;line-height:1.4;cursor:move;border-radius:3px}#rbm-ticker.hidden{display:none}canvas.cam-skycam{transform:scale(1.12) perspective(700px) rotateX(10deg);transition:transform 0.3s}canvas.cam-sideline{transform:scale(1.18) translateY(-3%);transition:transform 0.3s}";
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const el = (t, a, k) => {
    const n = document.createElement(t);
    if (a) Object.keys(a).forEach(x => { if (x === 'className') n.className = a[x]; else if (x === 'text') n.textContent = a[x]; else if (x === 'style') n.style.cssText = a[x]; else if (x.startsWith('data-')) n.setAttribute(x, a[x]); else n[x] = a[x]; });
    if (k) k.forEach(c => n.appendChild(c));
    return n;
  };
  const toggleBtn = el('button', { id: 'rb-mod-toggle', text: 'MOD MENU' });
  const boothSpan = el('span', { text: "TFM's Retro Bowl Ultimate Community Mod Loaded!" });
  const ticker = el('div', { id: 'rbm-ticker' }, [el('span', { style: 'color:#00e676;font-weight:bold;', text: 'BOOTH: ' }), boothSpan]);
  const tdSub = el('div', { id: 'rbm-td-sub', text: 'EXTRA POINT GOOD • COMMUNITY BROADCAST' });
  const tdBanner = el('div', { id: 'rbm-td-banner', text: 'TOUCHDOWN!' }, [tdSub]);
  const awayNameEl = el('span', { text: "TB '76" }), awayScoreEl = el('span', { className: 'rbm-sc', text: '0' });
  const awayBox = el('div', { className: 'rbm-tm', style: 'background:#ff7900;color:#fff;' }, [awayNameEl, awayScoreEl]);
  const homeNameEl = el('span', { text: 'HOME' }), homeScoreEl = el('span', { className: 'rbm-sc', text: '0' });
  const homeBox = el('div', { className: 'rbm-tm', style: 'background:#13294b;color:#fff;' }, [homeNameEl, homeScoreEl]);
  const qtrEl = el('span', { text: 'Q1' }), netLabelEl = el('div', { className: 'rbm-net', text: 'CBS' });
  const scorebug = el('div', { id: 'rbm-scorebug', className: 'net-CBS' }, [awayBox, homeBox, el('div', { className: 'rbm-inf' }, [qtrEl, el('span', { text: '1ST & 10' })]), netLabelEl]);
  const makeSec = (t, k) => el('div', { className: 'rbm-sec' }, [el('div', { className: 'rbm-title', text: t }), ...k]);
  const btnTd = el('button', { className: 'rbm-btn', text: 'TD GRAPHIC' }), btnBand = el('button', { className: 'rbm-btn', text: 'BAND SONGS: OFF' }), btnHalf = el('button', { className: 'rbm-btn', text: 'HALFTIME SHOW' }), btnSbVis = el('button', { className: 'rbm-btn active', text: 'BUG: ON' }), btnTkVis = el('button', { className: 'rbm-btn active', text: 'BOOTH: ON' });
  const netButtons = 'CBS:CBS,ESPN:ESPN,ABC:SEC on ABC,FOX:FOX,CW:CW,CFP:CFP'.split(',').map((s, i) => { const p = s.split(':'); return el('button', { className: i === 0 ? 'rbm-btn active' : 'rbm-btn', 'data-net': p.at(0), text: p.at(1) }); });
  const camSel = el('select', { className: 'rbm-sel' }, [el('option', { value: 'DEFAULT', text: 'CAM: STANDARD' }), el('option', { value: 'SKYCAM', text: 'CAM: SKYCAM' }), el('option', { value: 'SIDELINE', text: 'CAM: ESPN SIDELINE' })]);
  const btnLob = el('button', { className: 'rbm-btn', text: 'LOB PASS' }), btnRun = el('button', { className: 'rbm-btn', text: 'HB DIVE' }), btnWalk = el('button', { className: 'rbm-btn', text: 'WALKOUT' });
  const btnAwayTd = el('button', { className: 'rbm-btn', text: 'AWAY +7' }), btnAwayFg = el('button', { className: 'rbm-btn', text: 'AWAY +3' }), btnHomeTd = el('button', { className: 'rbm-btn', text: 'HOME +7' }), btnHomeFg = el('button', { className: 'rbm-btn', text: 'HOME +3' }), btnQtr = el('button', { className: 'rbm-btn', text: 'NEXT QTR' }), btnReset = el('button', { className: 'rbm-btn', text: 'RESET' });
  const inpAway = el('input', { className: 'rbm-inp', value: "TB '76", maxLength: 6 }), inpHome = el('input', { className: 'rbm-inp', value: 'HOME', maxLength: 6 });
  const presetSel = el('select', { className: 'rbm-sel' }, [el('option', { value: '#ff7900|#13294b', text: "'76 BUCS CREAMSICLE vs NAVY" }), el('option', { value: '#b71c1c|#111111', text: 'CRIMSON vs BLACKOUT' }), el('option', { value: '#004d40|#e65100', text: 'GREEN vs ORANGE' })]);
  const btnApply = el('button', { className: 'rbm-btn', style: 'width:100%;', text: 'APPLY TEAMS' });
  const statsEl = el('div', { style: 'color:#00e676;margin-bottom:5px;', text: 'PICK-6 TDs: 0 | KICKER FGs: 0 | MODE: RIVALRY' });
  const btnPick6 = el('button', { className: 'rbm-btn', text: '+1 PICK-6 TD' }), btnFg = el('button', { className: 'rbm-btn', text: '+1 KICKER FG' }), btnFbs = el('button', { className: 'rbm-btn', text: 'FCS -> FBS' }), btnHs = el('button', { className: 'rbm-btn', text: 'HS STATE CHAMP' });
  const modBar = el('div', { id: 'rb-mod-bar', className: 'hidden' }, [
    makeSec('1. BROADCAST & BAND', [el('div', { className: 'rbm-row' }, [btnTd, btnBand, btnHalf, btnSbVis, btnTkVis])]),
    makeSec('2. SCOREBUG NETWORK (CBS FIXED)', [el('div', { className: 'rbm-row' }, netButtons)]),
    makeSec('3. CAMERA & PLAYBOOK', [camSel, el('div', { className: 'rbm-row' }, [btnLob, btnRun, btnWalk])]),
    makeSec("4. SCORE & CUSTOMIZER ('76 BUCS)", [el('div', { className: 'rbm-row', style: 'margin-bottom:5px;' }, [btnAwayTd, btnAwayFg, btnHomeTd, btnHomeFg, btnQtr, btnReset]), el('div', { style: 'display:flex;gap:4px;' }, [inpAway, inpHome]), presetSel, btnApply]),
    makeSec('5. CAREER, PICK-6 & DYNASTY', [statsEl, el('div', { className: 'rbm-row' }, [btnPick6, btnFg, btnFbs, btnHs])])
  ]);
  document.body.appendChild(el('div', { id: 'rb-mod-root' }, [toggleBtn, ticker, tdBanner, scorebug, modBar]));
  const drag = t => {
    let d = false, sx = 0, sy = 0, ox = 0, oy = 0;
    t.onmousedown = e => { d = true; sx = e.clientX; sy = e.clientY; const r = t.getBoundingClientRect(); t.style.transform = 'none'; t.style.left = r.left + 'px'; t.style.top = r.top + 'px'; t.style.bottom = 'auto'; ox = r.left; oy = r.top; };
    window.addEventListener('mousemove', e => { if (d) { t.style.left = (ox + e.clientX - sx) + 'px'; t.style.top = (oy + e.clientY - sy) + 'px'; } });
    window.addEventListener('mouseup', () => { d = false; });
  };
  drag(scorebug); drag(ticker);
  let awayScore = 0, homeScore = 0, pick6 = 0, fgs = 0, qtr = 1, mode = 'RIVALRY', bandOn = false, audioCtx = null, bandTimer = null, nIdx = 0;
  const notes = new Array(261.63, 329.63, 392.00, 523.25, 392.00, 329.63, 349.23, 440.00);
  const say = t => { boothSpan.textContent = t; };
  const showTD = s => { tdSub.textContent = s || 'TOUCHDOWN! • EXTRA POINT GOOD'; tdBanner.classList.add('show'); setTimeout(() => tdBanner.classList.remove('show'), 3200); };
  toggleBtn.onclick = () => { modBar.classList.toggle('hidden'); toggleBtn.textContent = modBar.classList.contains('hidden') ? 'MOD MENU' : 'CLOSE MOD'; };
  btnTd.onclick = () => { showTD('TOUCHDOWN! • COMMUNITY GRAPHIC'); say('TOUCHDOWN!'); };
  btnHalf.onclick = () => { showTD('HALFTIME MARCHING BAND SHOW'); say('Halftime Marching Band Show!'); };
  btnBand.onclick = () => {
    bandOn = !bandOn; btnBand.classList.toggle('active', bandOn); btnBand.textContent = bandOn ? 'BAND SONGS: ON' : 'BAND SONGS: OFF';
    if (bandOn) {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
bandTimer = setInterval(() => { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.type = 'sawtooth'; o.frequency.value = notes.at(nIdx++ % notes.length); g.gain.setValueAtTime(0.05, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.22); o.connect(g); g.connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.22); }, 280);
} else clearInterval(bandTimer);
};
btnSbVis.onclick = () => { scorebug.classList.toggle('hidden'); btnSbVis.textContent = scorebug.classList.contains('hidden') ? 'BUG: OFF' : 'BUG: ON'; };
btnTkVis.onclick = () => { ticker.classList.toggle('hidden'); btnTkVis.textContent = ticker.classList.contains('hidden') ? 'BOOTH: OFF' : 'BOOTH: ON'; };
netButtons.forEach(b => b.onclick = () => { netButtons.forEach(x => x.classList.remove('active')); b.classList.add('active'); const net = b.getAttribute('data-net'); scorebug.className = 'net-' + net; netLabelEl.textContent = net === 'ABC' ? 'SEC on ABC' : net; });
camSel.onchange = () => { const c = document.querySelector('canvas'); if (!c) return; c.classList.remove('cam-skycam', 'cam-sideline'); if (camSel.value === 'SKYCAM') c.classList.add('cam-skycam'); if (camSel.value === 'SIDELINE') c.classList.add('cam-sideline'); };
btnLob.onclick = () => say('PLAYBOOK: High-arc LOB PASS selected!');
btnRun.onclick = () => say('PLAYBOOK: HB DIVE selected!');
btnWalk.onclick = () => showTD('PREGAME TEAM WALKOUT');
const syncScore = () => { awayScoreEl.textContent = awayScore; homeScoreEl.textContent = homeScore; };
btnAwayTd.onclick = () => { awayScore += 7; syncScore(); showTD(awayNameEl.textContent + ' TOUCHDOWN!'); };
btnAwayFg.onclick = () => { awayScore += 3; syncScore(); };
btnHomeTd.onclick = () => { homeScore += 7; syncScore(); showTD(homeNameEl.textContent + ' TOUCHDOWN!'); };
btnHomeFg.onclick = () => { homeScore += 3; syncScore(); };
btnQtr.onclick = () => { qtr = qtr >= 4 ? 1 : qtr + 1; qtrEl.textContent = 'Q' + qtr; };
btnReset.onclick = () => { awayScore = 0; homeScore = 0; qtr = 1; qtrEl.textContent = 'Q1'; syncScore(); };
btnApply.onclick = () => { awayNameEl.textContent = inpAway.value.toUpperCase() || 'AWAY'; homeNameEl.textContent = inpHome.value.toUpperCase() || 'HOME'; const c = presetSel.value.split('|'); awayBox.style.background = c.at(0); homeBox.style.background = c.at(1); };
const syncStats = () => { statsEl.textContent = 'PICK-6 TDs: ' + pick6 + ' | KICKER FGs: ' + fgs + ' | MODE: ' + mode; };
btnPick6.onclick = () => { pick6++; syncStats(); showTD('DEFENSIVE PICK-6 TOUCHDOWN!'); };
btnFg.onclick = () => { fgs++; syncStats(); };
btnFbs.onclick = () => { mode = 'FBS PROMOTED'; syncStats(); };
btnHs.onclick = () => { mode = 'HS STATE CHAMP'; syncStats(); };
})();
(function () {
  const st = document.createElement('style');
  st.textContent = `
    #espn-td-bar {
      position: fixed; bottom: 14px; left: 50%; transform: translateX(-50%) scaleX(0);
      transform-origin: left center; width: 420px; max-width: 92vw; height: 46px;
      background: linear-gradient(90deg, #0033a0 0%, #0044cc 75%, #111 100%);
      border: 2px solid #fff; display: flex; align-items: center; justify-content: space-between;
      padding: 0 14px; z-index: 999999; font-family: Arial, sans-serif; color: #fff;
      box-shadow: 0 6px 20px rgba(0,0,0,0.9); transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      pointer-events: none; overflow: hidden;
    }
    #espn-td-bar.active { transform: translateX(-50%) scaleX(1); }
    #espn-td-left { display: flex; flex-direction: column; justify-content: center; }
    #espn-td-team { font-size: 9px; font-weight: 800; letter-spacing: 1px; color: #dbeafe; text-transform: uppercase; }
    #espn-td-main { font-size: 20px; font-weight: 900; font-style: italic; letter-spacing: 1.5px; line-height: 1.05; text-shadow: 2px 2px 0 #000; }
    #espn-td-ball {
      width: 54px; height: 32px; border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #ffffff, #cbd5e1 65%, #64748b 100%);
      border: 2px solid #fff; display: flex; align-items: center; justify-content: center;
      color: #0033a0; font-weight: 900; font-size: 11px; box-shadow: -4px 0 12px rgba(0,0,0,0.6);
    }
  `;
  document.head.appendChild(st);

  const bar = document.createElement('div');
  bar.id = 'espn-td-bar';
  bar.innerHTML = '<div id="espn-td-left"><div id="espn-td-team">TOUCHDOWN</div><div id="espn-td-main">TOUCHDOWN</div></div><div id="espn-td-ball">TD</div>';
  document.body.appendChild(bar);

  window.playEspnTouchdown = function (teamName, playerLine, teamColor) {
    const teamEl = document.getElementById('espn-td-team');
    const mainEl = document.getElementById('espn-td-main');
    const ballEl = document.getElementById('espn-td-ball');
    const col = teamColor || '#0033a0';
    bar.style.background = 'linear-gradient(90deg, ' + col + ' 0%, ' + col + ' 78%, #111 100%)';
    ballEl.style.color = col;
    teamEl.textContent = teamName || 'COLLEGE FOOTBALL';
    mainEl.textContent = 'TOUCHDOWN';
    bar.classList.add('active');
    setTimeout(() => {
      if (playerLine) {
        teamEl.textContent = playerLine;
        mainEl.style.fontSize = '15px';
        mainEl.textContent = teamName || 'TOUCHDOWN';
      }
    }, 2600);
    setTimeout(() => {
      bar.classList.remove('active');
      mainEl.style.fontSize = '20px';
    }, 5200);
  };
})();

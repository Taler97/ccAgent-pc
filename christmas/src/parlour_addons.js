/**
 * Noel Parlour Plus V3 — Non-Destructive Enhancement Layer for 《达文西圣诞平安夜》
 * Upgrades:
 *  1) Collapsible Bottom Dock + Clean "定制工坊" Drawer (zero button overflow on any screen).
 *  2) Museum-Grade Victorian Baroque Fireplace Frame (stepped brushed-gold molding, archival cream
 *     linen passe-partout mat, dynamic pearl beading, curved baroque floral scroll crest — adapts
 *     seamlessly to portrait / square / landscape uploaded photos!).
 *  3) First-Screen Christmas Wax-Seal Envelope & Letter + Live Recipient Preview (预览对方视角)
 *     + One-Click Standalone Gift HTML Export (🎁 打包送人).
 *  4) Mobile Portrait Framing Overhaul: Balanced vertical panorama FOV, aspect-aware focus distances,
 *     auto-collapsed dock on mobile, and 4-tap Mobile Quick-View Bar (全景/壁炉合照/圣诞树/大立牌).
 *  5) Sharpness & Smoothness Engine (full anisotropy, FXAA resolution sync, throttled shadows,
 *     流畅/高清/超清 toggle) + Default Track 1 《圣诞星》 + Cinematic Auto-Tour (🎬 电影运镜).
 */
window.__initParlourAddons = async function (P) {
  const {
    scene, camera, renderer, composer, bloom, vignette, Pt, ge, ct, He, Ai, Hp,
    No, dr, Si, yi, Zr, Ua, fp, T
  } = P;

  const UA_STR = navigator.userAgent || '';
  const IS_IOS = /iPhone|iPad|iPod/i.test(UA_STR) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const IS_INAPP_WEBVIEW = /MicroMessenger|QQ\/|Quark|BytedanceWebview|Aweme|Douyin|Weibo/i.test(UA_STR);

  const PRESET = window.__GIFT_PRESET__ || null;
  const note=document.getElementById('snow-note');
  if(note && PRESET){
    const images=Array.from(note.querySelectorAll('figure img'));
    let i=0;PRESET.photos=PRESET.photos.map(has=>has?images[i++].getAttribute('src'):null);
    renderer.domElement.addEventListener('webglcontextlost',()=>document.documentElement.classList.remove('in-room'));
  }
  const EXPORTED_GIFT_MODE = !!(PRESET && PRESET.giftMode);
  let previewRecipientMode = false;
  const isRecipientView = () => EXPORTED_GIFT_MODE || previewRecipientMode;

  const STORE_KEY = 'christmas_parlour_plus_v3';
  const FONT  = '"PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei UI", sans-serif';
  const SERIF = '"Georgia", "Songti SC", "SimSun", serif';
  const MONO  = '"JetBrains Mono", "Consolas", monospace';

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rand = mulberry32(20261225);

  if (PRESET && PRESET.title) {
    document.title = PRESET.title;
  }

  // =========================================================================
  // 0. LOAD SAVED STATE
  // =========================================================================
  const el=id=>document.getElementById(id);
  let db, pending=0, voice=null, lastSave=Promise.resolve(true);
  const draftKey='standard-11';
  const gallery=PRESET?[]:(window.studioBundle?.gallery||[]);
  const request=req=>new Promise((ok,no)=>{req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error)});
  let saved=PRESET||{};
  if(!PRESET){
    try{
      const open=indexedDB.open('NoelStudio4',1);
      open.onupgradeneeded=()=>open.result.createObjectStore('drafts');
      db=await request(open);
      saved=await request(db.transaction('drafts').objectStore('drafts').get(draftKey))||{};
    }catch{alert('浏览器无法打开草稿，请编辑后及时导出礼物。')}
  }
  const extras={date:'',name:true,wish:'往后的每一场雪，都想和你一起看。',voice:'',voiceName:'',...saved.extras};
  function writeDraft(payload){
    if(!db)return;

    const operation=new Promise((resolve,reject)=>{
      const tx=db.transaction('drafts','readwrite');
      tx.oncomplete=()=>resolve(true);
      tx.onabort=()=>reject(tx.error);
      tx.objectStore('drafts').put(payload,draftKey);
    }).catch(()=>{alert('草稿保存失败，请检查剩余空间，关闭前请先导出。');return false});
    lastSave=operation;

  }
  function anniversary(){
    if(!extras.date)return '';
    const d=new Date(),days=Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.parse(extras.date+'T00:00:00Z'))/86400000);
    return days>=0?'相识的第 '+(days+1)+' 天':'离纪念日还有 '+(-days)+' 天';
  }
  function photoFailed(){pending=Math.max(0,pending-1);He('⚠️ 照片无法读取，请换用 JPG 或 PNG 格式重试',3600)}
  function checkSound(src){
    if(!src || typeof src !== 'string') return Promise.reject(Error('音频无效'));
    // iOS Safari intentionally disables audio.preload='metadata' for unplayed audio — waiting causes a 12s hang & silent export failure!
    if(IS_IOS || (window.studioBundle && src === window.studioBundle.music)){
      return /^data:audio\/|^blob:|^https?:|^\.\//i.test(src) ? Promise.resolve() : Promise.reject(Error('音频格式不支持'));
    }
    return new Promise((resolve,reject)=>{
      const a=new Audio(), timer=setTimeout(()=>{done();resolve()},4500);
      function done(){clearTimeout(timer);a.onloadedmetadata=a.onerror=null;a.removeAttribute('src')}
      function fail(){done();reject(Error('音频无法读取，请换用 MP3 或 WAV。'))}
      a.onloadedmetadata=()=>{done();resolve()};a.onerror=fail;a.preload='metadata';a.src=src;
    });
  }
  const signState = Object.assign({
    top: '★  PINE SHADOW PARLOUR  ★',
    en1: 'Merry',
    en2: 'Christmas',
    cn1: '松影壁炉与大雪',
    cn2: '暖灯长明盼重逢',
    dedication: '2026 · 愿冬日温柔相逢',
    countdown: true,
    style: 'chalk',
  }, saved.sign || {});

  const letterState = Object.assign({
    to: '亲爱的你',
    title: '写给你的圣诞夜',
    body: '外面下着雪，壁炉刚刚生好火。\n\n我把这一年里最喜欢的瞬间，悄悄挂进了这棵圣诞树，也把我们最珍贵的那张照片，装进了壁炉正上方的金画框里。\n\n点开音乐，推门进来坐一会儿吧——愿这个冬天，有光、有雪、也有你。',
    from: '陪你过冬的我',
    pageTitle: '达文西圣诞平安夜',
    playParticleIntro: true,
  }, saved.letter || {});

  const particlePoemState = Object.assign({
    heading: 'Merry Christmas',
    to: 'TO: 亲爱的你',
    lines: '圣诞快乐！\n但愿这个冬天，爱与好运同在，\n在无法预料的未来里，\n我们平安就好。\n祝眉目舒展，顺问冬安。',
  }, saved.particlePoem || {});

  if(!PRESET && gallery.length){
    saved.fireplacePhoto??={dataUrl:gallery[10].dataUrl,aspect:16/9};
    saved.photos??=gallery.slice(0,10).map(item=>item.dataUrl);
    saved.captions??=gallery.slice(0,10).map(item=>item.title);
  }
  const fpState = {
    dataUrl: (saved.fireplacePhoto && saved.fireplacePhoto.dataUrl) || null,
    aspect: (saved.fireplacePhoto && saved.fireplacePhoto.aspect) || (1.16 / 1.52),
    caption: (saved.fireplacePhoto && saved.fireplacePhoto.caption !== undefined) ? saved.fireplacePhoto.caption : '2026 · 我们的平安夜',
    sub: (saved.fireplacePhoto && saved.fireplacePhoto.sub !== undefined) ? saved.fireplacePhoto.sub : 'MERRY CHRISTMAS · DEC 25',
  };

  const DEFAULT_PHOTOS = [
    ['#9e3430', '#e8a258', '平安夜合照'], ['#1f3e69', '#79b2d1', '初雪纪念'],
    ['#6c401c', '#d8bc9d', '壁炉暖光'],   ['#265032', '#e8dec5', '圣诞树下'],
    ['#821c20', '#de8d00', '冬日浪漫'],   ['#32354d', '#e6e2cf', '与你过冬'],
    ['#59244d', '#df94b8', '岁末重逢'],   ['#184273', '#6abaa3', '极光雪夜'],
    ['#9c383a', '#e6dcc5', '拆礼瞬间'],   ['#2d4a33', '#cfd0c6', '圣诞快乐'],
    ['#75252e', '#eba9a2', '热红酒干杯'], ['#1e3a45', '#d9b55c', '明年再见'],
  ];

  const polaroids = [];
  let qualityMode = saved.quality || 'high';

  function persistAll() {
    if (EXPORTED_GIFT_MODE) return;
    const payload = {
      quality: qualityMode,
      sign: signState,
      letter: letterState,
      particlePoem: particlePoemState,
      fireplacePhoto: fpState.dataUrl ? { dataUrl: fpState.dataUrl, aspect: fpState.aspect, caption: fpState.caption, sub: fpState.sub } : null,
      captions: polaroids.map(p => p.caption),
      photos: polaroids.map(p => p.dataUrl || null),
    };
    payload.extras=extras;
    payload.audio=uploadedAudioFile;
    writeDraft(payload);
  }

  // =========================================================================
  // 1. SHARPNESS, SMOOTHNESS & MOBILE PORTRAIT FRAMING ENGINE
  // =========================================================================
  const maxAniso = Math.min(16, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 8);

  scene.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const m of mats) {
      for (const k of ['map', 'bumpMap', 'roughnessMap', 'metalnessMap', 'normalMap']) {
        if (m[k] && m[k].anisotropy !== undefined) {
          m[k].anisotropy = Math.max(m[k].anisotropy || 1, maxAniso);
          m[k].needsUpdate = true;
        }
      }
    }
  });

  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  function isPortraitMobile() {
    return (window.innerWidth / Math.max(1, window.innerHeight)) < 0.85;
  }

  function tuneResponsiveCamera() {
    const w = window.innerWidth, h = window.innerHeight;
    const asp = w / Math.max(1, h);
    const mob = asp < 0.85 || w <= 820;
    if (asp < 0.85) {
      // Intimate, undistorted portrait cinema framing (warm & close, zero fisheye floor wasteland!)
      camera.fov = asp < 0.56 ? 50 : 47;
      Si.set(0.22, 2.24, asp < 0.56 ? 7.85 : 7.45);
      yi.set(-0.24, 1.98, -0.62);
      ct.targetPanX = 0;
      ct.panX = 0;
      camera.updateProjectionMatrix();
      if (ct.detailView && P.onFocus) P.onFocus(ct.detailView);
    }
    document.body.classList.toggle('pp-is-mobile', mob);
  }

  function applyQuality(mode, silent = false) {
    qualityMode = mode;
    const baseDpr = window.devicePixelRatio || 1;
    let targetDpr = Math.min(baseDpr, 2.0);
    if (mode === 'smooth') {
      targetDpr = Math.min(baseDpr, 1.25);
      if (bloom) bloom.strength = 0.16;
    } else if (mode === 'ultra') {
      targetDpr = Math.min(Math.max(baseDpr * 1.4, 2.0), 2.5);
      if (bloom) bloom.strength = 0.22;
    } else {
      targetDpr = Math.min(baseDpr, 2.0);
      if (bloom) bloom.strength = 0.22;
    }
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setPixelRatio(targetDpr);
    renderer.setSize(w, h, false);
    if (composer) {
      composer.setPixelRatio(targetDpr);
      composer.setSize(w, h);
    }
    if (vignette && vignette.uniforms && vignette.uniforms.resolution) {
      vignette.uniforms.resolution.value.set(1 / (w * targetDpr), 1 / (h * targetDpr));
    }
    if (bloom && bloom.setSize) {
      const bScale = mode === 'smooth' ? 0.35 : 0.5;
      bloom.setSize(Math.max(1, Math.round(w * bScale)), Math.max(1, Math.round(h * bScale)));
    }
    tuneResponsiveCamera();
    renderer.shadowMap.needsUpdate = true;

    document.querySelectorAll('#pp-quality-pill button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.q === mode);
    });
    if (!silent) {
      persistAll();
      const label = mode === 'ultra' ? '超清超采样（锐度拉满）' : mode === 'smooth' ? '流畅高帧率模式' : '高清均衡模式';
      He(`✨ 已切换：${label}`, 2200);
    }
  }

  window.addEventListener('resize', () => {
    setTimeout(() => applyQuality(qualityMode, true), 50);
  });

  // =========================================================================
  // 2. CATEGORIZED COLLAPSIBLE DOCK + UNIFIED TOP-RIGHT QUALITY & WALL COLOR BAR
  // =========================================================================
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    /* Unified Top-Right Bar: Quality + Wall Color perfectly side-by-side! */
    #pp-top-right-bar {
      position: fixed; top: 16px; right: 16px; z-index: 62;
      display: flex; align-items: center; gap: 8px; flex-wrap: nowrap;
      transition: opacity .35s ease;
    }
    #pp-top-right-bar #wall-palette {
      position: static !important; top: auto !important; right: auto !important; left: auto !important; bottom: auto !important;
      margin: 0 !important; height: 34px !important; box-sizing: border-box !important;
      display: inline-flex !important; align-items: center !important;
      padding: 0 10px !important; border-radius: 999px !important;
      background: rgba(16, 12, 13, 0.74) !important; backdrop-filter: blur(12px) !important;
      border: 1px solid rgba(245, 211, 140, 0.30) !important;
    }
    #pp-quality-pill {
      height: 34px; box-sizing: border-box;
      display: inline-flex; align-items: center; gap: 2px; padding: 0 5px 0 9px; border-radius: 999px;
      background: rgba(16, 12, 13, 0.74); backdrop-filter: blur(12px);
      border: 1px solid rgba(245, 211, 140, 0.30); font-family: ${FONT}; font-size: 11.5px; color: #e8cfa0;
      white-space: nowrap;
    }
    #pp-quality-pill span { padding-right: 4px; opacity: 0.78; font-size: 11.5px; }
    #pp-quality-pill button {
      appearance: none; border: none; background: transparent; color: #d8c096;
      height: 24px; padding: 0 8px; border-radius: 999px; font-size: 11.5px; cursor: pointer;
      transition: all .16s;
    }
    #pp-quality-pill button.active {
      background: rgba(245, 211, 140, 0.25); color: #fff6e2; font-weight: 600;
      box-shadow: inset 0 0 0 1px rgba(245, 211, 140, 0.48);
    }

    /* Compact 4-Category Bottom Dock — NEVER overflows or hides buttons! */
    #control-dock {
      width: auto !important; max-width: calc(100vw - 24px) !important;
      padding: 6px 8px !important; gap: 6px !important;
      overflow: visible !important;
      transition: transform .34s cubic-bezier(.22,1,.36,1), opacity .28s ease !important;
    }
    body.pp-dock-collapsed #control-dock {
      transform: translateX(-50%) translateY(140%) !important;
      opacity: 0 !important;
      pointer-events: none !important;
    }
    .pp-cat-btn {
      appearance: none; border: 1px solid rgba(245, 211, 140, 0.20); background: rgba(255,255,255,0.05);
      color: #f6e7cb; padding: 7px 14px; border-radius: 999px; font-size: 13px; font-weight: 600;
      font-family: ${FONT}; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
      white-space: nowrap; transition: all .18s;
    }
    .pp-cat-btn[data-cat="custom"]{position:relative;border-color:#ffc66e}
    .pp-cat-btn[data-cat="custom"]::after,#pp-dock-restore::after{content:"送礼";position:absolute;top:-13px;right:-4px;border:1px solid #ffd58e;border-radius:12px 12px 12px 3px;padding:1px 6px;background:#bd202d;color:#fff8dc;box-shadow:0 2px 6px #24040177;font:bold 11px/15px sans-serif;pointer-events:none}
    #pp-act-gift .gift-flag{background:#fff0b6;color:#861d21;border-radius:6px;padding:3px 6px;font-size:12px}
    .share-alert{display:flex;align-items:center;gap:12px;margin:0 0 14px;padding:13px;background:linear-gradient(115deg,#801726,#a52b27);border:1px solid #d8a058;box-shadow:0 3px 8px #61211421;border-radius:12px;color:#fff8eb;font-size:13px;line-height:1.55}
    .share-alert>span{display:grid;place-items:center;flex:none;width:32px;height:32px;border-radius:50%;background:#ffe39c;color:#881829;font:bold 24px/1 Georgia}
    .share-alert strong{display:block;color:#ffe7ad;font-size:clamp(15px,4vw,18px);margin-bottom:4px}
    .send-note{font-size:14px;font-weight:700;color:#912223;margin:12px 0;line-height:1.5}
    @media(max-width:380px){.share-alert{padding:10px;gap:8px}.share-alert>span{width:24px;height:24px;font-size:19px}#pp-gift-modal .pp-card{padding:16px}}
    .pp-cat-btn:hover { background: rgba(245, 211, 140, 0.16); border-color: rgba(245, 211, 140, 0.48); }
    .pp-cat-btn.open {
      background: linear-gradient(135deg, rgba(164, 54, 24, 0.88), rgba(208, 128, 42, 0.85));
      border-color: rgba(255, 224, 152, 0.72); color: #fffaf0;
      box-shadow: 0 4px 16px rgba(210, 120, 40, 0.35);
    }
    .pp-cat-btn.collapse-only { padding: 7px 10px; opacity: 0.82; }

    /* Categorized Floating Sub-Panel (expands cleanly above dock on click!) */
    #pp-cat-popover {
      position: fixed; bottom: 76px; left: 50%; transform: translateX(-50%) translateY(10px);
      z-index: 72; max-width: min(760px, calc(100vw - 24px)); padding: 10px 14px; border-radius: 20px;
      background: rgba(18, 12, 13, 0.90); backdrop-filter: blur(18px);
      border: 1px solid rgba(245, 211, 140, 0.45); box-shadow: 0 18px 44px rgba(0,0,0,0.62);
      opacity: 0; pointer-events: none; transition: all .22s cubic-bezier(.22,1,.36,1);
      font-family: ${FONT};
    }
    #pp-cat-popover.open { opacity: 1; pointer-events: auto; transform: translateX(-50%) translateY(0); }
    .pp-cat-pane { display: none; align-items: center; gap: 8px; flex-wrap: wrap; justify-content: center; }
    .pp-cat-pane.active { display: flex; }
    .pp-cat-pane .dock-btn { margin: 0 !important; }
    .pp-cat-pane .flame-control { margin: 0 !important; }

    .pp-studio-item {
      appearance: none; border: 1px solid rgba(245, 211, 140, 0.28); background: rgba(255,255,255,0.07);
      color: #fff3da; padding: 7px 14px; border-radius: 999px; font-size: 12.5px; font-weight: 600;
      cursor: pointer; display: inline-flex; align-items: center; gap: 6px; transition: all .16s;
      font-family: ${FONT}; white-space: nowrap;
    }
    .pp-studio-item:hover { background: rgba(245, 211, 140, 0.22); border-color: #f5d38c; }
    .pp-studio-item.highlight {
      background: linear-gradient(135deg, rgba(164,34,34,0.90), rgba(206,102,42,0.90));
      border-color: rgba(255, 222, 152, 0.68); color: #fff8eb;
    }

    #pp-dock-restore {
      position: fixed; bottom: 18px; right: 18px; z-index: 66; display: none;
      align-items: center; gap: 6px; padding: 8px 14px; border-radius: 999px;
      background: rgba(16, 12, 13, 0.80); backdrop-filter: blur(14px);
      border: 1px solid rgba(245, 211, 140, 0.42); color: #ffebc4;
      font-family: ${FONT}; font-size: 12.5px; font-weight: 600; cursor: pointer;
      box-shadow: 0 8px 24px rgba(0,0,0,0.45);
    }
    #pp-dock-restore:hover { border-color: #f5d38c; background: rgba(34, 22, 18, 0.92); }
    body.pp-dock-collapsed #pp-dock-restore { display: flex; }

    /* Mobile Portrait Quick-View Switcher */
    #pp-mobile-views {
      position: fixed; bottom: 18px; left: 16px; z-index: 64;
      display: none; align-items: center; gap: 4px; padding: 5px 7px; border-radius: 999px;
      background: rgba(16, 12, 13, 0.78); backdrop-filter: blur(12px);
      border: 1px solid rgba(245, 211, 140, 0.34); font-family: ${FONT};
    }
    body.pp-is-mobile #pp-mobile-views { display: flex; }
    body.pp-is-mobile:not(.pp-dock-collapsed) #pp-mobile-views { bottom: 76px; left: 50%; transform: translateX(-50%); }
    #pp-mobile-views button {
      appearance: none; border: none; background: transparent; color: #e8cfa0;
      padding: 5px 9px; border-radius: 999px; font-size: 11.5px; font-weight: 600; cursor: pointer;
      white-space: nowrap;
    }
    #pp-mobile-views button.active {
      background: rgba(245, 211, 140, 0.24); color: #fff8ea;
      box-shadow: inset 0 0 0 1px rgba(245, 211, 140, 0.45);
    }

    #pp-music-pill {
      position: fixed; top: 16px; left: 50%; transform: translateX(-50%); z-index: 60;
      height: 34px; box-sizing: border-box;
      display: flex; align-items: center; gap: 7px; padding: 0 12px; border-radius: 999px;
      background: rgba(16, 12, 13, 0.74); backdrop-filter: blur(12px);
      border: 1px solid rgba(245, 211, 140, 0.30); color: #f5d38c; font-size: 12px; font-family: ${FONT};
    }
    #pp-music-pill button {
      appearance: none; border: none; background: rgba(245,211,140,0.18); color: #fff6e5;
      border-radius: 999px; padding: 3px 9px; font-size: 11.5px; cursor: pointer;
    }
    #pp-music-pill button:hover { background: rgba(245,211,140,0.34); }

    #pp-preview-banner {
      position: fixed; top: 16px; left: 16px; z-index: 210; display: none;
      align-items: center; gap: 8px; padding: 7px 14px; border-radius: 999px;
      background: rgba(145, 26, 26, 0.90); backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 224, 152, 0.65); color: #fff8eb; font-size: 12px; font-weight: 600;
      font-family: ${FONT}; cursor: pointer; box-shadow: 0 8px 24px rgba(0,0,0,0.48);
    }
    body.pp-preview-mode #pp-preview-banner { display: flex; }

    #pp-reread-pill {
      position: fixed; top: 60px; left: 16px; z-index: 62; display: none;
      align-items: center; gap: 6px; padding: 6px 13px; border-radius: 999px;
      background: rgba(18, 12, 13, 0.78); backdrop-filter: blur(12px);
      border: 1px solid rgba(245, 211, 140, 0.42); color: #ffebc4; font-size: 12px; font-weight: 600;
      font-family: ${FONT}; cursor: pointer;
    }
    body.pp-recipient-view #pp-reread-pill { display: flex; }
    body.pp-recipient-view .pp-edit-only,
    body.pp-recipient-view #pp-music-change { display: none !important; }

    /* ===================================================================== */
    /* DARK-VOID PINK-WHITE PARTICLE TREE INTRO -> SEAMLESS PARLOR REVEAL    */
    /* ===================================================================== */
    #pp-ptree-stage {
      position: fixed; inset: 0; z-index: 145; display: none; pointer-events: auto;
      overflow: hidden;
    }
    #pp-ptree-stage.show { display: block; }
    #pp-ptree-stage.revealing { pointer-events: none; }
    #pp-ptree-bg {
      position: absolute; inset: 0; z-index: 1;
      background: radial-gradient(circle at 50% 60%, #160715 0%, #060209 55%, #010004 100%);
      opacity: 1; will-change: opacity;
    }
    #pp-ptree-canvas {
      position: absolute; inset: 0; width: 100%; height: 100%; z-index: 2; display: block;
    }
    #pp-ptree-poem {
      position: absolute; top: 50%; right: 6.5%; transform: translateY(-48%); z-index: 4;
      width: min(360px, 34vw); pointer-events: none;
      opacity: 0; transition: opacity 1.1s ease;
    }
    #pp-ptree-poem.visible { opacity: 1; }
    .pp-pt-title {
      font-family: "Brush Script MT", "Snell Roundhand", "Georgia", serif;
      font-style: italic; font-size: clamp(32px, 3.8vw, 54px); font-weight: 400;
      color: #fff6fa; letter-spacing: 1px; margin: 0 0 18px;
      text-shadow: 0 0 22px rgba(255, 165, 210, 0.78), 0 0 46px rgba(255, 120, 185, 0.42);
    }
    .pp-pt-to {
      font-family: ${SERIF}; font-size: clamp(16px, 1.55vw, 22px); color: #ffe6f1;
      letter-spacing: 2px; margin-bottom: 14px;
      text-shadow: 0 0 14px rgba(255, 160, 205, 0.55);
    }
    .pp-pt-lines {
      font-family: ${SERIF}; font-size: clamp(14px, 1.25vw, 17.5px); line-height: 2.05;
      color: rgba(255, 240, 248, 0.92); white-space: pre-wrap; letter-spacing: 1.2px;
      text-shadow: 0 0 12px rgba(255, 150, 200, 0.38);
    }
    #pp-ptree-ctrl {
      position: fixed; top: 18px; right: 18px; z-index: 160; display: none;
      align-items: center; gap: 8px; font-family: ${FONT};
    }
    body.pp-cinema #pp-ptree-ctrl { display: flex; }
    #pp-ptree-ctrl button {
      appearance: none; padding: 7px 14px; border-radius: 999px; cursor: pointer;
      background: rgba(18, 10, 16, 0.64); backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 198, 224, 0.42); color: #ffeef6; font-size: 12px; font-weight: 600;
      transition: all .18s;
    }
    #pp-ptree-ctrl button:hover { background: rgba(255, 175, 212, 0.24); border-color: #ffcde5; }

    body.pp-cinema #control-dock,
    body.pp-cinema #pp-dock-restore,
    body.pp-cinema #pp-cat-popover,
    body.pp-cinema #pp-mobile-views,
    body.pp-cinema #pp-music-pill,
    body.pp-cinema #pp-top-right-bar,
    body.pp-cinema #pp-photo-bar,
    body.pp-cinema #pp-fp-bar,
    body.pp-cinema #pp-reread-pill,
    body.pp-cinema #wallpaper-clock { opacity: 0 !important; pointer-events: none !important; transition: opacity .45s; }

    @media (max-width: 820px) {
      #pp-ptree-poem {
        top: auto; bottom: 8%; right: 50%; transform: translateX(50%);
        width: 86vw; text-align: center;
      }
      .pp-pt-title { margin-bottom: 8px; }
      .pp-pt-to { margin-bottom: 6px; }
      .pp-pt-lines { line-height: 1.75; }
    }

    /* Focus Action Bars */
    #pp-photo-bar, #pp-fp-bar {
      position: fixed; bottom: 82px; left: 50%; transform: translateX(-50%); z-index: 75;
      display: none; align-items: center; gap: 7px; padding: 7px 13px; border-radius: 999px;
      background: rgba(18, 13, 14, 0.88); backdrop-filter: blur(14px);
      border: 1px solid rgba(245, 211, 140, 0.55); box-shadow: 0 12px 32px rgba(0,0,0,0.52);
      font-family: ${FONT}; color: #ffebc4; font-size: 12px; max-width: calc(100vw - 24px); flex-wrap: wrap; justify-content: center;
    }
    #pp-photo-bar.show, #pp-fp-bar.show { display: flex; }
    #pp-photo-bar button, #pp-fp-bar button {
      appearance: none; border: 1px solid rgba(245, 211, 140, 0.35); background: rgba(255,255,255,0.08);
      color: #fff5e0; padding: 5px 11px; border-radius: 999px; font-size: 12px; cursor: pointer; font-weight: 600;
    }
    #pp-photo-bar button:hover, #pp-fp-bar button:hover {
      background: rgba(245, 211, 140, 0.24); border-color: #f5d38c;
    }

    /* Parchment Modals */
    .pp-modal-bg {
      position: fixed; inset: 0; z-index: 110; background: rgba(6, 5, 8, 0.58); backdrop-filter: blur(8px);
      display: none; align-items: center; justify-content: center; padding: 16px;
    }
    .pp-modal-bg.open { display: flex; }
    .pp-card {
      width: 100%; max-width: 460px; border-radius: 18px; padding: 22px 24px; max-height: 90vh; overflow-y: auto;
      background: linear-gradient(165deg, #fbf5e8 0%, #f0e3c8 100%); color: #36271d;
      border: 2px solid #c99d56; box-shadow: 0 24px 64px rgba(0,0,0,0.68), inset 0 0 0 5px rgba(196,152,82,0.16);
      font-family: ${FONT};
    }
    .pp-card h2 {
      margin: 0 0 12px; font-family: ${SERIF}; font-size: 18px; color: #7a1c1c;
      display: flex; align-items: center; justify-content: space-between;
      border-bottom: 1px solid rgba(138, 98, 48, 0.24); padding-bottom: 9px;
    }
    .pp-close { cursor: pointer; font-family: ${FONT}; font-size: 16px; color: #8c6c4a; padding: 2px 6px; }
    .pp-close:hover { color: #7a1c1c; }
    .pp-card label { display: block; font-size: 12px; font-weight: 600; color: #6e5238; margin: 9px 0 4px; }
    .pp-card input[type="text"], .pp-card textarea {
      width: 100%; padding: 9px 12px; border-radius: 9px; border: 1px solid rgba(140,102,58,0.35);
      background: rgba(255,252,245,0.9); color: #36271d; font-size: 13.5px; font-family: ${FONT}; outline: none;
      box-sizing: border-box; resize: vertical;
    }
    .pp-card input[type="text"]:focus, .pp-card textarea:focus { border-color: #9e2222; background: #fff; }
    .pp-check {
      display: flex !important; align-items: center; gap: 8px; margin-top: 10px !important;
      font-size: 12.5px !important; color: #4a3524 !important; cursor: pointer;
    }
    .pp-two { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .pp-pills { display: flex; gap: 8px; margin-top: 6px; }
    .pp-pill {
      flex: 1; padding: 7px 6px; border-radius: 9px; border: 1px solid rgba(138,98,48,0.34);
      background: rgba(255,255,255,0.58); color: #5b422d; font-size: 12.5px; cursor: pointer; text-align: center;
    }
    .pp-pill.active { border-color: #8f1d1d; background: #8f1d1d; color: #fff6e5; font-weight: 600; }
    .pp-row { display: flex; gap: 8px; margin-top: 15px; justify-content: flex-end; flex-wrap: wrap; }
    .pp-btn {
      appearance: none; border: 1px solid rgba(138,98,48,0.35); background: rgba(255,255,255,0.72);
      color: #5a402a; padding: 8px 15px; border-radius: 999px; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .pp-btn.preview { background: rgba(45, 78, 56, 0.92); color: #fff8eb; border-color: #c9a462; }
    .pp-btn.seal { background: linear-gradient(135deg, #9c1f20, #c95826); color: #fff8eb; border-color: #d99b4e; }
    .pp-btn:hover { filter: brightness(1.06); }
    .pp-hint { font-size: 11.5px; color: #7a5f45; line-height: 1.55; margin: 8px 0 0; }

    /* ===================================================================== */
    /* FIRST-SCREEN RECIPIENT CHRISTMAS ENVELOPE & LETTER OVERLAY            */
    /* ===================================================================== */
    #pp-letter-overlay {
      position: fixed; inset: 0; z-index: 190;
      display: none; align-items: center; justify-content: center; padding: 20px;
      background: radial-gradient(circle at 50% 42%, rgba(28, 16, 12, 0.42), rgba(7, 5, 8, 0.78));
      backdrop-filter: blur(11px); -webkit-backdrop-filter: blur(11px);
      opacity: 0; transition: opacity .55s ease;
    }
    #pp-letter-overlay.show { display: flex; opacity: 1; }
    #pp-letter-overlay.fading { opacity: 0; pointer-events: none; }

    .pp-env-wrap {
      width: min(430px, 92vw); aspect-ratio: 1.50; position: relative;
      border-radius: 14px; cursor: pointer;
      background:
        radial-gradient(circle at 50% 0%, rgba(255, 224, 160, 0.14), transparent 62%),
        repeating-linear-gradient(45deg, rgba(255,255,255,0.018) 0 2px, transparent 2px 6px),
        linear-gradient(160deg, #861820 0%, #590d14 58%, #3c070c 100%);
      border: 1.5px solid rgba(242, 206, 134, 0.78);
      box-shadow: 0 34px 90px rgba(0,0,0,0.80), 0 0 48px rgba(196, 68, 36, 0.28);
      overflow: hidden; transition: transform .38s cubic-bezier(.22,1,.36,1), opacity .35s ease;
    }
    .pp-env-wrap::before {
      content: ''; position: absolute; inset: 9px; border-radius: 8px; z-index: 2; pointer-events: none;
      border: 1px dashed rgba(245, 212, 146, 0.36);
    }
    .pp-env-wrap::after {
      content: ''; position: absolute; inset: 0; z-index: 1; pointer-events: none;
      background:
        linear-gradient(to top right, rgba(0,0,0,0.24) 0%, transparent 45%, transparent 55%, rgba(0,0,0,0.16) 100%),
        linear-gradient(to top left, rgba(0,0,0,0.24) 0%, transparent 45%, transparent 55%, rgba(0,0,0,0.16) 100%);
    }
    .pp-env-wrap:hover { transform: translateY(-4px) scale(1.015); }

    /* Festive Forest-Green & Gold Satin Ribbon across the envelope belly */
    .pp-env-ribbon {
      position: absolute; left: 0; right: 0; top: 56%; height: 22px; transform: translateY(-50%); z-index: 2;
      background: linear-gradient(180deg, #1b4d32 0%, #123823 52%, #0c2617 100%);
      border-top: 1.5px solid rgba(244, 208, 132, 0.75);
      border-bottom: 1.5px solid rgba(244, 208, 132, 0.75);
      box-shadow: 0 4px 12px rgba(0,0,0,0.42);
      pointer-events: none;
    }

    .pp-env-flap {
      position: absolute; top: 0; left: 0; right: 0; height: 57%; z-index: 3;
      background:
        radial-gradient(circle at 50% 25%, rgba(255, 218, 140, 0.10), transparent 65%),
        linear-gradient(180deg, #9d2028 0%, #701219 78%, #540b11 100%);
      clip-path: polygon(0 0, 100% 0, 50% 100%);
      filter: drop-shadow(0 9px 16px rgba(0,0,0,0.52));
      transform-origin: top center; transition: transform .55s ease;
    }
    .pp-env-wrap.opening .pp-env-flap { transform: rotateX(160deg); }
    .pp-env-wrap.opening { opacity: 0; transform: scale(1.06); }

    /* Vintage Christmas Postage Stamp + North Pole Postmark (top-right) */
    .pp-env-stamp {
      position: absolute; top: 18px; right: 20px; z-index: 4; width: 46px; height: 54px;
      background: linear-gradient(160deg, #fbf4e3 0%, #eadbbf 100%);
      border: 2px dotted #6c181e; border-radius: 3px;
      box-shadow: 0 3px 8px rgba(0,0,0,0.38);
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px;
      transform: rotate(3deg); pointer-events: none;
    }
    .pp-env-stamp svg { width: 22px; height: 22px; }
    .pp-env-stamp span { font-family: ${MONO}; font-size: 7.5px; font-weight: 700; color: #7c1c20; letter-spacing: 0.4px; }
    .pp-env-postmark {
      position: absolute; top: 30px; right: 56px; z-index: 4; width: 42px; height: 42px;
      border-radius: 50%; border: 1px dashed rgba(248, 224, 174, 0.42);
      display: flex; align-items: center; justify-content: center; text-align: center;
      font-family: ${MONO}; font-size: 6.5px; line-height: 1.2; color: rgba(248, 224, 174, 0.56);
      transform: rotate(-14deg); pointer-events: none;
    }

    /* Corner embossed gold snowflakes */
    .pp-env-flake {
      position: absolute; bottom: 18px; width: 34px; height: 34px; z-index: 3; opacity: 0.42; pointer-events: none;
    }
    .pp-env-flake.left { left: 18px; }
    .pp-env-flake.right { right: 18px; transform: scaleX(-1); }

    .pp-env-header {
      position: absolute; top: 12%; left: 0; right: 0; z-index: 4;
      display: flex; flex-direction: column; align-items: center; gap: 4px; pointer-events: none;
    }
    .pp-env-kicker {
      font-family: ${MONO}; font-size: 9.5px; letter-spacing: 2.8px; color: rgba(252, 222, 156, 0.82);
      text-transform: uppercase;
    }
    .pp-env-to {
      font-family: ${SERIF}; color: #fff3d6; font-size: 17px; font-weight: 600; letter-spacing: 2px;
      text-shadow: 0 2px 10px rgba(0,0,0,0.58); max-width: 64%; text-align: center;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }

    /* Pine & Holly Sprig tucked behind the Golden Christmas-Tree Wax Seal! */
    .pp-env-holly {
      position: absolute; top: 56%; left: 50%; transform: translate(-50%, -50%);
      width: 172px; height: 86px; z-index: 4; pointer-events: none;
      filter: drop-shadow(0 5px 10px rgba(0,0,0,0.52));
    }
    .pp-wax-seal {
      position: absolute; top: 56%; left: 50%; transform: translate(-50%, -50%); z-index: 6;
      width: 68px; height: 68px;
      border-radius: 52% 48% 51% 49% / 49% 52% 48% 51%;
      background:
        radial-gradient(circle at 34% 28%, #fae099 0%, #d89e3c 44%, #9c6417 78%, #6c3f0a 100%);
      box-shadow:
        0 8px 22px rgba(0,0,0,0.65),
        0 0 26px rgba(248, 204, 112, 0.48),
        inset 0 2px 4px rgba(255, 246, 214, 0.80),
        inset 0 -3px 6px rgba(72, 36, 4, 0.65);
      display: flex; align-items: center; justify-content: center;
      animation: ppSealPulse 2.6s ease-in-out infinite;
    }
    .pp-wax-seal::before {
      content: ''; position: absolute; inset: 7px; border-radius: 50%;
      border: 1.5px solid rgba(255, 238, 188, 0.66);
      box-shadow: inset 0 1px 3px rgba(82, 42, 6, 0.55);
    }
    .pp-wax-seal svg {
      width: 30px; height: 30px; fill: #582508;
      filter: drop-shadow(0 1px 0 rgba(255, 240, 194, 0.62));
    }
    @keyframes ppSealPulse {
      0%, 100% { transform: translate(-50%, -50%) scale(1); box-shadow: 0 8px 22px rgba(0,0,0,0.65), 0 0 18px rgba(248, 204, 112, 0.40), inset 0 2px 4px rgba(255,246,214,0.8), inset 0 -3px 6px rgba(72,36,4,0.65); }
      50% { transform: translate(-50%, -50%) scale(1.045); box-shadow: 0 10px 26px rgba(0,0,0,0.7), 0 0 36px rgba(255, 222, 138, 0.78), inset 0 2px 4px rgba(255,246,214,0.88), inset 0 -3px 6px rgba(72,36,4,0.65); }
    }
    .pp-env-hint {
      position: absolute; bottom: 20px; left: 0; right: 0; text-align: center; z-index: 4;
      font-family: ${FONT}; font-size: 12px; color: rgba(254, 236, 198, 0.90); letter-spacing: 1.8px;
      text-shadow: 0 1px 6px rgba(0,0,0,0.55);
    }

    /* Drifting ambient snowflakes on the letter overlay */
    .pp-ov-snow {
      position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0;
    }
    .pp-ov-snow i {
      position: absolute; top: -12px; border-radius: 50%; background: rgba(255, 248, 230, 0.78);
      box-shadow: 0 0 8px rgba(255, 232, 180, 0.65);
      animation: ppSnowDrift linear infinite;
    }
    @keyframes ppSnowDrift {
      0%   { transform: translateY(-10vh) translateX(0); opacity: 0; }
      12%  { opacity: 0.85; }
      88%  { opacity: 0.75; }
      100% { transform: translateY(108vh) translateX(28px); opacity: 0; }
    }

    .pp-letter-paper {
      width: min(460px, 92vw); max-height: 82vh; overflow-y: auto;
      display: none; flex-direction: column; padding: 30px 28px 24px; border-radius: 16px;
      background: linear-gradient(170deg, #fcf6e9 0%, #f1e3c7 100%);
      color: #362519; border: 2px solid #c99d56;
      box-shadow: 0 30px 90px rgba(0,0,0,0.75), inset 0 0 0 7px rgba(196,152,82,0.18);
      animation: ppLetterRise .55s cubic-bezier(.22,1,.36,1);
    }
    .pp-letter-paper.show { display: flex; }
    @keyframes ppLetterRise {
      from { opacity: 0; transform: translateY(28px) scale(0.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .pp-letter-kicker {
      font-family: ${MONO}; font-size: 11px; letter-spacing: 2.5px; color: #9c2b23;
      text-transform: uppercase; text-align: center; margin-bottom: 6px;
    }
    .pp-letter-title {
      font-family: ${SERIF}; font-size: 22px; font-weight: 700; color: #6e1818;
      text-align: center; margin: 0 0 14px; padding-bottom: 12px;
      border-bottom: 1px solid rgba(154, 112, 56, 0.28);
    }
    .pp-letter-to {
      font-family: ${SERIF}; font-size: 15px; font-weight: 700; color: #543822; margin-bottom: 10px;
    }
    .pp-letter-body {
      font-family: ${FONT}; font-size: 14.5px; line-height: 1.9; color: #3d2c1f;
      white-space: pre-wrap; margin: 0 0 18px;
    }
    .pp-letter-from {
      font-family: ${SERIF}; font-size: 14.5px; font-weight: 700; color: #6e4a2b;
      text-align: right; margin-bottom: 22px;
    }
    .pp-enter-btn {
      align-self: center; appearance: none; border: 1.5px solid #e0b05e;
      background: linear-gradient(135deg, #981d1e 0%, #c65322 100%);
      color: #fff8eb; font-family: ${FONT}; font-size: 14px; font-weight: 700;
      padding: 11px 28px; border-radius: 999px; cursor: pointer; letter-spacing: 0.6px;
      box-shadow: 0 10px 26px rgba(138, 28, 24, 0.42);
      transition: transform .2s, filter .2s;
    }
    .pp-enter-btn:hover { transform: translateY(-2px); filter: brightness(1.07); }

    /* Visually hidden file inputs (NEVER display:none — fixes iOS Safari / Quark / WeChat ignoring clicks!) */
    .pp-hidden-input {
      position: fixed; left: -9999px; top: 0; width: 1px; height: 1px; opacity: 0.001; pointer-events: none;
    }
    .pp-cat-btn, .pp-studio-item, .pp-btn, #pp-fp-bar button, #pp-fp-bar label, #pp-photo-bar button, #pp-photo-bar label, .pp-upload-lbl, .noel-action {
      touch-action: manipulation; -webkit-tap-highlight-color: transparent; user-select: none;
    }
    #pp-fp-bar label, #pp-photo-bar label {
      appearance: none; border: 1px solid rgba(245, 211, 140, 0.35); background: rgba(255,255,255,0.08);
      color: #fff5e0; padding: 5px 11px; border-radius: 999px; font-size: 12px; cursor: pointer; font-weight: 600;
      display: inline-flex; align-items: center; justify-content: center; gap: 4px; box-sizing: border-box;
    }
    #pp-fp-bar label:hover, #pp-photo-bar label:hover {
      background: rgba(245, 211, 140, 0.24); border-color: #f5d38c;
    }
    #pp-music-pill label {
      border: none; background: rgba(245,211,140,0.18); color: #fff6e5;
      border-radius: 999px; padding: 3px 9px; font-size: 11.5px; cursor: pointer;
      display: inline-flex; align-items: center;
    }
    #pp-top-right-wrap {
      position: fixed; top: max(14px, env(safe-area-inset-top)); right: 14px; z-index: 64;
      display: flex; flex-direction: column; align-items: flex-end; gap: 8px;
      transition: opacity .35s ease;
    }
    #pp-top-right-wrap #pp-top-right-bar { position: static; }
    #pp-mobile-gear {
      display: none; appearance: none; height: 34px; padding: 0 12px; border-radius: 999px;
      background: rgba(16, 12, 13, 0.78); backdrop-filter: blur(12px);
      border: 1px solid rgba(245, 211, 140, 0.34); color: #f5d38c;
      font-family: ${FONT}; font-size: 12px; font-weight: 600; cursor: pointer;
      align-items: center; gap: 5px;
    }
    body.pp-cinema #pp-top-right-wrap, body.pp-recipient-view #pp-top-right-wrap { display: none !important; }

    /* Welcome Quick-Guide & WebView Warning Pill */
    .pp-warn-box {
      margin: 0 0 12px; padding: 9px 12px; border-radius: 10px; font-size: 12px; line-height: 1.55;
      background: rgba(196, 78, 28, 0.14); border: 1px solid rgba(196, 78, 28, 0.44); color: #7a2414;
    }
    .pp-guide-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin: 12px 0;
    }
    .pp-guide-btn, .pp-card label.pp-guide-btn {
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; margin: 0;
      padding: 13px 10px; border-radius: 13px; border: 1.5px solid rgba(154, 108, 48, 0.38);
      background: rgba(255, 252, 244, 0.85); color: #4a2e1a; font-family: ${FONT}; font-size: 13px; font-weight: 700;
      cursor: pointer; text-align: center; text-decoration: none; box-sizing: border-box;
    }
    .pp-card label.pp-btn, .pp-card label.noel-action { display: inline-flex; align-items: center; justify-content: center; margin: 0; }
    .pp-card label.pp-pm-batch { display: flex; margin: 0 0 12px; color: #fff8eb; font-size: 13.5px; }
    .pp-card label.pp-pm-thumb { display: flex; margin: 0; color: #fff8eb; font-size: 11px; }
    .pp-guide-btn small { font-size: 11px; font-weight: 500; color: #846244; }
    .pp-guide-btn.primary {
      grid-column: 1 / -1; flex-direction: row; gap: 8px;
      background: linear-gradient(135deg, #9c1f20, #c95826); color: #fff8eb; border-color: #d99b4e;
    }
    .pp-guide-btn.primary small { color: rgba(255,244,226,0.9); }

    /* Visual Photo Manager Modal (Mobile-First 1-Tap Replacement for Fireplace + 12 Tree Polaroids!) */
    .pp-pm-fp {
      display: flex; align-items: center; gap: 12px; padding: 10px; border-radius: 12px;
      background: rgba(255,252,244,0.78); border: 1px solid rgba(154,108,48,0.34); margin-bottom: 12px;
    }
    .pp-pm-fp-thumb {
      width: 68px; height: 68px; border-radius: 8px; object-fit: cover; flex-shrink: 0;
      background: linear-gradient(135deg, #7f2523, #d89a4a); border: 1.5px solid #c99d56;
      display: flex; align-items: center; justify-content: center; color: #fff6e5; font-size: 22px; overflow: hidden;
    }
    .pp-pm-fp-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .pp-pm-fp-info { flex: 1; min-width: 0; }
    .pp-pm-fp-info b { display: block; font-size: 13.5px; color: #5b2019; margin-bottom: 4px; }
    .pp-pm-fp-actions { display: flex; gap: 6px; flex-wrap: wrap; }
    .pp-pm-batch {
      display: flex; align-items: center; justify-content: center; gap: 6px; width: 100%; box-sizing: border-box;
      padding: 11px 14px; border-radius: 12px; margin-bottom: 12px; cursor: pointer;
      background: linear-gradient(135deg, #9c1f20, #c95826); color: #fff8eb;
      border: 1.5px solid #e0b05e; font-size: 13.5px; font-weight: 700; text-align: center;
    }
    .pp-pm-grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
    }
    .pp-pm-slot {
      background: rgba(255,252,246,0.92); border: 1px solid rgba(154,108,48,0.32); border-radius: 10px;
      padding: 5px; display: flex; flex-direction: column; gap: 4px; align-items: center; position: relative;
    }
    .pp-pm-thumb {
      width: 100%; aspect-ratio: 1; border-radius: 7px; overflow: hidden; position: relative; cursor: pointer;
      display: flex; align-items: center; justify-content: center; color: #fff8eb; font-size: 11px; font-weight: 600;
      text-align: center;
    }
    .pp-pm-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .pp-pm-badge {
      position: absolute; top: 3px; left: 3px; background: rgba(20,12,10,0.72); color: #ffe4a8;
      font-size: 10px; padding: 1px 5px; border-radius: 999px; font-weight: 700;
    }
    .pp-pm-cap-row {
      width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 2px;
    }
    .pp-pm-cap {
      font-size: 11px; color: #4d3523; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex: 1;
    }
    .pp-pm-editcap {
      appearance: none; border: none; background: rgba(154,108,48,0.16); color: #6e4522;
      border-radius: 6px; padding: 2px 5px; font-size: 10.5px; cursor: pointer; flex-shrink: 0;
    }

    /* Export Ready Modal (iOS Share Sheet + Fresh-Gesture Native Download Link!) */
    .pp-exp-actions { display: flex; flex-direction: column; gap: 10px; margin: 14px 0 8px; }
    .pp-exp-link {
      display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; box-sizing: border-box;
      padding: 12px 16px; border-radius: 999px; font-size: 14px; font-weight: 700; text-decoration: none;
      cursor: pointer; border: 1.5px solid #d99b4e; font-family: ${FONT};
      background: linear-gradient(135deg, #9c1f20, #c95826); color: #fff8eb;
      box-shadow: 0 8px 20px rgba(138, 28, 24, 0.28);
    }
    .pp-exp-link.secondary {
      background: rgba(45, 78, 56, 0.94); border-color: #c9a462; color: #fff8eb; box-shadow: none;
    }
    .pp-exp-link.ghost {
      background: rgba(255,255,255,0.78); border-color: rgba(138,98,48,0.40); color: #5a402a; box-shadow: none;
    }

    @media (max-width: 820px) {
      #wallpaper-clock { display: none !important; }
      #pp-music-pill {
        top: max(12px, env(safe-area-inset-top)); left: 12px; transform: none;
        padding: 0 10px; gap: 6px; max-width: calc(100vw - 116px);
      }
      #pp-music-pill #pp-music-name { max-width: 92px; overflow: hidden; text-overflow: ellipsis; }
      #pp-music-pill #pp-music-change { display: none; }
      #pp-reread-pill { top: calc(54px + env(safe-area-inset-top)); left: 12px; }
      #pp-preview-banner { top: calc(54px + env(safe-area-inset-top)); left: 12px; }

      #pp-top-right-wrap { top: max(12px, env(safe-area-inset-top)); right: 12px; }
      #pp-mobile-gear { display: inline-flex; }
      #pp-top-right-wrap #pp-top-right-bar {
        display: none; flex-direction: column; align-items: flex-end; gap: 8px;
        padding: 10px; border-radius: 16px;
        background: rgba(16, 11, 13, 0.92); backdrop-filter: blur(16px);
        border: 1px solid rgba(245, 211, 140, 0.40); box-shadow: 0 14px 36px rgba(0,0,0,0.62);
      }
      #pp-top-right-wrap.open #pp-top-right-bar { display: flex; }

      /* In edit mode on mobile, hide floating #pp-mobile-views so it NEVER collides with dock (views live in 🧭 视角 tab; recipient mode still shows #pp-mobile-views!) */
      body.pp-is-mobile:not(.pp-recipient-view) #pp-mobile-views { display: none !important; }

      #control-dock {
        width: calc(100vw - 18px) !important; max-width: 420px !important;
        bottom: max(14px, env(safe-area-inset-bottom)) !important;
        justify-content: space-between !important; padding: 5px 6px !important; gap: 4px !important;
      }
      .pp-cat-btn {
        flex: 1 1 auto; padding: 7px 3px; font-size: 11.5px; gap: 2px; justify-content: center;
      }
      .pp-cat-btn.collapse-only { flex: 0 0 30px; padding: 7px 0; }
      .pp-cat-btn[data-cat="custom"] {
        background: linear-gradient(135deg, rgba(164, 38, 28, 0.80), rgba(204, 114, 42, 0.80));
        color: #fff9ee;
      }

      #pp-cat-popover {
        width: calc(100vw - 20px); max-width: 410px; padding: 12px; box-sizing: border-box;
        bottom: calc(68px + env(safe-area-inset-bottom));
      }
      #pp-pane-custom.active { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      #pp-pane-custom .pp-studio-item { width: 100%; justify-content: center; padding: 10px 8px; font-size: 12.5px; border-radius: 12px; box-sizing: border-box; }
      #pp-pane-custom .pp-studio-item.highlight { grid-column: 1 / -1; }
      #pp-pane-views.active { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; }
      #pp-pane-views .pp-studio-item { width: 100%; justify-content: center; padding: 9px 4px; font-size: 12px; border-radius: 12px; box-sizing: border-box; }

      #pp-fp-bar, #pp-photo-bar {
        width: calc(100vw - 20px); max-width: 410px; box-sizing: border-box;
        bottom: calc(68px + env(safe-area-inset-bottom));
        border-radius: 16px; padding: 10px 10px; gap: 7px;
      }
      #pp-fp-bar span, #pp-photo-bar span { width: 100%; text-align: center; font-size: 12.5px; }
      #pp-fp-bar button, #pp-fp-bar label, #pp-photo-bar button, #pp-photo-bar label { padding: 7px 11px; font-size: 12px; }
    }
  `;
  document.head.appendChild(styleEl);

  // Inject floating categorized popover, top-right unified bar, modals & letter overlay
  const uiRoot = document.createElement('div');
  uiRoot.innerHTML = `
    <input type="file" id="pp-in-fp" class="pp-hidden-input" accept="image/*">
    <input type="file" id="pp-in-photos" class="pp-hidden-input" accept="image/*" multiple>
    <input type="file" id="pp-in-single-photo" class="pp-hidden-input" accept="image/*">
    <input type="file" id="pp-in-music" class="pp-hidden-input" accept="audio/*">

    <button id="pp-preview-banner">← 退出收件人预览 · 返回编辑</button>
    <button id="pp-reread-pill">💌 重读这封信</button>

    <div id="pp-top-right-wrap">
      <button id="pp-mobile-gear" title="画质与墙壁颜色">⚙ 画面</button>
      <div id="pp-top-right-bar">
        <div id="pp-quality-pill" title="切换画面清晰度与帧率档位">
          <span>画质</span>
          <button data-q="smooth">流畅</button>
          <button data-q="high" class="active">高清</button>
          <button data-q="ultra">超清</button>
        </div>
      </div>
    </div>

    <div id="pp-music-pill">
      <span id="pp-music-name">🎵 圣诞星</span>
      <button id="pp-music-toggle">▶ 播放</button>
      <label id="pp-music-change" class="pp-upload-lbl" for="pp-in-music">换歌</label>
    </div>

    <div id="pp-ptree-stage">
      <div id="pp-ptree-bg"></div>
      <canvas id="pp-ptree-canvas"></canvas>
      <div id="pp-ptree-poem">
        <div class="pp-pt-title" id="pp-pt-heading">Merry Christmas</div>
        <div class="pp-pt-to" id="pp-pt-to">TO: 亲爱的你</div>
        <div class="pp-pt-lines" id="pp-pt-lines"></div>
      </div>
    </div>
    <div id="pp-ptree-ctrl">
      <button id="pp-pt-edit" class="pp-edit-only">✎ 改右侧文字</button>
      <button id="pp-pt-replay">↻ 重播粒子生树</button>
      <button id="pp-pt-enter">✨ 缓现进入客厅 (ESC)</button>
    </div>

    <!-- Categorized Floating Popover (expands ONLY the selected group!) -->
    <div id="pp-cat-popover">
      <div class="pp-cat-pane" data-pane="views" id="pp-pane-views">
        <button class="pp-studio-item active" data-mv="home">🏠 温馨全景</button>
        <button class="pp-studio-item" data-mv="pp-fp">🔥 壁炉合照</button>
        <button class="pp-studio-item" data-mv="pp-tree">🎄 圣诞树</button>
        <button class="pp-studio-item" data-mv="pp-sign">🪧 大立牌</button>
        <button class="pp-studio-item" data-mv="pp-window">🪟 拱窗烟花</button>
      </div>
      <div class="pp-cat-pane" data-pane="atmos" id="pp-pane-atmos"></div>
      <div class="pp-cat-pane" data-pane="sound" id="pp-pane-sound">
        <button class="pp-studio-item" id="pp-snd-bgm">🎵 圣诞星：播放/暂停</button>
        <label class="pp-studio-item pp-edit-only pp-upload-lbl" id="pp-snd-upload" for="pp-in-music">🎧 换我自己的歌</label>
      </div>
      <div class="pp-cat-pane" data-pane="custom" id="pp-pane-custom">
        <button class="pp-studio-item" id="pp-act-photos">📷 换壁炉/挂树照片</button>
        <button class="pp-studio-item" id="pp-act-fp">🖼️ 壁炉相框特写</button>
        <button class="pp-studio-item" id="pp-act-sign">🪧 改大立牌</button>
        <button class="pp-studio-item" id="pp-act-ptxt">✨ 粒子树文字</button>
        <button class="pp-studio-item highlight" id="pp-act-gift">🎁 写信与打包送人 <span class="gift-flag">分享必读</span></button>
      </div>
      <div class="pp-cat-pane" data-pane="view" id="pp-pane-view">
        <button class="pp-studio-item highlight" id="pp-act-cinema">✨ 粒子生树开场</button>
      </div>
    </div>

    <button id="pp-dock-restore">🎄 菜单</button>

    <div id="pp-mobile-views" title="手机端快捷视角">
      <button data-mv="home" class="active">🏠 全景</button>
      <button data-mv="pp-fp">🔥 壁炉</button>
      <button data-mv="pp-tree">🎄 圣诞树</button>
      <button data-mv="pp-sign">🪧 立牌</button>
    </div>

    <div id="pp-fp-bar">
      <span id="pp-fp-title" style="color:#f5d38c;font-weight:700;">🖼️ 壁炉主画框</span>
      <label id="pp-btn-fp-upload" class="pp-edit-only pp-upload-lbl" for="pp-in-fp">📤 上传照片（自动适配比例）</label>
      <button id="pp-btn-fp-text" class="pp-edit-only">✎ 改画框文字</button>
      <button id="pp-btn-fp-reset" class="pp-edit-only">↺ 恢复模板照片</button>
      <button id="pp-btn-fp-close">✕ 退回全景</button>
    </div>

    <div id="pp-photo-bar">
      <span id="pp-photo-title" style="color:#f5d38c;font-weight:700;">树上照片 #1</span>
      <label id="pp-btn-replace-one" class="pp-edit-only pp-upload-lbl" for="pp-in-single-photo">🖼️ 换这张图</label>
      <button id="pp-btn-edit-cap" class="pp-edit-only">✎ 改寄语</button>
      <button id="pp-btn-open-pm" class="pp-edit-only">📷 全部12张</button>
      <button id="pp-btn-close-photo">✕ 退回全景</button>
    </div>

    <!-- First-Open Welcome / Photo Guide Popup (Edit Mode) -->
    <div class="pp-modal-bg" id="pp-welcome-modal" style="z-index:130;">
      <div class="pp-card">
        <h2>🎄 达文西圣诞平安夜 · 定制引导 <span class="pp-close" id="pp-wel-x">✕</span></h2>
        <div class="pp-warn-box" id="pp-wel-webview-warn" style="display:none;">
          ⚠️ 检测到当前在 <b>微信 / 夸克 / QQ / 抖音</b> 内置预览中打开，部分手机会拦截选图和下载。如点不动，请点右上角「···」选择<b>「用 Safari / 系统默认浏览器打开」</b>。
        </div>
        <p class="pp-hint" style="margin-top:0;font-size:13px;color:#4a3524;">
          模板已内置 11 张雪夜回忆照，直接点下面按钮就能换成你们的合照与祝福，改完打包成单文件发给 TA：
        </p>
        <div class="pp-guide-grid">
          <button class="pp-guide-btn primary" id="pp-wel-photos">📷 换壁炉大合照 &amp; 挂树12张照片</button>
          <button class="pp-guide-btn" id="pp-wel-sign">🪧 改大立牌文字<small>支持相识日/倒计时</small></button>
          <button class="pp-guide-btn" id="pp-wel-ptxt">✨ 改粒子树祝福<small>浪漫开场右侧字</small></button>
          <button class="pp-guide-btn" id="pp-wel-gift">🎁 写信与打包送人<small>含语音/烟花/苹果导出</small></button>
          <label class="pp-guide-btn pp-upload-lbl" for="pp-in-music" id="pp-wel-music">🎧 换专属背景歌<small>默认《圣诞星》</small></label>
        </div>
        <div class="pp-row" style="justify-content:space-between;align-items:center;">
          <span style="font-size:11.5px;color:#846244;">随时点底部 <b>「✨ 定制」</b> 都能回来改</span>
          <button class="pp-btn" id="pp-wel-close">先逛逛客厅 →</button>
        </div>
      </div>
    </div>

    <!-- Visual Photo Manager Modal (Zero Missed Taps on Mobile!) -->
    <div class="pp-modal-bg" id="pp-photos-modal" style="z-index:120;">
      <div class="pp-card" style="max-width:500px;">
        <h2>📷 照片替换工坊（壁炉+树上12张） <span class="pp-close" id="pp-pm-x">✕</span></h2>
        <div class="pp-pm-fp">
          <div class="pp-pm-fp-thumb" id="pp-pm-fp-thumb">🖼️</div>
          <div class="pp-pm-fp-info">
            <b>壁炉正上方 · 主合照画框</b>
            <div style="font-size:11.5px;color:#7a5f45;margin-bottom:6px;" id="pp-pm-fp-cap">自动适配横/竖屏比例</div>
            <div class="pp-pm-fp-actions">
              <label class="pp-btn seal pp-upload-lbl" for="pp-in-fp" style="padding:5px 12px;font-size:12px;">📤 换壁炉合照</label>
              <button class="pp-btn" id="pp-pm-fp-txt" style="padding:5px 10px;font-size:12px;">✎ 改画框字</button>
            </div>
          </div>
        </div>
        <label class="pp-pm-batch pp-upload-lbl" for="pp-in-photos">📤 一键多选照片，批量挂满圣诞树（最多12张）</label>
        <div style="font-size:11.5px;color:#7a5f45;margin:-6px 0 8px;text-align:center;">
          也可以直接点下方任意格子，单独替换某一张拍立得或点 ✎ 改寄语：
        </div>
        <div class="pp-pm-grid" id="pp-pm-grid"></div>
        <div class="pp-row">
          <button class="pp-btn" id="pp-pm-goto-tree">🎄 去树前看效果</button>
          <button class="pp-btn seal" id="pp-pm-done">完成 ✓</button>
        </div>
      </div>
    </div>

    <!-- Export Ready Modal (iOS Share Sheet + Fresh-Gesture Native Download!) -->
    <div class="pp-modal-bg" id="pp-export-ready-modal" style="z-index:225;">
      <div class="pp-card">
        <h2>🎁 专属圣诞礼物已打包完成！ <span class="pp-close" id="pp-exp-x">✕</span></h2>
        <div class="pp-warn-box" id="pp-exp-ios-tip" style="display:none;"></div>
        <p class="pp-hint" id="pp-exp-meta" style="margin-top:0;font-size:13px;color:#4a3524;"></p>
        <div class="pp-exp-actions">
          <button class="pp-exp-link" id="pp-exp-share" style="display:none;">📤 苹果分享 / 存到“文件” / 发给好友</button>
          <a class="pp-exp-link secondary" id="pp-exp-dl" download="达文西圣诞平安夜-专属礼物（浏览器打开）.html" href="#">⬇️ 点击保存 .html 文件到手机/电脑</a>
          <button class="pp-exp-link ghost" id="pp-exp-preview-tab">👁️ 在新标签页打开检查效果</button>
        </div>
        <p class="pp-hint">
          💡 <b>保存与发送提醒</b>：苹果手机请直接点上方按钮（如弹「是否下载」点<b>下载</b>，或点分享选<b>存储到“文件”</b>）。发给对方时记得提醒：<b>先下载文件，再用浏览器打开</b>。
        </p>
      </div>
    </div>

    <!-- Signboard Editor Modal -->
    <div class="pp-modal-bg" id="pp-sign-modal">
      <div class="pp-card">
        <h2>🪧 编辑圣诞树旁大立牌 <span class="pp-close" id="pp-sign-x">✕</span></h2>
        <label>顶部小标（店名 / 纪念日）</label>
        <input type="text" id="pp-s-top" maxlength="32">
        <div class="pp-two">
          <div><label>英文/主标题 第1行</label><input type="text" id="pp-s-en1" maxlength="16"></div>
          <div><label>英文/主标题 第2行</label><input type="text" id="pp-s-en2" maxlength="16"></div>
        </div>
        <label>中文祝福 第1行</label>
        <input type="text" id="pp-s-cn1" maxlength="16">
        <label>中文祝福 第2行</label>
        <input type="text" id="pp-s-cn2" maxlength="16">
        <label>底部专属落款（如：2026 · 仅送给 XXX）</label>
        <input type="text" id="pp-s-ded" maxlength="26">
        <label class="pp-check"><input type="checkbox" id="pp-s-cd"> 显示距离圣诞夜实时倒计时</label>
        <label>立牌风格</label>
        <div class="pp-pills" id="pp-style-pills">
          <div class="pp-pill" data-style="chalk">复古黑板</div>
          <div class="pp-pill" data-style="cream">羊皮画框</div>
          <div class="pp-pill" data-style="crimson">圣诞绒红</div>
        </div>
        <div class="pp-row">
          <button class="pp-btn" id="pp-sign-back">退回全景</button>
          <button class="pp-btn seal" id="pp-sign-save">保存生效 ✨</button>
        </div>
      </div>
    </div>

    <!-- Photo Caption Modal -->
    <div class="pp-modal-bg" id="pp-cap-modal">
      <div class="pp-card">
        <h2>✎ 拍立得手写寄语 <span class="pp-close" id="pp-cap-x">✕</span></h2>
        <label>照片底部手写文字（建议 10 字以内）</label>
        <input type="text" id="pp-in-cap" maxlength="18">
        <div class="pp-row">
          <button class="pp-btn" id="pp-cap-cancel">取消</button>
          <button class="pp-btn seal" id="pp-cap-save">写上去</button>
        </div>
      </div>
    </div>

    <!-- Fireplace Frame Inscription Modal -->
    <div class="pp-modal-bg" id="pp-fptxt-modal">
      <div class="pp-card">
        <h2>🖼️ 编辑壁炉画框文字 <span class="pp-close" id="pp-fptxt-x">✕</span></h2>
        <label>画框底部主文字（如：2026 · 我们的平安夜，留空即隐藏）</label>
        <input type="text" id="pp-in-fpcap" maxlength="24">
        <label>小号副标 / 日期（可选，如：MERRY CHRISTMAS · DEC 25）</label>
        <input type="text" id="pp-in-fpsub" maxlength="32">
        <div class="pp-row">
          <button class="pp-btn" id="pp-fptxt-cancel">取消</button>
          <button class="pp-btn seal" id="pp-fptxt-save">保存生效 ✨</button>
        </div>
      </div>
    </div>

    <!-- Particle Tree Right-Side Poem Editor Modal -->
    <div class="pp-modal-bg" id="pp-ptxt-modal" style="z-index:220;">
      <div class="pp-card">
        <h2>✨ 编辑粒子树右侧文字 <span class="pp-close" id="pp-ptxt-x">✕</span></h2>
        <label>英文 / 主标题（花体大字）</label>
        <input type="text" id="pp-in-pthead" maxlength="32">
        <label>称呼行（如：TO: 亲爱的你）</label>
        <input type="text" id="pp-in-ptto" maxlength="24">
        <label>右侧祝福语正文（支持多行换行，完整显示绝不截断）</label>
        <textarea id="pp-in-ptlines" rows="5" maxlength="300"></textarea>
        <div class="pp-row">
          <button class="pp-btn" id="pp-ptxt-cancel">取消</button>
          <button class="pp-btn seal" id="pp-ptxt-save">保存并生效 ✨</button>
        </div>
      </div>
    </div>

    <!-- Christmas Letter + Gift Preview & Export Modal -->
    <div class="pp-modal-bg" id="pp-gift-modal">
      <div class="pp-card">
        <h2>🎁 写一封信 · 打包送给 TA <span class="pp-close" id="pp-gift-x">✕</span></h2>
        <div class="share-alert" role="note"><span aria-hidden="true">!</span><div><strong>请提醒收件人用浏览器打开</strong><div>先下载文件，再用浏览器打开。<br>微信、QQ 直接预览可能黑屏。</div></div></div>
        <div class="pp-two">
          <div><label>收件人称呼</label><input type="text" id="pp-l-to" maxlength="18"></div>
          <div><label>你的署名</label><input type="text" id="pp-l-from" maxlength="18"></div>
        </div>
        <label>信件标题</label>
        <input type="text" id="pp-l-title" maxlength="26">
        <label>进门先看到的圣诞信正文（支持换行）</label>
        <textarea id="pp-l-body" rows="5" maxlength="500"></textarea>
        <label>导出网页标题</label>
        <input type="text" id="pp-gift-title" maxlength="32">
        <label class="pp-check"><input type="checkbox" id="pp-gift-particle-intro" checked> 拆信后先播放「暗夜粒子生长圣诞树 → 缓现客厅」浪漫开场</label>
        <label class="pp-check"><input type="checkbox" id="pp-gift-inc-music" checked> 礼物中包含当前背景音乐</label>
        <div class="send-note">⚠ 分享时记得说「下载后用浏览器打开」</div>
        <div class="pp-row">
          <button class="pp-btn preview" id="pp-gift-preview">👁️ 预览对方视角</button>
          <button class="pp-btn seal" id="pp-gift-go">🎁 导出单文件 HTML</button>
        </div>
      </div>
    </div>

    <!-- First-Screen Recipient Envelope & Letter Overlay -->
    <div id="pp-letter-overlay">
      <div class="pp-ov-snow" id="pp-ov-snow"></div>
      <div class="pp-env-wrap" id="pp-env-card" title="点击火漆印拆开这封圣诞信">
        <div class="pp-env-ribbon"></div>
        <div class="pp-env-flap"></div>

        <!-- Vintage North Pole Christmas Postage Stamp & Postmark -->
        <div class="pp-env-postmark">NORTH<br>POLE<br>12.25</div>
        <div class="pp-env-stamp">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <polygon points="16,3 18,9 14,9" fill="#d49b38"/>
            <polygon points="16,6 9,15 13,15 8,22 13,22 7,28 25,28 19,22 24,22 19,15 23,15" fill="#1e5635"/>
            <rect x="14.5" y="27.5" width="3" height="3" fill="#6b3e1d"/>
            <circle cx="14" cy="14" r="1.2" fill="#d9383a"/>
            <circle cx="18.5" cy="19" r="1.2" fill="#f2c45a"/>
            <circle cx="13" cy="24" r="1.2" fill="#d9383a"/>
            <circle cx="19" cy="25" r="1.2" fill="#f2c45a"/>
          </svg>
          <span>DEC 25</span>
        </div>

        <div class="pp-env-header">
          <div class="pp-env-kicker">❄ MERRY CHRISTMAS · 12.25 ❄</div>
          <div class="pp-env-to" id="pp-env-to-txt">To · 亲爱的你</div>
        </div>

        <!-- Pine Needles, Holly Leaves & Red Berries tucked behind the Wax Seal -->
        <svg class="pp-env-holly" viewBox="0 0 200 100" aria-hidden="true">
          <!-- Left pine sprig & holly leaves -->
          <g stroke="#2a7448" stroke-width="2.2" stroke-linecap="round" fill="none">
            <path d="M88,52 C62,48 40,36 18,30"/>
            <path d="M68,46 L52,32 M56,42 L38,38 M44,38 L30,24 M64,48 L48,58 M48,44 L28,50"/>
          </g>
          <path d="M90,50 C74,26 52,24 38,38 C46,42 44,48 36,52 C52,58 72,62 90,52 Z" fill="#1c5b34" stroke="#d8b062" stroke-width="0.9"/>
          <path d="M88,54 C70,60 54,74 44,82 C54,78 62,82 68,88 C78,76 86,66 92,56 Z" fill="#154728" stroke="#d8b062" stroke-width="0.8"/>
          <!-- Right pine sprig & holly leaves -->
          <g stroke="#2a7448" stroke-width="2.2" stroke-linecap="round" fill="none">
            <path d="M112,52 C138,48 160,36 182,30"/>
            <path d="M132,46 L148,32 M144,42 L162,38 M156,38 L170,24 M136,48 L152,58 M152,44 L172,50"/>
          </g>
          <path d="M110,50 C126,26 148,24 162,38 C154,42 156,48 164,52 C148,58 128,62 110,52 Z" fill="#1c5b34" stroke="#d8b062" stroke-width="0.9"/>
          <path d="M112,54 C130,60 146,74 156,82 C146,78 138,82 132,88 C122,76 114,66 108,56 Z" fill="#154728" stroke="#d8b062" stroke-width="0.8"/>
          <!-- Glossy crimson winter berries -->
          <circle cx="66" cy="54" r="5.2" fill="#d9262c" stroke="#ffb39b" stroke-width="0.7"/>
          <circle cx="64.5" cy="52.5" r="1.4" fill="#ffd8cc"/>
          <circle cx="74" cy="61" r="4.6" fill="#b91920" stroke="#ffb39b" stroke-width="0.6"/>
          <circle cx="134" cy="54" r="5.2" fill="#d9262c" stroke="#ffb39b" stroke-width="0.7"/>
          <circle cx="132.5" cy="52.5" r="1.4" fill="#ffd8cc"/>
          <circle cx="126" cy="61" r="4.6" fill="#b91920" stroke="#ffb39b" stroke-width="0.6"/>
        </svg>

        <!-- Embossed Antique Gold Christmas-Tree Wax Seal -->
        <div class="pp-wax-seal" aria-label="拆开圣诞火漆印">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M16 3 L17.4 7.2 L21.6 7.4 L18.2 9.8 L19.4 13.6 L16 11.4 L12.6 13.6 L13.8 9.8 L10.4 7.4 L14.6 7.2 Z" transform="scale(0.55) translate(13.1 1.5)"/>
            <path d="M16 8.5 L10 16 L13.5 16 L8.5 22 L13 22 L7.5 27.5 L24.5 27.5 L19 22 L23.5 22 L18.5 16 L22 16 Z"/>
            <rect x="14.5" y="27.2" width="3" height="2.8" rx="0.6"/>
          </svg>
        </div>

        <!-- Bottom-corner Embossed Gold Snowflakes -->
        <svg class="pp-env-flake left" viewBox="0 0 40 40" stroke="#f5d28a" stroke-width="1.4" stroke-linecap="round" fill="none">
          <path d="M20,4 L20,36 M4,20 L36,20 M8.7,8.7 L31.3,31.3 M31.3,8.7 L8.7,31.3"/>
          <path d="M16,8 L20,12 L24,8 M16,32 L20,28 L24,32 M8,16 L12,20 L8,24 M32,16 L28,20 L32,24"/>
        </svg>
        <svg class="pp-env-flake right" viewBox="0 0 40 40" stroke="#f5d28a" stroke-width="1.4" stroke-linecap="round" fill="none">
          <path d="M20,4 L20,36 M4,20 L36,20 M8.7,8.7 L31.3,31.3 M31.3,8.7 L8.7,31.3"/>
          <path d="M16,8 L20,12 L24,8 M16,32 L20,28 L24,32 M8,16 L12,20 L8,24 M32,16 L28,20 L32,24"/>
        </svg>

        <div class="pp-env-hint">轻触火漆印 · 拆开你的圣诞夜</div>
      </div>
      <div class="pp-letter-paper" id="pp-letter-paper">
        <div class="pp-letter-kicker">✦ MERRY CHRISTMAS LETTER ✦</div>
        <h3 class="pp-letter-title" id="pp-lp-title">写给你的圣诞夜</h3>
        <div class="pp-letter-to" id="pp-lp-to">亲爱的你：</div>
        <div class="pp-letter-body" id="pp-lp-body"></div>
        <div class="pp-letter-from" id="pp-lp-from">—— 陪你过冬的我</div>
        <button class="pp-enter-btn" id="pp-enter-parlour">✨ 推门进入我们的圣诞客厅</button>
      </div>
    </div>
  `;
  document.body.appendChild(uiRoot);

  // Populate gentle falling snowflakes over the Christmas letter overlay
  const ovSnow = document.getElementById('pp-ov-snow');
  if (ovSnow) {
    for (let i = 0; i < 28; i++) {
      const f = document.createElement('i');
      const sz = 2.5 + rand() * 4.5;
      f.style.width = f.style.height = `${sz.toFixed(1)}px`;
      f.style.left = `${(rand() * 100).toFixed(1)}%`;
      f.style.animationDuration = `${(6 + rand() * 8).toFixed(2)}s`;
      f.style.animationDelay = `${(-rand() * 10).toFixed(2)}s`;
      ovSnow.appendChild(f);
    }
  }

  // Move original #wall-palette directly into #pp-top-right-bar right next to #pp-quality-pill!
  const topRightWrap = document.getElementById('pp-top-right-wrap');
  const topRightBar = document.getElementById('pp-top-right-bar');
  const wallPalette = document.getElementById('wall-palette');
  if (topRightBar && wallPalette) {
    topRightBar.appendChild(wallPalette);
  }
  document.getElementById('pp-mobile-gear')?.addEventListener('click', (e) => {
    e.stopPropagation();
    topRightWrap?.classList.toggle('open');
  });

  // Reorganize ALL 12 original #control-dock buttons into the 4 categorized sub-panes (preserving 100% of event listeners!)
  const dock = document.getElementById('control-dock');
  const paneAtmos = document.getElementById('pp-pane-atmos');
  const paneSound = document.getElementById('pp-pane-sound');
  const paneView  = document.getElementById('pp-pane-view');
  if (dock && paneAtmos && paneSound && paneView) {
    const moveTo = (el, target) => { if (el && target) target.appendChild(el); };
    moveTo(document.getElementById('btn-tree-toggle'), paneAtmos);
    moveTo(document.getElementById('btn-tree-mode'), paneAtmos);
    moveTo(dock.querySelector('.flame-control'), paneAtmos);
    moveTo(document.getElementById('btn-starburst'), paneAtmos);
    moveTo(document.getElementById('btn-aurora'), paneAtmos);
    moveTo(document.getElementById('btn-sleigh'), paneAtmos);

    moveTo(document.getElementById('btn-audio'), paneSound);
    moveTo(document.getElementById('btn-music'), paneSound);

    moveTo(document.getElementById('btn-eggs'), paneView);
    moveTo(document.getElementById('btn-clock'), paneView);
    moveTo(document.getElementById('btn-snapshot'), paneView);
    moveTo(document.getElementById('btn-clean'), paneView);

    // Clear remaining dividers inside #control-dock and place compact category triggers + collapse button!
    dock.innerHTML = `
      <button class="pp-cat-btn" data-cat="views">🧭 视角</button>
      <button class="pp-cat-btn pp-edit-only" data-cat="custom">✨ 定制</button>
      <button class="pp-cat-btn" data-cat="atmos">🎄 氛围</button>
      <button class="pp-cat-btn" data-cat="sound">🎵 声音</button>
      <button class="pp-cat-btn" data-cat="view">🎬 展示</button>
      <button class="pp-cat-btn collapse-only" id="pp-btn-collapse" title="收起底栏">▾</button>
    `;
  }

  // Category Popover Open/Close + Collapsible Dock Logic
  const catPopover = document.getElementById('pp-cat-popover');
  let activeCat = null;
  function closeCatPopover() {
    activeCat = null;
    catPopover.classList.remove('open');
    document.querySelectorAll('.pp-cat-btn[data-cat]').forEach(b => b.classList.remove('open'));
    document.querySelectorAll('.pp-cat-pane').forEach(p => p.classList.remove('active'));
  }
  function openCatPopover(cat) {
    if (activeCat === cat) { closeCatPopover(); return; }
    if (isPortraitMobile()) {
      document.getElementById('pp-fp-bar')?.classList.remove('show');
      document.getElementById('pp-photo-bar')?.classList.remove('show');
    }
    topRightWrap?.classList.remove('open');
    activeCat = cat;
    document.querySelectorAll('.pp-cat-btn[data-cat]').forEach(b => b.classList.toggle('open', b.dataset.cat === cat));
    document.querySelectorAll('.pp-cat-pane').forEach(p => p.classList.toggle('active', p.dataset.pane === cat));
    catPopover.classList.add('open');
  }
  document.querySelectorAll('.pp-cat-btn[data-cat]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openCatPopover(btn.dataset.cat);
    });
  });

  const setDockCollapsed = (collapsed) => {
    document.body.classList.toggle('pp-dock-collapsed', !!collapsed);
    if (collapsed) closeCatPopover();
  };
  document.getElementById('pp-btn-collapse')?.addEventListener('click', (e) => { e.stopPropagation(); setDockCollapsed(true); });
  document.getElementById('pp-dock-restore')?.addEventListener('click', () => setDockCollapsed(false));

  window.addEventListener('pointerdown', (e) => {
    if (activeCat && !catPopover.contains(e.target) && !(dock && dock.contains(e.target))) {
      closeCatPopover();
    }
    if (topRightWrap && topRightWrap.classList.contains('open') && !topRightWrap.contains(e.target)) {
      topRightWrap.classList.remove('open');
    }
  });

  // In edit mode, keep the sleek dock VISIBLE on mobile so users always see "✨ 定制"!
  if (EXPORTED_GIFT_MODE) {
    setDockCollapsed(true);
  }

  // Quality switcher
  document.querySelectorAll('#pp-quality-pill button').forEach(btn => {
    btn.addEventListener('click', () => applyQuality(btn.dataset.q, false));
  });
  applyQuality(qualityMode, true);

  // =========================================================================
  // 3. MUSEUM-GRADE VICTORIAN BAROQUE FIREPLACE FRAME (Auto-Adapts Aspect!)
  // =========================================================================
  let fpCustomGroup = null;
  let fpTex = null;
  let fpHitMesh = null;
  let fpLoadedImg = null;
  const origFpChildren = fp && fp.group ? [...fp.group.children] : [];

  function computeFpDims(aspect) {
    // Fits stately inside the 2.65x2.83 chimney panel without touching mantle candles or cornice
    const a = Math.max(0.54, Math.min(2.15, aspect || (1.16 / 1.52)));
    const maxW = 1.76;
    const maxH = 1.46;
    let w, h;
    if (a >= maxW / maxH) {
      w = maxW;
      h = w / a;
    } else {
      h = maxH;
      w = h * a;
    }
    return { w, h, a };
  }

  function registerFpHit(mesh) {
    if (fpHitMesh) {
      const idx = Pt.interactables.indexOf(fpHitMesh);
      if (idx >= 0) Pt.interactables.splice(idx, 1);
    }
    fpHitMesh = mesh;
    mesh.userData.interact = {
      type: 'pp-fp',
      label: isRecipientView() ? '🖼️ 点击放大欣赏壁炉主画框' : '🖼️ 点击壁炉相框：特写查看 & 上传照片（自动适配比例）'
    };
    Pt.interactables.push(mesh);
  }

  if (fp && fp.painting) {
    registerFpHit(fp.painting);
  }

  function disposeGroup(g) {
    g.traverse((o) => {
      if (o.isMesh) {
        if (o.geometry) o.geometry.dispose();
        if (o.material && o.material !== fp.frameMat) {
          if (o.material.map && o.material.map !== fpTex) o.material.map.dispose();
          o.material.dispose();
        }
      }
    });
  }

  function applyFireplaceImage(img, dataUrl, saveNow = true) {
    if (!fp || !fp.group) return;
    fpLoadedImg = img;
    const iw = img.naturalWidth || img.width || 1160;
    const ih = img.naturalHeight || img.height || 1520;
    const aspect = iw / ih;
    const { w, h } = computeFpDims(aspect);

    // 1) Paint museum archival ivory linen passe-partout mat + crisp exact-aspect photo + editable gallery caption!
    const hasCap = !!(fpState.caption && fpState.caption.trim()) || !!(fpState.sub && fpState.sub.trim());
    const matSide = 0.058;
    const matTop  = 0.058;
    const matBot  = hasCap ? 0.165 : 0.058;
    const innerW = w + matSide * 2;
    const innerH = h + matTop + matBot;
    const totalAspect = innerW / innerH;
    const maxEdge = 1536;
    const cw = totalAspect >= 1 ? maxEdge : Math.max(384, Math.round(maxEdge * totalAspect));
    const ch = totalAspect >= 1 ? Math.max(384, Math.round(maxEdge / totalAspect)) : maxEdge;

    const cv = document.createElement('canvas');
    cv.width = cw;
    cv.height = ch;
    const g = cv.getContext('2d');
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';

    // Warm archival linen mat base
    const matGrad = g.createLinearGradient(0, 0, cw, ch);
    matGrad.addColorStop(0, '#f3ebd8');
    matGrad.addColorStop(0.5, '#ebe0c8');
    matGrad.addColorStop(1, '#dfd1b4');
    g.fillStyle = matGrad;
    g.fillRect(0, 0, cw, ch);

    // Subtle museum linen weave texture
    const rr = mulberry32(417);
    g.fillStyle = 'rgba(110, 86, 56, 0.035)';
    for (let i = 0; i < 4200; i++) {
      g.fillRect(rr() * cw, rr() * ch, 2, 1);
    }

    // Inner photo rectangle inside mat
    const padX = Math.round(cw * (matSide / innerW));
    const padY = Math.round(ch * (matTop / innerH));
    const padB = Math.round(ch * (matBot / innerH));
    const pw = cw - padX * 2;
    const ph = ch - padY - padB;

    // Outer recessed drop-shadow from gold frame onto mat
    g.strokeStyle = 'rgba(42, 24, 10, 0.28)';
    g.lineWidth = Math.max(6, Math.round(cw * 0.012));
    g.strokeRect(0, 0, cw, ch);

    // Fine 45-degree beveled gold-ink museum line around photo aperture
    const bevelPad = Math.max(3, Math.round(Math.min(padX, padY) * 0.14));
    g.fillStyle = '#d4c3a1';
    g.fillRect(padX - bevelPad, padY - bevelPad, pw + bevelPad * 2, ph + bevelPad * 2);
    g.strokeStyle = 'rgba(166, 126, 60, 0.55)';
    g.lineWidth = Math.max(1.5, cw * 0.0022);
    g.strokeRect(padX - bevelPad * 2.1, padY - bevelPad * 2.1, pw + bevelPad * 4.2, ph + bevelPad * 4.2);

    // Draw full-aspect user photo (ZERO distortion, ZERO cropping!)
    g.drawImage(img, padX, padY, pw, ph);

    // Subtle warm candlelight edge shading over photo so it looks physically framed in the room
    const vig = g.createRadialGradient(cw * 0.5, padY + ph * 0.48, Math.min(pw, ph) * 0.30, cw * 0.5, padY + ph * 0.5, Math.max(pw, ph) * 0.72);
    vig.addColorStop(0, 'rgba(255, 224, 175, 0.02)');
    vig.addColorStop(1, 'rgba(34, 16, 6, 0.14)');
    g.fillStyle = vig;
    g.fillRect(padX, padY, pw, ph);

    // Crisp inner shadow cast by bevel onto top/left edge of photo
    g.strokeStyle = 'rgba(36, 20, 8, 0.35)';
    g.lineWidth = Math.max(2, cw * 0.003);
    g.strokeRect(padX, padY, pw, ph);

    // Museum-style engraved inscription text on bottom linen mat (live-editable!)
    if (hasCap) {
      const capText = (fpState.caption || '').trim();
      const subText = (fpState.sub || '').trim();
      const footTop = padY + ph;
      const footMid = footTop + padB * 0.52;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      if (capText && subText) {
        const mainSz = Math.max(22, Math.round(padB * 0.34));
        const subSz  = Math.max(14, Math.round(padB * 0.17));
        g.fillStyle = '#3f2c1e';
        g.font = `600 ${mainSz}px ${SERIF}`;
        g.fillText(capText, cw * 0.5, footTop + padB * 0.38, pw * 0.96);
        g.fillStyle = '#8b6a3e';
        g.font = `600 ${subSz}px ${MONO}`;
        g.fillText(subText, cw * 0.5, footTop + padB * 0.72, pw * 0.96);
      } else {
        const singleText = capText || subText;
        const singleSz = Math.max(24, Math.round(padB * 0.38));
        g.fillStyle = '#3f2c1e';
        g.font = `600 ${singleSz}px ${SERIF}`;
        g.fillText(singleText, cw * 0.5, footMid, pw * 0.96);
      }
    }

    if (fpTex) fpTex.dispose();
    fpTex = new T.CanvasTexture(cv);
    fpTex.colorSpace = T.SRGBColorSpace;
    fpTex.anisotropy = maxAniso;
    fpTex.needsUpdate = true;

    // 2) Hide original static portrait & build authentic Victorian Baroque stepped gold frame!
    origFpChildren.forEach(c => { c.visible = false; });

    if (fpCustomGroup) {
      fp.group.remove(fpCustomGroup);
      disposeGroup(fpCustomGroup);
    }

    fpCustomGroup = new T.Group();
    fp.group.add(fpCustomGroup);

    const goldMat = fp.frameMat || new T.MeshStandardMaterial({ color: 0xd4a44c, roughness: 0.30, metalness: 0.86 });
    const bronzeMat = new T.MeshStandardMaterial({ color: 0x3b2614, roughness: 0.58, metalness: 0.45 });
    const coveMat   = new T.MeshStandardMaterial({ color: 0x7c5a27, roughness: 0.40, metalness: 0.78 });

    // Photo + archival linen mat plane (catches warm fireplace light AND stays vibrant & razor-sharp!)
    const photoMat = new T.MeshStandardMaterial({
      map: fpTex,
      emissiveMap: fpTex,
      emissive: new T.Color(0xffe7c4),
      emissiveIntensity: 0.36,
      roughness: 0.48,
      metalness: 0.03,
    });
    const photoMesh = new T.Mesh(new T.PlaneGeometry(innerW, innerH), photoMat);
    photoMesh.position.set(0, 0, 0.030);
    fpCustomGroup.add(photoMesh);

    // 4-step architectural Victorian molding (clean slender proportions, ZERO blocky cubes!)
    const outerW = innerW + 0.19;
    const outerH = innerH + 0.19;
    const F = 0.088;

    // Step A: Deep dark-bronze shadow casing behind frame
    const backBox = new T.Mesh(new T.BoxGeometry(outerW + 0.022, outerH + 0.022, 0.036), bronzeMat);
    backBox.position.set(0, 0, 0.010);
    backBox.castShadow = true;
    fpCustomGroup.add(backBox);

    // Step B: Main brushed-gold architectural frame rails (exact same thickness/depth language as original Dt)
    const addRails = (rw, rh, thick, depth, zPos, mat) => {
      const specs = [
        { s: [rw, thick, depth],           p: [0,  rh / 2 - thick / 2, zPos] },
        { s: [rw, thick, depth],           p: [0, -rh / 2 + thick / 2, zPos] },
        { s: [thick, rh - thick * 2, depth], p: [-rw / 2 + thick / 2, 0, zPos] },
        { s: [thick, rh - thick * 2, depth], p: [ rw / 2 - thick / 2, 0, zPos] },
      ];
      for (const sp of specs) {
        const m = new T.Mesh(new T.BoxGeometry(...sp.s), mat);
        m.position.set(...sp.p);
        m.castShadow = true;
        fpCustomGroup.add(m);
      }
    };

    // Outer sculpted gold rim
    addRails(outerW, outerH, F, 0.072, 0.042, goldMat);
    // Mid recessed burnished-bronze cove channel (gives real gallery shadow depth!)
    addRails(outerW - 0.076, outerH - 0.076, 0.028, 0.060, 0.052, coveMat);
    // Crisp inner gold sight-edge filet right around the archival linen mat
    addRails(innerW + 0.044, innerH + 0.044, 0.022, 0.056, 0.058, goldMat);

    // Step C: Authentic Victorian Pearl Beading + Sculpted Baroque Curved Floral Scroll Crest (merged 1 draw call via X0!)
    if (T.SphereGeometry && T.TubeGeometry && T.CatmullRomCurve3 && T.mergeAdd) {
      const geos = [];
      const sph = new T.SphereGeometry(1, 9, 6);
      const beadSpacing = 0.036;
      const pearlY = outerH / 2 - 0.046;
      const pearlX = outerW / 2 - 0.046;
      const nx = Math.max(4, Math.floor((outerW - 0.14) / (2 * beadSpacing)));
      const ny = Math.max(4, Math.floor((outerH - 0.14) / (2 * beadSpacing)));

      for (const sgn of [-1, 1]) {
        for (let i = -nx; i <= nx; i++) {
          geos.push(sph.clone().scale(0.011, 0.009, 0.0085).translate(i * beadSpacing, sgn * pearlY, 0.082));
        }
        for (let i = -ny; i <= ny; i++) {
          geos.push(sph.clone().scale(0.009, 0.011, 0.0085).translate(sgn * pearlX, i * beadSpacing, 0.082));
        }
        // Elegant Baroque curved scroll crest centered on top rail (identical sculptural DNA to original YP!)
        const crestScale = Math.min(1.15, Math.max(0.72, outerW / 1.40));
        const topBase = outerH / 2 + 0.048;
        const pts = [
          [0, 0.010], [0.073, 0.056], [0.140, 0.050], [0.187, 0.004],
          [0.236, -0.010], [0.283, 0.006], [0.277, 0.034], [0.246, 0.034]
        ].map(([px, py]) => new T.Vector3(px * sgn * crestScale, topBase + py * crestScale, 0.072));
        geos.push(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 24, 0.0115 * crestScale, 8, false));

        // Fanned golden acanthus petals radiating from top crest center
        for (let k = 0; k < 5; k++) {
          const ox = (0.036 + k * 0.033) * crestScale;
          geos.push(
            sph.clone()
              .scale(0.014 * crestScale, (0.058 - k * 0.0055) * crestScale, 0.011 * crestScale)
              .rotateZ(-sgn * (0.43 + k * 0.12))
              .translate(ox * sgn, topBase + Math.sin(k * 0.9) * 0.016 * crestScale, 0.076)
          );
        }
      }
      // Subtle center medallion pearl on top crest
      geos.push(sph.clone().scale(0.022, 0.026, 0.014).translate(0, outerH / 2 + 0.056, 0.080));
      sph.dispose();
      T.mergeAdd(fpCustomGroup, goldMat, geos);
    }

    registerFpHit(photoMesh);
    fpState.dataUrl = dataUrl;
    fpState.aspect = aspect;
    renderer.shadowMap.needsUpdate = true;

    const ratioTag = aspect > 1.15 ? '横版复古金画框' : aspect < 0.88 ? '竖版复古油画框' : '正方形博物馆画框';
    const titleEl = document.getElementById('pp-fp-title');
    if (titleEl) titleEl.textContent = `🖼️ 壁炉主画框 · ${ratioTag}`;
    if (saveNow) {
      persistAll();
      He(`🖼️ 壁炉相框已重塑为「${ratioTag}」，搭配卡纸与浮雕金边 ✨`, 3400);
    }
  }

  function resetFireplaceFrame() {
    if(gallery[10]){
      const img=new Image();
      img.onload=()=>applyFireplaceImage(img,gallery[10].dataUrl,true);
      img.src=gallery[10].dataUrl;return;
    }
    if (!fp || !fp.group) return;
    if (fpCustomGroup) {
      fp.group.remove(fpCustomGroup);
      disposeGroup(fpCustomGroup);
      fpCustomGroup = null;
    }
    if (fpTex) { fpTex.dispose(); fpTex = null; }
    origFpChildren.forEach(c => { c.visible = true; });
    if (fp.painting) registerFpHit(fp.painting);
    fpState.dataUrl = null;
    fpState.aspect = 1.16 / 1.52;
    renderer.shadowMap.needsUpdate = true;
    const titleEl = document.getElementById('pp-fp-title');
    if (titleEl) titleEl.textContent = '🖼️ 壁炉主画框 · 原版画作';
    persistAll();
    He('↺ 壁炉相框已恢复为原版圣诞画作');
  }

  if (fpState.dataUrl) {
    const img = new Image();
    img.onload = () => applyFireplaceImage(img, fpState.dataUrl, false);
    img.src = fpState.dataUrl;
  }

  // =========================================================================
  // 4. 12 HANGING UPLOADABLE POLAROID PHOTOS ON THE CHRISTMAS TREE
  // =========================================================================
  const treeGroup = Pt.treeGroup;
  const pfGeo    = new T.BoxGeometry(0.24, 0.295, 0.014);
  const clipGeo  = new T.BoxGeometry(0.028, 0.044, 0.026);
  const twineGeo = new T.CylinderGeometry(0.0026, 0.0026, 0.16, 6);
  const clipMat  = new T.MeshStandardMaterial({ color: 0xdfa94b, roughness: 0.25, metalness: 0.90 });

  function redrawPolaroid(pObj) {
    const g = pObj.ctx;
    const W = 768, H = 930;
    g.fillStyle = '#f8f1e2'; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(130, 102, 68, 0.26)'; g.lineWidth = 7; g.strokeRect(3, 3, W - 6, H - 6);

    const pad = 50, box = 668;
    if (pObj.img) {
      const iw = pObj.img.naturalWidth || pObj.img.width;
      const ih = pObj.img.naturalHeight || pObj.img.height;
      const sc = Math.max(box / iw, box / ih);
      const dw = iw * sc, dh = ih * sc;
      g.save();
      g.beginPath(); g.rect(pad, pad, box, box); g.clip();
      g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
      g.drawImage(pObj.img, pad + (box - dw) * 0.5, pad + (box - dh) * 0.5, dw, dh);
      g.fillStyle = 'rgba(255, 192, 112, 0.08)'; g.fillRect(pad, pad, box, box);
      g.restore();
    } else {
      const pal = DEFAULT_PHOTOS[pObj.index % DEFAULT_PHOTOS.length];
      const gr = g.createLinearGradient(pad, pad, pad + box, pad + box);
      gr.addColorStop(0, pal[0]); gr.addColorStop(1, pal[1]);
      g.fillStyle = gr; g.fillRect(pad, pad, box, box);
      g.fillStyle = 'rgba(255, 246, 224, 0.80)'; g.beginPath(); g.arc(384, 333, 84, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255, 255, 255, 0.28)'; g.beginPath(); g.arc(507, 228, 36, 0, Math.PI * 2); g.fill();
      if (!isRecipientView()) {
        g.fillStyle = 'rgba(255, 248, 232, 0.88)'; g.font = `600 38px ${FONT}`; g.textAlign = 'center';
        g.fillText('点此上传照片', 384, 650);
      }
    }
    g.fillStyle = '#433327'; g.font = `600 62px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(pObj.caption, 384, 822, 660);
    pObj.tex.needsUpdate = true;
  }

  const POLAROID_SLOTS = [
    { y: 1.05, r: 1.18, ang: 1.88 }, { y: 1.12, r: 1.16, ang: 1.35 }, { y: 1.20, r: 1.12, ang: 0.78 },
    { y: 1.52, r: 1.02, ang: 1.66 }, { y: 1.60, r: 0.99, ang: 1.06 }, { y: 1.88, r: 0.89, ang: 1.94 },
    { y: 1.98, r: 0.85, ang: 1.36 }, { y: 2.08, r: 0.82, ang: 0.76 }, { y: 2.38, r: 0.70, ang: 1.68 },
    { y: 2.50, r: 0.65, ang: 1.04 }, { y: 2.82, r: 0.52, ang: 1.44 }, { y: 3.12, r: 0.40, ang: 1.12 },
  ];

  for (let i = 0; i < POLAROID_SLOTS.length; i++) {
    const sl = POLAROID_SLOTS[i];
    const px = Math.cos(sl.ang) * sl.r;
    const pz = Math.sin(sl.ang) * sl.r;

    const grp = new T.Group();
    grp.position.set(px, sl.y, pz);
    grp.lookAt(Math.cos(sl.ang) * (sl.r + 3.0), sl.y, Math.sin(sl.ang) * (sl.r + 3.0));
    const baseRotZ = (rand() - 0.5) * 0.18;
    grp.rotation.z += baseRotZ;

    const cv = document.createElement('canvas'); cv.width = 768; cv.height = 930;
    const tx = new T.CanvasTexture(cv);
    tx.colorSpace = T.SRGBColorSpace;
    tx.anisotropy = maxAniso;
    const mat = new T.MeshBasicMaterial({ map: tx, color: 0xf7e6cb, side: T.DoubleSide });
    const card = new T.Mesh(pfGeo, mat);
    card.frustumCulled = false;
    grp.add(card);

    const clip = new T.Mesh(clipGeo, clipMat); clip.position.y = 0.155; grp.add(clip);
    const twine = new T.Mesh(twineGeo, clipMat); twine.position.set(0, 0.235, -0.025); twine.rotation.x = 0.30; grp.add(twine);
    treeGroup.add(grp);

    const initCap = (saved.captions && saved.captions[i]) ? saved.captions[i] : DEFAULT_PHOTOS[i][2];
    const pObj = {
      index: i, group: grp, mesh: card, canvas: cv, ctx: cv.getContext('2d'), tex: tx,
      img: null, dataUrl: null, caption: initCap, baseRotZ, phase: rand() * 6.28
    };
    redrawPolaroid(pObj);
    polaroids.push(pObj);

    card.userData.interact = { type: 'pp-photo', index: i, label: `🖼️ 点击看特写 · ${initCap} (#${i + 1})` };
    if(saved.photos && !saved.photos[i])grp.visible=false;
    else Pt.interactables.push(card);

    if (saved.photos && saved.photos[i]) {
      pObj.dataUrl=saved.photos[i];const img = new Image();
      img.onload = () => { pObj.img = img; pObj.dataUrl = saved.photos[i]; redrawPolaroid(pObj); };
      img.src = saved.photos[i];
    }
  }

  // =========================================================================
  // 5. VINTAGE MAHOGANY & BRASS A-FRAME SIGNBOARD
  // =========================================================================
  const signCanvas = document.createElement('canvas'); signCanvas.width = 1024; signCanvas.height = 1365;
  const signCtx = signCanvas.getContext('2d');
  const signTex = new T.CanvasTexture(signCanvas);
  signTex.colorSpace = T.SRGBColorSpace;
  signTex.anisotropy = maxAniso;

  function getChristmasCountdownText() {
    const now = new Date();
    let target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
    if (now > new Date(now.getFullYear(), 11, 26, 0, 0, 0)) {
      target = new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0);
    }
    const diff = target - now;
    if (diff <= 0) return '🎄 MERRY CHRISTMAS · 圣诞快乐！';
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    return `⏳ 距圣诞夜 · ${d} 天 ${String(h).padStart(2, '0')} 时 ${String(m).padStart(2, '0')} 分`;
  }

  function redrawSignboard() {
    const g = signCtx, r = mulberry32(909);
    const W = 1024, H = 1365;
    const st = signState.style;
    let bg0 = '#1a201d', bg1 = '#0f1312', border = 'rgba(242, 206, 128, 0.78)', accent = '#ffd074', main = '#fff8e8', sub = '#fff4de', muted = 'rgba(245, 211, 140, 0.82)';
    if (st === 'cream') {
      bg0 = '#f7efe0'; bg1 = '#e8dbc2'; border = 'rgba(135, 96, 52, 0.78)'; accent = '#a82222'; main = '#2d2118'; sub = '#3d2d22'; muted = 'rgba(110, 82, 54, 0.88)';
    } else if (st === 'crimson') {
      bg0 = '#701218'; bg1 = '#3b080c'; border = 'rgba(255, 222, 145, 0.84)'; accent = '#ffe082'; main = '#ffffff'; sub = '#fff3da'; muted = 'rgba(255, 228, 175, 0.90)';
    }
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, bg0); bg.addColorStop(1, bg1);
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 3600; i++) {
      g.fillStyle = st === 'cream' ? `rgba(110,80,50,${r() * 0.03})` : `rgba(255,255,255,${r() * 0.024})`;
      g.fillRect(r() * W, r() * H, 2, 2);
    }
    g.strokeStyle = border; g.lineWidth = 6; g.strokeRect(48, 48, W - 96, H - 96);
    g.strokeStyle = border; g.globalAlpha = 0.45; g.lineWidth = 2.5; g.strokeRect(68, 68, W - 136, H - 136); g.globalAlpha = 1;

    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillStyle = accent; g.font = `700 35px ${MONO}`; g.fillText(signState.top, W / 2, 168);
    g.strokeStyle = border; g.lineWidth = 2.5; g.beginPath(); g.moveTo(170, 240); g.lineTo(W - 170, 240); g.stroke();

    g.fillStyle = main;   g.font = `700 116px ${SERIF}`;        g.fillText(signState.en1, W / 2, 400, 840);
    g.fillStyle = accent; g.font = `italic 700 120px ${SERIF}`; g.fillText(signState.en2, W / 2, 538, 840);

    g.fillStyle = sub; g.font = `700 68px ${FONT}`;
    g.fillText(signState.cn1, W / 2, 742, 830);
    g.fillText(signState.cn2, W / 2, 840, 830);

    g.fillStyle = muted; g.font = `500 33px ${FONT}`;
    g.fillText(signState.dedication || '— 松影暖光 · 愿冬日温柔相逢 —', W / 2, 988, 830);

    g.strokeStyle = border; g.lineWidth = 3.5;
    g.beginPath(); g.roundRect(148, 1088, W - 296, 110, 55); g.stroke();
    g.fillStyle = accent; g.font = `700 35px ${FONT}`;
    const pillText = anniversary() || (signState.countdown
      ? getChristmasCountdownText()
      : (isRecipientView() ? '✦ 圣诞平安夜快乐 ✦' : '✎ 点击立牌 · 自定义文字'));
    g.fillText(pillText, W / 2, 1143, W - 340);
    signTex.needsUpdate = true;
  }
  redrawSignboard();
  setInterval(() => { if (signState.countdown || extras.date) redrawSignboard(); }, 60000);

  const signRoot = new T.Group();
  signRoot.position.set(-0.78, 0.0, 0.62);
  signRoot.rotation.y = 0.34;
  scene.add(signRoot);

  const matMahog = new T.MeshStandardMaterial({ color: 0x3b1e10, roughness: 0.44, metalness: 0.06 });
  const matBrass = new T.MeshStandardMaterial({ color: 0xd9a244, roughness: 0.24, metalness: 0.90 });

  const frameTilt = -0.10;
  const sFrame = new T.Mesh(new T.BoxGeometry(0.84, 1.14, 0.052), matMahog);
  sFrame.position.set(0, 0.57, 0); sFrame.rotation.x = frameTilt; sFrame.castShadow = true; sFrame.receiveShadow = true;
  signRoot.add(sFrame);

  for (const [bx, by] of [[-0.41, 1.12], [0.41, 1.12], [-0.41, 0.04], [0.41, 0.04]]) {
    const cap = new T.Mesh(new T.BoxGeometry(0.05, 0.05, 0.062), matBrass);
    cap.position.set(bx, by, (by - 0.57) * Math.sin(-frameTilt));
    cap.rotation.x = frameTilt;
    signRoot.add(cap);
  }

  const sLeg = new T.Mesh(new T.BoxGeometry(0.68, 1.12, 0.038), matMahog);
  sLeg.position.set(0, 0.55, -0.22); sLeg.rotation.x = 0.24; sLeg.castShadow = true;
  signRoot.add(sLeg);

  const signFaceMat = new T.MeshBasicMaterial({ map: signTex, color: 0xf6e6c8 });
  const sFace = new T.Mesh(new T.PlaneGeometry(0.74, 1.02), signFaceMat);
  sFace.position.set(0, 0.57, 0.029); sFace.rotation.x = frameTilt;
  signRoot.add(sFace);

  const signBulbs = [];
  const sBulbGeo = new T.BoxGeometry(0.022, 0.022, 0.022);
  for (let i = 0; i < 9; i++) {
    const u = i / 8;
    const fx = -0.35 + u * 0.70;
    const fy = 1.12 - Math.sin(u * Math.PI) * 0.035;
    const bMat = new T.MeshBasicMaterial({ color: new T.Color(2.4, 1.75, 0.75) });
    const b = new T.Mesh(sBulbGeo, bMat);
    b.position.set(fx, fy, 0.029 + (fy - 0.57) * Math.sin(-frameTilt) + 0.015);
    signRoot.add(b);
    signBulbs.push({ mat: bMat, phase: i * 0.7 });
  }

  const signInteract = { type: 'pp-sign', label: '🪧 点击大立牌查看/编辑祝福文字' };
  sFace.userData.interact = signInteract;
  sFrame.userData.interact = signInteract;
  Pt.interactables.push(sFace, sFrame);

  // =========================================================================
  // 6. MOBILE-PROOF AUDIO ENGINE (Track 1 = 《圣诞星》 + iOS/WeChat Blob Fix!)
  // =========================================================================
  const isTouchMobile = /iPhone|iPad|iPod|Android|MicroMessenger|Mobile/i.test(navigator.userAgent || '');
  let audioCtx = null, analyser = null, freqData = null;
  let customAudio = null, customSrc = null, customPlaying = false;
  let currentMusicUrl = (PRESET && PRESET.musicDataUrl) ? PRESET.musicDataUrl : PRESET ? '' : saved.audio ? URL.createObjectURL(saved.audio) : window.studioBundle?.music || './bgm_first.mp3';
  let currentMusicName = (PRESET && PRESET.musicName) ? PRESET.musicName : saved.audio?.name || '圣诞星';
  let userPausedMusic = false;
  let uploadedAudioFile = saved.audio || null;
  let activeBlobUrl = null;

  // Convert large Base64 data:audio/... URIs into native Blob URLs (fixes iOS Safari & WeChat silent failure!)
  function dataUrlToBlobUrl(dataUrl) {
    try {
      if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) return dataUrl;
      const comma = dataUrl.indexOf(',');
      if (comma < 0) return dataUrl;
      const header = dataUrl.slice(5, comma);
      const mime = header.split(';')[0] || 'audio/mpeg';
      const bin = atob(dataUrl.slice(comma + 1));
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      const blob = new Blob([arr], { type: mime });
      if (activeBlobUrl) { try { URL.revokeObjectURL(activeBlobUrl); } catch {} }
      activeBlobUrl = URL.createObjectURL(blob);
      return activeBlobUrl;
    } catch {
      return dataUrl;
    }
  }

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.80;
      freqData = new Uint8Array(analyser.frequencyBinCount);
      analyser.connect(audioCtx.destination);
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }

  function updateMusicUI() {
    const nameEl = document.getElementById('pp-music-name');
    const togEl  = document.getElementById('pp-music-toggle');
    const sndEl  = document.getElementById('pp-snd-bgm');
    if (nameEl) nameEl.textContent = `🎵 ${currentMusicName}`;
    if (togEl)  togEl.textContent = customPlaying ? '⏸ 暂停' : '▶ 播放';
    if (sndEl)  sndEl.textContent = customPlaying ? `⏸ 暂停《${currentMusicName}》` : `▶ 播放《${currentMusicName}》`;
  }

  function createAudioEl(srcUrl) {
    if (customAudio) {
      try { customAudio.pause(); customAudio.removeAttribute('src'); customAudio.load(); customAudio.remove(); } catch {}
      customAudio = null;
      customSrc = null;
    }
    const playUrl = dataUrlToBlobUrl(srcUrl);
    const el = document.createElement('audio');
    el.src = playUrl;
    el.loop = true;
    el.preload = 'auto';
    el.playsInline = true;
    el.setAttribute('playsinline', '');
    el.setAttribute('webkit-playsinline', '');
    el.style.display = 'none';
    // NEVER set crossOrigin on blob:/data: or mobile browsers (causes iOS Safari silent audio!)
    if (!isTouchMobile && !playUrl.startsWith('blob:') && !playUrl.startsWith('data:')) {
      el.crossOrigin = 'anonymous';
    }
    el.addEventListener('playing', () => {
      customPlaying = true;
      userPausedMusic = false;
      updateMusicUI();
    });
    el.addEventListener('pause', () => {
      customPlaying = false;
      updateMusicUI();
    });
    el.addEventListener('error', () => {
      // Graceful fallback if standalone HTML was exported without embedded MP3
      if (ge && !ge.musicEnabled && !userPausedMusic) {
        ge.setMusicEnabled(true);
        document.getElementById('btn-music')?.classList.add('active');
      }
    });
    document.body.appendChild(el);
    customAudio = el;
    return el;
  }

  function initTrack(srcUrl, displayName, autoPlay = true) {
    currentMusicUrl = srcUrl;
    currentMusicName = displayName;
    createAudioEl(srcUrl);
    updateMusicUI();
    if (autoPlay) startTrackPlayback(false);
  }

  function startTrackPlayback(showToast = false) {
    if(!currentMusicUrl) return; if (!customAudio) createAudioEl(currentMusicUrl);
    // Only pipe through Web Audio Analyser on desktop HTTP tracks (iOS Safari/WeChat silently mutes createMediaElementSource!)
    const canAttachAnalyser = !isTouchMobile && !EXPORTED_GIFT_MODE &&
      typeof customAudio.src === 'string' && !customAudio.src.startsWith('data:');
    if (canAttachAnalyser) {
      try {
        ensureAudio();
        if (audioCtx && !customSrc) {
          customSrc = audioCtx.createMediaElementSource(customAudio);
          customSrc.connect(analyser);
        }
      } catch {}
    }
    if (ge && ge.musicEnabled) {
      ge.setMusicEnabled(false);
      document.getElementById('btn-music')?.classList.remove('active');
    }
    customAudio.muted = false;
    customAudio.volume = voice && !voice.paused ? .16 : 1;
    const p = customAudio.play();
    if (p && p.then) {
      p.then(() => {
        customPlaying = true;
        userPausedMusic = false;
        updateMusicUI();
        if (showToast) He(`🎧 正在播放《${currentMusicName}》✨`, 2600);
      }).catch(() => {
        customPlaying = false;
        updateMusicUI();
        if (showToast) He('🔇 请再轻点一次顶部「▶ 播放」（iPhone 请确认侧边静音键未开启）', 3600);
      });
    } else {
      customPlaying = true;
      userPausedMusic = false;
      updateMusicUI();
    }
  }

  function pauseTrackPlayback() {
    if (customAudio) customAudio.pause();
    customPlaying = false;
    userPausedMusic = true;
    updateMusicUI();
  }

  function toggleCustomMusic() {
    if (customPlaying) pauseTrackPlayback();
    else startTrackPlayback(true);
  }

  function loadCustomMusic(file) {
    uploadedAudioFile = file;
    const cleanName = file.name.replace(/\.[^.]+$/, '').slice(0, 18);
    initTrack(URL.createObjectURL(file), cleanName, true); persistAll();
    He(`🎧 已切换为《${cleanName}》！`, 3000);
  }

  document.getElementById('btn-music')?.addEventListener('click', () => {
    setTimeout(() => {
      if (ge && ge.musicEnabled && customPlaying) pauseTrackPlayback();
    }, 60);
  });

  if(currentMusicUrl) initTrack(currentMusicUrl, currentMusicName, false);

  // Mobile-safe unlock on BOTH touchend and click (iOS Safari ignores pointerdown for audio unlock!)
  const unlockFirstMusic = () => {
    if (!isRecipientView() && !customPlaying && !userPausedMusic && !(ge && ge.musicEnabled)) {
      startTrackPlayback(false);
    }
    if (customPlaying) {
      window.removeEventListener('touchend', unlockFirstMusic);
      window.removeEventListener('click', unlockFirstMusic);
    }
  };
  window.addEventListener('touchend', unlockFirstMusic, { passive: true });
  window.addEventListener('click', unlockFirstMusic, { passive: true });
  // WeChat in-app browser instant audio ready hook
  document.addEventListener('WeixinJSBridgeReady', () => {
    if (!userPausedMusic && !customPlaying) startTrackPlayback(false);
  }, false);

  // =========================================================================
  // 7. RECIPIENT FIRST-SCREEN ENVELOPE & LETTER + LIVE PREVIEW MODE!
  // =========================================================================
  const letterOverlay = document.getElementById('pp-letter-overlay');
  const envCard       = document.getElementById('pp-env-card');
  const letterPaper   = document.getElementById('pp-letter-paper');

  function syncLetterDom() {
    syncVoice(); const to = letterState.to.trim() || '亲爱的你';
    const from = letterState.from.trim() || '陪你过冬的我';
    document.getElementById('pp-env-to-txt').textContent = `To · ${to}`;
    document.getElementById('pp-lp-title').textContent = letterState.title.trim() || '写给你的圣诞夜';
    document.getElementById('pp-lp-to').textContent = `${to}：`;
    document.getElementById('pp-lp-body').textContent = letterState.body || '';
    document.getElementById('pp-lp-from').textContent = `—— ${from}`;
  }

  function showLetterExperience(startAtEnvelope = true) {
    syncLetterDom();
    letterOverlay.classList.remove('fading');
    letterOverlay.classList.add('show');
    if (startAtEnvelope) {
      envCard.style.display = 'flex';
      envCard.classList.remove('opening');
      letterPaper.classList.remove('show');
    } else {
      envCard.style.display = 'none';
      letterPaper.classList.add('show');
    }
  }

  function hideLetterOverlay() {
    letterOverlay.classList.add('fading');
    setTimeout(() => {
      letterOverlay.classList.remove('show', 'fading');
    }, 520);
  }

  envCard.addEventListener('click', () => {
    if (envCard.classList.contains('opening')) return;
    envCard.classList.add('opening'); playVoice();
    ge && ge.playBellJingle && ge.playBellJingle();
    // Clicking the wax seal cleanly unlocks audio & starts 《圣诞星》!
    startTrackPlayback(false);
    setTimeout(() => {
      envCard.style.display = 'none';
      letterPaper.classList.add('show');
    }, 440);
  });

  document.getElementById('pp-enter-parlour').addEventListener('click', () => {
    // Synchronously ensure music is playing inside the click gesture (required by iOS Safari!)
    if (!customPlaying && !userPausedMusic) startTrackPlayback(false);
    hideLetterOverlay();
    if (letterState.playParticleIntro !== false) {
      setTimeout(() => startParticleShow(), 180);
    } else {
      Pt.spawnMagicBurst && Pt.spawnMagicBurst(new T.Vector3(0.1, 2.2, -0.5), 42, 0xffd584, 1.8);
      He(`🎄 ${letterState.title || '圣诞快乐'} · 点击壁炉相框、树上照片或大立牌互动 ✨`, 4200);
    }
  });

  function enterRecipientPreview() {
    previewRecipientMode = true;
    document.body.classList.add('pp-recipient-view', 'pp-preview-mode');
    closeCatPopover();
    setDockCollapsed(true);
    updatePhotoBar(null);
    updateFpBar(false);
    Ai(null);
    redrawSignboard();
    polaroids.forEach(redrawPolaroid);
    showLetterExperience(true);
  }

  function exitRecipientPreview() {
    stopVoice(); previewRecipientMode = false;
    if (ptShow && cinemaActive) ptShow.stop();
    document.body.classList.remove('pp-recipient-view', 'pp-preview-mode');
    hideLetterOverlay();
    if (!isPortraitMobile()) setDockCollapsed(false);
    redrawSignboard();
    polaroids.forEach(redrawPolaroid);
    He('已退出收件人预览，回到编辑模式', 2200);
  }

  document.getElementById('pp-preview-banner').addEventListener('click', exitRecipientPreview);
  document.getElementById('pp-reread-pill').addEventListener('click', () => showLetterExperience(false));

  if (EXPORTED_GIFT_MODE) {
    document.body.classList.add('pp-recipient-view');
    setDockCollapsed(true);
    showLetterExperience(true);
  }

  // =========================================================================
  // 8. DARK-VOID PINK-WHITE PARTICLE TREE SHOW -> GRADUAL PARLOR EMERGENCE!
  //    Stages:
  //      0.0 - 1.8s: Glowing pink-white 3D Christmas gift box pops open
  //      1.4 - 3.4s: Luminous star orb spirals skyward with sparkling ribbon trail
  //      3.2 - 5.3s: 26,000 stardust particles scatter into a swirling galaxy & gather into a nebula cloud
  //      5.3 - 8.9s: Lush tiered pink-white particle Christmas tree grows bottom-to-top
  //      8.6 - 11.2s: Glowing spiral stardust ribbon wraps upward + 3D Particle Heart crowns apex + star-snow
  //     11.0 - 15.2s: Right-side "Merry Christmas" + custom blessing types smoothly while tree shimmers to music
  //     15.2 - 19.6s: Dark backdrop smoothly dissolves & particles turn into drifting stardust as the cozy
  //                   3D Christmas parlor slowly emerges around you!
  // =========================================================================
  let cinemaActive = false;
  let ptShow = null;

  function smoothstep(x) {
    const c = Math.max(0, Math.min(1, x));
    return c * c * (3 - 2 * c);
  }

  function createParticleShow() {
    const stageEl  = document.getElementById('pp-ptree-stage');
    const bgEl     = document.getElementById('pp-ptree-bg');
    const canvasEl = document.getElementById('pp-ptree-canvas');
    const poemEl   = document.getElementById('pp-ptree-poem');
    const ptHeadEl = document.getElementById('pp-pt-heading');
    const ptToEl   = document.getElementById('pp-pt-to');
    const ptLineEl = document.getElementById('pp-pt-lines');

    const pRenderer = new T.WebGLRenderer({ canvas: canvasEl, alpha: true, antialias: true, powerPreference: 'high-performance' });
    pRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    pRenderer.setSize(window.innerWidth, window.innerHeight, false);
    pRenderer.setClearColor(0x000000, 0);

    const pScene = new T.Scene();
    const pCam = new T.PerspectiveCamera(42, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 80);

    const root = new T.Group();
    pScene.add(root);

    const rr = mulberry32(20261224);

    // --- A) Glowing Pink-White 3D Gift Box at Tree Base (0, -1.78, 0) ---
    const giftGrp = new T.Group();
    giftGrp.position.set(0, -1.78, 0);
    root.add(giftGrp);

    const matGiftBox = new T.MeshBasicMaterial({ color: 0xf7b9d6, transparent: true, opacity: 0.96 });
    const matGiftSide = new T.MeshBasicMaterial({ color: 0xe388b4, transparent: true, opacity: 0.95 });
    const matGiftRib = new T.MeshBasicMaterial({ color: 0xfff8fc, transparent: true, opacity: 0.98 });

    const gBody = new T.Mesh(new T.BoxGeometry(0.46, 0.34, 0.46), [matGiftSide, matGiftSide, matGiftBox, matGiftSide, matGiftBox, matGiftSide]);
    gBody.position.y = 0.17;
    giftGrp.add(gBody);
    const gRib1 = new T.Mesh(new T.BoxGeometry(0.475, 0.345, 0.085), matGiftRib); gRib1.position.y = 0.17; giftGrp.add(gRib1);
    const gRib2 = new T.Mesh(new T.BoxGeometry(0.085, 0.345, 0.475), matGiftRib); gRib2.position.y = 0.17; giftGrp.add(gRib2);

    const lidGrp = new T.Group();
    lidGrp.position.set(0, 0.35, 0);
    giftGrp.add(lidGrp);
    const gLid = new T.Mesh(new T.BoxGeometry(0.51, 0.10, 0.51), matGiftBox); lidGrp.add(gLid);
    const lRib1 = new T.Mesh(new T.BoxGeometry(0.522, 0.106, 0.09), matGiftRib); lidGrp.add(lRib1);
    const lRib2 = new T.Mesh(new T.BoxGeometry(0.09, 0.106, 0.522), matGiftRib); lidGrp.add(lRib2);
    // Satin bow loops on lid
    for (const sgn of [-1, 1]) {
      const loop = new T.Mesh(new T.SphereGeometry(0.11, 12, 10), matGiftRib);
      loop.scale.set(1.25, 0.65, 0.52);
      loop.position.set(sgn * 0.10, 0.09, 0);
      loop.rotation.z = sgn * 0.38;
      lidGrp.add(loop);
    }

    // Horizontal Anamorphic Pink Lens Flare Shader (used for Gift Burst + Spiral Orb + Heart Apex!)
    function makeFlareMat(coreHex, glowHex) {
      return new T.ShaderMaterial({
        transparent: true, depthWrite: false, blending: T.AdditiveBlending,
        uniforms: {
          uOpacity: { value: 1.0 },
          uCore: { value: new T.Color(coreHex) },
          uGlow: { value: new T.Color(glowHex) },
        },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `
          varying vec2 vUv;
          uniform float uOpacity;
          uniform vec3 uCore, uGlow;
          void main(){
            vec2 p = vUv * 2.0 - 1.0;
            float r2 = dot(p, p);
            float core = exp(-r2 * 22.0);
            float halo = exp(-r2 * 4.2) * 0.68;
            float streak = exp(-abs(p.y) * 26.0) * exp(-abs(p.x) * 2.8) * 0.85;
            vec3 col = uGlow * (halo + streak) + uCore * core * 1.4;
            float a = clamp((core + halo + streak) * uOpacity, 0.0, 1.0);
            gl_FragColor = vec4(col, a);
          }
        `
      });
    }

    const giftFlareMat = makeFlareMat(0xffffff, 0xff7ec8);
    const giftFlare = new T.Mesh(new T.PlaneGeometry(3.6, 1.5), giftFlareMat);
    giftFlare.position.set(0, 0.32, 0.15);
    giftGrp.add(giftFlare);

    const orbFlareMat = makeFlareMat(0xffffff, 0xff8ad2);
    const spiralOrb = new T.Mesh(new T.PlaneGeometry(2.8, 1.25), orbFlareMat);
    spiralOrb.visible = false;
    root.add(spiralOrb);

    // --- B) Ascending Spiral Orb Trail (700 particles) ---
    const TRAIL_N = 700;
    const trailPos = new Float32Array(TRAIL_N * 3);
    const trailU   = new Float32Array(TRAIL_N);
    const trailSz  = new Float32Array(TRAIL_N);
    for (let i = 0; i < TRAIL_N; i++) {
      const u = i / (TRAIL_N - 1);
      const ang = u * Math.PI * 6.2 - 1.4;
      const rad = (1.0 - Math.pow(u, 0.85)) * 2.35 + 0.06;
      const jx = (rr() - 0.5) * 0.09 * (1.0 - u * 0.5);
      const jy = (rr() - 0.5) * 0.08;
      trailPos[i * 3]     = Math.cos(ang) * rad + jx;
      trailPos[i * 3 + 1] = -1.62 + u * 3.85 + jy;
      trailPos[i * 3 + 2] = Math.sin(ang) * rad + jx;
      trailU[i] = u;
      trailSz[i] = 2.5 + rr() * 6.5;
    }
    const trailGeo = new T.BufferGeometry();
    trailGeo.setAttribute('position', new T.BufferAttribute(trailPos, 3));
    trailGeo.setAttribute('aU', new T.BufferAttribute(trailU, 1));
    trailGeo.setAttribute('aSize', new T.BufferAttribute(trailSz, 1));
    const trailMat = new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      uniforms: { uHead: { value: -0.1 }, uFade: { value: 1.0 }, uDpr: { value: pRenderer.getPixelRatio() } },
      vertexShader: `
        attribute float aU, aSize;
        uniform float uHead, uFade, uDpr;
        varying float vA;
        void main(){
          float behind = uHead - aU;
          vA = (behind >= 0.0 && behind < 0.55) ? (1.0 - behind / 0.55) * uFade : 0.0;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uDpr * (6.2 / max(1.0, -mv.z)) * (0.4 + 0.8 * vA);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying float vA;
        void main(){
          if (vA <= 0.01) discard;
          vec2 d = gl_PointCoord - 0.5;
          float r2 = dot(d, d);
          float g = exp(-r2 * 18.0) + exp(-r2 * 5.0) * 0.45;
          gl_FragColor = vec4(mix(vec3(1.0, 0.58, 0.84), vec3(1.0, 0.96, 0.99), g * 0.7), g * vA);
        }
      `
    });
    const trailPts = new T.Points(trailGeo, trailMat);
    root.add(trailPts);

    // --- C) 28,000 Feathery Pink-White Tree Particles (Rich Sakura Depth, ZERO White Blowout!) ---
    // Built with 15 explicit radial drooping pine-bough rings + concave fairytale bell silhouette
    // + inner dark-plum occlusion cone so rear particles never double-add into solid white!
    const TREE_N = 25500;
    const REFL_N = 2500;
    const TOTAL_N = TREE_N + REFL_N;

    // Soft dark-plum inner occlusion cone (blocks rear particles from over-brightening center to white!)
    const coreMat = new T.MeshBasicMaterial({
      color: 0x16040e,
      transparent: true,
      opacity: 0.0,
      depthWrite: true,
    });
    const coreMesh = new T.Mesh(new T.CylinderGeometry(0.03, 1.32, 3.38, 28), coreMat);
    coreMesh.position.set(0, -0.04, 0);
    coreMesh.visible = false;
    root.add(coreMesh);

    const posGalaxy = new Float32Array(TOTAL_N * 3);
    const posCloud  = new Float32Array(TOTAL_N * 3);
    const posTree   = new Float32Array(TOTAL_N * 3);
    const aNormH    = new Float32Array(TOTAL_N);
    const aSeed     = new Float32Array(TOTAL_N);
    const aSize     = new Float32Array(TOTAL_N);
    const aCol      = new Float32Array(TOTAL_N * 3);

    // Deep saturated rose-pink palette calibrated for additive pinpoint blending (stays rich pink!)
    const cBerryPink  = new T.Color(0x9e1c58); // dark shadow underside
    const cRosePink   = new T.Color(0xe6458f); // rich sakura body
    const cSoftBlush  = new T.Color(0xff94c6); // lit mid-outer needles
    const cFrostWhite = new T.Color(0xffeaf4); // frosted bough tips only
    const cDiamond    = new T.Color(0xffffff); // crisp diamond glints
    const tmpCol      = new T.Color();

    // Concave sweeping bell-skirt radius profile matching the reference fairytale tree
    function bellRadius(h) {
      return Math.pow(Math.max(0, 1.0 - h), 1.15) * 1.66 + 0.04;
    }

    const TIERS = 15;
    for (let i = 0; i < TOTAL_N; i++) {
      const isRefl = i >= TREE_N;

      // 1) Swirling 3-arm rose-silver galaxy disc on dark floor
      const arm = (i % 3) * (Math.PI * 2 / 3);
      const gr = Math.pow(rr(), 0.62) * 4.55;
      const gAng = arm + gr * 1.48 + (rr() - 0.5) * (0.62 + 0.35 * (4.6 - gr));
      const gy = -1.72 + Math.sin(gr * 2.2 + gAng) * 0.15 + (rr() - 0.5) * 0.28;
      posGalaxy[i * 3]     = Math.cos(gAng) * gr;
      posGalaxy[i * 3 + 1] = gy;
      posGalaxy[i * 3 + 2] = Math.sin(gAng) * gr;

      // 2) Condensed glowing nebula cloud hovering cleanly above gift box
      const cAng = rr() * Math.PI * 2;
      const cr = Math.pow(rr(), 0.56) * 2.05;
      posCloud[i * 3]     = Math.cos(cAng) * cr;
      posCloud[i * 3 + 1] = -0.32 + (rr() - 0.5) * 0.68 * (1.0 - cr * 0.28);
      posCloud[i * 3 + 2] = Math.sin(cAng) * cr * 0.85;

      // 3) Sculpted 15-tier drooping feathery pine branches!
      // Bias slightly more particles toward lower fuller tiers so every tier has uniform richness
      const tierFloat = Math.pow(rr(), 0.82) * TIERS;
      const tierIdx   = Math.min(TIERS - 1, Math.floor(tierFloat));
      const tierH     = (tierIdx + rr() * 0.58) / TIERS;
      const branchesInTier = Math.max(6, Math.round(6 + (1.0 - tierH) * 18));
      const branchIdx = Math.floor(rr() * branchesInTier);
      const baseBranchAng = (branchIdx / branchesInTier) * Math.PI * 2 + tierIdx * 1.37 + (rr() - 0.5) * 0.14;

      // Position along the individual pine branch spine (0 = trunk, 1 = feathery tip)
      const branchU = Math.pow(rr(), 0.62);
      const maxBranchLen = bellRadius(tierH) * (0.86 + 0.22 * Math.sin(branchIdx * 2.7 + tierIdx));
      const rAlong = maxBranchLen * branchU;

      // Feathery lateral needle fan spreading left/right off each branch spine
      const fanWidth = (0.04 + 0.22 * branchU * (1.0 - tierH * 0.55));
      const sideOff = (rr() - 0.5) * 2.0 * fanWidth;
      const vertOff = (rr() - 0.5) * 2.0 * (0.035 + 0.065 * (1.0 - branchU * 0.4));

      // Graceful downward bough droop (creates unmistakable fairytale pine-tier curves!)
      const droop = Math.pow(branchU, 1.75) * (0.24 * (1.0 - tierH * 0.62));
      const bx = Math.cos(baseBranchAng) * rAlong - Math.sin(baseBranchAng) * sideOff;
      const bz = Math.sin(baseBranchAng) * rAlong + Math.cos(baseBranchAng) * sideOff;
      // Local y spans -1.78 (base skirt) -> +1.80 (apex) = 3.58m EXACT match to real parlor tree!
      const by = -1.72 + tierH * 3.52 - droop + vertOff;

      if (!isRefl) {
        posTree[i * 3]     = bx;
        posTree[i * 3 + 1] = by;
        posTree[i * 3 + 2] = bz;
        aNormH[i] = tierH;
      } else {
        const rScale = 1.02 + rr() * 0.10;
        posTree[i * 3]     = bx * rScale;
        posTree[i * 3 + 1] = -1.88 - Math.max(0.02, (by + 1.72) * 0.22);
        posTree[i * 3 + 2] = bz * rScale;
        aNormH[i] = tierH * 0.35;
      }

      aSeed[i] = rr();
      const isSparkle = !isRefl && branchU > 0.55 && rr() < 0.055;
      aSize[i] = isRefl ? (1.5 + rr() * 2.2) : (isSparkle ? (3.8 + rr() * 4.2) : (1.35 + rr() * 2.15));

      // Natural 3D botanical shading: deep berry underside -> rich sakura mid -> frosted pale-pink outer tips!
      if (isRefl) {
        tmpCol.copy(cBerryPink).lerp(cRosePink, 0.30).multiplyScalar(0.32);
      } else if (isSparkle) {
        tmpCol.copy(cDiamond);
      } else if (branchU > 0.84 && vertOff > -0.01) {
        // Upper frosted branch tip highlights (gives snowy sparkling edge without blowing out whole tree!)
        tmpCol.copy(cSoftBlush).lerp(cFrostWhite, 0.55 + rr() * 0.45);
      } else if (branchU > 0.52 && vertOff > -0.015) {
        tmpCol.copy(cRosePink).lerp(cSoftBlush, (branchU - 0.52) / 0.48);
      } else {
        // Underside & inner boughs stay rich, deep velvety berry-pink!
        tmpCol.copy(cBerryPink).lerp(cRosePink, 0.25 + branchU * 0.45);
      }
      aCol[i * 3]     = tmpCol.r;
      aCol[i * 3 + 1] = tmpCol.g;
      aCol[i * 3 + 2] = tmpCol.b;
    }

    const treeGeo = new T.BufferGeometry();
    treeGeo.setAttribute('position', new T.BufferAttribute(posTree, 3));
    treeGeo.setAttribute('aGalaxy',  new T.BufferAttribute(posGalaxy, 3));
    treeGeo.setAttribute('aCloud',   new T.BufferAttribute(posCloud, 3));
    treeGeo.setAttribute('aNormH',   new T.BufferAttribute(aNormH, 1));
    treeGeo.setAttribute('aSeed',    new T.BufferAttribute(aSeed, 1));
    treeGeo.setAttribute('aSize',    new T.BufferAttribute(aSize, 1));
    treeGeo.setAttribute('aCol',     new T.BufferAttribute(aCol, 3));

    const treeMat = new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      uniforms: {
        uTime:     { value: 0 },
        uScatter:  { value: 0 },
        uGather:   { value: 0 },
        uForm:     { value: 0 },
        uDissolve: { value: 0 },
        uBeat:     { value: 0 },
        uDpr:      { value: pRenderer.getPixelRatio() },
      },
      vertexShader: `
        attribute vec3 aGalaxy, aCloud, aCol;
        attribute float aNormH, aSeed, aSize;
        uniform float uTime, uScatter, uGather, uForm, uDissolve, uBeat, uDpr;
        varying vec3 vCol;
        varying float vAlpha, vSparkle;

        void main(){
          float gRot = uTime * 0.62 + (1.0 - clamp(length(aGalaxy.xz) * 0.18, 0.0, 1.0)) * 1.35;
          float cs = cos(gRot), sn = sin(gRot);
          vec3 gPos = vec3(aGalaxy.x * cs - aGalaxy.z * sn, aGalaxy.y, aGalaxy.x * sn + aGalaxy.z * cs);
          gPos.xz *= (0.18 + 0.82 * uScatter);

          vec3 p = mix(gPos, aCloud, uGather);
          float cRot = uTime * 0.42 * uGather * (1.0 - clamp(uForm, 0.0, 1.0));
          float cc = cos(cRot), cs2 = sin(cRot);
          p.xz = vec2(p.x * cc - p.z * cs2, p.x * cs2 + p.z * cc);

          float localForm = smoothstep(aNormH * 0.72, aNormH * 0.72 + 0.34, uForm);
          vec3 target = position;
          float swirl = (1.0 - localForm) * 2.1 * step(0.001, uForm);
          float sc = cos(swirl), ss = sin(swirl);
          vec3 curvedTarget = vec3(target.x * sc - target.z * ss, target.y, target.x * ss + target.z * sc);
          p = mix(p, curvedTarget, localForm);

          float tw = 0.65 + 0.35 * sin(uTime * (2.6 + aSeed * 5.0) + aSeed * 40.0);
          p.y += sin(uTime * 1.4 + aSeed * 12.0) * 0.012 * localForm;

          // Final dissolve: particles lift softly off the real parlor tree branches into pink-gold stardust!
          if (uDissolve > 0.001) {
            float d = smoothstep(0.0, 1.0, uDissolve);
            float ang = aSeed * 6.28318 + uTime * 0.55;
            vec3 drift = vec3(cos(ang) * (0.9 + aSeed * 1.8), 1.1 + aSeed * 2.2, sin(ang) * (0.9 + aSeed * 1.8));
            p += drift * d * d;
          }

          // Keep additive energy controlled so dense pink boughs NEVER blow out to solid white!
          float waveFlash = exp(-pow((uForm - aNormH * 0.72 - 0.14) * 7.5, 2.0)) * step(0.02, uForm) * (1.0 - smoothstep(1.05, 1.32, uForm));
          vCol = aCol * (0.76 + 0.24 * tw + uBeat * 0.26) + vec3(1.0, 0.62, 0.84) * waveFlash * 0.42;
          float vis = uScatter * (1.0 - smoothstep(0.14, 0.98, uDissolve));
          // Slightly lower alpha during cloud/tree overlap to preserve rich rose saturation
          float energyCtrl = mix(0.42, 0.34, localForm);
          vAlpha = vis * energyCtrl * (0.58 + 0.42 * tw);
          vSparkle = step(0.945, aSeed);

          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = aSize * uDpr * (6.2 / max(1.0, -mv.z)) * (0.85 + 0.30 * tw + uBeat * 0.18 + waveFlash * 0.35);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying vec3 vCol;
        varying float vAlpha, vSparkle;
        void main(){
          if (vAlpha <= 0.006) discard;
          vec2 d = gl_PointCoord - 0.5;
          float r2 = dot(d, d);
          if (r2 > 0.25) discard;
          // Crisp pinpoint star core + delicate tight glow (eliminates muddy white bloom pileup!)
          float core = exp(-r2 * 46.0);
          float halo = exp(-r2 * 11.5) * 0.28;
          float star = vSparkle * (exp(-abs(d.x) * 28.0) * exp(-abs(d.y) * 5.5) + exp(-abs(d.y) * 28.0) * exp(-abs(d.x) * 5.5)) * 0.85;
          float a = clamp((core + halo + star) * vAlpha, 0.0, 0.92);
          gl_FragColor = vec4(vCol * (1.0 + star * 0.75), a);
        }
      `
    });
    const treePts = new T.Points(treeGeo, treeMat);
    treePts.frustumCulled = false;
    root.add(treePts);

    // --- D) Sleek Luminous Rose-Pink Spiral Ribbon hugging the concave bell tree (2,600 particles) ---
    const RIB_N = 2600;
    const ribPos = new Float32Array(RIB_N * 3);
    const ribU   = new Float32Array(RIB_N);
    const ribSz  = new Float32Array(RIB_N);
    for (let i = 0; i < RIB_N; i++) {
      const u = i / (RIB_N - 1);
      const turns = 3.85;
      const ang = u * Math.PI * 2 * turns - 0.7;
      const rad = bellRadius(u) * 1.03 + 0.02;
      const bandW = (rr() - 0.5) * 0.085 * (1.0 - u * 0.5);
      const bandR = (rr() - 0.5) * 0.045;
      ribPos[i * 3]     = Math.cos(ang) * (rad + bandR);
      ribPos[i * 3 + 1] = -1.64 + u * 3.46 + bandW;
      ribPos[i * 3 + 2] = Math.sin(ang) * (rad + bandR);
      ribU[i] = u;
      ribSz[i] = 2.0 + rr() * 3.2;
    }
    const ribGeo = new T.BufferGeometry();
    ribGeo.setAttribute('position', new T.BufferAttribute(ribPos, 3));
    ribGeo.setAttribute('aU',       new T.BufferAttribute(ribU, 1));
    ribGeo.setAttribute('aSize',    new T.BufferAttribute(ribSz, 1));
    const ribMat = new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      uniforms: { uProg: { value: 0 }, uTime: { value: 0 }, uDissolve: { value: 0 }, uBeat: { value: 0 }, uDpr: { value: pRenderer.getPixelRatio() } },
      vertexShader: `
        attribute float aU, aSize;
        uniform float uProg, uTime, uDissolve, uBeat, uDpr;
        varying float vA;
        void main(){
          float vis = smoothstep(aU, aU + 0.06, uProg) * (1.0 - smoothstep(0.10, 0.90, uDissolve));
          vec3 p = position;
          if (uDissolve > 0.001) {
            p.y += uDissolve * uDissolve * 1.6;
            p.xz *= (1.0 + uDissolve * 0.55);
          }
          float pulse = 0.80 + 0.20 * sin(uTime * 4.2 - aU * 14.0) + uBeat * 0.25;
          vA = vis * pulse * 0.52;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = aSize * uDpr * (6.4 / max(1.0, -mv.z)) * (0.8 + 0.25 * pulse);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying float vA;
        void main(){
          if (vA <= 0.008) discard;
          vec2 d = gl_PointCoord - 0.5;
          float r2 = dot(d, d);
          if (r2 > 0.25) discard;
          float g = exp(-r2 * 26.0) + exp(-r2 * 8.0) * 0.35;
          // Rich rose-magenta ribbon with soft blush center (never washes out to pure white!)
          gl_FragColor = vec4(mix(vec3(0.98, 0.30, 0.68), vec3(1.0, 0.86, 0.94), g * 0.55), clamp(g * vA, 0.0, 0.9));
        }
      `
    });
    const ribPts = new T.Points(ribGeo, ribMat);
    root.add(ribPts);

    // --- E) Crisp 3D Rose-Pink Particle Heart Crown at Tree Apex (1,600 particles) ---
    const HEART_N = 1600;
    const hPos  = new Float32Array(HEART_N * 3);
    const hSeed = new Float32Array(HEART_N);
    for (let i = 0; i < HEART_N; i++) {
      const th = rr() * Math.PI * 2;
      const hx = 16.0 * Math.pow(Math.sin(th), 3);
      const hy = 13.0 * Math.cos(th) - 5.0 * Math.cos(2 * th) - 2.0 * Math.cos(3 * th) - Math.cos(4 * th);
      const fill = rr() < 0.66 ? (0.86 + 0.14 * rr()) : Math.sqrt(rr()) * 0.88;
      const sc = 0.0175 * fill;
      hPos[i * 3]     = hx * sc;
      hPos[i * 3 + 1] = 2.04 + hy * sc;
      hPos[i * 3 + 2] = (rr() - 0.5) * 0.12 * (1.0 - fill * 0.45);
      hSeed[i] = rr();
    }
    const heartGeo = new T.BufferGeometry();
    heartGeo.setAttribute('position', new T.BufferAttribute(hPos, 3));
    heartGeo.setAttribute('aSeed',    new T.BufferAttribute(hSeed, 1));
    const heartMat = new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      uniforms: { uGrow: { value: 0 }, uTime: { value: 0 }, uDissolve: { value: 0 }, uBeat: { value: 0 }, uDpr: { value: pRenderer.getPixelRatio() } },
      vertexShader: `
        attribute float aSeed;
        uniform float uGrow, uTime, uDissolve, uBeat, uDpr;
        varying float vA;
        void main(){
          vec3 center = vec3(0.0, 2.04, 0.0);
          vec3 p = mix(center, position, uGrow);
          float beatSc = 1.0 + uBeat * 0.10 + 0.025 * sin(uTime * 3.2);
          p = center + (p - center) * beatSc;
          if (uDissolve > 0.001) {
            p.y += uDissolve * 1.6;
            p.xz *= (1.0 + uDissolve * 1.2);
          }
          vA = uGrow * (1.0 - smoothstep(0.12, 0.88, uDissolve)) * (0.48 + 0.25 * sin(uTime * 5.0 + aSeed * 25.0));
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = (2.0 + aSeed * 2.8) * uDpr * (6.6 / max(1.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying float vA;
        void main(){
          if (vA <= 0.008) discard;
          vec2 d = gl_PointCoord - 0.5;
          float r2 = dot(d, d);
          if (r2 > 0.25) discard;
          float g = exp(-r2 * 28.0) + exp(-r2 * 8.5) * 0.35;
          gl_FragColor = vec4(mix(vec3(0.98, 0.28, 0.66), vec3(1.0, 0.85, 0.94), g * 0.5), clamp(g * vA, 0.0, 0.92));
        }
      `
    });
    const heartPts = new T.Points(heartGeo, heartMat);
    root.add(heartPts);

    const heartFlareMat = makeFlareMat(0xffeaf4, 0xff5cb6);
    const heartFlare = new T.Mesh(new T.PlaneGeometry(1.45, 0.92), heartFlareMat);
    heartFlare.position.set(0, 2.04, 0.05);
    root.add(heartFlare);

    // --- F) Ambient Starry Background & Soft Falling Star-Snow (1,500 particles) ---
    const SNOW_N = 1500;
    const sPos  = new Float32Array(SNOW_N * 3);
    const sSeed = new Float32Array(SNOW_N);
    for (let i = 0; i < SNOW_N; i++) {
      sPos[i * 3]     = (rr() - 0.5) * 16.0;
      sPos[i * 3 + 1] = (rr() - 0.5) * 10.0;
      sPos[i * 3 + 2] = (rr() - 0.5) * 10.0 - 1.5;
      sSeed[i] = rr();
    }
    const snowGeo = new T.BufferGeometry();
    snowGeo.setAttribute('position', new T.BufferAttribute(sPos, 3));
    snowGeo.setAttribute('aSeed',    new T.BufferAttribute(sSeed, 1));
    const snowMat = new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uFall: { value: 0 }, uFade: { value: 1 }, uDpr: { value: pRenderer.getPixelRatio() } },
      vertexShader: `
        attribute float aSeed;
        uniform float uTime, uFall, uFade, uDpr;
        varying float vA;
        void main(){
          vec3 p = position;
          float speed = 0.25 + aSeed * 0.55;
          p.y = mod(p.y - uTime * speed * (0.15 + 0.85 * uFall) + 5.0, 10.0) - 5.0;
          p.x += sin(uTime * 0.6 + aSeed * 18.0) * 0.22;
          vA = (0.24 + 0.52 * uFall) * (0.6 + 0.4 * sin(uTime * 2.5 + aSeed * 30.0)) * uFade;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = (1.5 + aSeed * 3.0) * uDpr * (6.2 / max(1.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying float vA;
        void main(){
          if (vA <= 0.01) discard;
          vec2 d = gl_PointCoord - 0.5;
          float r2 = dot(d, d);
          if (r2 > 0.25) discard;
          float g = exp(-r2 * 18.0);
          gl_FragColor = vec4(vec3(1.0, 0.92, 0.97), g * vA);
        }
      `
    });
    const snowPts = new T.Points(snowGeo, snowMat);
    pScene.add(snowPts);

    let rafId = 0;
    let startTs = 0;
    let skipRevealAt = null;
    let fullPoemText = '';
    let lastTypedLen = -1;
    let burstFiredOnTree = false;

    const showCamPos = new T.Vector3();
    const showCamLook = new T.Vector3();
    const liveLookDir = new T.Vector3();
    const liveLookTarget = new T.Vector3();
    // Exact world center of the real parlor Christmas tree `Pt.treeGroup` (-1.91, 0.56..4.14, -0.73)!
    const parlorTreeCenter = new T.Vector3(-1.91, 2.34, -0.73);
    const originVec = new T.Vector3(0, 0, 0);

    function buildBlessingText() {
      const txt = (particlePoemState.lines || '').trim();
      return txt || '圣诞快乐！\n但愿这个冬天，爱与好运同在，\n在无法预料的未来里，\n我们平安就好。\n祝眉目舒展，顺问冬安。';
    }

    function onResize() {
      if (!cinemaActive) return;
      const w = window.innerWidth, h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      pRenderer.setPixelRatio(dpr);
      pRenderer.setSize(w, h, false);
      pCam.aspect = w / Math.max(1, h);
      pCam.updateProjectionMatrix();
      treeMat.uniforms.uDpr.value = dpr;
      ribMat.uniforms.uDpr.value = dpr;
      heartMat.uniforms.uDpr.value = dpr;
      snowMat.uniforms.uDpr.value = dpr;
      trailMat.uniforms.uDpr.value = dpr;
    }
    window.addEventListener('resize', onResize);

    function finishImmediately() {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      cinemaActive = false;
      document.body.classList.remove('pp-cinema');
      stageEl.classList.remove('show', 'revealing');
      poemEl.classList.remove('visible');
      bgEl.style.opacity = '1';
      coreMesh.visible = false;
      if (!burstFiredOnTree) {
        Pt.spawnMagicBurst && Pt.spawnMagicBurst(new T.Vector3(-1.91, 2.4, -0.65), 44, 0xffc6e0, 1.65);
      }
    }

    function triggerEarlyReveal() {
      if (!cinemaActive) return;
      const nowSec = (performance.now() - startTs) * 0.001-nameDuration;
      if (skipRevealAt === null && nowSec < 15.8) {
        skipRevealAt = nowSec;
      } else {
        finishImmediately();
      }
    }

    function tick(now) {
      if (!cinemaActive) return;
      rafId = requestAnimationFrame(tick);

      const elapsed=(now-startTs)*.001;
      const rawT=elapsed-nameDuration;
      if(skipRevealAt===null && rawT<0){drawName(elapsed);return;}
      nameLayer.hidden=true; canvasEl.style.visibility='';
      const t = skipRevealAt !== null ? (15.9 + (rawT - skipRevealAt) * 1.9) : rawT;

      // Live audio beat from 《圣诞星》 (with smooth synthetic fallback on mobile native audio!)
      let beat = 0;
      if (customPlaying) {
        if (analyser && customSrc && freqData) {
          analyser.getByteFrequencyData(freqData);
          for (let i = 0; i < 10; i++) beat += freqData[i];
          beat = beat / (10 * 255);
        } else {
          beat = 0.25 + 0.22 * Math.pow(0.5 + 0.5 * Math.sin(t * 4.4), 2.0);
        }
      }

      // Compute center-stage showcase camera AND smoothly align 1:1 with the real parlor camera & tree!
      const isMob = pCam.aspect < 0.85;
      const poemShift = isMob ? 0 : smoothstep((t - 10.6) / 1.4) * 0.72;
      const baseZ = isMob ? (8.6 + (0.85 - pCam.aspect) * 3.8) : 6.75;
      const baseY = isMob ? 0.55 : 0.22;
      showCamPos.set(poemShift, baseY + Math.sin(t * 0.45) * 0.05, baseZ);
      showCamLook.set(poemShift, isMob ? -0.02 : 0.16, 0);

      // Stage 7a (15.9s -> 18.7s): Particle tree glides smoothly onto EXACT real parlor tree position & scale!
      const align = smoothstep((t - 15.9) / 2.7);
      root.position.lerpVectors(originVec, parlorTreeCenter, align);
      const sx = 1.0 - align * 0.14; // 1.0 -> 0.86 matches parlor tree 1.35m skirt radius!
      const sy = 1.0 - align * 0.01; // 3.58m -> 3.55m exact vertical match!
      root.scale.set(sx, sy, sx);

      // Sync pCam to live parlor camera (exact position, exact lookAt, exact FOV = 100% pixel-perfect overlap!)
      camera.updateMatrixWorld(true);
      camera.getWorldDirection(liveLookDir);
      liveLookTarget.copy(camera.position).addScaledVector(liveLookDir, 7.2);

      pCam.position.lerpVectors(showCamPos, camera.position, align);
      const curLook = showCamLook.clone().lerp(liveLookTarget, align);
      pCam.lookAt(curLook);
      const targetFov = 42 + (camera.fov - 42) * align;
      if (Math.abs(pCam.fov - targetFov) > 0.02) {
        pCam.fov = targetFov;
        pCam.updateProjectionMatrix();
      }

      // Keep snow centered around active camera
      snowPts.position.set(pCam.position.x * 0.35, pCam.position.y * 0.35, 0);

      // Slow majestic rotation of particle tree (slows gently as it locks onto the real tree)
      const rotSpeed = (t > 5.0 ? 0.20 : 0.10) * (1.0 - align * 0.55);
      root.rotation.y += rotSpeed * 0.016;

      // Stage 1: Gift box open (0.0 -> 1.8s), fades cleanly as spiral orb takes off!
      const openP = smoothstep((t - 0.65) / 0.85);
      lidGrp.position.y = 0.35 + openP * 0.30;
      lidGrp.rotation.z = -openP * 0.36;
      const giftFade = 1.0 - smoothstep((t - 2.05) / 0.82);
      giftGrp.visible = giftFade > 0;
      const giftBaseAlpha = giftFade;
      matGiftBox.opacity = 0.96 * giftBaseAlpha;
      matGiftSide.opacity = 0.95 * giftBaseAlpha;
      matGiftRib.opacity = 0.98 * giftBaseAlpha;
      giftFlareMat.uniforms.uOpacity.value = (smoothstep(t / 0.6) * (0.75 + 0.55 * openP) * (1.0 - smoothstep((t - 2.0) / 1.0))) * giftFade;

      // Stage 2: Spiral orb launch (1.35 -> 3.45s)
      const orbU = (t - 1.35) / 1.95;
      if (orbU >= 0 && orbU <= 1.08) {
        const u = Math.min(1, orbU);
        const ang = u * Math.PI * 6.2 - 1.4;
        const rad = (1.0 - Math.pow(u, 0.85)) * 2.35 + 0.06;
        spiralOrb.visible = true;
        spiralOrb.position.set(Math.cos(ang) * rad, -1.62 + u * 3.70, Math.sin(ang) * rad);
        spiralOrb.lookAt(pCam.position);
        orbFlareMat.uniforms.uOpacity.value = (1.0 - smoothstep((orbU - 0.92) / 0.16)) * 1.15;
      } else {
        spiralOrb.visible = false;
      }
      trailMat.uniforms.uHead.value = orbU;
      trailMat.uniforms.uFade.value = 1.0 - smoothstep((t - 3.2) / 0.8);

      // Stage 3 & 4: Galaxy scatter -> Cloud gather -> Bottom-to-top sculpted tree growth
      const scatter = smoothstep((t - 3.05) / 0.95);
      const gather  = smoothstep((t - 4.25) / 0.95);
      const form    = Math.max(0, (t - 5.25) / 2.95) * 1.32;

      // Stage 7b (18.8s -> 22.1s): ONLY AFTER particle tree has overlapped 1:1 with real parlor tree & room appeared,
      // gracefully lift off & dissolve into pink-gold stardust!
      const dissolve = smoothstep((t - 18.8) / 3.3);

      // Inner dark-plum occlusion cone fades in with the tree, fades out as parlor emerges so real green tree shines through!
      const coreAlpha = smoothstep((t - 5.8) / 2.2) * (1.0 - smoothstep((t - 16.7) / 1.9)) * 0.78;
      coreMesh.visible = coreAlpha > 0.01;
      coreMat.opacity = coreAlpha;

      treeMat.uniforms.uTime.value = t;
      treeMat.uniforms.uScatter.value = scatter;
      treeMat.uniforms.uGather.value = gather;
      treeMat.uniforms.uForm.value = Math.min(1.4, form);
      treeMat.uniforms.uDissolve.value = dissolve;
      treeMat.uniforms.uBeat.value = beat;

      // Stage 5: Sleek rose-pink spiral ribbon + crisp 3D Heart crown + star-snow
      const ribProg = smoothstep((t - 8.4) / 2.1);
      ribMat.uniforms.uProg.value = ribProg;
      ribMat.uniforms.uTime.value = t;
      ribMat.uniforms.uDissolve.value = dissolve;
      ribMat.uniforms.uBeat.value = beat;

      const heartGrow = smoothstep((t - 10.1) / 0.85);
      heartMat.uniforms.uGrow.value = heartGrow;
      heartMat.uniforms.uTime.value = t;
      heartMat.uniforms.uDissolve.value = dissolve;
      heartMat.uniforms.uBeat.value = beat;

      heartFlare.lookAt(pCam.position);
      const heartBurst = Math.exp(-Math.pow((t - 10.45) * 3.2, 2)) * 1.0 + heartGrow * 0.28;
      heartFlareMat.uniforms.uOpacity.value = heartBurst * (1.0 - dissolve);

      snowMat.uniforms.uTime.value = t;
      snowMat.uniforms.uFall.value = smoothstep((t - 8.5) / 1.8);
      snowMat.uniforms.uFade.value = 1.0 - smoothstep((t - 19.2) / 2.6);

      // Stage 6: Right-side calligraphy blessing (10.8s -> 15.8s, dynamic typing speed so EVERY word finishes cleanly!)
      if (t >= 10.8 && t < 15.8) {
        poemEl.classList.add('visible');
        const rate = Math.max(18, fullPoemText.length / 2.6);
        const chars = Math.min(fullPoemText.length, Math.floor((t - 11.1) * rate));
        if (chars !== lastTypedLen) {
          lastTypedLen = chars;
          ptLineEl.textContent = fullPoemText.slice(0, Math.max(0, chars));
        }
      } else if (t >= 15.8) {
        poemEl.classList.remove('visible');
      }

      // Stage 7: Dark backdrop smoothly dissolves (16.4s -> 19.3s) right as particle tree locks onto real parlor tree!
      if (t >= 16.4) {
        stageEl.classList.add('revealing');
        const reveal = smoothstep((t - 16.4) / 2.9);
        bgEl.style.opacity = String(Math.max(0, 1.0 - reveal));
        if (t >= 18.85 && !burstFiredOnTree) {
          burstFiredOnTree = true;
          Pt.spawnMagicBurst && Pt.spawnMagicBurst(new T.Vector3(-1.91, 2.55, -0.65), 48, 0xffc6e0, 1.75);
        }
      } else {
        stageEl.classList.remove('revealing');
        bgEl.style.opacity = '1';
      }

      pRenderer.render(pScene, pCam);

      if (t >= 22.3) {
        finishImmediately();
      }
    }

    return {
      syncText() {
        fullPoemText = buildBlessingText();
        ptHeadEl.textContent = particlePoemState.heading.trim() || 'Merry Christmas';
        ptToEl.textContent = particlePoemState.to.trim() || `TO: ${letterState.to.trim() || '亲爱的你'}`;
        if (lastTypedLen >= 0) {
          ptLineEl.textContent = fullPoemText;
          lastTypedLen = fullPoemText.length;
        }
      },
      start() {
        fullPoemText = buildBlessingText();
        lastTypedLen = -1;
        burstFiredOnTree = false;
        root.position.set(0, 0, 0);
        root.scale.set(1, 1, 1);
        root.rotation.y = 0;
        pCam.fov = 42;
        ptHeadEl.textContent = particlePoemState.heading.trim() || 'Merry Christmas';
        ptToEl.textContent = particlePoemState.to.trim() || `TO: ${letterState.to.trim() || '亲爱的你'}`;
        ptLineEl.textContent = '';
        poemEl.classList.remove('visible');
        bgEl.style.opacity = '1';
        stageEl.classList.remove('revealing');
        stageEl.classList.add('show');
        skipRevealAt = null;
        prepareName(); canvasEl.style.visibility=nameDuration?"hidden":""; startTs = performance.now();
        cinemaActive = true;
        document.body.classList.add('pp-cinema');
        onResize();
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
      },
      replay() {
        this.start();
      },
      revealNow: triggerEarlyReveal,
      stop: finishImmediately,
    };
  }

  function startParticleShow() {
    closeCatPopover();
    updatePhotoBar(null);
    updateFpBar(false);
    Ai(null);
    if (!customPlaying && !userPausedMusic) startTrackPlayback(false);
    if (!ptShow) ptShow = createParticleShow();
    ptShow.start();
  }

  function setCinemaMode(on) {
    if (on) startParticleShow();
    else if (ptShow) ptShow.stop();
  }

  document.getElementById('pp-pt-replay')?.addEventListener('click', () => {
    if (ptShow) ptShow.replay();
  });
  document.getElementById('pp-pt-enter')?.addEventListener('click', () => {
    if (ptShow) ptShow.revealNow();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cinemaActive && ptShow) ptShow.revealNow();
  });

  // =========================================================================
  // 9. NATIVE FOCUS (`Wp`), CLICK (`Vp`), FRAME LOOP (`Gp`) + MOBILE QUICK VIEWS
  // =========================================================================
  let focusedPhoto = null;
  let focusedFp = false;
  const photoBar = document.getElementById('pp-photo-bar');
  const fpBar    = document.getElementById('pp-fp-bar');

  function updateMobileViewHighlight(key) {
    document.querySelectorAll('#pp-mobile-views button, #pp-pane-views button[data-mv]').forEach(b => {
      const mv = b.dataset.mv;
      b.classList.toggle('active', (!key && mv === 'home') || mv === key);
    });
  }

  function updatePhotoBar(pObj) {
    focusedPhoto = pObj;
    if (pObj) {
      updateFpBar(false);
      document.getElementById('pp-photo-title').textContent = `树上照片 #${pObj.index + 1} · ${pObj.caption}`;
      photoBar.classList.add('show');
    } else {
      photoBar.classList.remove('show');
    }
  }

  function updateFpBar(show) {
    focusedFp = !!show;
    if (show) {
      updatePhotoBar(null);
      fpBar.classList.add('show');
    } else {
      fpBar.classList.remove('show');
    }
  }

  // Aspect-aware zoom helper so portrait phones NEVER chop off wide photos or signboards!
  function mobileDistFactor() {
    const asp = camera.aspect || (window.innerWidth / Math.max(1, window.innerHeight));
    return asp < 0.95 ? Math.min(1.88, 0.96 / Math.max(0.45, asp)) : 1.0;
  }

  P.onFocus = (viewKey) => {
    updateMobileViewHighlight(viewKey);
    const mf = mobileDistFactor();

    if (viewKey === 'pp-fp' && fp && fp.group) {
      fp.group.updateWorldMatrix(true, false);
      fp.group.getWorldPosition(dr);
      const { w, h } = computeFpDims(fpState.aspect);
      const baseDist = Math.max(2.45, Math.max(w * 1.50, h * 1.72));
      const dist = baseDist * (mf > 1 ? Math.max(1, (w / 1.15) * mf * 0.88) : 1);
      No.set(dr.x, dr.y - 0.04, dr.z + dist);
      Zr.uniforms.depthBand.value = 0.62;
      Ua.target.position.copy(dr);
      Ua.position.set(dr.x, dr.y + 0.5, dr.z + dist * 0.85);
      return true;
    }
    if(viewKey==='pp-window'){
      dr.set(3.12,2.53,-2.25); No.set(2.96,2.51,1.4);
      Zr.uniforms.depthBand.value=1.35;
      Ua.target.position.copy(dr);Ua.position.set(3,3,1);return true;
    }
    if (viewKey === 'pp-tree') {
      dr.set(-1.82, 2.08, -0.58);
      No.set(-0.22, 2.15, 2.75 + (mf - 1) * 1.65);
      Zr.uniforms.depthBand.value = 1.4;
      Ua.target.position.copy(dr);
      Ua.position.set(-0.2, 2.8, 2.6);
      return true;
    }
    if (viewKey === 'pp-sign') {
      signRoot.updateWorldMatrix(true, false);
      dr.set(0, 0.58, 0.02);
      signRoot.localToWorld(dr);
      const fwd = new T.Vector3(0, 0.08, 1).transformDirection(signRoot.matrixWorld).normalize();
      No.copy(dr).addScaledVector(fwd, 1.95 * Math.min(1.45, mf));
      Zr.uniforms.depthBand.value = 0.48;
      Ua.target.position.copy(dr);
      Ua.position.copy(No).add(new T.Vector3(0, 0.5, 0));
      return true;
    }
    if (typeof viewKey === 'string' && viewKey.startsWith('pp-photo-')) {
      const idx = Number(viewKey.slice(9));
      const pObj = polaroids[idx];
      if (!pObj) return false;
      pObj.group.updateWorldMatrix(true, false);
      pObj.group.getWorldPosition(dr);
      const fwd = new T.Vector3(0, 0.04, 1).transformDirection(pObj.group.matrixWorld).normalize();
      No.copy(dr).addScaledVector(fwd, 0.92 * Math.min(1.32, mf));
      Zr.uniforms.depthBand.value = 0.30;
      Ua.target.position.copy(dr);
      Ua.position.copy(No).add(new T.Vector3(0, 0.35, 0));
      return true;
    }
    updatePhotoBar(null);
    updateFpBar(false);
    return false;
  };

  // Wire Quick-View Buttons (both recipient #pp-mobile-views AND edit-mode 🧭 视角 pane!)
  document.querySelectorAll('#pp-mobile-views button, #pp-pane-views button[data-mv]').forEach(btn => {
    btn.addEventListener('click', () => {
      const mv = btn.dataset.mv;
      closeCatPopover();
      if (mv === 'home') {
        updatePhotoBar(null); updateFpBar(false); Ai(null); updateMobileViewHighlight(null);
      } else if (mv === 'pp-fp') {
        Ai('pp-fp'); updateFpBar(true);
      } else if (mv === 'pp-tree') {
        updatePhotoBar(null); updateFpBar(false); Ai('pp-tree');
      } else if (mv === 'pp-sign') {
        updatePhotoBar(null); updateFpBar(false); Ai('pp-sign');
      } else if (mv === 'pp-window') {
        updatePhotoBar(null); updateFpBar(false); Ai('pp-window');
      }
    });
  });

  P.onClick = (interact, point) => {
    if (cinemaActive) {const visibleRoom=el('pp-ptree-stage').classList.contains('revealing');setCinemaMode(false);if(!visibleRoom)return true;}
    if(interact.type==='treestar'){fireworks();ge?.playBellJingle?.();return true;}
    if (interact.type === 'pp-fp') {
      Ai('pp-fp');
      updateFpBar(true);
      ge && ge.playBellJingle && ge.playBellJingle();
      Pt.spawnMagicBurst && Pt.spawnMagicBurst(point.clone(), 22, 0xffd584, 0.65);
      return true;
    }
    if (interact.type === 'pp-photo') {
      const pObj = polaroids[interact.index];
      if (!pObj) return true;
      if(isRecipientView()){showMemory(polaroids.filter(p=>p.group.visible).indexOf(pObj));return true;} Ai('pp-photo-' + interact.index);
      updatePhotoBar(pObj);
      ge && ge.playBellJingle && ge.playBellJingle();
      Pt.spawnMagicBurst && Pt.spawnMagicBurst(point.clone(), 18, 0xffd584, 0.55);
      return true;
    }
    if (interact.type === 'pp-sign') {
      updatePhotoBar(null);
      updateFpBar(false);
      Ai('pp-sign');
      if (!isRecipientView()) openSignModal();
      ge && ge.playBellJingle && ge.playBellJingle();
      return true;
    }
    updatePhotoBar(null);
    updateFpBar(false);
    return false;
  };

  let baseTreeGlow = null;
  let frameCounter = 0;
  P.onFrame.push((dt, t) => {
    frameCounter++;
    if ((frameCounter & 3) === 0) renderer.shadowMap.needsUpdate = true;

    if (focusedPhoto && ct.detailView !== 'pp-photo-' + focusedPhoto.index) updatePhotoBar(null);
    if (focusedFp && ct.detailView !== 'pp-fp') updateFpBar(false);
    if (!ct.detailView) updateMobileViewHighlight(null);

    let bass = 0, mid = 0;
    if (customPlaying) {
      if (analyser && customSrc && freqData) {
        analyser.getByteFrequencyData(freqData);
        for (let i = 0; i < 10; i++) bass += freqData[i];
        for (let i = 10; i < 36; i++) mid += freqData[i];
        bass /= (10 * 255);
        mid  /= (26 * 255);
      } else {
        bass = 0.22 + 0.18 * Math.pow(0.5 + 0.5 * Math.sin(t * 4.2), 2.0);
        mid  = 0.16 + 0.14 * (0.5 + 0.5 * Math.cos(t * 2.7));
      }
      if (Pt.treeGlowLight) {
        if (baseTreeGlow === null) baseTreeGlow = Pt.treeGlowLight.intensity || 2.8;
        Pt.treeGlowLight.intensity = baseTreeGlow + bass * 4.0 + mid * 1.5;
      }
      if (Pt.starLight) Pt.starLight.intensity = 2.0 + bass * 3.6;
    }

    for (let i = 0; i < polaroids.length; i++) {
      const pObj = polaroids[i];
      pObj.group.rotation.z = pObj.baseRotZ + Math.sin(t * 1.25 + pObj.phase) * (0.022 + bass * 0.042);
    }
    for (let i = 0; i < signBulbs.length; i++) {
      const sb = signBulbs[i];
      const k = 0.85 + 0.18 * Math.sin(t * 2.6 + sb.phase) + bass * 0.72;
      sb.mat.color.setRGB(2.4 * k, 1.75 * k, 0.75 * k);
    }
  });

  // =========================================================================
  // 10. UPLOAD WIRING, PHOTO MANAGER, WELCOME GUIDE, iOS-SAFE GIFT EXPORT & DROP
  // =========================================================================
  function isImageFile(f) {
    if (!f) return false;
    if (f.type && f.type.startsWith('image/')) return true;
    if (!f.type) return /\.(jpe?g|png|webp|gif|bmp|heic|heif|avif)$/i.test(f.name || '') || f.size > 0;
    return false;
  }

  function compressImage(file, maxSide, quality, cb) {
    pending++;
    let finished = false;
    const finishFromImg = (img, revokeUrl) => {
      if (finished) return;
      finished = true;
      try {
        const iw = img.naturalWidth || img.width || 1;
        const ih = img.naturalHeight || img.height || 1;
        const sc = Math.min(1, maxSide / Math.max(iw, ih));
        const cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(iw * sc));
        cv.height = Math.max(1, Math.round(ih * sc));
        const g = cv.getContext('2d');
        g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
        g.drawImage(img, 0, 0, cv.width, cv.height);
        const outUrl = cv.toDataURL('image/jpeg', quality);
        if (revokeUrl) { try { URL.revokeObjectURL(revokeUrl); } catch {} }
        pending = Math.max(0, pending - 1);
        cb(outUrl, img);
      } catch {
        if (revokeUrl) { try { URL.revokeObjectURL(revokeUrl); } catch {} }
        photoFailed();
      }
    };
    const fallbackReader = () => {
      const reader = new FileReader();
      reader.onerror = photoFailed;
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => finishFromImg(img, null);
        img.onerror = photoFailed;
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    };
    // ObjectURL avoids OOM crashes on 48MP iPhone photos!
    try {
      const objUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => finishFromImg(img, objUrl);
      img.onerror = () => { try { URL.revokeObjectURL(objUrl); } catch {} fallbackReader(); };
      img.src = objUrl;
    } catch {
      fallbackReader();
    }
  }

  let nextSlot = 0;
  let pendingSingleSlot = null;

  function renderPhotoManagerGrid() {
    const fpThumb = document.getElementById('pp-pm-fp-thumb');
    const fpCapEl = document.getElementById('pp-pm-fp-cap');
    if (fpThumb) {
      fpThumb.innerHTML = fpState.dataUrl ? `<img src="${fpState.dataUrl}" alt="壁炉合照">` : '🖼️';
    }
    if (fpCapEl) {
      fpCapEl.textContent = fpState.dataUrl
        ? `当前：${fpState.caption || '自动适配比例'}`
        : '点右侧按钮传合照（自动适配横竖屏）';
    }
    const grid = document.getElementById('pp-pm-grid');
    if (!grid) return;
    grid.innerHTML = '';
    polaroids.forEach((pObj, idx) => {
      const slot = document.createElement('div');
      slot.className = 'pp-pm-slot';
      const pal = DEFAULT_PHOTOS[idx % DEFAULT_PHOTOS.length];
      const lbl = document.createElement('label');
      lbl.className = 'pp-pm-thumb pp-upload-lbl';
      lbl.setAttribute('for', 'pp-in-single-photo');
      lbl.style.background = `linear-gradient(135deg, ${pal[0]}, ${pal[1]})`;
      lbl.innerHTML = pObj.dataUrl
        ? `<img src="${pObj.dataUrl}" alt="#${idx + 1}"><span class="pp-pm-badge">#${idx + 1}</span>`
        : `<span class="pp-pm-badge">#${idx + 1}</span><span>＋ 选图</span>`;
      const markSlot = () => { pendingSingleSlot = idx; };
      lbl.addEventListener('pointerdown', markSlot);
      lbl.addEventListener('click', markSlot);

      const row = document.createElement('div');
      row.className = 'pp-pm-cap-row';
      const capSpan = document.createElement('span');
      capSpan.className = 'pp-pm-cap';
      capSpan.textContent = pObj.caption || '点击加寄语';
      const editBtn = document.createElement('button');
      editBtn.className = 'pp-pm-editcap';
      editBtn.textContent = '✎';
      editBtn.title = '修改寄语';
      editBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        focusedPhoto = pObj;
        document.getElementById('pp-in-cap').value = pObj.caption;
        capModal.classList.add('open');
      });
      row.appendChild(capSpan);
      row.appendChild(editBtn);

      slot.appendChild(lbl);
      slot.appendChild(row);
      grid.appendChild(slot);
    });
  }

  const photosModal = document.getElementById('pp-photos-modal');
  function openPhotosModal() {
    closeCatPopover();
    renderPhotoManagerGrid();
    photosModal.classList.add('open');
  }
  document.getElementById('pp-pm-x').onclick = document.getElementById('pp-pm-done').onclick = () => photosModal.classList.remove('open');
  document.getElementById('pp-pm-fp-txt')?.addEventListener('click', () => openFpTextModal());
  document.getElementById('pp-pm-goto-tree')?.addEventListener('click', () => {
    photosModal.classList.remove('open');
    updatePhotoBar(null); updateFpBar(false);
    Ai('pp-tree');
  });

  // First-Open Welcome / Photo Guide Popup (auto-shows once in edit mode so phone users immediately see how to swap photos!)
  const welcomeModal = document.getElementById('pp-welcome-modal');
  const closeWelcome = () => {
    welcomeModal?.classList.remove('open');
    try { sessionStorage.setItem('pp_wel_seen_dv1', '1'); } catch {}
  };
  document.getElementById('pp-wel-x')?.addEventListener('click', closeWelcome);
  document.getElementById('pp-wel-close')?.addEventListener('click', closeWelcome);
  document.getElementById('pp-wel-photos')?.addEventListener('click', () => { closeWelcome(); openPhotosModal(); });
  document.getElementById('pp-wel-sign')?.addEventListener('click', () => { closeWelcome(); Ai('pp-sign'); openSignModal(); });
  document.getElementById('pp-wel-ptxt')?.addEventListener('click', () => { closeWelcome(); openParticlePoemModal(); });
  document.getElementById('pp-wel-gift')?.addEventListener('click', () => { closeWelcome(); openGiftModal(); });
  document.getElementById('pp-wel-music')?.addEventListener('click', () => { setTimeout(closeWelcome, 180); });
  if (IS_INAPP_WEBVIEW) {
    const ww = document.getElementById('pp-wel-webview-warn');
    if (ww) ww.style.display = 'block';
  }
  if (!EXPORTED_GIFT_MODE) {
    let seenWel = false;
    try { seenWel = sessionStorage.getItem('pp_wel_seen_dv1') === '1'; } catch {}
    if (!seenWel) {
      setTimeout(() => {
        if (!isRecipientView() && !cinemaActive) welcomeModal?.classList.add('open');
      }, 500);
    }
  }

  function applyPhotoToSlot(file, slotIdx) {
    compressImage(file, 640, 0.86, (dataUrl, img) => {
      const pObj = polaroids[slotIdx % polaroids.length];
      if(!pObj.group.visible){pObj.group.visible=true;Pt.interactables.push(pObj.mesh)}
      pObj.img = img;
      if(!pObj.dataUrl)pObj.caption='我们的回忆';
      pObj.dataUrl = dataUrl;
      redrawPolaroid(pObj);
      persistAll();
      if (photosModal && photosModal.classList.contains('open')) renderPhotoManagerGrid();
    });
  }

  function handleFireplaceUpload(file) {
    compressImage(file, 1536, 0.92, (dataUrl, img) => {
      applyFireplaceImage(img, dataUrl, true);
      if (photosModal && photosModal.classList.contains('open')) {
        renderPhotoManagerGrid();
      } else {
        Ai('pp-fp');
        updateFpBar(true);
      }
    });
  }

  // Categorized Popover & Action Bar buttons
  document.getElementById('pp-snd-bgm')?.addEventListener('click', toggleCustomMusic);
  document.getElementById('pp-snd-upload')?.addEventListener('click', () => { setTimeout(closeCatPopover, 150); });
  document.getElementById('pp-act-fp')?.addEventListener('click', () => {
    closeCatPopover();
    Ai('pp-fp');
    updateFpBar(true);
  });
  document.getElementById('pp-act-photos')?.addEventListener('click', openPhotosModal);
  document.getElementById('pp-btn-open-pm')?.addEventListener('click', openPhotosModal);
  document.getElementById('pp-act-sign')?.addEventListener('click', () => {
    closeCatPopover();
    updatePhotoBar(null);
    updateFpBar(false);
    Ai('pp-sign');
    openSignModal();
  });
  document.getElementById('pp-act-cinema')?.addEventListener('click', () => setCinemaMode(!cinemaActive));
  document.getElementById('pp-act-gift')?.addEventListener('click', () => {
    closeCatPopover();
    openGiftModal();
  });

  document.getElementById('pp-btn-fp-reset')?.addEventListener('click', () => { resetFireplaceFrame(); renderPhotoManagerGrid(); });
  document.getElementById('pp-btn-fp-close')?.addEventListener('click', () => { updateFpBar(false); Ai(null); });
  document.getElementById('pp-in-fp')?.addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) handleFireplaceUpload(f);
    e.target.value = '';
  });

  document.getElementById('pp-music-toggle')?.addEventListener('click', toggleCustomMusic);

  document.getElementById('pp-in-photos').addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []).filter(isImageFile);
    if (!files.length) return;
    files.slice(0, polaroids.length).forEach(f => { applyPhotoToSlot(f, nextSlot); nextSlot = (nextSlot + 1) % polaroids.length; });
    Pt.spawnMagicBurst && Pt.spawnMagicBurst(new T.Vector3(-1.91, 2.0, -0.73), 36, 0xffd584, 1.3);
    He(`🎄 已将 ${Math.min(files.length, polaroids.length)} 张高清照片挂上圣诞树并保存！`, 3400);
    e.target.value = '';
  });

  document.getElementById('pp-btn-replace-one')?.addEventListener('pointerdown', () => {
    if (focusedPhoto) pendingSingleSlot = focusedPhoto.index;
  });
  document.getElementById('pp-in-single-photo').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    const targetIdx = pendingSingleSlot !== null ? pendingSingleSlot : (focusedPhoto ? focusedPhoto.index : null);
    if (f && targetIdx !== null) {
      applyPhotoToSlot(f, targetIdx);
      He(`🖼️ 已替换树上照片 #${targetIdx + 1}`);
    }
    pendingSingleSlot = null;
    e.target.value = '';
  });
  document.getElementById('pp-btn-close-photo').addEventListener('click', () => { updatePhotoBar(null); Ai(null); });

  document.getElementById('pp-in-music').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) loadCustomMusic(f);
    e.target.value = '';
  });

  // Signboard modal wiring
  const signModal = document.getElementById('pp-sign-modal');
  function openSignModal() {
    document.getElementById('pp-s-top').value = signState.top;
    document.getElementById('pp-s-en1').value = signState.en1;
    document.getElementById('pp-s-en2').value = signState.en2;
    document.getElementById('pp-s-cn1').value = signState.cn1;
    document.getElementById('pp-s-cn2').value = signState.cn2;
    document.getElementById('pp-s-ded').value = signState.dedication || '';
    document.getElementById('pp-s-cd').checked = !!signState.countdown;
    document.querySelectorAll('#pp-style-pills .pp-pill').forEach(p => p.classList.toggle('active', p.dataset.style === signState.style));
    signModal.classList.add('open');
  }
  const closeSign = (goHome = false) => {
    signModal.classList.remove('open');
    persistAll();
    if (goHome) Ai(null);
  };
  document.getElementById('pp-sign-x').onclick = () => closeSign(false);
  document.getElementById('pp-sign-save').onclick = () => { closeSign(false); He('🪧 大立牌文字已更新并自动保存！'); };
  document.getElementById('pp-sign-back').onclick = () => closeSign(true);
  for (const [id, key] of [['pp-s-top', 'top'], ['pp-s-en1', 'en1'], ['pp-s-en2', 'en2'], ['pp-s-cn1', 'cn1'], ['pp-s-cn2', 'cn2'], ['pp-s-ded', 'dedication']]) {
    document.getElementById(id).addEventListener('input', (e) => { signState[key] = e.target.value; redrawSignboard(); persistAll(); });
  }
  document.getElementById('pp-s-cd').addEventListener('change', (e) => {
    signState.countdown = !!e.target.checked; redrawSignboard(); persistAll();
  });
  document.querySelectorAll('#pp-style-pills .pp-pill').forEach(p => {
    p.onclick = () => {
      document.querySelectorAll('#pp-style-pills .pp-pill').forEach(x => x.classList.remove('active'));
      p.classList.add('active'); signState.style = p.dataset.style; redrawSignboard(); persistAll();
    };
  });

  // Fireplace frame inscription modal wiring
  const fpTxtModal = document.getElementById('pp-fptxt-modal');
  function openFpTextModal() {
    if (!fpState.dataUrl) {
      He('请先上传一张壁炉照片，再编辑画框底部文字 🖼️', 2600);
      return;
    }
    document.getElementById('pp-in-fpcap').value = fpState.caption || '';
    document.getElementById('pp-in-fpsub').value = fpState.sub || '';
    fpTxtModal.classList.add('open');
  }
  function refreshFpText(saveNow = true) {
    if (fpLoadedImg && fpState.dataUrl) {
      applyFireplaceImage(fpLoadedImg, fpState.dataUrl, false);
      if (saveNow) persistAll();
    }
  }
  document.getElementById('pp-btn-fp-text')?.addEventListener('click', openFpTextModal);
  document.getElementById('pp-fptxt-x').onclick = document.getElementById('pp-fptxt-cancel').onclick = () => fpTxtModal.classList.remove('open');
  document.getElementById('pp-in-fpcap').addEventListener('input', (e) => { fpState.caption = e.target.value; refreshFpText(true); });
  document.getElementById('pp-in-fpsub').addEventListener('input', (e) => { fpState.sub = e.target.value; refreshFpText(true); });
  document.getElementById('pp-fptxt-save').onclick = () => {
    fpState.caption = document.getElementById('pp-in-fpcap').value.trim();
    fpState.sub = document.getElementById('pp-in-fpsub').value.trim();
    refreshFpText(true);
    fpTxtModal.classList.remove('open');
    He('🖼️ 壁炉画框底部文字已更新并保存 ✨');
  };

  // Caption modal wiring
  const capModal = document.getElementById('pp-cap-modal');
  document.getElementById('pp-btn-edit-cap')?.addEventListener('click', () => {
    if (!focusedPhoto) return;
    document.getElementById('pp-in-cap').value = focusedPhoto.caption;
    capModal.classList.add('open');
  });
  document.getElementById('pp-cap-x').onclick = document.getElementById('pp-cap-cancel').onclick = () => capModal.classList.remove('open');
  document.getElementById('pp-cap-save').onclick = () => {
    if (focusedPhoto) {
      focusedPhoto.caption = document.getElementById('pp-in-cap').value.trim() || '圣诞快乐';
      redrawPolaroid(focusedPhoto);
      persistAll();
      focusedPhoto.mesh.userData.interact.label = `🖼️ 点击看特写 · ${focusedPhoto.caption} (#${focusedPhoto.index + 1})`;
      if (photoBar.classList.contains('show')) updatePhotoBar(focusedPhoto);
      if (photosModal && photosModal.classList.contains('open')) renderPhotoManagerGrid();
    }
    capModal.classList.remove('open');
  };

  // Particle Tree Right-Side Poem Editor Modal wiring
  const ptxtModal = document.getElementById('pp-ptxt-modal');
  function openParticlePoemModal() {
    document.getElementById('pp-in-pthead').value = particlePoemState.heading || '';
    document.getElementById('pp-in-ptto').value = particlePoemState.to || '';
    document.getElementById('pp-in-ptlines').value = particlePoemState.lines || '';
    ptxtModal.classList.add('open');
  }
  function saveParticlePoem() {
    particlePoemState.heading = document.getElementById('pp-in-pthead').value.trim() || 'Merry Christmas';
    particlePoemState.to = document.getElementById('pp-in-ptto').value.trim() || 'TO: 亲爱的你';
    particlePoemState.lines = document.getElementById('pp-in-ptlines').value;
    persistAll();
    if (ptShow && ptShow.syncText) ptShow.syncText();
  }
  document.getElementById('pp-pt-edit')?.addEventListener('click', openParticlePoemModal);
  document.getElementById('pp-act-ptxt')?.addEventListener('click', () => {
    closeCatPopover();
    openParticlePoemModal();
  });
  document.getElementById('pp-ptxt-x').onclick = document.getElementById('pp-ptxt-cancel').onclick = () => ptxtModal.classList.remove('open');
  for (const id of ['pp-in-pthead', 'pp-in-ptto', 'pp-in-ptlines']) {
    document.getElementById(id).addEventListener('input', saveParticlePoem);
  }
  document.getElementById('pp-ptxt-save').onclick = () => {
    saveParticlePoem();
    ptxtModal.classList.remove('open');
    He('✨ 粒子树右侧祝福文字已更新并保存！');
  };

  // Gift Letter + Preview + Single-File Export Modal
  const giftModal = document.getElementById('pp-gift-modal');
  function openGiftModal() {
    document.getElementById('pp-l-to').value = letterState.to;
    document.getElementById('pp-l-from').value = letterState.from;
    document.getElementById('pp-l-title').value = letterState.title;
    document.getElementById('pp-l-body').value = letterState.body;
    document.getElementById('pp-gift-title').value = letterState.pageTitle;
    document.getElementById('pp-gift-particle-intro').checked = letterState.playParticleIntro !== false;
    giftModal.classList.add('open');giftModal.querySelector('.pp-card').scrollTop=0;
  }
  function saveGiftInputs() {
    const oldName=letterState.to; letterState.to = document.getElementById('pp-l-to').value.trim() || '亲爱的你';
    if(particlePoemState.to==='TO: '+oldName)particlePoemState.to='TO: '+letterState.to; letterState.from = document.getElementById('pp-l-from').value.trim() || '陪你过冬的我';
    letterState.title = document.getElementById('pp-l-title').value.trim() || '写给你的圣诞夜';
    letterState.body = document.getElementById('pp-l-body').value;
    letterState.pageTitle = document.getElementById('pp-gift-title').value.trim() || '送给你的圣诞夜';
    letterState.playParticleIntro = !!document.getElementById('pp-gift-particle-intro').checked;
    persistAll();
  }
  for (const id of ['pp-l-to', 'pp-l-from', 'pp-l-title', 'pp-l-body', 'pp-gift-title']) {
    document.getElementById(id).addEventListener('input', saveGiftInputs);
  }
  document.getElementById('pp-gift-particle-intro').addEventListener('change', saveGiftInputs);
  document.getElementById('pp-gift-x').onclick = () => giftModal.classList.remove('open');

  document.getElementById('pp-gift-preview').addEventListener('click', () => {
    saveGiftInputs();
    giftModal.classList.remove('open');
    enterRecipientPreview();
  });

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = reject;
      r.readAsDataURL(blob);
    });
  }

  // Export Ready Modal + Apple iOS Native Share Sheet & Fresh-Gesture Download Flow!
  const exportReadyModal = document.getElementById('pp-export-ready-modal');
  let lastExportHtmlBlob = null;
  let lastExportDlUrl = null;
  let lastExportViewUrl = null;
  let lastExportFileName = '达文西圣诞平安夜-专属礼物（浏览器打开）.html';

  function cleanupExportUrls() {
    if (lastExportDlUrl) { try { URL.revokeObjectURL(lastExportDlUrl); } catch {} lastExportDlUrl = null; }
    if (lastExportViewUrl) { try { URL.revokeObjectURL(lastExportViewUrl); } catch {} lastExportViewUrl = null; }
  }

  document.getElementById('pp-exp-x')?.addEventListener('click', () => exportReadyModal.classList.remove('open'));
  document.getElementById('pp-exp-preview-tab')?.addEventListener('click', () => {
    if (!lastExportViewUrl) return;
    const w = window.open(lastExportViewUrl, '_blank');
    if (!w) window.location.href = lastExportViewUrl;
  });
  document.getElementById('pp-exp-share')?.addEventListener('click', async () => {
    if (!lastExportHtmlBlob) return;
    try {
      const file = new File([lastExportHtmlBlob], lastExportFileName, { type: 'text/html' });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: letterState.pageTitle || '达文西圣诞平安夜',
          text: '送你一份专属 3D 圣诞夜礼物，先下载再用浏览器打开即可拆信 🎄',
        });
        He('🎉 已唤起系统分享，可选择「存储到“文件”」或发给好友！', 3600);
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
    // Fallback when navigator.share is unavailable (e.g. iOS local file://): trigger direct native <a download>!
    document.getElementById('pp-exp-dl')?.click();
  });

  document.getElementById('pp-gift-go').addEventListener('click', async () => {
    saveGiftInputs();
    const btn = document.getElementById('pp-gift-go');
    const title = letterState.pageTitle || '达文西圣诞平安夜';
    const incMusic = document.getElementById('pp-gift-inc-music').checked;
    btn.disabled = true;
    btn.textContent = '正在打包中……';
    try {
      if(pending) throw Error('还有素材正在读取，请稍后再试');
      const bundle=window.studioBundle;
      const decode=b=>new TextDecoder().decode(Uint8Array.from(atob(b),c=>c.charCodeAt(0)));
      const htmlText=bundle?decode(bundle.shell):await (await fetch('./index.html')).text();
      const addonsText=bundle?decode(bundle.source):await (await fetch('./parlour_addons.js')).text();
      if(!htmlText.includes('<script src="./parlour_addons.js"><\/script>')||!addonsText.includes('__initParlourAddons'))throw Error('模板不完整');
      let musicDataUrl=null;
      if(incMusic){
        if(uploadedAudioFile)musicDataUrl=await blobToDataUrl(uploadedAudioFile);
        else if(bundle)musicDataUrl=bundle.music;
        else {const r=await fetch(currentMusicUrl);if(!r.ok)throw Error('缺少音乐');musicDataUrl=await blobToDataUrl(await r.blob());}
        await checkSound(musicDataUrl);
      }
      if(extras.voice)await checkSound(extras.voice);
      const giftPreset = {
        giftMode: true, extras,
        title,
        quality: qualityMode,
        sign: signState,
        letter: letterState,
        particlePoem: particlePoemState,
        fireplacePhoto: fpState.dataUrl ? { dataUrl: fpState.dataUrl, aspect: fpState.aspect, caption: fpState.caption, sub: fpState.sub } : null,
        captions: polaroids.map(p => p.caption),
        photos: polaroids.map(p => p.dataUrl || null),
        musicDataUrl,
        musicName: currentMusicName,
      };
      let cover='';
      try{
        composer.render();
        const cv=document.createElement('canvas'),src=renderer.domElement;
        const factor=Math.min(1,1500/Math.max(src.width,src.height));
        cv.width=Math.round(src.width*factor);cv.height=Math.round(src.height*factor);
        cv.getContext('2d').drawImage(src,0,0,cv.width,cv.height);
        cover=cv.toDataURL('image/jpeg',.88);
      }catch{}
      const packed=packageParlour(htmlText,addonsText,giftPreset,cover);

      cleanupExportUrls();
      lastExportFileName = `${title.replace(/[\\/:*?"<>|]/g, '_')}-专属礼物（浏览器打开）.html`;
      lastExportHtmlBlob = new Blob([packed], { type: 'text/html;charset=utf-8' });
      // application/octet-stream forces iOS Safari to pop up its native "Download file?" prompt on fresh user tap!
      const dlBlob = new Blob([packed], { type: IS_IOS ? 'application/octet-stream' : 'text/html;charset=utf-8' });
      lastExportDlUrl = URL.createObjectURL(dlBlob);
      lastExportViewUrl = URL.createObjectURL(lastExportHtmlBlob);

      const sizeMb = (lastExportHtmlBlob.size / (1024 * 1024)).toFixed(2);
      const dlAnchor = document.getElementById('pp-exp-dl');
      const shareBtn = document.getElementById('pp-exp-share');
      const iosTip   = document.getElementById('pp-exp-ios-tip');
      const metaEl   = document.getElementById('pp-exp-meta');

      if (dlAnchor) {
        dlAnchor.href = lastExportDlUrl;
        dlAnchor.download = lastExportFileName;
      }
      if (metaEl) {
        metaEl.innerHTML = `文件名：<b>${lastExportFileName}</b>（约 ${sizeMb} MB${musicDataUrl ? '，已含音乐' : '，未嵌音乐'}）`;
      }
      let canNativeFileShare = false;
      try {
        const testFile = new File([lastExportHtmlBlob], lastExportFileName, { type: 'text/html' });
        canNativeFileShare = !!(navigator.share && navigator.canShare && navigator.canShare({ files: [testFile] }));
      } catch {}
      if (shareBtn) shareBtn.style.display = canNativeFileShare ? 'flex' : 'none';

      if (iosTip) {
        if (IS_IOS && IS_INAPP_WEBVIEW) {
          iosTip.style.display = 'block';
          iosTip.innerHTML = '⚠️ <b>苹果微信 / 夸克 / 抖音内置浏览器限制</b>：苹果系统会拦截 App 内置页面的下载。请点右上角「···」选 <b>「在 Safari 中打开」</b> 再点下方下载按钮。';
        } else if (IS_IOS) {
          iosTip.style.display = 'block';
          iosTip.innerHTML = '🍎 <b>苹果手机保存一步到位</b>：苹果系统要求你<b>亲自再点一下下方绿色/红色按钮</b>，点完就会弹出原生「下载 / 存储到文件」提示框！';
        } else {
          iosTip.style.display = 'none';
        }
      }

      giftModal.classList.remove('open');
      exportReadyModal.classList.add('open');

      if (!IS_IOS) {
        const a = document.createElement('a');
        a.href = lastExportDlUrl;
        a.download = lastExportFileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        He('🎁 礼物已生成！如未自动下载，请直接点击弹窗里的保存按钮。', 6000);
      } else {
        He('🍎 礼物已打包完成！请点弹窗里的按钮弹出苹果下载/保存框', 5000);
      }
    } catch (e) {
      alert('打包失败，未生成文件。' + (e && e.message ? e.message : '请检查素材后重试'));
    } finally {
      btn.disabled = false;
      btn.textContent = '🎁 导出单文件 HTML';
    }
  });

  // Drag-and-drop images or audio directly anywhere on the window (edit mode only)
  window.addEventListener('dragover', e => { if (!isRecipientView()) e.preventDefault(); });
  window.addEventListener('drop', (e) => {
    if (isRecipientView()) return;
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files || []);
    const imgs = files.filter(f => f.type.startsWith('image/'));
    const aud = files.find(f => f.type.startsWith('audio/'));
    if (imgs.length) {
      if (focusedFp && imgs.length === 1) {
        handleFireplaceUpload(imgs[0]);
      } else {
        imgs.slice(0, polaroids.length).forEach(f => { applyPhotoToSlot(f, nextSlot); nextSlot = (nextSlot + 1) % polaroids.length; });
        He(`🎄 拖入成功！已将 ${imgs.length} 张高清照片挂进圣诞树`);
      }
    }
    if (aud) loadCustomMusic(aud);
  });

  document.head.insertAdjacentHTML('beforeend',`<style>
  body.pp-recipient-view :is(#control-dock,#pp-dock-restore,#pp-top-right-bar,#wallpaper-clock,#wall-palette){display:none!important}
  body.pp-recipient-view #pp-mobile-views{left:50%;transform:translateX(-50%);bottom:24px}
  body.pp-recipient-view #btn-exit-table{top:64px!important;left:12px!important}
  body.pp-recipient-view #pp-music-pill{max-width:48vw}
  body.pp-recipient-view #pp-music-name{max-width:22vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  body.pp-recipient-view #pp-reread-pill{top:14px;right:12px;left:auto}
  body.pp-preview-mode #pp-preview-banner{top:64px;z-index:250}
  #pp-gift-modal .pp-card{max-width:510px;max-height:90dvh;box-sizing:border-box}
  #pp-gift-modal details{border-block:1px solid #bb996667;margin:14px 0;padding:10px 0}
  #pp-gift-modal summary{cursor:pointer;color:#832731;font:600 15px serif}
  .noel-action,#met-day{border:1px solid #b99965;border-radius:9px;background:#fffbef;color:#653121;font:14px inherit;padding:8px 11px;cursor:pointer;max-width:100%}
  .noel-line{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:8px 0;font-size:12px}
  #memory-view{border:0;border-radius:5px;background:#fff7e5;padding:15px;color:#492720;max-width:82vw;max-height:87dvh;text-align:center;box-shadow:0 25px 75px #000a;margin:auto;pointer-events:auto}
  #memory-view::backdrop{background:#0c0708d9;backdrop-filter:blur(7px)}
  #memory-view img{width:min(73vw,50vh,460px);height:min(73vw,50vh,460px);object-fit:contain;background:#241a16;display:block;margin:auto}
  #memory-view p{font:19px/1.6 serif;margin:14px auto;max-width:76vw;overflow-wrap:anywhere}
  #final-wish{position:fixed;inset:auto 5% 21%;text-align:center;pointer-events:none;font:600 clamp(18px,3vw,32px)/1.7 serif;letter-spacing:.08em;color:#fff3ce;text-shadow:0 2px 6px black,0 0 18px #ff9c45;opacity:0;transition:opacity .8s;z-index:110}
  #voice-btn{margin:8px auto;color:#832731}
  #name-dust{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:3}
  #name-dust[hidden],#voice-btn[hidden]{display:none!important}
  #days-text{color:#843323;font:600 15px serif;text-align:center;margin:6px}
  #days-text:empty{display:none}
  </style>`);
  document.body.insertAdjacentHTML('beforeend',`<dialog id="memory-view"><img alt="回忆照片"><p></p><button class="noel-action" id="mem-prev">‹ 上一张</button> <button class="noel-action" id="mem-close">收起</button> <button class="noel-action" id="mem-next">下一张 ›</button></dialog><div id="final-wish"></div>`);
  el('pp-lp-body').insertAdjacentHTML('beforebegin','<div id="days-text"></div><button class="noel-action" id="voice-btn" hidden>听语音祝福</button>');
  function syncVoice(){
    if(!el('voice-btn'))return;
    el('voice-btn').hidden=!extras.voice;
    el('days-text').textContent=anniversary();
  }
  syncVoice();if(!currentMusicUrl)el('pp-music-pill').style.display='none';
  function stopVoice(){
    if(voice){voice.pause();voice.currentTime=0}
    if(customAudio)customAudio.volume=1;
    el('voice-btn').textContent='再听一次';
  }
  function playVoice(){
    if(!extras.voice)return;
    stopVoice();
    voice=new Audio(extras.voice);
    voice.onended=stopVoice;
    if(customAudio)customAudio.volume=.16;
    el('voice-btn').textContent='停止语音';
    voice.play().catch(()=>{stopVoice();He('请点击信上的按钮播放语音')});
  }
  el('voice-btn').onclick=()=>voice&&!voice.paused?stopVoice():playVoice();
  const memory=el('memory-view');
  let current=0;
  function showMemory(i){
    const visible=polaroids.filter(p=>p.group.visible);
    if(!visible.length)return;
    const p=visible[current=(i+visible.length)%visible.length];
    memory.querySelector('img').src=p.dataUrl||p.canvas.toDataURL();
    memory.querySelector('p').textContent=p.caption;
    if(!memory.open)memory.showModal();
  }
  el('mem-prev').onclick=()=>showMemory(current-1);
  el('mem-next').onclick=()=>showMemory(current+1);
  el('mem-close').onclick=()=>memory.close();
  memory.onclick=e=>{if(e.target===memory)memory.close()};
  if(!PRESET){
    el('pp-gift-particle-intro').parentElement.insertAdjacentHTML('afterend',`<details><summary>专属惊喜</summary>
      <label class="pp-check"><input id="spark-name" type="checkbox">开场用星光写出收件人称呼</label>
      <label for="met-day">相识日期 · 留空显示原来的圣诞倒计时</label>
      <input type="date" id="met-day">
      <label for="wish-input">点亮树顶星星后，烟花下出现的那句话</label>
      <input type="text" maxlength="42" id="wish-input">
      <label>拆信时播放的语音祝福</label>
      <div class="noel-line"><input id="voice-file" type="file" accept="audio/*" class="pp-hidden-input"><label class="noel-action pp-upload-lbl" id="pick-voice" for="voice-file">上传录音</label><button class="noel-action" id="clear-voice">移除</button><span id="voice-file-name"></span></div>
      <p class="pp-hint">点树上的照片可改配文。收信人能翻看每一张。</p></details>`);
    el('met-day').value=extras.date;el('spark-name').checked=extras.name;el('wish-input').value=extras.wish;
    el('met-day').onchange=e=>{extras.date=e.target.value;redrawSignboard();persistAll()};
    el('wish-input').oninput=e=>{extras.wish=e.target.value;persistAll()};
    el('spark-name').onchange=e=>{extras.name=e.target.checked;persistAll()};
    el('voice-file-name').textContent=extras.voiceName;
    el('voice-file').onchange=async e=>{
      const file=e.target.files[0];if(!file)return;
      pending++;el('clear-voice').disabled=el('pick-voice').disabled=true;
      try{
        const data=await blobToDataUrl(file);await checkSound(data);
        extras.voice=data;el('voice-file-name').textContent=extras.voiceName=file.name;persistAll()
      }catch{alert('录音无法播放，请换一个音频文件。')}
      finally{pending--;e.target.value='';el('clear-voice').disabled=el('pick-voice').disabled=false}
    };
    el('clear-voice').onclick=()=>{stopVoice();extras.voice=extras.voiceName=el('voice-file-name').textContent='';persistAll()};
    const restore=document.createElement('button');
    restore.className='noel-action';restore.textContent='恢复标准模板';
    restore.onclick=async()=>{
      if(!db||pending){alert('请等素材加载完毕后再试。');return}
      if(!confirm('将清除本机当前草稿，恢复模板照片、文字及音乐。已导出的礼物不受影响。'))return;
      await lastSave;
      const tx=db.transaction('drafts','readwrite');
      tx.oncomplete=()=>location.reload();
      tx.onabort=()=>alert('未能恢复，请重试。');
      tx.objectStore('drafts').delete(draftKey);
    };
    giftModal.querySelector('details').append(restore);
  }

  const nameLayer=document.createElement('canvas');
  nameLayer.id='name-dust';nameLayer.hidden=true;el('pp-ptree-stage').append(nameLayer);
  let dots=[],nameDuration=0;
  const ink=nameLayer.getContext('2d');
  function prepareName(){
    nameDuration=extras.name?3.15:0; nameLayer.hidden=!nameDuration;if(!nameDuration)return;
    const w=nameLayer.width=1440,h=nameLayer.height=Math.round(w*innerHeight/innerWidth);
    const word=letterState.to.trim()||'亲爱的你';
    ink.textAlign='center';ink.textBaseline='middle';ink.font='bold 184px '+SERIF;
    ink.font='bold '+Math.floor(Math.min(184,184*1160/ink.measureText(word).width))+'px '+SERIF;
    ink.fillStyle='#fff';ink.fillText(word,w/2,h*.47);
    const data=ink.getImageData(0,0,w,h).data; dots=[];
    for(let y=Math.max(0,Math.floor(h*.47)-135);y<h*.47+135&&y<h;y+=3){
      for(let x=0;x<w;x+=3)if(data[(y*w+x)*4+3]>80){
        const a=Math.random()*Math.PI*2,r=160+Math.random()*660;
        dots.push([x,y,Math.cos(a)*r,Math.sin(a)*r,Math.random()]);
      }
    }
    ink.clearRect(0,0,w,h);
  }
  function drawName(t){
    const w=nameLayer.width,h=nameLayer.height;
    ink.clearRect(0,0,w,h);
    const f=Math.max(0,Math.min(1,(t-2.05)/1.1));
    for(const [x,y,dx,dy,k] of dots){
      const a=Math.max(0,1-(t-k*.34)/1.22)**3, b=f*f;
      ink.fillStyle=k>.65?'#ffc5c6':'#ffe9ba';
      ink.globalAlpha=Math.min(1,t*2)*(1-f*f)*(.83+.17*Math.sin(9*t+32*k));
      ink.fillRect(x+dx*a+(w/2-x+dx*.23)*b,y+dy*a+(h*.71-y+dy*.08)*b,2+k*2,2+k*2);
    }
    ink.globalAlpha=1;
  }
  const pane=Pt.interactables.find(o=>o.userData.interact?.type==='window');
  const sky=document.createElement('canvas');sky.width=640;sky.height=960;
  const g=sky.getContext('2d'),tex=new T.CanvasTexture(sky);
  tex.colorSpace=T.SRGBColorSpace;
  const lights=new T.Mesh(new T.PlaneGeometry(2.45,3.85),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
  lights.position.set(0,2.55,-.54);lights.visible=false;pane?.parent.add(lights);
  let start=-1,timer;
  const bursts=Array.from({length:7},(_,i)=>({
    x:(i%2?185:455)+Math.random()*50-25,y:255+Math.random()*270,delay:i*.69,
    color:['#ffce67','#fb849c','#b3faff'][i%3],
    stars:Array.from({length:85},()=>[Math.random()*6.283,65+Math.random()*185])
  }));
  function fireworks(){
    Ai('pp-window');start=performance.now()+650;lights.visible=true;
    const wish=el('final-wish');wish.textContent=extras.wish;wish.style.opacity=1;
    clearTimeout(timer);timer=setTimeout(()=>{wish.style.opacity=0;if(ct.detailView==='pp-window')Ai(null)},7500);
  }
  P.onFrame.push(()=>{
    if(!lights.visible)return;
    const t=(performance.now()-start)/1000;
    if(t>6.5){lights.visible=false;return}
    g.clearRect(0,0,640,960);
    for(const b of bursts){
      const age=t-b.delay;if(age<0||age>1.85)continue;
      g.strokeStyle=b.color;g.lineWidth=4;g.shadowBlur=7;g.shadowColor=b.color;g.globalAlpha=Math.max(0,1-age/1.85);g.beginPath();
      for(const [a,v] of b.stars){
        for(const j of [Math.max(0,age-.14),age]){
          const r=v*(1-Math.exp(-j*2.3)),x=b.x+Math.cos(a)*r,y=b.y+Math.sin(a)*r+58*j*j;
          if(j===age)g.lineTo(x,y);else g.moveTo(x,y);
        }
      }
      g.stroke();
    }
    tex.needsUpdate=true;
  });
  if(!pane)console.warn('未找到窗景');



  if(note){
    requestAnimationFrame(()=>{
      if(!renderer.getContext().isContextLost())document.documentElement.classList.add('in-room');
    });
  }
};

// The preview must remain readable even in viewers that never run JavaScript.
function packageParlour(shell,source,preset,cover){
  const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const photo=src=>/^data:image\/(jpeg|png|webp);base64,/i.test(src||'')?src:'';
  const letter=preset.letter;
  const hero=photo(cover)||photo(preset.fireplacePhoto?.dataUrl)||photo(preset.photos.find(Boolean));
  const gallery=preset.photos.map((s,i)=>photo(s)?`<figure><img src="${esc(s)}" alt="${esc(preset.captions[i])}"><figcaption>${esc(preset.captions[i])}</figcaption></figure>`:'').join('');
  const mobile=`<style id="snow-style">
  html:not(.in-room) body>:not(#snow-note){display:none!important}
  html:not(.in-room),html:not(.in-room) body{height:auto!important;overflow:auto!important;touch-action:auto!important;background:#112c26!important}
  html.in-room #snow-note{display:none!important}
  #snow-note{position:relative;z-index:2147483640;margin:auto;width:100%;max-width:620px;box-sizing:border-box;background:#faf2dd;color:#42281d;letter-spacing:.03em;font:16px/1.85 Georgia,"Songti SC",serif;text-align:center;overflow-wrap:anywhere;user-select:text}
  #snow-note *{box-sizing:border-box;margin:0;padding:0}
  #snow-note img{display:block;width:100%;max-width:100%}
  #snow-note header{background:#122d25;color:#f4d096;padding:22px 12px 20px;font:13px/1.6 Georgia,serif;letter-spacing:.23em}
  #snow-note header strong{display:block;font-size:24px;letter-spacing:.1em;color:#ffebbc;margin-top:6px}
  #snow-note .room-shot{max-height:65vh;object-fit:cover;object-position:center 48%}
  #snow-note article{margin:14px;border:1px solid #cda968;padding:21px 6%;text-align:left}
  #snow-note h1{text-align:center;color:#872c28;font-size:24px;line-height:1.45;margin:0 0 16px}
  #snow-note p{white-space:pre-wrap;line-height:1.85}
  #snow-note aside{text-align:right;color:#852c23;margin-top:14px}
  #snow-note .albums{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:12px 18px 24px}
  #snow-note figure{background:#fffdf7;padding:6px;box-shadow:0 3px 8px #603f2526;align-self:center}
  #snow-note figcaption{font-size:13px;margin:5px 0 1px}
  #snow-note footer{padding:22px;background:#122d25;color:#f8ddac;font-size:17px}
  #snow-note small{display:block;padding:12px 18px;font:13px/1.6 sans-serif;color:#735337}
  </style><main id="snow-note">
  <header>✦　MERRY CHRISTMAS　✦<strong>To · ${esc(letter.to)}</strong></header>
  <small style="background:#92222b;color:#fff6da;font-size:16px;font-weight:bold">⚠ 请先下载文件，再用浏览器打开<br>才能体验完整动画和互动</small>
  ${hero?'<img class="room-shot" width="100%" src="'+esc(hero)+'" alt="达文西圣诞平安夜">':''}
  <article><h1>${esc(letter.title)}</h1><p>${esc(letter.to)}：<br>${esc(letter.body).replace(/\r?\n/g,'<br>')}</p><aside>—— ${esc(letter.from)}</aside></article>
  ${gallery?'<div class="albums">'+gallery+'</div>':''}
  <footer>✦<br>${esc(preset.extras?.wish||'圣诞快乐')}</footer>
  </main>`;
  // Reuse the visible gallery as the source of the 3D photographs.
  const compact={...preset,photos:preset.photos.map(s=>!!s)};
  const json=JSON.stringify(compact).replace(/</g,'\\u003c');
  const script='<script>window.__GIFT_PRESET__='+json+';<\/script>\n<script>'+source.replace(/<\/script/gi,'<\\/script')+'<\/script>';
  const at=shell.lastIndexOf('<body>');
  if(at<0)throw Error('缺少页面主体');
  const body=shell.slice(0,at+6)+mobile+shell.slice(at+6);
  return body.replace('<script src="./parlour_addons.js"><\/script>',()=>script);
}


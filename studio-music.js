(() => {
  if(window.parent!==window && new URLSearchParams(location.search).has('embeddedPreview')){
    const report=()=>{const active=Boolean(document.querySelector('#linked-video-dialog[open],#screen[open],iframe[src*="youtube-nocookie.com/embed/"],iframe[src*="youtube.com/embed/"]')||[...document.querySelectorAll('video,audio')].some(m=>!m.paused&&!m.ended));parent.postMessage({type:'muvesa-preview-media',active},location.origin)};
    for(const e of ['play','pause','ended','close'])document.addEventListener(e,report,true);
    new MutationObserver(report).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','src']});
    document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;if(a.id==='builder-close'){e.preventDefault();parent.postMessage({type:'muvesa-preview-close'},location.origin);return}const u=new URL(a.href,location.href);if(u.origin===location.origin&&u.pathname!==location.pathname){e.preventDefault();parent.postMessage({type:'muvesa-preview-navigate',url:u.href},location.origin)}},true);
    report();return;
  }
  const key = 'muvesa-music-enabled';
  const positionKey = 'muvesa-music-position';
  const read = name => {
    try { return sessionStorage.getItem(name); } catch { return null; }
  };
  const write = (name, value) => {
    try { sessionStorage.setItem(name, value); } catch {}
  };

  const music = new Audio();
  music.loop = true;
  music.preload = 'none';
  music.volume = 0.28;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'muvesa-music-toggle';

  const style = document.createElement('style');
  style.textContent = `
    .muvesa-music-toggle{position:fixed;z-index:95;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));box-sizing:border-box;inline-size:48px;block-size:48px;padding:11px;display:grid;place-items:center;text-align:center;overflow-wrap:anywhere;border:1px solid #e9c891;background:#17101e;color:#ffecd2;border-radius:50%;font:600 .88rem/1.3 system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 24px #0006}
    body .muvesa-music-toggle:not([hidden]){position:fixed!important;inline-size:48px!important;block-size:48px!important;width:48px!important;height:48px!important;min-width:48px!important;max-width:48px!important;min-height:48px!important;max-height:48px!important;padding:11px!important;border-radius:50%!important;right:max(14px,env(safe-area-inset-right))!important;bottom:max(14px,env(safe-area-inset-bottom))!important;top:auto!important;display:grid;place-items:center}
    .muvesa-music-toggle svg{display:block;pointer-events:none}
    .muvesa-music-toggle[hidden]{display:none!important}
    .muvesa-music-toggle[aria-pressed="true"]{background:#ead1a5;color:#201426}
    .muvesa-music-toggle:focus-visible{outline:2px solid white;outline-offset:3px}
    #lookaround[open] .muvesa-music-toggle{top:auto;bottom:max(14px,env(safe-area-inset-bottom));z-index:5}
    #lookaround[open]:not([data-playing]) .lookaround-controls{padding-bottom:calc(3.5rem + 24px + env(safe-area-inset-bottom))}
  `;
  document.head.append(style);

  const credit = document.createElement('p');
  credit.className = 'muvesa-music-credit';
  credit.style.cssText = 'font:0.78rem/1.5 system-ui,sans-serif;margin:16px 0;color:inherit';
  const track = document.createElement('a');
  track.href = 'https://www.incompetech.com/music/royalty-free/index.html?isrc=USUAN1300033';
  track.textContent = 'Clean Soul by Kevin MacLeod';
  const license = document.createElement('a');
  license.href = 'https://creativecommons.org/licenses/by/4.0/';
  license.textContent = 'CC BY 4.0';
  credit.append('Website music: ', track, ' · ', license, ' · Excerpt edited for looping and volume.');
  const footer = document.querySelector('footer');
  if (footer) footer.append(credit);
  else {
    const wrapper = document.createElement('footer');
    wrapper.style.cssText = 'max-width:1140px;margin:0 auto;padding:0 16px 12px';
    wrapper.append(credit);
    document.body.append(wrapper);
  }


  const cinema = document.getElementById('lookaround');
  const intro = document.getElementById('master-logo');
  const introStage = intro?.closest('#top');
  const introSkipped = () => !intro || introStage?.inert ||
    document.documentElement.classList.contains('skip-premiere');
  let enabled = read(key) !== 'off';
  let pending = null;
  let blocked = false;
  let failed = false;

  function audioInUse() {
    const screen = document.querySelector('#screen[open], #studio-showreel[open], #linked-video-dialog[open]');
    const embedded = document.querySelector('iframe[src*="youtube-nocookie.com/embed/"],iframe[src*="youtube.com/embed/"]');
    const native = [...document.querySelectorAll('video, audio')].some(media =>
      !media.matches('#master-logo, #world-ripple') && !media.paused && !media.ended
    );
    return Boolean(screen || embedded || native || window.muvesaPreviewMediaActive);
  }

  function draw() {
    button.hidden = !introSkipped();
    const surface = [...document.querySelectorAll('dialog[open]')].at(-1) || document.body;
    if (button.parentElement !== surface) surface.append(button);
    button.setAttribute('aria-pressed', String(enabled && !blocked && !failed));
    const on=enabled&&!blocked&&!failed;
    const label=failed?'Retry music':on?'Pause music':'Play music';
    const icon=on?'<path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>':'<path d="m16 9 5 6m0-6-5 6"/>';
    const markup='<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/>'+icon+'</svg>';
    if(button.dataset.icon!==String(on)){button.innerHTML=markup;button.dataset.icon=String(on)}
    button.setAttribute('aria-label',label);button.title=label;
  }

  function prepareMusic() {
    if (music.getAttribute('src')) return;
    music.src = '/media/muvesa-ambient.mp3?v=clean-soul-soft';
    const start = Number(read(positionKey));
    if (Number.isFinite(start) && start > 0) {
      const restore=()=>{try{music.currentTime=Number.isFinite(music.duration)&&music.duration>0?start%music.duration:start}catch{}};
      if(music.readyState>=1)restore();else music.addEventListener('loadedmetadata',restore,{once:true});
    }
  }

  function sync() {
    if (!enabled || !introSkipped() || document.hidden || audioInUse()) {
      music.pause();
    } else if (music.paused && !pending && !blocked && !failed) {
      prepareMusic();
      pending = music.play().then(() => {
        if (!enabled || document.hidden || audioInUse()) music.pause();
        else write(key, 'on');
      }).catch(error => {
        blocked = error.name === 'NotAllowedError';
        failed = !blocked && error.name !== 'AbortError';
      }).finally(() => {
        pending = null;
        draw();
      });
    }
    draw();
  }

  button.addEventListener('click', () => {
    enabled = blocked || failed || !enabled;
    blocked = false;
    failed = false;
    if (enabled && music.error) music.load();
    write(key, enabled ? 'on' : 'off');
    sync();
  });

  if (!introSkipped()) {
    const bufferMusic = () => {
      if (!enabled) return;
      music.preload = 'auto';
      prepareMusic();
    };
    if (!intro.paused) bufferMusic();
    else intro.addEventListener('playing', bufferMusic, {once: true});

    const introObserver = new MutationObserver(() => {
      if (introSkipped()) {
        introObserver.disconnect();
        sync();
      }
    });
    introObserver.observe(introStage, {attributes: true, attributeFilter: ['inert']});
    introObserver.observe(document.documentElement, {attributes: true, attributeFilter: ['class']});
  }

  function retryAfterInteraction(event) {
    if (!blocked || !enabled || !introSkipped() || button.contains(event.target) || audioInUse()) return;
    blocked = false;
    sync();
  }
  document.addEventListener('click', retryAfterInteraction);

  ['play', 'pause', 'ended', 'volumechange', 'close'].forEach(type => {
    document.addEventListener(type, sync, true);
  });
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('muvesa:preview-media',sync);
  window.addEventListener('pageshow', () => {
    enabled = read(key) === 'on' || enabled && read(key) !== 'off';
    sync();
  });
  function saveMusicState(){
    write(key,enabled?'on':'off');
    if(music.getAttribute('src')&&music.readyState>=1&&Number.isFinite(music.currentTime))write(positionKey,String(music.currentTime));
  }
  document.addEventListener('click',event=>{
    const link=event.target.closest?.('a[href]');if(!link||event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||link.target==='_blank')return;
    try{const url=new URL(link.href,location.href);if(url.origin===location.origin&&(url.pathname!==location.pathname||url.search!==location.search))saveMusicState()}catch{}
  },true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)saveMusicState()});
  window.addEventListener('pagehide', () => {saveMusicState();music.pause();});

  const observer = new MutationObserver(records => {
    const playerChanged = records.some(record => record.type === 'attributes' ||
      [...record.addedNodes, ...record.removedNodes].some(node =>
        node.nodeType === 1 && (node.matches('iframe,video,audio') || node.querySelector('iframe,video,audio'))
      ));
    if (playerChanged) sync();
  });
  observer.observe(document.body, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['src', 'open']
  });
  sync();
})();

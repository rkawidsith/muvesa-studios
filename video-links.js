(() => {
  const youtubeHosts = new Set(['www.youtube.com', 'youtube.com', 'm.youtube.com', 'youtu.be']);
  const embedOrigin = 'https://www.youtube-nocookie.com';
  let dialog;
  let sourceLink;
  let sourceScroll;
  let player;
  let animation;
  let youtubeApi;
  let playbackTimer;

  // Single active video across native and YouTube players.
  function pauseOtherVideos(active) {
    document.querySelectorAll('video').forEach(v => { if(v !== active && !v.paused) v.pause(); });
    document.querySelectorAll('iframe').forEach(f => {
      if(f === active) return;
      try {
        const u = new URL(f.src, location.href);
        if(!['https://www.youtube.com','https://www.youtube-nocookie.com'].includes(u.origin) || !u.pathname.startsWith('/embed/')) return;
        f.contentWindow?.postMessage(JSON.stringify({event:'command',func:'pauseVideo',args:[]}),u.origin);
      } catch {}
    });
  }
  document.addEventListener('play', e => {
    if(e.target instanceof HTMLVideoElement) pauseOtherVideos(e.target);
  }, true);
  window.addEventListener('message', e => {
    if(!['https://www.youtube.com','https://www.youtube-nocookie.com'].includes(e.origin)) return;
    const frame = Array.from(document.querySelectorAll('iframe')).find(f => f.contentWindow === e.source);
    if(!frame) return;
    let d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch { return; }
    if(d?.event === 'onStateChange' && d.info === 1 || d?.event === 'infoDelivery' && d.info?.playerState === 1) pauseOtherVideos(frame);
  });
  function subscribeFrame(f) {
    try {
      const u = new URL(f.src,location.href);
      if(!['https://www.youtube.com','https://www.youtube-nocookie.com'].includes(u.origin) || !u.pathname.startsWith('/embed/')) return;
      const listen = () => {
        f.contentWindow?.postMessage(JSON.stringify({event:'listening',id:f.id||'muvesa-player'}),u.origin);
        f.contentWindow?.postMessage(JSON.stringify({event:'command',func:'addEventListener',args:['onStateChange']}),u.origin);
      };
      listen(); f.addEventListener('load',listen,{once:true});
    } catch {}
  }
  const watchFrames = () => {
    document.querySelectorAll('iframe').forEach(subscribeFrame);
    new MutationObserver(records => {
      for(const r of records) {
        if(r.type==='attributes' && r.target instanceof HTMLIFrameElement) subscribeFrame(r.target);
        for(const n of r.addedNodes) if(n instanceof Element) {
          if(n instanceof HTMLIFrameElement) subscribeFrame(n);
          n.querySelectorAll('iframe').forEach(subscribeFrame);
        }
      }
    }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
  };
  if(document.body) watchFrames(); else document.addEventListener('DOMContentLoaded',watchFrames,{once:true});
  function videoId(url) {
    if (url.protocol !== 'https:' || !youtubeHosts.has(url.hostname)) return null;
    const id = url.hostname === 'youtu.be'
      ? url.pathname.slice(1)
      : url.pathname === '/watch' ? url.searchParams.get('v') : null;
    return id && /^[\w-]{11}$/.test(id) ? id : null;
  }

  function loadPlayerApi() {
    if (window.YT?.Player) return Promise.resolve(window.YT);
    youtubeApi ??= new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady;
      const script = document.createElement('script');
      const restore = () => { window.onYouTubeIframeAPIReady = previous; };
      window.onYouTubeIframeAPIReady = () => {
        restore();
        resolve(window.YT);
        previous?.();
      };
      script.src = 'https://www.youtube.com/iframe_api';
      script.onerror = () => {
        restore();
        script.remove();
        reject(new Error('YouTube controls unavailable'));
      };
      document.head.append(script);
    }).catch(error => {
      youtubeApi = null;
      throw error;
    });
    return youtubeApi;
  }

  function animateScreen(frame, thumbnail, returning) {
    if (!thumbnail || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const screen = frame.getBoundingClientRect();
    const original = thumbnail.getBoundingClientRect();
    if (!screen.width || !screen.height || !original.width || !original.height) return;
    const transform = `translate(${original.left - screen.left}px,${original.top - screen.top}px) scale(${original.width / screen.width},${original.height / screen.height})`;
    const keyframes = returning ? ['none', transform] : [transform, 'none'];
    return frame.animate({transform: keyframes, transformOrigin: 'top left'}, {duration: 260, easing: 'ease-out'});
  }

  function returnToGallery(frame, thumbnail) {
    if (!dialog.open || !frame.isConnected) return;
    try { const full=document.fullscreenElement||document.webkitFullscreenElement; if(full&&(full===frame||full.contains(frame))){const exit=document.exitFullscreen||document.webkitExitFullscreen;exit?.call(document)?.catch?.(()=>{});} if(frame.webkitDisplayingFullscreen)frame.webkitExitFullscreen?.(); } catch {}
    animation?.cancel();
    if (thumbnail) {
      dialog.dataset.returning = '';
      const still = thumbnail.cloneNode();
      still.removeAttribute('id');
      frame.replaceWith(still);
      animation = animateScreen(still, thumbnail, true);
      if (animation) {
        animation.finished.then(() => dialog.close(), () => {});
        return;
      }
    }
    dialog.close();
  }

  function buildPlayer() {
    const panel = document.createElement('dialog');
    panel.id = 'linked-video-dialog';
    panel.setAttribute('aria-labelledby', 'linked-video-title');
    panel.innerHTML = `
      <header><h2 id="linked-video-title"></h2><button type="button" autofocus></button></header>
      <div class="linked-video-frame"></div>
      <p id="linked-video-status" role="status" hidden></p>
      <p><a target="_blank" rel="noopener" data-external-video></a></p>
    `;
    panel.querySelector('button').addEventListener('click', () => panel.close());
    panel.addEventListener('close', () => {
      clearTimeout(playbackTimer);
      animation?.cancel();
      animation = null;
      delete panel.dataset.returning;
      player?.destroy();
      player = null;
      panel.querySelector('.linked-video-frame').replaceChildren();
      sourceLink?.focus({preventScroll:true});
      if (sourceScroll) window.scrollTo({...sourceScroll, behavior:'instant'});
      sourceLink = null;
      sourceScroll = null;
    });
    const style = document.createElement('style');
    style.textContent = `
      #linked-video-dialog{box-sizing:border-box;position:fixed;inset:0;margin:0;width:100%;height:100dvh;max-width:none;max-height:none;padding:clamp(12px,2vw,24px);overflow:auto;border:0;background:radial-gradient(ellipse at 50% 38%,#39273f,#1a1025 43%,#100916 75%);color:#fff3e9;border-radius:0}
      #linked-video-dialog[data-returning]{overflow:visible}
      #linked-video-dialog::backdrop{background:#08060be6}
      #linked-video-dialog header{position:static;display:flex;align-items:center;justify-content:space-between;gap:10px;width:auto;margin:0 0 10px;padding:0;border:0;background:none}
      #linked-video-dialog h2{font:600 clamp(1.05rem,2.7vw,1.6rem)/1.25 system-ui,sans-serif;margin:0;overflow-wrap:anywhere}
      #linked-video-dialog button{flex:none;min-height:44px;padding:8px 12px;border:1px solid #d4b68d;border-radius:999px;background:#160f20;color:#f5dfb7;font:inherit;cursor:pointer}
      #linked-video-dialog button:is(:hover,:active,:focus-visible){background:#e7bd6b;color:#151019}\n      #linked-video-dialog .linked-video-frame{width:min(100%,calc(65dvh * 16 / 9));margin-inline:auto}\n      #linked-video-dialog .linked-video-frame :is(iframe,video,img){display:block;width:100%;height:auto;max-height:66dvh;aspect-ratio:16/9;border:0;background:#000;object-fit:contain}
      #linked-video-dialog p{margin:8px 0 0}
      #linked-video-dialog a{color:#f4d6a9;display:inline-flex;align-items:center;min-height:44px}
    `;
    document.head.append(style);
    document.body.append(panel);
    return panel;
  }

  function openVideo(link, id, url) {
    document.querySelectorAll('video').forEach(video => video.pause());
    document.querySelectorAll('iframe[src*="youtube"][src*="/embed/"]').forEach(frame => {
      const origin = new URL(frame.src).origin;
      if (origin === embedOrigin || origin === 'https://www.youtube.com') {
        frame.contentWindow?.postMessage(JSON.stringify({event:'command',func:'pauseVideo',args:[]}), origin);
      }
    });
    dialog ??= buildPlayer();
    sourceLink = link;
    const inCatalog = document.body.dataset.house === 'catalog';
    const thumbnail = link.id === 'catalog-watch' ? link.querySelector('img') : null;
    if (inCatalog) sourceScroll = {left:scrollX, top:scrollY};
    const code = document.documentElement.lang || 'en';
    const translate = window.muvesaTranslate || window.muvesaLocales?.translator(code) || (text => text);
    const context = link.dataset.screeningTitle || link.closest('.project')?.querySelector('h3')?.textContent ||
      link.closest('details[data-industry], #showreel-catalog details')?.querySelector('summary')?.firstChild?.textContent;
    const label = link.textContent.trim().replace(/\s*↗$/, '');
    const title = context?.trim() || label || translate('Watch full ad');
    const embed = new URL('/embed/'+id, embedOrigin);
    embed.searchParams.set('autoplay','1');
    embed.searchParams.set('playsinline','1');
    {
      embed.searchParams.set('enablejsapi','1');
      embed.searchParams.set('origin',location.origin);
    }
    embed.searchParams.set('hl',window.muvesaLocales?.playerLanguage(code) || code);
    const time = url.searchParams.get('t') || url.searchParams.get('start');
    if (/^\d+s?$/.test(time || '')) embed.searchParams.set('start',parseInt(time,10));
    const localLyum = inCatalog && id === 'dOQeRgbV6GE';
    const frame = document.createElement(localLyum ? 'video' : 'iframe');
    frame.src = localLyum ? '/media/lyum-screening.mp4' : embed.href;
    if (localLyum) {
      frame.controls = true;
      frame.playsInline = true;
      frame.setAttribute('aria-label', title);
      frame.addEventListener('ended', () => returnToGallery(frame, thumbnail), {once:true});
    }
    frame.title = title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    dialog.querySelector('h2').textContent = title;
    dialog.querySelector('button').textContent = translate('Close');
    const fallback = dialog.querySelector('[data-external-video]');
    fallback.textContent = translate('Open the video on YouTube')+' ↗';
    fallback.href = url.href;
    const status = dialog.querySelector('#linked-video-status');
    status.hidden = true;
    status.textContent = '';
    const showFallback = () => {
      if (!dialog.open || !frame.isConnected) return;
      status.textContent = translate('This video is unavailable here. Open it on YouTube.');
      status.hidden = false;
    };
    frame.addEventListener('error', showFallback, {once:true});
    dialog.querySelector('.linked-video-frame').replaceChildren(frame);
    dialog.showModal();
    {
      animation = animateScreen(frame, thumbnail, false);
      if (localLyum) {
        frame.play().catch(() => {});
        return;
      }
      playbackTimer = setTimeout(() => {
        if (!dialog.open || !frame.isConnected || !status.hidden) return;
        status.textContent = translate('If the video stays blank, open it on YouTube.');
        status.hidden = false;
      }, 12000);
      loadPlayerApi().then(api => {
        if (!dialog.open || !frame.isConnected) return;
        player = new api.Player(frame, {events:{
          onError: showFallback,
          onStateChange: event => {
            if ([api.PlayerState.PLAYING,api.PlayerState.PAUSED].includes(event.data)) {
              clearTimeout(playbackTimer);
              status.hidden = true;
            }
            if (event.data === api.PlayerState.PLAYING) pauseOtherVideos(frame);
            if (event.data === api.PlayerState.ENDED) returnToGallery(frame, thumbnail);
          }
        }});
      }).catch(() => {});
    }
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]');
    if (!link || link.matches('[data-external-video], #screen #film-link')) return;
    const url = new URL(link.href);
    const id = videoId(url);
    if (!id || typeof HTMLDialogElement.prototype.showModal !== 'function') return;
    event.preventDefault();
    openVideo(link,id,url);
  });
})();

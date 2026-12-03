(() => {
  const host = document.createElement('div');
  host.style.setProperty('all', 'initial', 'important');
  host.style.setProperty('position', 'fixed', 'important');
  host.style.setProperty('z-index', '2147483647', 'important');
  host.style.setProperty('inset', '0 auto auto 0', 'important');
  const shadow = host.attachShadow({ mode: 'closed' });
  shadow.innerHTML = `<style>
    :host{font-family:system-ui,sans-serif;color-scheme:light}*{box-sizing:border-box}
    button,textarea{font:14px system-ui,sans-serif}button{cursor:pointer;border:1px solid #cbd5e1;border-radius:9px;padding:10px 14px;background:white;color:#253448}button:hover{background:#eff6ff}button:disabled{opacity:.6;cursor:wait}button:focus-visible,textarea:focus-visible{outline:3px solid #93c5fd;outline-offset:2px}
    #trigger{position:fixed;background:#2563eb;color:white;border:0;box-shadow:0 4px 18px #0003;font-weight:650;white-space:nowrap}
    #panel{position:fixed;right:20px;bottom:20px;width:min(460px,calc(100vw - 32px));max-height:calc(100vh - 32px);overflow:auto;padding:20px;background:white;border:1px solid #d4dfe9;border-radius:16px;box-shadow:0 12px 50px #0003;color:#253448;font:14px/1.5 system-ui,sans-serif}
    header{display:flex;align-items:center;justify-content:space-between;gap:10px}h2{font-size:17px;margin:0}#close{padding:4px 10px;font-size:20px}p{margin:12px 0}textarea{display:block;width:100%;min-height:180px;max-height:45vh;resize:vertical;padding:12px;line-height:1.6;border:1px solid #b8c5d3;border-radius:8px;color:#253448;background:white}.actions{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}#apply{background:#2563eb;color:white;border-color:#2563eb}[hidden]{display:none!important}#status{white-space:pre-wrap}small{color:#64748b}
    button{transition:transform .18s ease,box-shadow .18s ease,background .18s ease}button:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 5px 14px #2563eb20}button:active:not(:disabled){transform:translateY(0) scale(.97)}
    #trigger{display:inline-flex;align-items:center;gap:8px;isolation:isolate;overflow:hidden;padding:10px 17px;background:linear-gradient(120deg,rgba(29,78,216,.86),rgba(59,130,246,.72),rgba(14,165,233,.78));background-size:200% 200%;backdrop-filter:blur(14px) saturate(160%);-webkit-backdrop-filter:blur(14px) saturate(160%);border:1px solid rgba(255,255,255,.5);border-radius:24px;box-shadow:0 5px 20px #2563eb35,inset 0 1px 0 #ffffff60;text-shadow:0 1px 3px #17255470;letter-spacing:.15px;animation:appear .3s ease-out,glassGlow 5s ease-in-out infinite;transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s,border-color .25s}
    #trigger{overflow:visible}#trigger:before{content:'';position:absolute;inset:0;z-index:-1;border-radius:inherit;background:linear-gradient(110deg,transparent 25%,#ffffff35 47%,transparent 68%);background-size:300% 100%;animation:glassShine 6s ease-in-out infinite;pointer-events:none}
    .eyes{position:absolute;left:50%;top:-21px;display:flex;gap:4px;transform:translateX(-50%);pointer-events:none;filter:drop-shadow(0 2px 3px #17255430)}.eye{display:block;width:23px;height:26px;background:linear-gradient(#fff,#eaf3ff);border:1.5px solid #2563eb;border-radius:50%;position:relative;overflow:hidden;animation:blink 6.5s infinite;transition:height .2s,margin-top .2s}.pupil{position:absolute;left:6px;top:8px;width:9px;height:11px;border-radius:50%;background:#172554;transform:translate(var(--look-x,0px),var(--look-y,0px));transition:transform .09s ease-out}.pupil:after{content:'';position:absolute;left:2px;top:2px;width:3px;height:3px;border-radius:50%;background:white}#trigger:hover .eye{height:29px;margin-top:-3px}#trigger:disabled .eye{animation:blink 2s infinite}
    .eyes:before,.eyes:after{content:'';position:absolute;top:-5px;width:16px;height:5px;border-top:3px solid #1e40af;border-radius:50%;opacity:0;transition:opacity .18s,transform .22s;pointer-events:none}.eyes:before{left:3px;transform:translateY(4px) rotate(-12deg)}.eyes:after{right:3px;transform:translateY(4px) rotate(12deg)}
    #trigger:hover:not(:disabled) .eyes{animation:happyBounce .48s ease-out}#trigger:hover:not(:disabled) .eyes:before{opacity:1;transform:translateY(-2px) rotate(-16deg)}#trigger:hover:not(:disabled) .eyes:after{opacity:1;transform:translateY(-2px) rotate(16deg)}
    #trigger:hover:not(:disabled) .eye{height:29px;margin-top:-3px;animation:happyBlink 2.8s ease-in-out infinite;border-color:#1d4ed8;background:linear-gradient(#fff,#dbeafe)}#trigger:hover:not(:disabled) .eye:nth-child(2){animation-delay:.08s}#trigger:hover:not(:disabled) .pupil{background:#1e3a8a;box-shadow:0 0 0 2px #60a5fa45}
    @keyframes happyBounce{0%,100%{transform:translateX(-50%) translateY(0)}40%{transform:translateX(-50%) translateY(-5px)}70%{transform:translateX(-50%) translateY(1px)}}@keyframes happyBlink{0%,75%,88%,100%{transform:scaleY(1)}81%{transform:scaleY(.25)}}
    #trigger .eyes{pointer-events:auto;cursor:pointer}#trigger.minimized{padding:0;width:54px;height:30px;background:transparent;border-color:transparent;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;animation:none;text-shadow:none}#trigger.minimized:before{display:none}#trigger.minimized>span:not(.eyes){display:none}#trigger.minimized .eyes{top:0}#trigger.closing .eye{animation:closeEyes .24s ease-in forwards!important}#trigger.closing{pointer-events:none}@keyframes closeEyes{to{transform:scaleY(.08)}}
    #trigger.closing.poked .eyes{animation:pokeRecoil .5s ease-out!important}
    #trigger.closing.poked .eye{animation:pokeEye .44s ease-out forwards!important;transform-origin:center}
    #trigger.closing.poked .eye:nth-child(2){animation-delay:.05s!important}
    @keyframes pokeRecoil{0%,100%{transform:translateX(-50%)}18%{transform:translateX(calc(-50% - 3px)) translateY(3px) rotate(-6deg)}38%{transform:translateX(calc(-50% + 3px)) translateY(1px) rotate(5deg)}60%{transform:translateX(calc(-50% - 1px)) translateY(2px) rotate(-2deg)}}
    @keyframes pokeEye{0%{transform:scale(1)}18%{transform:translateY(3px) scale(.8,.15)}40%{transform:translateY(-1px) scale(1.08,.7)}62%{transform:translateY(2px) scale(.9,.2)}78%{transform:scale(1,.5)}100%{transform:scaleY(.08)}}
    #exclude-site{position:fixed;width:22px;height:22px;padding:0;border:0;border-radius:50%;background:#fff1f2;color:#dc2626;font-size:18px;line-height:22px;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .15s,background .15s;box-shadow:0 2px 6px #0002}
    #trigger.show-dismiss:not(.minimized):not([hidden])~#exclude-site,#trigger:not(.minimized):not([hidden]):focus-within~#exclude-site,#trigger:not(.minimized):not([hidden])~#exclude-site:focus-visible{opacity:1;visibility:visible;pointer-events:auto}
    #exclude-site:hover{background:#fee2e2;transform:none;color:#b91c1c}
    #trigger.dismiss-near .eyes{animation:none!important}#trigger.dismiss-near .eye{height:18px!important;margin-top:5px!important;animation:none!important;background:#fff1f2!important;border-color:#dc2626!important}
    #trigger.dismiss-near{background:linear-gradient(120deg,rgba(190,65,85,.86),rgba(224,108,124,.72),rgba(211,91,115,.78));border-color:#fecdd3;box-shadow:0 5px 20px #be123c25,inset 0 1px 0 #ffffff60}
    #trigger.dismiss-near .pupil{width:8px;height:8px;left:calc(50% - 4px);top:calc(50% - 4px)}
    #trigger.dismiss-near .eyes:before{opacity:1;transform:translateY(4px) rotate(22deg)!important;border-color:#b91c1c}#trigger.dismiss-near .eyes:after{opacity:1;transform:translateY(4px) rotate(-22deg)!important;border-color:#b91c1c}
    @keyframes blink{0%,43%,47%,100%{transform:scaleY(1)}45%{transform:scaleY(.12)}}
    #trigger:hover:not(:disabled),#trigger:focus-visible{transform:translateY(-3px) scale(1.04);border-color:#ffffffb3;box-shadow:0 9px 26px #2563eb50,0 0 0 3px #60a5fa20,inset 0 1px 0 #ffffff80}
    #trigger:active:not(:disabled){transform:translateY(0) scale(.96)}#trigger .spark{display:inline-block;font-size:17px;line-height:1;animation:sparkle 3.2s ease-in-out infinite}#trigger:disabled .spark{animation:spin 1.4s linear infinite}#trigger:disabled:before{animation:none}#trigger:disabled{animation:none;opacity:.75}
    @keyframes glassGlow{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}@keyframes glassShine{0%,65%{background-position:100% 0}90%,100%{background-position:0% 0}}@keyframes sparkle{0%,100%{transform:rotate(-8deg) scale(1);opacity:.85}50%{transform:rotate(12deg) scale(1.2);opacity:1}}
    #panel{background:linear-gradient(155deg,#eff6ff 0%,#fff 38%);border:1px solid #bfdbfe;border-radius:22px;box-shadow:0 20px 65px #17255430;animation:appear .25s ease-out}
    header{padding-bottom:14px;border-bottom:1px solid #dbeafe}h2{color:#1e40af}#close{border:0;background:#e8f0ff;border-radius:50%;width:32px;height:32px;line-height:24px;padding:0}textarea{border-color:#cbdcf4;border-radius:12px;box-shadow:inset 0 2px 6px #17255405;transition:border-color .2s,box-shadow .2s}textarea:focus{border-color:#3b82f6;box-shadow:0 0 0 3px #3b82f615;outline:none}#apply{background:linear-gradient(125deg,#2563eb,#3b82f6)}#retry{color:#2563eb;background:#eff6ff;border-color:#c7ddfc}#status{color:#526575;display:flex;align-items:center;gap:10px}#panel[aria-busy="true"] #status:before{content:'';width:16px;height:16px;border:2px solid #bfdbfe;border-top-color:#2563eb;border-radius:50%;animation:spin .75s linear infinite;flex-shrink:0}
    @keyframes appear{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){*,*:before{animation:none!important;transition:none!important}#trigger:hover:not(:disabled),#trigger:focus-visible{transform:none}}
  </style><button id="trigger" hidden title="Enviar o texto deste campo ao provedor de IA selecionado"><span class="eyes" aria-hidden="true"><span class="eye"><span class="pupil"></span></span><span class="eye"><span class="pupil"></span></span></span><span class="spark" aria-hidden="true">✦</span><span>Melhorar</span></button>
  <section id="panel" role="dialog" aria-label="Melhorar texto com IA" hidden><header><h2>✦ Melhorar texto</h2><button id="close" aria-label="Fechar">×</button></header><p id="status" role="status" aria-live="polite"></p><textarea id="result" aria-label="Texto sugerido, editável" hidden></textarea><div class="actions"><button id="apply" hidden>Aplicar texto</button><button id="copy" hidden>Copiar</button></div><p><small>O texto deste campo é enviado ao provedor de IA selecionado somente ao solicitar uma melhoria.</small></p></section>`;
  document.documentElement.appendChild(host);
  const $ = id => shadow.getElementById(id);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const spark = shadow.querySelector('.spark');
  const eyes = shadow.querySelector('.eyes');
  const excludeSite = document.createElement('button');
  excludeSite.id = 'exclude-site';
  excludeSite.textContent = '×';
  excludeSite.title = 'Não mostrar neste site';
  excludeSite.setAttribute('aria-label', 'Adicionar este site à lista de não aparecer');
  $('trigger').after(excludeSite);
  eyes.addEventListener('pointerenter', () => {
    if (!buttonPosition.minimized) $('trigger').classList.add('show-dismiss');
  });
  excludeSite.addEventListener('pointerdown', event => event.preventDefault());
  excludeSite.addEventListener('focus', () => $('trigger').classList.add('dismiss-near'));
  excludeSite.addEventListener('blur', () => $('trigger').classList.remove('dismiss-near'));
  excludeSite.addEventListener('click', async () => {
    if (excludeSite.disabled) return;
    excludeSite.disabled = true;
    try {
      const response = await chrome.runtime.sendMessage({ type: 'EXCLUDE_SITE' });
      if (!response?.ok) throw new Error('Não foi possível salvar este site.');
      buttonPosition.excluded = true;
      $('close').click();
      stopRoulette();
      position();
    } catch {
      excludeSite.title = 'Não foi possível salvar. Recarregue a página e tente novamente.';
    } finally { excludeSite.disabled = false; }
  });
  eyes.removeAttribute('aria-hidden');
  eyes.setAttribute('role', 'button');
  eyes.tabIndex = 0;
  let togglingMinimized = false;
  function updateMinimized() {
    $('trigger').classList.remove('show-dismiss', 'dismiss-near');
    $('trigger').classList.toggle('minimized', Boolean(buttonPosition.minimized));
    const label = buttonPosition.minimized ? 'Mostrar botão Melhorar neste site' : 'Minimizar neste site: mostrar somente os olhos';
    eyes.title = label;
    eyes.setAttribute('aria-label', label);
    $('trigger').title = buttonPosition.minimized ? label : 'Enviar o texto deste campo ao provedor de IA selecionado';
    $('trigger').setAttribute('aria-label', buttonPosition.minimized ? label : 'Melhorar texto');
  }
  async function toggleMinimized() {
    if (togglingMinimized || $('trigger').disabled) return;
    togglingMinimized = true;
    const minimizing = !buttonPosition.minimized;
    $('trigger').classList.toggle('poked', minimizing);
    $('trigger').classList.add('closing');
    try {
      if (!reducedMotion.matches) await new Promise(resolve => setTimeout(resolve, minimizing ? 500 : 240));
      const response = await chrome.runtime.sendMessage({ type: 'SET_SITE_MINIMIZED', minimized: !buttonPosition.minimized });
      if (!response?.ok) throw new Error('Não foi possível salvar este site.');
      buttonPosition.minimized = response.minimized;
      $('close').click();
      stopRoulette();
      updateMinimized();
      position();
    } catch {
      eyes.title = 'Não foi possível salvar. Recarregue a página e tente novamente.';
    } finally {
      $('trigger').classList.remove('closing', 'poked');
      togglingMinimized = false;
    }
  }
  eyes.addEventListener('click', event => { event.stopPropagation(); toggleMinimized(); });
  eyes.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      toggleMinimized();
    }
  });
  let roulette = null;
  function stopRoulette() {
    if (roulette) {
      roulette.onfinish = null;
      roulette.cancel();
      roulette = null;
    }
    spark.style.removeProperty('animation');
  }
  function spinRoulette() {
    if (reducedMotion.matches || $('trigger').disabled || $('trigger').classList.contains('minimized')) return;
    stopRoulette();
    spark.style.animation = 'none';
    roulette = spark.animate([
      { transform: 'rotate(0deg) scale(1)' },
      { transform: 'rotate(2152deg) scale(1)' }
    ], { duration: 2400, easing: 'cubic-bezier(.12,.75,.2,1)' });
    roulette.onfinish = stopRoulette;
  }
  $('trigger').addEventListener('pointerenter', spinRoulette);
  reducedMotion.addEventListener('change', stopRoulette);
  let lookFrame = 0, mouseX = 0, mouseY = 0;
  function resetEyes() {
    $('trigger').classList.remove('show-dismiss', 'dismiss-near');
    for (const pupil of shadow.querySelectorAll('.pupil')) {
      pupil.style.setProperty('--look-x', '0px');
      pupil.style.setProperty('--look-y', '0px');
    }
  }
  document.addEventListener('pointermove', event => {
    if (!$('trigger').hidden && !buttonPosition.minimized) {
      const triggerRect = $('trigger').getBoundingClientRect();
      const closeRect = excludeSite.getBoundingClientRect();
      const near = Math.hypot(event.clientX - (closeRect.left + closeRect.width / 2), event.clientY - (closeRect.top + closeRect.height / 2)) < 13;
      $('trigger').classList.toggle('dismiss-near', near && $('trigger').classList.contains('show-dismiss') || shadow.activeElement === excludeSite);
      if (event.clientX < triggerRect.left - 16 || event.clientX > Math.max(triggerRect.right, closeRect.right) + 16 || event.clientY < triggerRect.top - 42 || event.clientY > triggerRect.bottom + 16) {
        $('trigger').classList.remove('show-dismiss', 'dismiss-near');
      }
    }
    if ($('trigger').hidden || reducedMotion.matches || event.pointerType === 'touch') return;
    mouseX = event.clientX;
    mouseY = event.clientY;
    if (lookFrame) return;
    lookFrame = requestAnimationFrame(() => {
      lookFrame = 0;
      if ($('trigger').hidden || reducedMotion.matches) return;
      for (const eye of shadow.querySelectorAll('.eye')) {
        const rect = eye.getBoundingClientRect();
        const dx = mouseX - (rect.left + rect.width / 2);
        const dy = mouseY - (rect.top + rect.height / 2);
        const distance = Math.hypot(dx, dy);
        const negative = $('trigger').classList.contains('dismiss-near');
        const amount = Math.min(distance / (negative ? 24 : 65), 1);
        const pupil = eye.firstElementChild;
        pupil.style.setProperty('--look-x', `${distance ? dx / distance * amount * 4 : 0}px`);
        pupil.style.setProperty('--look-y', `${distance ? dy / distance * amount * (negative ? 2 : 4) : 0}px`);
      }
    });
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', resetEyes);
  window.addEventListener('blur', resetEyes);
  reducedMotion.addEventListener('change', resetEyes);
  const retry = document.createElement('button');
  retry.id = 'retry';
  retry.textContent = '↻ Melhorar novamente';
  retry.title = 'Enviar a sugestão atual, incluindo suas edições, para uma nova melhoria';
  retry.hidden = true;
  $('copy').before(retry);
  let active = null, job = null, sequence = 0;
  let buttonPosition = { buttonVertical: 'top', buttonAlignment: 'left' };
  let preferencesLoaded = false;
  async function refreshButtonPosition() {
    try {
      const config = await chrome.runtime.sendMessage({ type: 'GET_BUTTON_POSITION' });
      if (config) {
        buttonPosition = config;
        updateMinimized();
        preferencesLoaded = true;
        if (config.excluded) {
          sequence++;
          $('panel').hidden = true;
          setBusy(false);
        }
      }
      position();
    } catch { /* Mantém a posição atual se a extensão estiver indisponível. */ }
  }
  const editable = element => {
    if (!(element instanceof HTMLElement) || element.closest('[data-text4megabrain-ignore]')) return null;
    if (element instanceof HTMLTextAreaElement) return !element.disabled && !element.readOnly ? element : null;
    if (element instanceof HTMLInputElement) return ['text', 'search'].includes(element.type) && !element.disabled && !element.readOnly ? element : null;
    if (element.isContentEditable) {
      let root = element;
      while (root.parentElement?.isContentEditable) root = root.parentElement;
      return root;
    }
    return null;
  };
  const read = element => 'value' in element ? element.value : element.innerText;
  function position() {
    if (!preferencesLoaded || buttonPosition.excluded || !active?.isConnected || !active.getClientRects().length) { $('trigger').hidden = true; return; }
    const rect = active.getBoundingClientRect();
    $('trigger').hidden = rect.bottom < 0 || rect.top > innerHeight || rect.right < 0 || rect.left > innerWidth;
    if ($('trigger').hidden) return;
    const buttonWidth = $('trigger').offsetWidth;
    const buttonHeight = $('trigger').offsetHeight;
    const left = buttonPosition.buttonAlignment === 'right' ? rect.right - buttonWidth
      : buttonPosition.buttonAlignment === 'center' ? rect.left + (rect.width - buttonWidth) / 2 : rect.left;
    const above = rect.top - buttonHeight - 8;
    const below = rect.bottom + 8;
    let top = buttonPosition.buttonVertical === 'bottom' ? below : above;
    if (buttonPosition.buttonVertical === 'top' && top < 30) top = rect.top + 30;
    if (buttonPosition.buttonVertical === 'bottom' && top + buttonHeight > innerHeight - 8) top = rect.bottom - buttonHeight - 8;
    $('trigger').style.left = `${Math.max(8, Math.min(left, innerWidth - buttonWidth - 8))}px`;
    $('trigger').style.top = `${Math.max(30, Math.min(top, innerHeight - buttonHeight - 8))}px`;
    const triggerRect = $('trigger').getBoundingClientRect();
    excludeSite.style.left = `${Math.min(innerWidth - 26, triggerRect.left + buttonWidth / 2 + 29)}px`;
    excludeSite.style.top = `${Math.max(4, triggerRect.top - 24)}px`;
  }
  document.addEventListener('focusin', event => {
    if (event.composedPath().includes(host)) return;
    active = editable(event.target);
    position();
    if (active) refreshButtonPosition();
  }, true);
  document.addEventListener('pointerdown', event => {
    if (event.composedPath().includes(host)) return;
    if (!$('panel').hidden) $('close').click();
    if (editable(event.target)) refreshButtonPosition();
    if (!editable(event.target)) { active = null; $('trigger').hidden = true; }
  }, true);
  window.addEventListener('scroll', position, true);
  window.addEventListener('resize', position);
  window.addEventListener('focus', refreshButtonPosition);
  $('trigger').addEventListener('pointerdown', event => event.preventDefault());
  $('apply').addEventListener('pointerdown', event => event.preventDefault());
  function setBusy(busy) {
    if (busy) stopRoulette();
    $('panel').setAttribute('aria-busy', String(busy));
    for (const id of ['trigger', 'retry', 'apply', 'copy']) $(id).disabled = busy;
    $('result').readOnly = busy;
  }
  $('close').addEventListener('click', () => { sequence++; $('panel').hidden = true; setBusy(false); });
  $('panel').addEventListener('keydown', event => { if (event.key === 'Escape') $('close').click(); });
  async function improveAgain(isRetry = false) {
    if (!preferencesLoaded || buttonPosition.excluded) return;
    if (isRetry ? !job : !active?.isConnected) return;
    const target = isRetry ? job.target : active;
    const original = isRetry ? job.original : read(target);
    const text = isRetry ? $('result').value : original;
    const request = ++sequence;
    if (!isRetry) job = null;
    $('panel').hidden = false;
    if (!isRetry) $('result').hidden = $('apply').hidden = $('copy').hidden = retry.hidden = true;
    $('status').textContent = isRetry ? 'Refinando a sugestão atual…' : 'Melhorando seu texto…';
    if (!text.trim() || text.length > 30000) {
      $('status').textContent = text.trim() ? 'O limite é de 30.000 caracteres por solicitação.' : 'Digite um texto antes de melhorar.';
      return;
    }
    setBusy(true);
    try {
      const response = await chrome.runtime.sendMessage({ type: 'IMPROVE_TEXT', text });
      if (request !== sequence) return;
      if (!response?.ok) throw new Error(response?.error || 'Não foi possível obter uma resposta.');
      job = { target, original };
      $('result').value = response.text;
      $('result').hidden = $('apply').hidden = $('copy').hidden = retry.hidden = false;
      $('status').textContent = 'Revise a sugestão. Você pode editá-la antes de aplicar.';
    } catch (error) {
      if (request === sequence) $('status').textContent = error.message.includes('Extension context invalidated') ? 'A extensão foi atualizada. Recarregue esta página.' : error.message;
    } finally { if (request === sequence) setBusy(false); }
  }
  $('trigger').addEventListener('click', () => {
    if (buttonPosition.minimized) toggleMinimized();
    else improveAgain();
  });
  retry.addEventListener('click', () => improveAgain(true));
  $('apply').addEventListener('click', () => {
    if (!job?.target.isConnected) { $('status').textContent = 'O campo não está mais disponível. Copie a sugestão.'; return; }
    const { target, original } = job;
    if (read(target) !== original) { $('status').textContent = 'O campo foi alterado desde a solicitação. Copie a sugestão ou faça uma nova melhoria.'; return; }
    if (!editable(target)) { $('status').textContent = 'Este campo não permite mais edição. Copie a sugestão.'; return; }
    const value = $('result').value;
    target.focus();
    if (!target.isConnected || read(target) !== original) {
      $('status').textContent = 'O campo mudou ao receber foco. Copie a sugestão ou faça uma nova melhoria.';
      return;
    }
    let inputDispatched = false;
    if ('value' in target) {
      const prototype = target instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(prototype, 'value').set.call(target, value);
    } else {
      // Usa a edição do navegador para atualizar também o estado dos editores.
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(target);
      selection.removeAllRanges();
      selection.addRange(range);
      const onInput = () => { inputDispatched = true; };
      target.addEventListener('input', onInput);
      try {
        const inserted = document.execCommand('insertText', false, value);
        // Fallback para campos simples sem suporte ao comando de edição.
        if (!inserted && !inputDispatched) target.innerText = value;
      } catch {
        if (!inputDispatched) target.innerText = value;
      } finally { target.removeEventListener('input', onInput); }
    }
    if (!inputDispatched) target.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true, inputType: 'insertReplacementText', data: value }));
    target.dispatchEvent(new Event('change', { bubbles: true }));
    const normalize = text => text.replace(/\r\n?/g, '\n').replace(/\n$/, '');
    if (!target.isConnected || normalize(read(target)) !== normalize(value)) {
      $('status').textContent = 'O editor não aceitou a substituição. Copie a sugestão e cole no campo.';
      return;
    }
    job = { target, original: read(target) };
    $('apply').hidden = true;
    $('status').textContent = 'Texto aplicado. Confira o resultado no campo.';
  });
  $('copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('result').value); $('status').textContent = 'Sugestão copiada.'; }
    catch { $('result').focus(); $('result').select(); $('status').textContent = 'Use Ctrl+C para copiar o texto selecionado.'; }
  });
})();

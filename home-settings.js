/* Home page only. Choose the layout before the browser paints the page. */
(() => {
  'use strict';
  const root = document.documentElement;
  const styleKey = 'shengmeng.home.style';
  const langKey = 'shengmeng.home.language';
  const choices = [
    ['classic', '原版', 'Classic'],
    ['ink', '江南烟墨', 'Jiangnan Ink'],
    ['journal', '数学期刊', 'Math Journal'],
    ['night', '靛蓝星图', 'Indigo Sky']
  ];
  const url = new URL(location.href);
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => {
    try { localStorage.setItem(key, value); return true; } catch { return false; }
  };
  const preferred = url.searchParams.get('style') || read(styleKey);
  const style = choices.some(([id]) => id === preferred) ? preferred : 'classic';
  const classic = style === 'classic';
  const lang = url.searchParams.get('lang') || read(langKey);
  const switchKey = 'shengmeng.home.switch';
  let switched = false;
  try {
    switched = sessionStorage.getItem(switchKey) === style;
    sessionStorage.removeItem(switchKey);
  } catch {}
  const get = selector => document.querySelector(selector);
  const intro = classic && !switched && (!location.hash || location.hash === '#top')
    && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Identical pixel offsets refer to different sections after a layout switch.
  if (switched) history.scrollRestoration = 'manual';
  root.dataset.homeStyle = style;
  if (intro) root.classList.add('inscription-intro');
  else if (classic) root.classList.add('inscription-complete');
  else {
    document.querySelectorAll('link[data-classic]').forEach(link => { link.disabled = true; });
    get('#editorialStyles').media = 'all';
    if (style !== 'ink') get('#editionStyles').media = 'all';
    get('meta[name="theme-color"]').content = '#f7f5ed';
  }

  function script(source, loaded, failed) {
    const tag = document.createElement('script');
    tag.async = false;
    tag.src = source;
    tag.onload = loaded;
    tag.onerror = failed;
    document.head.append(tag);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const gear = get('.site-settings');
    const panel = get('#stylePanel');
    const template = get('#editorialHome');
    if (classic) {
      template.remove();
    } else {
      // Both layouts share the original publication markup, including stable anchors.
      const view = template.content;
      view.querySelector('[data-list-slot]').replaceWith(get('.complete-paper-list'));
      view.querySelector('[data-count-slot]').replaceWith(get('#paperCount'));
      view.querySelector('#mainNav').append(gear);
      document.body.replaceChildren(view, panel);
      document.body.classList.remove('home');
      root.lang = 'zh-CN';
    }
    const language = get('#languageButton');
    const trigger = get('#settingsButton');
    const toggle = get('#menuButton');
    const nav = get('#mainNav');
    const chinese = () => root.lang.startsWith('zh');
    const labels = [];
    const mark = '<svg aria-hidden="true" viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5 7 13.5 15 5"/></svg>';
    for (const [id, zh, en] of choices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.styleChoice = id;
      button.setAttribute('aria-pressed', String(id === style));
      const miniature = document.createElement('span');
      miniature.className = 'style-preview';
      miniature.setAttribute('aria-hidden', 'true');
      const name = document.createElement('span');
      button.append(miniature, name);
      labels.push([name, zh, en]);
      if (id === 'classic') {
        const note = document.createElement('small');
        button.append(note);
        labels.push([note, '默认', 'Default']);
      }
      if (id === style) button.insertAdjacentHTML('beforeend', mark);
      button.addEventListener('click', () => pick(id));
      panel.append(button);
    }
    function translate() {
      const zh = chinese();
      trigger.title = zh ? '设置' : 'Settings';
      trigger.setAttribute('aria-label', trigger.title);
      get('#styleTitle').textContent = zh ? '主页风格' : 'Homepage style';
      for (const [el, cn, en] of labels) el.textContent = zh ? cn : en;
      if (classic) {
        language.setAttribute('aria-label', zh ? 'Switch to English' : '切换到中文');
        toggle.textContent = zh ? '菜单' : 'Menu';
        toggle.setAttribute('aria-label', zh ? '导航菜单' : 'Navigation');
      }
    }
    function close(restore = false) {
      panel.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (restore) trigger.focus({preventScroll:true});
    }
    function position() {
      if (panel.hidden) return;
      const box = trigger.getBoundingClientRect();
      if (box.bottom < 0 || box.top >= innerHeight) { close(); return; }
      const top = Math.max(8, Math.min(box.bottom + 10, innerHeight - panel.offsetHeight - 10));
      panel.style.top = top + 'px';
      panel.style.right = Math.max(12, document.documentElement.clientWidth - box.right) + 'px';
    }
    function pick(id) {
      close(true);
      if (id === style) return;
      const next = new URL(location.href);
      const currentLanguage = chinese() ? 'zh' : 'en';
      // A URL fallback also lets visitors switch when storage is blocked.
      if (!save(styleKey, id) || next.searchParams.has('style')) next.searchParams.set('style', id);
      if (!save(langKey, currentLanguage)) next.searchParams.set('lang', currentLanguage);
      try { sessionStorage.setItem(switchKey, id); } catch {}
      history.scrollRestoration = 'manual';
      if (next.href === location.href) location.reload();
      else location.replace(next);
    }
    trigger.addEventListener('click', () => {
      if (!panel.hidden) { close(true); return; }
      if (classic && nav.classList.contains('open')) toggle.click();
      if (!classic) get('details.more').open = false;
      panel.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      position();
      panel.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
    });
    function outside(event) {
      if (!panel.hidden && !panel.contains(event.target) && !gear.contains(event.target)) close();
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', e => {
      if (panel.hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close(true);
        return;
      }
      const direction = {ArrowUp:-1, ArrowDown:1, ArrowLeft:-1, ArrowRight:1}[e.key];
      if (!direction) return;
      e.preventDefault();
      const items = [...panel.querySelectorAll('button')];
      items[(items.indexOf(document.activeElement) + direction + items.length) % items.length].focus();
    });
    addEventListener('resize',position);
    addEventListener('scroll',position,{passive:true});
    translate();
    gear.hidden = false;

    function ready() {
      if (classic && lang === 'zh') language.click();
      translate();
      language.addEventListener('click', () => {
        translate();
        if (!classic) return; // The editorial layout saves language changes itself.
        const value = chinese() ? 'zh' : 'en';
        const here = new URL(location.href);
        if (!save(langKey, value) || here.searchParams.has('lang')) {
          here.searchParams.set('lang', value);
          history.replaceState(history.state, '', here);
        }
      });
      const target = document.getElementById(location.hash.slice(1));
      function place() {
        if (target && target.id !== 'top') target.scrollIntoView({behavior:'instant'});
        else if (switched) scrollTo({top:0,behavior:'instant'});
      }
      place();
      if (switched) addEventListener('pageshow', () => requestAnimationFrame(() => {
        place();
        history.scrollRestoration = 'auto';
      }), {once:true});
    }
    if (classic) {
      script('script.js?v=20261212-ai4games', ready);
      if (intro) script('inscription.js?v=20261212-settings', null, () => root.classList.remove('inscription-intro'));
    } else {
      if (style !== 'ink') script('home-editions.js?v=20261212-styles1');
      script('home-ink.js?v=20261212-styles1', ready);
    }
  });
})();

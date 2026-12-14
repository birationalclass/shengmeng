(() => {
  "use strict";

  // Each entry supplies both its game card and its featured slide.
  // Descriptions, genres and titles are [Chinese, English] pairs.
  const games = [
    {
      id: "rush", title: ["代数射击", "Algebra Rush"], image: "rush.webp?v=20261215-sky1",
      path: "代数射击/index.html", local: true, accent: "#11355c", fresh: true,
      categories: ["action", "math"], genre: ["云桥突围", "Cloud run"],
      pitch: ["冲过一排 +1 蓝门，还是集中火力打出 +99 援军？带队穿越 12 关蒸汽云桥，迎战重甲首领。也可切换到环论模式解题建塔。",
        "Race through +1 gates or crack a golden vault for 99 reinforcements. Cross 12 sky bridges and defeat the armored bosses, or try ring theory tower defense."],
      keys: "数字射击 云海远征 云桥 增援 强化 养成 首领 三选一 环论门 湮灭塔 商环塔 中国剩余塔 中国剩余定理 模运算 理想 商环 塔防 射击 错题复习 机甲 海上大桥 ring theory quiz annihilator quotient ring Chinese remainder theorem CRT math shooter gates review cloud run squad"
    },
    {
      id: "endless", title: ["无尽", "Endless"], image: "endless.svg",
      path: "endless/", accent: "#35184d", categories: ["strategy"], genre: ["卡组塔防", "Deckbuilding defense"],
      pitch: ["每一波结束后选一张卡，组合六系炮塔。把火力留给最危险的敌人，守住最后一道屏障。",
        "Draft a card after every wave. Combine six types of turrets and focus fire to keep your last barrier standing."],
      keys: "黑洞 星际 太空 防守 卡牌 策略 tower defense cards space"
    },
    {
      id: "frontier", title: ["疆域争锋", "Frontier Claim"], image: "frontier.svg",
      path: "game/", accent: "#104454", categories: ["strategy"], genre: ["即时策略", "Real-time strategy"],
      pitch: ["沿着道路调兵，抢占据点，切断对手的增援路线。在八张战役地图上逐步拓展疆域。",
        "Move troops along the roads, capture outposts and cut off reinforcements across eight campaign maps."],
      keys: "战争 据点 领地 战役 RTS territory campaign"
    },
    {
      id: "sudoku", title: ["群数独", "Group Sudoku"], image: "sudoku.svg",
      path: "visuals/group-sudoku/", accent: "#593818", categories: ["puzzle","math"], genre: ["逻辑推理", "Logic puzzle"],
      pitch: ["从 2×2 棋盘出发，用行列条件和结合律补全群的乘法表。解开八座城邦的谜题。",
        "Explore eight cities, starting with a 2×2 grid. Use row and column clues and associativity to complete each group table."],
      keys: "八域之书 结合律 乘法表 群论 数学 eight domains table"
    },
    {
      id: "generators", title: ["生成元", "Generators"], image: "generators.svg",
      path: "courses/abstract-algebra/generators/", accent: "#0b3d68", categories: ["math"], genre: ["群论挑战", "Group theory"],
      pitch: ["选几颗星作为起点，观察群元素如何相乘。你能找到一组生成元，点亮整个星系吗？",
        "Pick your starting stars and watch group elements multiply. Can you find generators that light up the entire galaxy?"],
      keys: "星系 群论 数学 宇宙 星球 galaxy stars algebra"
    },
    {
      id: "cube", title: ["魔方", "Cube Puzzle"], image: "cube.svg",
      path: "courses/abstract-algebra/rubik/play/", accent: "#5b2532", categories: ["puzzle","math"], genre: ["空间益智", "Spatial puzzle"],
      pitch: ["转动三维魔方，把打乱的色块一面面复原。试试怎样挪动目标色块，又能保住已经拼好的部分。",
        "Turn the 3D cube to restore all six faces. Try moving one piece into place without disturbing those you’ve already solved."],
      keys: "三维 立方体 还原 数学 3d rubik rubik’s cube"
    }
  ];
  const labels = {
    discover: ["发现", "Discover"], favorites: ["我的收藏", "Favorites"], recent: ["最近玩过", "Recently played"],
    library: ["游戏库", "Game library"], play: ["立即开玩", "Play now"], author: ["孟晟 ↗", "Sheng Meng ↗"],
    homepage: ["主页", "Home"], home: ["返回个人主页", "Back to Sheng Meng’s homepage"],
    spotlight: ["精选游戏", "Featured games"], feature: ["精选推荐", "Featured"], fresh: ["精选新作", "New release"],
    search: ["搜索游戏", "Search games"], clear: ["清空搜索", "Clear search"], result: ["搜索结果", "Search results"],
    all: ["全部", "All"], action: ["动作", "Action"], strategy: ["策略", "Strategy"], puzzle: ["益智", "Puzzle"],
    math: ["数学", "Math"], category: ["游戏类型", "Game genre"], previous: ["上一款", "Previous game"], next: ["下一款", "Next game"],
    save: ["收藏", "Favorite"], unsave: ["取消收藏", "Remove from favorites"],
    emptyFavorites: ["还没有收藏", "No favorites yet"], hintFavorites: ["点击游戏封面上的爱心，把喜欢的游戏放在这里。", "Select the heart on a cover to save a game here."],
    emptyRecent: ["还没有游玩记录", "No games played yet"], hintRecent: ["在这里打开过的游戏会按最近游玩时间排列。", "Games you open here will appear in order of your last visit."],
    noMatch: ["没有匹配的游戏", "No matches"], hintMatch: ["换个关键词或游戏类型试试。", "Try another keyword or genre."],
    browse: ["浏览游戏库", "Browse library"], reset: ["清除筛选", "Reset filters"]
  };
  const $ = selector => document.querySelector(selector);
  const $$ = selector => document.querySelectorAll(selector);
  const icon = name => '<svg aria-hidden="true"><use href="#' + name + '"/></svg>';
  const root = new URL(location.href);
  const preview = location.protocol === "file:" || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  const destination = game => (preview && !game.local ? "https://birationalclass.github.io/shengmeng/" : "../") + game.path;
  const byId = id => games.find(game => game.id === id);
  const storageKey = key => "ai4games." + key + ".v1";
  const read = key => {
    try {
      const list = JSON.parse(localStorage.getItem(storageKey(key)));
      if (Array.isArray(list)) return [...new Set(list.filter(byId))];
    } catch { /* Private browsing may disable persistent storage. */ }
    return [];
  };
  const save = (key, value) => {
    try { localStorage.setItem(storageKey(key), JSON.stringify(value)); }
    catch { /* Keep the in-memory list usable. */ }
  };
  let lang = root.searchParams.get("lang") === "en" ? 1 : 0;
  let favorites = read("favorites"), recent = read("recent");
  let tab = "discover", category = "all", index = 0;
  const t = key => labels[key][lang];
  const input = $("#query");
  const query = () => input.value.trim().toLowerCase();
  const cards = $(".cards");
  const empty = $(".empty");
  const tabs = $$("[data-tab]");
  const favoriteButton = $("#feature-heart");

  function labelFavorite(button, game) {
    const saved = favorites.includes(game.id);
    const label = t(saved ? "unsave" : "save") + " · " + game.title[lang];
    button.setAttribute("aria-pressed", String(saved));
    button.setAttribute("aria-label", label);
    button.title = label;
  }

  function feature(nextIndex) {
    index = (nextIndex + games.length) % games.length;
    const game = games[index];
    const banner = $(".hero");
    banner.style.setProperty("--tint", game.accent);
    banner.dataset.game = game.id;
    const img = $("#feature-image");
    const cover = "covers/" + game.image;
    if (img.getAttribute("src") !== cover) img.src = cover;
    for (const link of [$("#poster"), $("#feature-play")]) {
      link.setAttribute("href", destination(game));
      link.dataset.play = game.id;
    }
    $("#feature-play").setAttribute("aria-label", t("play") + " · " + game.title[lang]);
    $("#title").textContent = game.title[lang];
    $("#subtitle").textContent = game.title[1 - lang];
    $("#subtitle").lang = lang ? "zh-CN" : "en";
    $("#pitch").textContent = game.pitch[lang];
    $("#ribbon").textContent = t(game.fresh ? "fresh" : "feature");
    favoriteButton.dataset.save = game.id;
    labelFavorite(favoriteButton, game);
    $$(".positions button").forEach((button, i) => {
      button.setAttribute("aria-current", String(i === index));
      button.setAttribute("aria-label", games[i].title[lang]);
      button.title = games[i].title[lang];
    });
  }

  function makeCard(game) {
    const article = document.createElement("article");
    article.className = "card";
    article.style.setProperty("--tint", game.accent);
    const link = document.createElement("a");
    link.dataset.play = game.id;
    link.setAttribute("href", destination(game));
    link.setAttribute("aria-label", t("play") + " · " + game.title[lang] + " · " + game.genre[lang]);
    link.innerHTML = '<div class="cover"><img loading="lazy" decoding="async" alt="" src="covers/' + game.image + '">' +
      (game.fresh ? '<span class="new">NEW</span>' : '') + '</div>' +
      '<div class="details"><div><h3>' + game.title[lang] + '</h3><p>' + game.genre[lang] + '</p></div>' +
      '<span class="card-play">' + icon("play") + '</span></div>';
    const heart = document.createElement("button");
    heart.className = "favorite";
    heart.innerHTML = icon("heart");
    heart.dataset.save = game.id;
    labelFavorite(heart, game);
    article.append(link, heart);
    return article;
  }

  function updateCatalog() {
    const terms = query().split(/\s+/);
    const pool = tab === "discover" ? games : (tab === "favorites" ? favorites : recent).map(byId);
    const filtered = pool.filter(game => {
      const searchable = [...game.title, ...game.genre, ...game.pitch, ...game.categories.flatMap(key => labels[key]), game.keys].join(" ").toLowerCase();
      return (category === "all" || game.categories.includes(category)) && terms.every(word => searchable.includes(word));
    });
    $("#clear").hidden = !input.value;
    $("kbd").hidden = !!input.value;
    tabs.forEach(button => button.setAttribute("aria-pressed", String(tab === button.dataset.tab)));
    $$(".filters button").forEach(button => button.setAttribute("aria-pressed", String(category === button.dataset.filter)));
    $(".hero").hidden = tab !== "discover" || !!query();
    $("#heading").textContent = t(tab === "discover" ? (query() ? "result" : "library") : tab);
    $("#count").textContent = String(filtered.length).padStart(2, "0");
    cards.replaceChildren(...filtered.map(makeCard));
    empty.hidden = filtered.length > 0;
    if (!filtered.length) {
      const noGames = pool.length === 0;
      const saved = tab === "favorites";
      $(".empty use").setAttribute("href", "#" + (noGames ? (saved ? "heart" : "clock") : "search"));
      $(".empty h3").textContent = t(noGames ? (saved ? "emptyFavorites" : "emptyRecent") : "noMatch");
      $(".empty p").textContent = t(noGames ? (saved ? "hintFavorites" : "hintRecent") : "hintMatch");
      $(".empty button").textContent = t(noGames ? "browse" : "reset");
      $(".empty button").onclick = () => selectTab(noGames ? "discover" : tab);
    }
  }

  function selectTab(selected) {
    tab = selected;
    category = "all";
    input.value = "";
    updateCatalog();
  }

  function translate() {
    document.documentElement.lang = lang ? "en" : "zh-CN";
    document.title = "AI4Games · " + t("library");
    $("#lang").textContent = lang ? "中文" : "EN";
    $("#lang").lang = lang ? "zh-CN" : "en";
    $("#lang").setAttribute("aria-label", lang ? "中文" : "English");
    $(".brand").setAttribute("href", "./index.html" + (lang ? "?lang=en" : ""));
    $(".hero").setAttribute("aria-roledescription", lang ? "carousel" : "轮播");
    $$("[data-i]").forEach(node => node.textContent = t(node.dataset.i));
    $$("[data-label]").forEach(node => node.setAttribute("aria-label", t(node.dataset.label)));
    input.placeholder = t("search");
    feature(index);
    updateCatalog();
  }

  games.forEach((game, i) => {
    const dot = document.createElement("button");
    dot.onclick = () => feature(i);
    $(".positions").append(dot);
  });
  for (const key of ["all", ...new Set(games.flatMap(game => game.categories))]) {
    const button = document.createElement("button");
    button.dataset.filter = button.dataset.i = key;
    button.onclick = () => {
      category = key;
      updateCatalog();
    };
    $(".filters").append(button);
  }
  tabs.forEach(button => button.onclick = () => selectTab(button.dataset.tab));
  $("#prev").onclick = () => feature(index - 1);
  $("#next").onclick = () => feature(index + 1);
  $("#lang").onclick = () => {
    lang = 1 - lang;
    if (lang) root.searchParams.set("lang", "en");
    else root.searchParams.delete("lang");
    try { history.replaceState(null, "", root); } catch { /* Limited file URL access. */ }
    translate();
  };
  input.oninput = updateCatalog;
  $("#clear").onclick = () => {
    input.value = "";
    updateCatalog();
    input.focus();
  };
  document.addEventListener("keydown", event => {
    if (event.key === "/" && document.activeElement !== input && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      input.focus();
    }
    if (event.key === "Escape" && document.activeElement === input) {
      input.value = "";
      input.blur();
      updateCatalog();
    }
  });
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-save]");
    if (!button) return;
    const id = button.dataset.save;
    favorites = favorites.includes(id) ? favorites.filter(value => value !== id) : [id, ...favorites];
    save("favorites", favorites);
    $$("[data-save]").forEach(node => labelFavorite(node, byId(node.dataset.save)));
    if (tab === "favorites") {
      const position = Array.from(cards.children).indexOf(button.parentElement);
      updateCatalog();
      const next = cards.children[Math.min(position, cards.children.length - 1)];
      (next ? next.querySelector("button") : $(".empty button")).focus({ preventScroll: true });
    }
  });
  function recordVisit(event) {
    const link = event.target.closest("[data-play]");
    if (!link || event.button > 1 || event.defaultPrevented) return;
    const id = link.dataset.play;
    recent = [id, ...recent.filter(value => value !== id)];
    save("recent", recent);
  }
  document.addEventListener("click", recordVisit);
  document.addEventListener("auxclick", recordVisit);
  window.addEventListener("pageshow", event => {
    if (event.persisted) updateCatalog();
  });
  window.addEventListener("storage", event => {
    if (event.key === storageKey("favorites")) favorites = read("favorites");
    else if (event.key === storageKey("recent")) recent = read("recent");
    else return;
    feature(index);
    updateCatalog();
  });
  translate();
})();

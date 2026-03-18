(function () {
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = () => window.matchMedia("(hover:hover) and (pointer:fine)").matches;

  const svgDataUrl = (svg) => {
    const encoded = encodeURIComponent(svg)
      .replace(/%0A/g, "")
      .replace(/%20/g, " ")
      .replace(/%3D/g, "=")
      .replace(/%3A/g, ":")
      .replace(/%2F/g, "/");
    return `data:image/svg+xml;charset=utf-8,${encoded}`;
  };

  const placeholder = (label, accent = false) => {
    const bg0 = accent ? "#0f121a" : "#07080c";
    const bg1 = "#10121a";
    const stroke = "rgba(255,255,255,.14)";
    const text = "rgba(255,255,255,.82)";
    const muted = "rgba(255,255,255,.52)";
    const gold = "rgba(214,178,108,.88)";
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${bg0}"/>
            <stop offset="1" stop-color="${bg1}"/>
          </linearGradient>
        </defs>
        <rect width="1600" height="1000" rx="24" fill="url(#g)"/>
        <rect x="54" y="54" width="1492" height="892" rx="22" fill="rgba(255,255,255,.03)" stroke="${stroke}"/>
        <rect x="100" y="126" width="560" height="14" rx="7" fill="${gold}" opacity=".75"/>
        <rect x="100" y="156" width="360" height="10" rx="5" fill="rgba(255,255,255,.18)"/>
        <g font-family="system-ui, -apple-system, Segoe UI, Roboto, Arial" text-anchor="start">
          <text x="100" y="270" font-size="44" fill="${text}">${label}</text>
          <text x="100" y="312" font-size="16" fill="${muted}">替换为你的图片 / Replace with your images</text>
        </g>
      </svg>
    `;
    return svgDataUrl(svg);
  };

  const asset = (name) => `./assets/${name}`;

  const WORKS = [
    {
      id: "wine-frost",
      category: "产品",
      title: "凡物蜂蜜",
      desc: "「凡物蜂蜜」以「反浮躁」的姿态登场打破设计的平庸。",
      idea: "在市场上蜂蜜种类繁多，如何在众多的蜂蜜品牌中跳出来，「凡物蜂蜜」以「反浮躁」的姿态登场打破设计的平庸。",
      tags: ["产品摄影", "凡物蜂蜜", "食品"],
      year: "2026",
      tech: "Packaging Photo / Retouch",
      thumb: asset("1750747368986.avif"),
      images: [
        asset("1750747368986.avif"),
        asset("1750747526945.avif"),
        asset("1750747820988.avif"),
        asset("1750747852219.avif"),
      ],
    },
    {
      id: "wine-glass",
      category: "酒类",
      title: "岳阳楼酒 · 岳阳楼清爽啤酒",
      desc: "手回归品牌文化母体，溯源历史文化，我们将品牌文化与文人历史设计到包装中。",
      idea: "再现诗仙，在高耸入云的岳阳楼，饮酒作乐之景",
      tags: ["场景摄影", "光影控制", "啤酒"],
      year: "2026",
      tech: "Still Life / Lighting",
      thumb: asset("1751358572487.avif"),
      images: [
        asset("1751358572487.avif"),
        asset("1751362831678.avif"),
        asset("1751362843729.avif"),
      ],
    },
    {
      id: "wine-label",
      category: "酒类",
      title: "国窖 · 1573",
      desc: "千年老窖万年糟，酒好全凭窖龄老，起源明代440余年国窖的浓香，酒体具有“柔、纯、雅”的特点，口感柔顺、绵甜，纯净无杂质，是中国酒文化的高雅载体。。",
      idea: "紫荆花的花语是亲情与和睦，1997 年香港回归祖国，紫荆花被定为香港特别行政区的区花，同时亦是区旗上的标志，意喻香港特别行政区和祖国永不分离，团结一致。",
      tags: ["标签设计", "信息层级", "字体排版"],
      year: "2026",
      tech: "Label Design / Typography",
      thumb: asset("1751449098559.avif"),
      images: [
        asset("1751449098559.avif"),
        asset("1751450098237.avif"),
        asset("1751450102170.avif"),
        asset("1751450112276.avif"),
      ],
    },
    {
      id: "wine-box",
      category: "酒类",
      title: "汤沟酒业 · 国藏",
      desc: "提炼出汤沟美酒酿造的秘密——“白酒密码”，汤沟美酒酿造的秘密都藏在这里",
      idea: "数字把复杂工艺标准化、可视化，让消费者直接感知汤沟酿造的专业系统，从而赢得消费者的信任。",
      tags: ["包装陈列", "结构比例", "色彩稳定"],
      year: "2026",
      tech: "Packaging / Layout",
      thumb: asset("1751528316534.avif"),
      images: [
        asset("1751528316534.avif"),
        asset("1751529390595.avif"),
        asset("1751529395221.avif"),
      ],
    },
    {
      id: "wine-box",
      category: "产品",
      title: "壹品天物 · 天然饮用水",
      desc: "饮用水包装设计",
      idea: "壹品天物，源自大九华与大黄山万年百万亩原始森林中的自涌泉天然水品牌，是当地人的心头爱。",
      tags: ["包装陈列", "饮用水", "自然"],
      year: "2026",
      tech: "Packaging / Layout",
      thumb: asset("1751513904578.avif"),
      images: [
        asset("1751513904578.avif"),
        asset("1751524836587.avif"),
        asset("1751524840354.avif"),
      ],
    },
    {
      id: "wine-box",
      category: "产品",
      title: "敦煌金 · 九朝金砖",
      desc: "敦煌是丝路文化明珠，承载千年宗教、艺术、历史九朝更迭，累海量经典纹样，「敦煌金·九朝金砖」深掘二者，把敦煌文化的厚重九朝艺术的璀璨，，凝于方寸金砖。",
      idea: "敦煌是丝路文化明珠，承载千年宗教、艺术、历史九朝更迭，累海量经典纹样，「敦煌金·九朝金砖」深掘二者，把敦煌文化的厚重九朝艺术的璀璨，，凝于方寸金砖。",
      tags: [ "金砖设计", "敦煌"],
      year: "2026",
      tech: "Packaging / Layout",
      thumb: asset("1751255963059.avif"),
      images: [
        asset("1751255963059.avif"),
        asset("1751264323713.avif"),
        asset("1751264347111.avif"),
      ],
    },
    {
      id: "wine-box",
      category: "酒类",
      title: "景芝白酒 · 真9、真12、真6",
      desc: "控制高光宽度与边缘过渡，呈现干净的高级质感。",
      idea: "此次以全新的创意，为「景芝年份酒」，打造专属视觉系统，以杯为形，照见景芝白酒千年的历史之源，开创景芝年份酒的美学新纪元。",
      tags: ["材质表现", "高光控制", "精修"],
      year: "2026",
      tech: "Product Photo / Retouch",
      thumb: asset("1751340255212.avif"),
      images: [
        asset("1751340255212.avif"),
        asset("1751355933607.avif"),
        asset("1751355937613.avif"),
        asset("1751355947619.avif"),
      ],
    },
    {
      category: "酒类",
      id: "product-set",
      title: "泸州老窖 · 高光",
      desc: "“高光”作为泸州老窖光瓶酒战略新品，其首创的6G品质标准不仅成为了行业标杆，而且强化了“高光”的引领者角色。",
      idea: "高光产品上市后反响赞不绝口，已在机场、高铁站、公交站台、户外、电梯、电视等全方位投放广告。以貌取酒的时代已经过去，以质论酒的时代已然到来。",
      tags: ["系列化", "叙事节奏", "一致性"],
      year: "2026",
      tech: "Photography / Layout",
      thumb: asset("1751447678321.avif"),
      images: [
        asset("1751447678321.avif"),
        asset("1751447746302.avif"),
        asset("1751447751089.avif"),
        asset("1751447764162.avif"),
      ],
    },
  ].map((w, i) => ({
    ...w,
    thumb: w.thumb || placeholder(w.title, i % 2 === 0),
    images: (w.images && w.images.length ? w.images : [placeholder(w.title, i % 2 === 0)]).slice(0, 6),
  }));

  const mountYear = () => {
    qsa("[data-year]").forEach((el) => (el.textContent = String(new Date().getFullYear())));
  };

  const mountNav = () => {
    const nav = qs("[data-nav]");
    const toggle = qs("[data-nav-toggle]");
    const panel = qs("[data-nav-panel]");
    if (!nav || !toggle || !panel) return;

    const setOpen = (open) => {
      nav.classList.toggle("nav--open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    };

    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("nav--open")));
    panel.addEventListener("click", (e) => {
      if (e.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", (e) => {
      if (!nav.classList.contains("nav--open")) return;
      if (!e.target.closest("[data-nav]")) setOpen(false);
    });
  };

  const mountSmoothAnchors = () => {
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", `#${id}`);
    });
  };

  const mountLazy = () => {
    const swap = (img) => {
      const src = img.getAttribute("data-src");
      if (src) img.src = src;
      img.removeAttribute("data-src");
    };

    const imgs = qsa("img[data-src]");
    if (!imgs.length) return;

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            swap(entry.target);
            io.unobserve(entry.target);
          }
        },
        { root: null, rootMargin: "260px 0px", threshold: 0.01 }
      );
      imgs.forEach((img) => io.observe(img));
    } else {
      imgs.forEach(swap);
    }
  };

  const mountCursor = () => {
    const root = document.documentElement;
    const cursor = qs("[data-cursor-ui]");
    const trail = qsa("[data-cursor-trail] span");
    if (!cursor || !isFinePointer() || prefersReduced()) return;

    root.classList.add("has-cursor");

    let x = -120;
    let y = -120;
    let tx = x;
    let ty = y;
    let ptx = tx;
    let pty = ty;
    let vel = 0;

    window.addEventListener(
      "mousemove",
      (e) => {
        tx = e.clientX;
        ty = e.clientY;
      },
      { passive: true }
    );

    const pts = trail.map(() => ({ x: -120, y: -120, o: 0 }));

    const animate = () => {
      x += (tx - x) * 0.24;
      y += (ty - y) * 0.24;
      cursor.style.setProperty("--cx", `${x}px`);
      cursor.style.setProperty("--cy", `${y}px`);

      const dxm = tx - ptx;
      const dym = ty - pty;
      ptx = tx;
      pty = ty;
      vel = Math.min(1, Math.hypot(dxm, dym) / 42);

      const el = document.elementFromPoint(tx, ty);
      root.classList.toggle("is-view", Boolean(el && el.closest(".work-card__media")));
      root.classList.toggle("is-btn", Boolean(el && el.closest("a,button,.viewer__btn,.viewer__close")));
      root.classList.toggle("is-close", Boolean(el && el.closest("[data-viewer-close]")));

      const headX = x;
      const headY = y;
      let px = headX;
      let py = headY;
      pts.forEach((p, i) => {
        const k = 0.30 - i * 0.028;
        p.x += (px - p.x) * k;
        p.y += (py - p.y) * k;
        p.o = Math.max(0, (0.22 + vel * 0.20) - i * 0.04);
        const el = trail[i];
        if (el) {
          el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate3d(-50%, -50%, 0)`;
          el.style.opacity = String(p.o);
        }
        px = p.x;
        py = p.y;
      });

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  };

  const mountViewer = () => {
    const viewer = qs("[data-viewer]");
    if (!viewer) return null;

    const stage = qs("[data-viewer-stage]", viewer);
    const img = qs("[data-viewer-img]", viewer);
    const meta = qs("[data-viewer-meta]", viewer);

    const btnPrev = qs("[data-viewer-prev]", viewer);
    const btnNext = qs("[data-viewer-next]", viewer);
    const btnZoomIn = qs("[data-viewer-zoomin]", viewer);
    const btnZoomOut = qs("[data-viewer-zoomout]", viewer);
    const btnRotate = qs("[data-viewer-rotate]", viewer);
    const btnReset = qs("[data-viewer-reset]", viewer);
    const closeEls = qsa("[data-viewer-close]", viewer);

    const state = {
      work: null,
      index: 0,
      scale: 1,
      rotate: 0,
      panX: 0,
      panY: 0,
      dragging: false,
      startX: 0,
      startY: 0,
      startPanX: 0,
      startPanY: 0,
      pinch: false,
      pinchDist: 0,
      pinchScale: 1,
      touchStartX: 0,
      touchStartY: 0,
      touchSwipeStartX: 0,
      touchSwipeStartY: 0,
      touchSwipeActive: false,
    };

    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

    const applyTransform = () => {
      img.style.setProperty("--vs", String(state.scale));
      img.style.setProperty("--vr", `${state.rotate}deg`);
      img.style.setProperty("--vx", `${state.panX}px`);
      img.style.setProperty("--vy", `${state.panY}px`);
    };

    const resetTransform = () => {
      state.scale = 1;
      state.rotate = 0;
      state.panX = 0;
      state.panY = 0;
      applyTransform();
    };

    const render = () => {
      if (!state.work) return;
      const workId = state.work.id;
      const slideIndex = state.index;
      const src = state.work.images[state.index] || state.work.thumb;
      const fallback = placeholder(state.work.title, false);
      const thumb = state.work.thumb || fallback;

      img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      img.src = thumb;
      img.alt = state.work.title;
      meta.textContent = `${state.work.title} · ${state.work.year} · ${state.work.tech} · ${state.work.desc} · ${state.index + 1}/${state.work.images.length}`;
      resetTransform();

      if (!src || src === thumb) return;

      const preload = new Image();
      preload.decoding = "async";
      preload.referrerPolicy = "no-referrer";
      preload.onload = () => {
        if (!state.work) return;
        if (state.work.id !== workId) return;
        if (state.index !== slideIndex) return;
        img.src = src;
      };
      preload.onerror = () => {
        if (!state.work) return;
        if (state.work.id !== workId) return;
        if (state.index !== slideIndex) return;
        img.src = thumb || fallback;
      };
      preload.src = src;
    };

    const open = (work, index = 0) => {
      state.work = work;
      state.index = clamp(index, 0, work.images.length - 1);
      viewer.hidden = false;
      document.body.style.overflow = "hidden";
      render();
      qs("[data-viewer-close]", viewer)?.focus?.();
    };

    const close = () => {
      viewer.hidden = true;
      document.body.style.overflow = "";
      state.work = null;
    };

    const prev = () => {
      if (!state.work) return;
      state.index = (state.index - 1 + state.work.images.length) % state.work.images.length;
      render();
    };

    const next = () => {
      if (!state.work) return;
      state.index = (state.index + 1) % state.work.images.length;
      render();
    };

    const zoomBy = (delta) => {
      state.scale = clamp(Number((state.scale + delta).toFixed(2)), 1, 4);
      applyTransform();
    };

    const rotateBy = (deg) => {
      state.rotate = (state.rotate + deg) % 360;
      applyTransform();
    };

    closeEls.forEach((el) => el.addEventListener("click", close));
    btnPrev?.addEventListener("click", prev);
    btnNext?.addEventListener("click", next);
    btnZoomIn?.addEventListener("click", () => zoomBy(0.25));
    btnZoomOut?.addEventListener("click", () => zoomBy(-0.25));
    btnRotate?.addEventListener("click", () => rotateBy(90));
    btnReset?.addEventListener("click", resetTransform);

    document.addEventListener("keydown", (e) => {
      if (viewer.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "+" || e.key === "=") zoomBy(0.25);
      if (e.key === "-" || e.key === "_") zoomBy(-0.25);
      if (e.key.toLowerCase() === "r") rotateBy(90);
      if (e.key === "0") resetTransform();
    });

    const onPointerDown = (e) => {
      if (viewer.hidden) return;
      if (e.button !== undefined && e.button !== 0) return;
      state.dragging = true;
      state.startX = e.clientX;
      state.startY = e.clientY;
      state.startPanX = state.panX;
      state.startPanY = state.panY;
      stage.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!state.dragging) return;
      if (state.scale <= 1) return;
      const dx = e.clientX - state.startX;
      const dy = e.clientY - state.startY;
      state.panX = state.startPanX + dx;
      state.panY = state.startPanY + dy;
      applyTransform();
    };

    const onPointerUp = () => {
      state.dragging = false;
    };

    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointercancel", onPointerUp);

    stage.addEventListener(
      "wheel",
      (e) => {
        if (viewer.hidden) return;
        e.preventDefault();
        zoomBy(e.deltaY > 0 ? -0.2 : 0.2);
      },
      { passive: false }
    );

    const dist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);

    stage.addEventListener(
      "touchstart",
      (e) => {
        if (viewer.hidden) return;
        if (e.touches.length === 1) {
          state.touchStartX = e.touches[0].clientX;
          state.touchStartY = e.touches[0].clientY;
          state.touchSwipeStartX = state.touchStartX;
          state.touchSwipeStartY = state.touchStartY;
          state.touchSwipeActive = true;
        }
        if (e.touches.length === 2) {
          state.pinch = true;
          state.pinchDist = dist(e.touches[0], e.touches[1]);
          state.pinchScale = state.scale;
        }
      },
      { passive: true }
    );

    stage.addEventListener(
      "touchmove",
      (e) => {
        if (viewer.hidden) return;
        if (state.pinch && e.touches.length === 2) {
          e.preventDefault();
          const d = dist(e.touches[0], e.touches[1]);
          const ratio = d / Math.max(10, state.pinchDist);
          state.scale = clamp(Number((state.pinchScale * ratio).toFixed(2)), 1, 4);
          applyTransform();
          state.touchSwipeActive = false;
          return;
        }

        if (e.touches.length === 1 && state.scale > 1) {
          e.preventDefault();
          const dx = e.touches[0].clientX - state.touchStartX;
          const dy = e.touches[0].clientY - state.touchStartY;
          state.panX += dx;
          state.panY += dy;
          state.touchStartX = e.touches[0].clientX;
          state.touchStartY = e.touches[0].clientY;
          applyTransform();
          state.touchSwipeActive = false;
        }
      },
      { passive: false }
    );

    stage.addEventListener(
      "touchend",
      (e) => {
        if (viewer.hidden) return;
        if (state.pinch && e.touches.length < 2) state.pinch = false;
        if (!state.touchSwipeActive) return;
        state.touchSwipeActive = false;

        if (state.scale > 1) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - state.touchSwipeStartX;
        const dy = t.clientY - state.touchSwipeStartY;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 60) {
          if (dx < 0) next();
          else prev();
        }
      },
      { passive: true }
    );

    return { open };
  };

  const mountWorks = (viewerApi) => {
    const grid = qs("[data-work-grid]");
    const filtersEl = qs("[data-work-filters]");
    if (!grid || !filtersEl) return;

    const categories = Array.from(new Set(WORKS.map((w) => w.category)));
    const state = { filter: "全部" };

    const makeFilter = (label) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "filter-link";
      b.textContent = label;
      b.dataset.filter = label;
      return b;
    };

    filtersEl.replaceChildren(makeFilter("全部"), ...categories.map(makeFilter));

    const setActive = () => {
      qsa(".filter-link", filtersEl).forEach((b) => b.classList.toggle("is-active", b.dataset.filter === state.filter));
    };

    const buildCard = (w) => {
      const a = document.createElement("a");
      a.className = "work-card";
      a.href = `./detail.html?id=${encodeURIComponent(w.id)}`;
      a.dataset.category = w.category;

      const media = document.createElement("div");
      media.className = "work-card__media";

      const img = document.createElement("img");
      img.alt = w.title;
      img.loading = "lazy";
      img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      img.src = placeholder("Loading…");
      img.setAttribute("data-src", w.thumb);
      img.addEventListener("error", () => {
        img.removeAttribute("data-src");
        img.src = placeholder(w.title, false);
      });

      const overlay = document.createElement("div");
      overlay.className = "work-card__overlay";
      overlay.innerHTML = `
        <div class="work-card__overlay-inner">
          <p class="work-card__overlay-title">VIEW</p>
          <p class="work-card__overlay-name"></p>
          <p class="work-card__overlay-desc"></p>
          <p class="work-card__overlay-tip">点击查看详情 / Details</p>
        </div>
      `.trim();
      qs(".work-card__overlay-name", overlay).textContent = w.title;
      qs(".work-card__overlay-desc", overlay).textContent = w.desc;

      media.appendChild(img);
      media.appendChild(overlay);

      const cap = document.createElement("div");
      cap.className = "work-card__caption";
      cap.innerHTML = `
        <p class="work-card__title"></p>
        <p class="work-card__desc"></p>
      `.trim();
      qs(".work-card__title", cap).textContent = w.title;
      qs(".work-card__desc", cap).textContent = w.desc;

      a.appendChild(media);
      a.appendChild(cap);

      return a;
    };

    const render = () => {
      const list = state.filter === "全部" ? WORKS : WORKS.filter((w) => w.category === state.filter);
      grid.replaceChildren(...list.map(buildCard));
      mountLazy();
    };

    filtersEl.addEventListener("click", (e) => {
      const b = e.target.closest(".filter-link");
      if (!b) return;
      state.filter = b.dataset.filter || "全部";
      setActive();
      render();
    });

    setActive();
    render();
  };

  const mountDetail = (viewerApi) => {
    const root = qs("[data-detail]");
    if (!root) return;

    const id = new URLSearchParams(window.location.search).get("id");
    const index = Math.max(0, WORKS.findIndex((w) => w.id === id));
    const work = WORKS[index] || WORKS[0];
    if (!work) return;

    const titleEl = qs("[data-detail-title]");
    const metaEl = qs("[data-detail-meta]");
    const tagsEl = qs("[data-detail-tags]");
    const ideaEl = qs("[data-detail-idea]");
    const heroImg = qs("[data-detail-hero-img]");
    const stripEl = qs("[data-detail-strip]");
    const prevEl = qs("[data-detail-prev]");
    const nextEl = qs("[data-detail-next]");

    if (titleEl) titleEl.textContent = work.title;
    if (metaEl) metaEl.textContent = `${work.category} · ${work.year} · ${work.tech}`;
    if (ideaEl) ideaEl.textContent = work.idea || work.desc || "";

    if (tagsEl) {
      const tags = Array.isArray(work.tags) ? work.tags : [];
      const els = tags.map((t) => {
        const el = document.createElement("span");
        el.className = "tag";
        el.textContent = t;
        return el;
      });
      tagsEl.replaceChildren(...els);
    }

    const hrefFor = (i) => `./detail.html?id=${encodeURIComponent(WORKS[i].id)}`;
    if (prevEl) prevEl.href = hrefFor((index - 1 + WORKS.length) % WORKS.length);
    if (nextEl) nextEl.href = hrefFor((index + 1) % WORKS.length);

    const fallback = placeholder(work.title, false);
    const heroSrc = (work.images && work.images.length ? work.images[0] : work.thumb) || fallback;

    if (heroImg) {
      heroImg.alt = work.title;
      heroImg.referrerPolicy = "no-referrer";
      heroImg.src = placeholder("Loading…");
      heroImg.setAttribute("data-src", heroSrc);
      heroImg.addEventListener("error", () => {
        heroImg.removeAttribute("data-src");
        heroImg.src = fallback;
      });
      heroImg.addEventListener("click", () => {
        if (!viewerApi) return;
        viewerApi.open(work, 0);
      });
    }

    if (stripEl) {
      const imgs = (work.images || []).map((src, i) => {
        const img = document.createElement("img");
        img.alt = `${work.title} ${i + 1}`;
        img.loading = "lazy";
        img.decoding = "async";
        img.referrerPolicy = "no-referrer";
        img.src = placeholder("Loading…");
        img.setAttribute("data-src", src);
        img.addEventListener("error", () => {
          img.removeAttribute("data-src");
          img.src = fallback;
        });
        img.addEventListener("click", () => {
          if (!viewerApi) return;
          viewerApi.open(work, i);
        });
        return img;
      });
      stripEl.replaceChildren(...imgs);
    }

    mountLazy();
  };

  mountYear();
  mountNav();
  mountSmoothAnchors();
  const viewerApi = mountViewer();
  mountWorks(viewerApi);
  mountDetail(viewerApi);
  mountCursor();
  mountLazy();
})();

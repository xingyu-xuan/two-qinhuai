(() => {
  "use strict";

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  /* ---------------------------------------------------------
     Data
     --------------------------------------------------------- */

  const photos = [
    { src: "assets/photos/inner-01.jpg", thumb: "assets/thumbs/inner-01.jpg", side: "inner", caption: "夫子庙外围的街口：行人、电动车、车流，傍晚的光把店铺招牌照得很亮。" },
    { src: "assets/photos/inner-02.jpg", thumb: "assets/thumbs/inner-02.jpg", side: "inner", caption: "内秦淮的游船从桥下穿过，黄色船顶是河面上最醒目的颜色。" },
    { src: "assets/photos/inner-03.jpg", thumb: "assets/thumbs/inner-03.jpg", side: "inner", caption: "夫子庙段的桥与河面：游船、行人和树影一起进入画面。" },
    { src: "assets/photos/inner-04.jpg", thumb: "assets/thumbs/inner-04.jpg", side: "inner", caption: "商业街：仿古立面、连锁店、成排的电动车。" },
    { src: "assets/photos/inner-05.jpg", thumb: "assets/thumbs/inner-05.jpg", side: "inner", caption: "“古秦淮”牌坊下，游客、交警、三轮车和旅游大巴共用一条街。" },
    { src: "assets/photos/inner-06.jpg", thumb: "assets/thumbs/inner-06.jpg", side: "inner", caption: "傍晚的街口：红灯、店招、车流，声音先于画面到达。" },
    { src: "assets/photos/inner-07.jpg", thumb: "assets/thumbs/inner-07.jpg", side: "inner", caption: "李香君故居的灯笼挂在河边，游船从桥洞下经过。" },
    { src: "assets/photos/inner-08.jpg", thumb: "assets/thumbs/inner-08.jpg", side: "inner", caption: "禁止机动车进入的步行街，游客在仿古建筑之间慢慢走。" },
    { src: "assets/photos/inner-09.jpg", thumb: "assets/thumbs/inner-09.jpg", side: "inner", caption: "河边的铁栏杆、绿树和一段安静的水面——内秦淮也有低音量的地方。" },
    { src: "assets/photos/outer-01.jpg", thumb: "assets/thumbs/outer-01.jpg", side: "outer", caption: "城墙下的停车场：树、车、墙，外秦淮的一天从这里开始。" },
    { src: "assets/photos/outer-02.jpg", thumb: "assets/thumbs/outer-02.jpg", side: "outer", caption: "城门洞与道路：骑车的人从门洞里穿过，城墙是背景也是基础设施。" },
    { src: "assets/photos/outer-03.jpg", thumb: "assets/thumbs/outer-03.jpg", side: "outer", caption: "城墙、水面和树：外秦淮河岸的一段安静视角。" },
    { src: "assets/photos/outer-04.jpg", thumb: "assets/thumbs/outer-04.jpg", side: "outer", caption: "1865 创意产业园：厂房、汽车、行道树，工业遗产变成办公和消费空间。" },
    { src: "assets/photos/outer-05.jpg", thumb: "assets/thumbs/outer-05.jpg", side: "outer", caption: "被树遮住的河面与城墙，傍晚的光落在水面上。" },
    { src: "assets/photos/outer-06.jpg", thumb: "assets/thumbs/outer-06.jpg", side: "outer", caption: "树影里的外秦淮河与城墙，几乎听不见人声。" },
    { src: "assets/photos/outer-07.jpg", thumb: "assets/thumbs/outer-07.jpg", side: "outer", caption: "外秦淮河上的游船从树缝里经过——安静不等于没有旅游。" }
  ];

  const lenses = {
    relation: {
      label: "关系 / RELATION",
      inner: "assets/photos/inner-04.jpg",
      innerAlt: "内秦淮：夫子庙商业街，店招、连锁店和电动车",
      innerCap: "夫子庙商业街：店招、连锁店、电动车。",
      outer: "assets/photos/outer-01.jpg",
      outerAlt: "外秦淮：城墙下的停车场，树、车、墙",
      outerCap: "城墙下的停车场：树、车、墙。",
      text: "内秦淮的河岸上，人和消费符号挨得很近：店招、灯笼、游船、游客。外秦淮的河岸上，人和城墙、停车场、通勤路线挨得很近。"
    },
    place: {
      label: "地点 / PLACE",
      inner: "assets/photos/inner-03.jpg",
      innerAlt: "内秦淮：夫子庙段的桥、河面和游船",
      innerCap: "夫子庙段的桥与河面：游船、行人和树影。",
      outer: "assets/photos/outer-02.jpg",
      outerAlt: "外秦淮：城门洞与道路",
      outerCap: "城门洞与道路：城墙是背景，也是通道。",
      text: "内秦淮的河岸被修成可以慢慢看的“盆景”；外秦淮的河岸先是城门、堤防和道路，然后才是风景。"
    },
    time: {
      label: "时间 / TIME",
      inner: "assets/photos/inner-08.jpg",
      innerAlt: "内秦淮：仿古步行街与游客",
      innerCap: "步行街：仿古立面、连锁店、游客。",
      outer: "assets/photos/outer-04.jpg",
      outerAlt: "外秦淮：1865 产业园的厂房与汽车",
      outerCap: "1865 产业园：厂房、汽车、行道树。",
      text: "内秦淮把时间做成仿古立面，李香君故居和连锁店共用一条街；外秦淮把明城墙、1865 厂房和绿牌车叠在同一帧。"
    },
    weight: {
      label: "重量 / WEIGHT",
      inner: "assets/photos/inner-02.jpg",
      innerAlt: "内秦淮：游船与河面",
      innerCap: "内秦淮的游船：消费的重量。",
      outer: "assets/photos/outer-03.jpg",
      outerAlt: "外秦淮：城墙、水面和树",
      outerCap: "外秦淮的河岸：防洪与维护的重量。",
      text: "内秦淮的重量是消费的重量：人流、租金、游船班次。外秦淮的重量是防洪的重量：堤防、闸站、维护，平时看不见。"
    }
  };

  const contexts = {
    landscape: {
      kicker: "LANDSCAPE",
      title: "它确实被当成景观来建设",
      body: `
        <p>外秦淮被建成“显山、露水、见城、透绿”的景观廊道，串联中华门、西水关、大报恩寺、石头城。水木秦淮、City Boat 是它的新场景。</p>
        <p>内秦淮更直接：它深耕“十里秦淮”IP，东段“南唐盛景”、南段“桨声灯影”、西五华里沉浸式游船《如梦秦淮》。河岸被组织成一条可以慢慢看的消费动线。</p>
      `
    },
    flood: {
      kicker: "FLOOD",
      title: "它首先是一条要泄洪的河",
      body: `
        <p>外秦淮是秦淮河流域两大行洪入江河道之一。武定门闸以下 12.9 公里堤防正在按 200 年一遇标准升级；它首先是一条要泄洪的河。</p>
        <p>内秦淮从东水关入城、西水关出城。水位和水质靠闸站与生态补水维持；“活水畅流”本身就是一套工程。</p>
      `
    },
    both: {
      kicker: "BOTH",
      title: "所以，这是个假二选一",
      body: `
        <p>外秦淮的安静，不只是历史留下来的，也是堤防、绿化带、游步道和闸站共同生产出来的。内秦淮的热闹，也不只是“古已有之”，它是仿古建筑、商业业态和游船线路共同生产出来的。</p>
        <p>两条河都不是原来的河。区别不是自然 / 人造，而是覆盖的配方不同。</p>
      `
    }
  };

  const tracks = {
    inner: {
      src: "assets/audio/inner.m4a",
      wave: "assets/wave/inner.png",
      label: "内秦淮",
      duration: 77.45
    },
    outer: {
      src: "assets/audio/outer.m4a",
      wave: "assets/wave/outer.png",
      label: "外秦淮",
      duration: 83.44
    }
  };

  /* ---------------------------------------------------------
     Header, progress, active chapter
     --------------------------------------------------------- */

  const header = $("#siteHead");
  const progressBar = $("#progressBar");
  const sections = $$("main section[id]");
  const navLinks = $$(".nav-dot");
  let scrollTicking = false;

  function updateScrollUI() {
    const y = window.scrollY;
    const threshold = Math.max(90, window.innerHeight * 0.82);
    header.classList.toggle("is-scrolled", y > threshold);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${max > 0 ? clamp(y / max, 0, 1) * 100 : 0}%`;

    const probe = y + window.innerHeight * 0.35;
    let activeId = "";
    sections.forEach((section) => {
      if (section.offsetTop <= probe) activeId = section.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
    });

    const topSection = sections.slice().reverse().find((section) => section.offsetTop <= y + 20);
    const darkSections = ["sound", "claim", "question"];
    header.classList.toggle("is-dark", Boolean(topSection) && darkSections.includes(topSection.id));

    scrollTicking = false;
  }

  function onScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateScrollUI();

  /* ---------------------------------------------------------
     Scroll reveal
     --------------------------------------------------------- */

  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ---------------------------------------------------------
     Audio player
     --------------------------------------------------------- */

  const audio = $("#audio");
  const player = $("#player");
  const playerWave = $("#playerWave");
  const playerWaveImg = $("#playerWaveImg");
  const playerFill = $("#playerFill");
  const playerHead = $("#playerHead");
  const playBtn = $("#playBtn");
  const playerClose = $("#playerClose");
  const curTime = $("#curTime");
  const durTime = $("#durTime");
  const openPlayerBtn = $("#openPlayer");
  const playerTabs = $$(".player__tab");
  const blindAudio = $("#blindAudio");

  let currentTrack = "inner";
  let loadedTrack = null;
  let isSeeking = false;
  let lastPlayerFocus = null;

  function updateProgress() {
    const duration = Number.isFinite(audio.duration) && audio.duration > 0
      ? audio.duration
      : tracks[currentTrack].duration;
    const progress = clamp((audio.currentTime || 0) / duration, 0, 1);
    const percent = `${progress * 100}%`;
    playerFill.style.width = percent;
    playerHead.style.left = percent;
    curTime.textContent = formatTime(audio.currentTime || 0);
    durTime.textContent = formatTime(duration);
    playerWave.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
  }

  function setTrack(name, autoplay = false) {
    if (!tracks[name]) return;
    const changed = loadedTrack !== name;
    currentTrack = name;

    playerTabs.forEach((tab) => {
      const active = tab.dataset.track === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
    });

    playerWaveImg.src = tracks[name].wave;
    playerWaveImg.alt = `${tracks[name].label}录音波形`;
    durTime.textContent = formatTime(tracks[name].duration);

    if (changed) {
      audio.pause();
      audio.src = tracks[name].src;
      audio.load();
      loadedTrack = name;
      curTime.textContent = "0:00";
      updateProgress();
    }

    if (autoplay) {
      openPlayer();
      audio.play().catch(() => {});
    }
  }

  function openPlayer() {
    if (!loadedTrack) setTrack(currentTrack, false);
    if (!player.classList.contains("is-open")) {
      lastPlayerFocus = document.activeElement;
    }
    player.classList.add("is-open");
    player.setAttribute("aria-hidden", "false");
    document.body.classList.add("player-open");
  }

  function closePlayer() {
    audio.pause();
    player.classList.remove("is-open");
    player.setAttribute("aria-hidden", "true");
    document.body.classList.remove("player-open");
    if (lastPlayerFocus && typeof lastPlayerFocus.focus === "function") {
      lastPlayerFocus.focus({ preventScroll: true });
    }
    lastPlayerFocus = null;
  }

  function playTrack(name, restart = false) {
    const changed = loadedTrack !== name;
    setTrack(name, false);
    if (restart || changed || audio.ended) {
      audio.currentTime = 0;
    }
    openPlayer();
    audio.play().catch(() => {});
  }

  function seekFromPointer(event) {
    const rect = playerWave.getBoundingClientRect();
    const progress = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    const duration = Number.isFinite(audio.duration) && audio.duration > 0
      ? audio.duration
      : tracks[currentTrack].duration;
    if (Number.isFinite(duration) && duration > 0) {
      audio.currentTime = progress * duration;
      updateProgress();
    }
  }

  playBtn.addEventListener("click", () => {
    openPlayer();
    if (audio.paused) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  });

  playerTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const name = tab.dataset.track;
      const shouldPlay = !audio.paused;
      setTrack(name, false);
      openPlayer();
      if (shouldPlay) audio.play().catch(() => {});
    });
  });

  playerWave.addEventListener("pointerdown", (event) => {
    isSeeking = true;
    playerWave.setPointerCapture?.(event.pointerId);
    seekFromPointer(event);
    openPlayer();
  });
  playerWave.addEventListener("pointermove", (event) => {
    if (isSeeking) seekFromPointer(event);
  });
  playerWave.addEventListener("pointerup", () => { isSeeking = false; });
  playerWave.addEventListener("pointercancel", () => { isSeeking = false; });

  playerWave.addEventListener("keydown", (event) => {
    const duration = Number.isFinite(audio.duration) && audio.duration > 0
      ? audio.duration
      : tracks[currentTrack].duration;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      audio.currentTime = clamp(audio.currentTime - 5, 0, duration);
      updateProgress();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      audio.currentTime = clamp(audio.currentTime + 5, 0, duration);
      updateProgress();
    } else if (event.key === "Home") {
      event.preventDefault();
      audio.currentTime = 0;
      updateProgress();
    } else if (event.key === "End") {
      event.preventDefault();
      audio.currentTime = duration;
      updateProgress();
    } else if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      playBtn.click();
    }
  });

  audio.addEventListener("timeupdate", updateProgress);
  audio.addEventListener("loadedmetadata", () => {
    durTime.textContent = formatTime(audio.duration);
    updateProgress();
  });
  audio.addEventListener("play", () => {
    playBtn.textContent = "❚❚";
    playBtn.setAttribute("aria-label", "暂停");
    if (!blindAudio.paused) blindAudio.pause();
  });
  audio.addEventListener("pause", () => {
    playBtn.textContent = "▶";
    playBtn.setAttribute("aria-label", "播放");
  });
  audio.addEventListener("ended", () => {
    playBtn.textContent = "▶";
    playBtn.setAttribute("aria-label", "播放");
  });

  $$("[data-play]").forEach((button) => {
    button.addEventListener("click", () => playTrack(button.dataset.play, false));
  });

  openPlayerBtn.addEventListener("click", () => {
    openPlayer();
  });
  playerClose.addEventListener("click", closePlayer);

  setTrack("inner", false);

  /* ---------------------------------------------------------
     Blind test
     --------------------------------------------------------- */

  const blindPlay = $("#blindPlay");
  const blindAnswers = $("#blindAnswers");
  const blindHint = $("#blindHint");
  const blindReveal = $("#blindReveal");
  const blindRevealKicker = $("#blindRevealKicker");
  const blindRevealText = $("#blindRevealText");
  const blindNext = $("#blindNext");
  const blindWave = $("#blindWave");
  let blindTrack = "outer";
  let blindPhase = 1;
  let blindTimer = null;

  function setBlindWave(name) {
    blindWave.classList.add("is-revealed");
    blindWave.innerHTML = `<img src="${tracks[name].wave}" alt="${tracks[name].label}录音波形">`;
  }

  function stopBlind() {
    blindAudio.pause();
    if (blindTimer) {
      window.clearTimeout(blindTimer);
      blindTimer = null;
    }
  }

  function startBlind() {
    stopBlind();
    blindAudio.currentTime = 0;
    blindAudio.play().catch(() => {});
    blindAnswers.hidden = false;
    blindHint.textContent = "正在播放前 12 秒……";
    blindPlay.textContent = "重听 12 秒";
    blindTimer = window.setTimeout(() => {
      if (!blindAudio.paused) blindAudio.pause();
      blindHint.textContent = "听完了，选一个。";
    }, 12000);
  }

  blindPlay.addEventListener("click", () => {
    if (blindAudio.paused) {
      startBlind();
    } else {
      stopBlind();
      blindHint.textContent = "已暂停。";
    }
  });

  blindAudio.addEventListener("timeupdate", () => {
    if (blindAudio.currentTime >= 12) {
      blindAudio.pause();
      blindHint.textContent = "听完了，选一个。";
    }
  });
  blindAudio.addEventListener("play", () => {
    if (!audio.paused) audio.pause();
  });

  $$("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      const correct = button.dataset.answer === blindTrack;
      stopBlind();
      blindAnswers.hidden = true;
      blindReveal.hidden = false;
      blindRevealKicker.textContent = correct ? "对，这段是外秦淮" : "不对，这段是外秦淮";
      blindRevealText.textContent = correct
        ? "安静，但不是空的。风声、水声、远处的车流。它听起来像“没有发生什么”，其实一直有低频在托着。"
        : "这段是外秦淮，不是内秦淮。它安静，但不是空的：风声、水声、远处的车流，一直有低频在托着。";
      setBlindWave("outer");
      blindNext.textContent = "再听内秦淮的 12 秒";
      blindPhase = 1;
      blindHint.textContent = correct ? "答对了。往下听。" : "答错了也没关系，往下听。";
    });
  });

  blindNext.addEventListener("click", () => {
    if (blindPhase === 1) {
      blindTrack = "inner";
      blindAudio.src = "assets/audio/inner.m4a";
      blindAudio.load();
      blindAudio.currentTime = 0;
      blindAudio.play().catch(() => {});
      blindRevealKicker.textContent = "这是内秦淮";
      blindRevealText.textContent = "密、近、挤。人声、广播、车流、画舫马达叠在一起。它不是一直响，但在大部分时间里，没有给你留出耳朵。";
      setBlindWave("inner");
      blindNext.textContent = "进入档案";
      blindPhase = 2;
      blindHint.textContent = "正在播放内秦淮的前 12 秒……";
      blindTimer = window.setTimeout(() => {
        if (!blindAudio.paused) blindAudio.pause();
      }, 12000);
    } else {
      stopBlind();
      $("#archive").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  /* ---------------------------------------------------------
     Four lenses
     --------------------------------------------------------- */

  const lensTabs = $$(".lens__tab");
  const lensStage = $("#lensStage");
  const lensInner = $("#lensInner");
  const lensOuter = $("#lensOuter");
  const lensInnerCap = $("#lensInnerCap");
  const lensOuterCap = $("#lensOuterCap");
  const lensLabel = $("#lensLabel");
  const lensText = $("#lensText");
  let lensTimer = null;

  function renderLens(name, animate = true) {
    const data = lenses[name];
    if (!data) return;

    lensTabs.forEach((tab) => {
      const active = tab.dataset.lens === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (lensTimer) window.clearTimeout(lensTimer);
    if (animate) {
      lensStage.classList.add("is-changing");
      lensText.classList.add("is-changing");
    }

    lensTimer = window.setTimeout(() => {
      lensInner.src = data.inner;
      lensInner.alt = data.innerAlt;
      lensOuter.src = data.outer;
      lensOuter.alt = data.outerAlt;
      lensInnerCap.textContent = data.innerCap;
      lensOuterCap.textContent = data.outerCap;
      lensLabel.textContent = data.label;
      lensText.textContent = data.text;
      lensStage.classList.remove("is-changing");
      lensText.classList.remove("is-changing");
    }, animate ? 170 : 0);
  }

  lensTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderLens(tab.dataset.lens));
  });

  renderLens("relation", false);

  /* ---------------------------------------------------------
     Context toggle
     --------------------------------------------------------- */

  const contextTabs = $$(".context__tab");
  const contextPanel = $("#contextPanel");
  let contextTimer = null;

  function renderContext(name, animate = true) {
    const data = contexts[name];
    if (!data) return;

    contextTabs.forEach((tab) => {
      const active = tab.dataset.context === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (contextTimer) window.clearTimeout(contextTimer);
    if (animate) contextPanel.classList.add("is-changing");

    contextTimer = window.setTimeout(() => {
      contextPanel.innerHTML = `
        <p class="kicker">${data.kicker}</p>
        <h3>${data.title}</h3>
        ${data.body}
      `;
      contextPanel.classList.remove("is-changing");
    }, animate ? 150 : 0);
  }

  contextTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderContext(tab.dataset.context));
  });

  renderContext("landscape", false);

  /* ---------------------------------------------------------
     Contact sheet + lightbox
     --------------------------------------------------------- */

  const contactGrid = $("#contactGrid");
  const lightbox = $("#lightbox");
  const lightboxImg = $("#lightboxImg");
  const lightboxCap = $("#lightboxCap");
  const lightboxCount = $("#lightboxCount");
  const lightboxPrev = $("#lightboxPrev");
  const lightboxNext = $("#lightboxNext");
  let lightboxIndex = 0;
  let lastLightboxFocus = null;

  photos.forEach((photo, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "contact__item";
    button.setAttribute("aria-label", `查看照片：${photo.caption}`);
    button.innerHTML = `
      <img src="${photo.thumb}" alt="" loading="lazy">
      <span class="contact__badge">${photo.side === "inner" ? "内" : "外"}</span>
      <span class="contact__index">${String(index + 1).padStart(2, "0")}</span>
    `;
    button.addEventListener("click", () => openLightbox(index));
    contactGrid.appendChild(button);
  });

  function showLightbox(index) {
    if (!photos.length) return;
    lightboxIndex = (index + photos.length) % photos.length;
    const photo = photos[lightboxIndex];
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.caption;
    lightboxCap.textContent = photo.caption;
    lightboxCount.textContent = `${lightboxIndex + 1} / ${photos.length}`;
  }

  function openLightbox(index) {
    lastLightboxFocus = document.activeElement;
    showLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    $(".lightbox__close").focus({ preventScroll: true });
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastLightboxFocus && typeof lastLightboxFocus.focus === "function") {
      lastLightboxFocus.focus({ preventScroll: true });
    }
    lastLightboxFocus = null;
  }

  lightbox.querySelectorAll("[data-close]").forEach((element) => {
    element.addEventListener("click", closeLightbox);
  });
  lightboxPrev.addEventListener("click", () => showLightbox(lightboxIndex - 1));
  lightboxNext.addEventListener("click", () => showLightbox(lightboxIndex + 1));

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showLightbox(lightboxIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showLightbox(lightboxIndex + 1);
    }
  });

  /* ---------------------------------------------------------
     End actions
     --------------------------------------------------------- */

  const replay = $("#replay");
  if (replay) {
    replay.addEventListener("click", () => {
      playTrack("inner", true);
    });
  }

  /* ---------------------------------------------------------
     Debug helper: ?player=inner|outer opens the player for stills
     --------------------------------------------------------- */

  const params = new URLSearchParams(window.location.search);
  const demoPlayer = params.get("player");
  if (demoPlayer && tracks[demoPlayer]) {
    setTrack(demoPlayer, false);
    openPlayer();
  }

  /* Hidden stills helper: ?scroll=archive jumps to a section after layout. */
  const scrollTarget = params.get("scroll");
  if (scrollTarget) {
    window.setTimeout(() => {
      const target = document.getElementById(scrollTarget);
      if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
    }, 500);
  }

})();

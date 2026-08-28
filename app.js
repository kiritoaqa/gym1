(function () {
  "use strict";

  var dayNav = document.getElementById("dayNav");
  var exerciseList = document.getElementById("exerciseList");
  var currentDay = 0;

  // 把普通视频链接转成 iframe 可用的 embed 地址
  function toEmbedUrl(url) {
    url = (url || "").trim();
    if (!url) return "";

    // B站：提取 BV 号
    var bv = url.match(/BV[0-9A-Za-z]{10}/);
    if (bv) {
      return "https://player.bilibili.com/player.html?bvid=" + bv[0] + "&page=1&high_quality=1&danmaku=0";
    }

    // 油管：watch?v= 或 youtu.be/ 或 embed/
    var yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([0-9A-Za-z_-]{11})/);
    if (yt) {
      return "https://www.youtube.com/embed/" + yt[1];
    }

    // 其它情况视为已经是 embed 地址
    return url;
  }

  // 生成视频区：有链接显示 iframe，否则显示占位框
  function renderVideo(exercise) {
    var box = document.createElement("div");
    box.className = "video-box";

    var embedUrl = toEmbedUrl(exercise.videoUrl);
    if (embedUrl) {
      var iframe = document.createElement("iframe");
      iframe.className = "video-frame";
      iframe.src = embedUrl;
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("loading", "lazy");
      iframe.setAttribute("title", exercise.name + " 动作演示");
      iframe.setAttribute("allow", "autoplay; fullscreen");
      box.appendChild(iframe);
    } else {
      box.classList.add("video-placeholder");
      box.innerHTML =
        '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6">' +
        '<circle cx="12" cy="12" r="10"></circle>' +
        '<polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none"></polygon>' +
        "</svg>" +
        '<span>视频待添加</span>';
    }

    return box;
  }

  // 生成单个动作卡片
  function renderExerciseCard(exercise, index) {
    var card = document.createElement("article");
    card.className = "exercise-card";

    var head = document.createElement("div");
    head.className = "exercise-head";

    var titleWrap = document.createElement("div");
    titleWrap.className = "exercise-title-wrap";

    var order = document.createElement("span");
    order.className = "exercise-order";
    order.textContent = String(index + 1);

    var title = document.createElement("h3");
    title.className = "exercise-name";
    title.textContent = exercise.name;

    titleWrap.appendChild(order);
    titleWrap.appendChild(title);

    var meta = document.createElement("div");
    meta.className = "exercise-meta";

    var sets = document.createElement("span");
    sets.className = "badge";
    sets.textContent = exercise.sets;

    var reps = document.createElement("span");
    reps.className = "badge badge-reps";
    reps.textContent = exercise.reps;

    meta.appendChild(sets);
    meta.appendChild(reps);
    head.appendChild(titleWrap);
    head.appendChild(meta);
    card.appendChild(head);

    card.appendChild(renderVideo(exercise));

    var tips = document.createElement("ul");
    tips.className = "tips";
    exercise.tips.forEach(function (tip) {
      var li = document.createElement("li");
      li.textContent = tip;
      tips.appendChild(li);
    });
    card.appendChild(tips);

    return card;
  }

  // 渲染当前训练日
  function renderDay(index) {
    currentDay = index;

    // 导航高亮
    var tabs = dayNav.querySelectorAll(".day-tab");
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].classList.toggle("active", i === index);
    }

    var day = trainingPlan[index];

    var header = document.createElement("div");
    header.className = "day-header";
    header.innerHTML =
      '<span class="day-title">' + day.day + "</span>" +
      '<span class="muscle-tag">' + day.muscleGroup + "</span>";

    exerciseList.innerHTML = "";
    exerciseList.appendChild(header);

    day.exercises.forEach(function (exercise, i) {
      exerciseList.appendChild(renderExerciseCard(exercise, i));
    });
  }

  // 生成顶部日导航
  function renderNav() {
    dayNav.innerHTML = "";
    trainingPlan.forEach(function (day, i) {
      var tab = document.createElement("button");
      tab.className = "day-tab";
      tab.type = "button";
      tab.innerHTML = '<span class="day-tab-name">' + day.day + "</span>" +
        '<span class="day-tab-muscle">' + day.muscleGroup + "</span>";
      tab.addEventListener("click", function () {
        renderDay(i);
      });
      dayNav.appendChild(tab);
    });
  }

  renderNav();
  renderDay(0);
})();

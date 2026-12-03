const origin = "https://www.r-agent.com";
const previewParams = new URLSearchParams(window.location.search);
const showInsertions = previewParams.get("variant") !== "current";
const companyFeature = {
  companyId: "d6215",
  title: "広告営業の経験から、自社ブランドの立ち上げへ",
  description: "ナハトのグループ会社でヘアケアブランドを立ち上げた事例です。広告営業で得た知見を、商品開発やブランドづくりにどう活かしたかを紹介します。",
  path: "/guide/company/40169/",
  image: "nahato-feature.png"
};

const roles = {
  "": "指定なし",
  corporate: "法人営業",
  advertising: "広告・メディア法人営業",
  planning: "営業企画",
  management: "営業マネージャー"
};
const preferences = {
  entry: "未経験者歓迎", weekend: "土日祝休み", twoDays: "完全週休2日制",
  holidays: "年間休日120日以上", remote: "在宅勤務（リモートワーク）OK",
  transfer: "転勤なし", clothing: "服装自由", education: "学歴不問", language: "語学力を活かせる"
};

const jobs = [
  {
    key: "jkfa10d55f94e9245b", companyId: "61473", company: "中谷産業株式会社",
    title: "【東京/転勤無】営業職／未経験・第二新卒歓迎／化学専門商社／年間休日129日",
    occupation: "化学/素材法人営業", role: "corporate", city: "東京都中央区", salary: "月給30万円～50万円", new: true,
    description: "大手化学メーカーへ、タイヤやゴルフボールの原料、半導体向けの化学製品を提案します。入社後の研修で製品知識を学び、長く取引を続けてきた数社を担当します。",
    flags: ["holidays", "weekend", "entry", "twoDays", "transfer"], extraTags: ["退職金あり", "資格取得支援あり"]
  },
  {
    key: "jkda64491533c27225", companyId: "d6215", company: "株式会社ナハト",
    title: "【アカウントプランナー】企業のマーケティング戦略を提案",
    occupation: "広告/メディア法人営業", role: "advertising", city: "東京都渋谷区", salary: "月給40万円～60万円",
    description: "顧客に合わせて広告やSNSの施策を立案し、社内のマーケターと協力して実行します。新規の提案に加え、既存顧客への追加提案やプロジェクトの進行管理も担当します。",
    flags: ["holidays", "weekend", "twoDays", "transfer", "clothing"], extraTags: ["広告業界未経験歓迎"]
  },
  {
    key: "jke2f2d8d55669b962", companyId: "13609", company: "株式会社帝国データバンク",
    title: "【立川／地域職】法人営業・企業の信用調査と顧客への提案",
    occupation: "その他営業", role: "corporate", city: "東京都立川市", salary: "月給27万8800円以上",
    description: "企業の事業内容や経営状況を聞き取って信用調査を行い、調査結果をもとに会員企業へ提案します。入社後は、仕事に慣れる期間を設けています。",
    flags: ["weekend", "twoDays", "transfer"], extraTags: ["業界未経験歓迎", "退職金あり"]
  },
  {
    key: "jk24eff2dba9233803", companyId: "f3211", company: "株式会社ギンビス",
    title: "【東京】量販店向け営業／菓子メーカーのルート営業",
    occupation: "食品/飲料/香料法人営業", role: "corporate", city: "東京都中央区", salary: "月給31万6000円～42万3000円",
    description: "スーパーやドラッグストアのバイヤーへ定番商品や新商品を提案します。商談に加え、店舗で商品の魅力が伝わる売り場づくりも担当します。",
    flags: [], extraTags: []
  },
  {
    key: "jk0094a1ef15abf5c0", companyId: "d6215", company: "株式会社ナハト",
    title: "【アカウントプランナー】広告施策の立案と効果検証",
    occupation: "広告/メディア法人営業", role: "advertising", city: "東京都渋谷区", salary: "月給50万円～70万円",
    description: "顧客の課題を整理し、媒体の選定、広告運用の進行管理、効果検証まで担当します。結果を踏まえて、クリエイティブや広告の改善を提案します。",
    flags: ["holidays", "weekend", "twoDays", "transfer", "clothing"], extraTags: []
  },
  {
    key: "sample-planning", company: "かえでワークス株式会社", title: "【営業企画】商談データの分析と営業施策の立案",
    occupation: "営業企画", role: "planning", city: "東京都渋谷区", salary: "年収520万円～720万円", annualMin: 520, new: true,
    description: "商談データを分析し、提案資料や顧客へのアプローチ方法を改善します。",
    flags: ["holidays", "weekend", "remote"], extraTags: []
  },
  {
    key: "sample-manager", company: "ミズキビジネス株式会社", title: "【営業マネージャー】法人営業チームの育成と目標管理",
    occupation: "営業マネージャー", role: "management", city: "東京都新宿区", salary: "年収650万円～900万円", annualMin: 650,
    description: "チームの商談や売上の進捗を管理し、商談への同席や面談を通じてメンバーを育成します。",
    flags: ["weekend", "remote"], extraTags: []
  }
];
const stories = [
  { id: "medical-story", role: "medical", kind: "同業界で転職", title: "医療機器の営業経験を活かせる会社へ",
    before: "医療機器の法人営業", after: "医療機器の法人営業", pay: "800万円 → 820万円",
    context: "勤めていた会社が医療事業を縮小することになり、医療に関わる仕事を続けられる転職先を探しました。",
    point: "医療機関や代理店への提案経験を整理して面接で伝えました。これまでの実績や専門知識を評価した会社に入社しました。",
    url: "https://www.r-agent.com/guide/story/40427/" },
  { id: "cosmetics-story", role: "cosmetics", kind: "異業界へ転職", title: "食品営業から化粧品メーカーの営業へ",
    before: "食品の営業", after: "化粧品の営業", pay: "400万円 → 460万円",
    context: "食品メーカーで店舗を担当していました。自分で提案を考え、成果に納得できる環境を求めて転職を始めました。",
    point: "食品の営業経験をそのまま活かせる会社と、初めての化粧品業界を比較しました。どんな仕事に挑戦したいかを整理し、化粧品メーカーを選びました。",
    url: "https://www.r-agent.com/guide/story/40033/" }
];
const paths = [
  { role: "advertising", aim: "別の業界で営業経験を活かす", steps: ["法人営業", "広告・メディア営業"],
    description: "顧客から課題を聞き出す力を活かし、広告や販促の企画を提案します。" },
  { role: "planning", aim: "営業の仕組みをつくる", steps: ["法人営業", "営業企画"],
    description: "商談で得た顧客の声や売上データをもとに、営業戦略や提案の進め方を考えます。" },
  { role: "management", aim: "チームの成果を伸ばす", steps: ["法人営業", "営業リーダー", "営業マネージャー"],
    description: "後輩育成や商談の支援を経験し、チームの目標設定や進捗管理を担います。" }
];

const $ = (selector, root = document) => root.querySelector(selector);
const form = $("#search-form");
const dialog = $("#dialog");
const defaultFilters = { keyword: "法人営業", area: "東京都", role: "", salary: "", employment: "", preferences: [], newOnly: false };
const areaOptions = { "": "指定なし", 東京都: "東京都", 神奈川県: "神奈川県" };
const salaryOptions = { "": "指定なし", 450: "450万円以上", 550: "550万円以上", 650: "650万円以上" };
const employmentOptions = { "": "指定なし", permanent: "正社員", contract: "契約社員" };
const facets = {
  keyword: { label: "キーワード" },
  area: { label: "勤務地", options: areaOptions },
  role: { label: "職種", options: roles },
  salary: { label: "年収", options: salaryOptions },
  preferences: { label: "こだわり条件" },
  employment: { label: "雇用形態", options: employmentOptions }
};

let filters = { ...defaultFilters };
let sortValue = "match";
let activeTab = "stories";
let activePath = paths[0].role;
let dialogTrigger;
let previousHash;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
}

function normal(value) {
  return value.normalize("NFKC").toLowerCase();
}

function jobMatches(job) {
  if (job.key.startsWith("sample-") && filters.role !== job.role) return false;
  const search = normal([job.company, job.title, job.occupation, job.description, job.city].join(" "));
  return (!filters.area || job.city.startsWith(filters.area))
    && (!filters.role || (filters.role === "corporate" ? ["corporate", "advertising"].includes(job.role) : job.role === filters.role))
    && (!filters.salary || Number(job.annualMin ?? 0) >= Number(filters.salary))
    && (!filters.employment || filters.employment === "permanent")
    && (!filters.newOnly || job.new)
    && filters.preferences.every(key => job.flags.includes(key))
    && normal(filters.keyword).split(/\s+/).every(word => search.includes(word));
}

function jobCard(job, { featured = false, companyPage = false } = {}) {
  const sample = job.key.startsWith("sample-");
  const official = 'target="_blank" rel="noopener noreferrer"';
  const companyLink = job.companyId === companyFeature.companyId
    ? '<a href="#company">株式会社ナハト</a>'
    : `<a href="${origin}/company/${job.companyId}/" ${official}>${job.company}</a>`;
  const title = `${job.title} ${job.occupation}`;
  const titleLink = sample
    ? `<button type="button" class="sample-title" data-sample="${job.key}">${title}</button>`
    : `<a class="job-title" href="${origin}/viewjob/${job.key}/" ${official}>${title}</a>`;
  const tags = [...job.flags.map(key => preferences[key]), ...job.extraTags];
  return `<article class="job"${job.companyId ? ` data-company-id="${job.companyId}"` : ""}>
    <span class="job-type">正社員</span>
    ${job.new ? '<img class="job-new" src="assets/new.svg" alt="新着">' : ""}
    ${sample ? '<p class="demo-job">サンプル求人</p>' : ""}
    <p class="job-company">${companyPage || sample ? job.company : companyLink}</p>
    <h2>${titleLink}</h2>
    <div class="job-meta">
      <div><img src="assets/salary.svg" alt=""><strong>${job.salary}</strong></div>
      <div><img src="assets/location.svg" alt=""><span>${job.city}</span></div>
    </div>
    <p class="job-description"><strong>仕事の内容</strong> ${job.description}</p>
    ${tags.length ? `<ul class="job-tags" aria-label="求人の特徴">${tags.map(tag => `<li>${tag}</li>`).join("")}</ul>` : ""}
    ${featured ? featureTeaser() : ""}
  </article>`;
}

function featureTeaser() {
  return `<a class="company-teaser" href="#company?section=feature">
    <img src="${companyFeature.image}" alt="">
    <div><span>企業特集</span><strong>${companyFeature.title}</strong></div>
    <span class="teaser-arrow" aria-hidden="true">›</span>
  </a>`;
}

function featureDetail() {
  return `<article class="feature-detail">
    <img src="${companyFeature.image}" alt="">
    <div class="feature-copy">
      <h3>${companyFeature.title}</h3>
      <p>${companyFeature.description}</p>
      <a class="text-link" href="${origin}${companyFeature.path}" target="_blank" rel="noopener noreferrer">特集記事を読む ↗</a>
    </div>
  </article>`;
}

function transition(story) {
  return `<dl class="transition">
    <div><dt>転職前</dt><dd>${story.before}</dd></div>
    <div><dt>転職後</dt><dd>${story.after}</dd></div>
  </dl>`;
}

function storyCard(story) {
  return `<article class="story">
    <span class="story-kind">${story.kind}</span>
    <h3>${story.title}</h3>
    ${transition(story)}
    <div class="story-meta"><span>年収 ${story.pay}</span><button class="plain" type="button" data-story="${story.id}" aria-label="${story.title}の事例を読む">事例を読む ›</button></div>
  </article>`;
}

function renderPath() {
  const path = paths.find(item => item.role === activePath);
  for (const item of document.querySelectorAll("[data-path]")) {
    item.setAttribute("aria-pressed", item.dataset.path === activePath);
  }
  $("#path-detail").innerHTML = `<div><strong>${path.steps.join(" → ")}</strong><p>${path.description}</p></div>
    <a class="primary-button" href="#jobs?role=${path.role}">求人を見る <span aria-hidden="true">›</span></a>`;
}

function selectTab(tab, moveFocus = false) {
  activeTab = tab;
  for (const button of document.querySelectorAll("[data-tab]")) {
    const selected = button.dataset.tab === tab;
    button.setAttribute("aria-selected", selected);
    button.tabIndex = selected ? 0 : -1;
    document.getElementById(button.getAttribute("aria-controls")).hidden = !selected;
    if (selected && moveFocus) button.focus();
  }
}

function insertCareer() {
  const fragment = $("#career-template").content.cloneNode(true);
  $("#story-grid", fragment).innerHTML = stories.map(storyCard).join("");
  $("#path-options", fragment).innerHTML = paths.map(path => `<button class="path-option" type="button" aria-pressed="false" data-path="${path.role}"><span>${path.aim}</span>${roles[path.role]}</button>`).join("");
  $("#jobs > .job").after(fragment);
  selectTab(activeTab);
  renderPath();
}

function clearAction(key) {
  return `<button class="clear-field" type="button" data-clear="${key}">条件をクリア <span aria-hidden="true">⊗</span></button>`;
}

function checkboxes(name) {
  return Object.entries(preferences).map(([key, title]) =>
    `<label class="check"><input type="checkbox" name="${name}" value="${key}" ${filters.preferences.includes(key) ? "checked" : ""}>${title}</label>`
  ).join("");
}

function syncForm() {
  $("#keyword").value = "";
  form.elements.newOnly.checked = filters.newOnly;
  $("#keyword-active").innerHTML = filters.keyword
    ? `<span class="filter-chip">${escapeHtml(filters.keyword)}</span>${clearAction("keyword")}` : "";
  for (const key of ["area", "role", "salary", "employment"]) {
    const value = facets[key].options[filters[key]];
    document.getElementById(key + "-active").innerHTML = filters[key]
      ? `<p class="filter-value">${value}</p>${clearAction(key)}` : "";
  }
  $("#desktop-preferences").innerHTML = checkboxes("preference");
  $("#mobile-keyword-label").textContent = filters.keyword || "仕事内容 スキル 企業名など";
  $("#area-number").textContent = filters.area ? "1" : "";
  $(".search-submit").disabled = true;
}

function renderQuickOptions() {
  const keys = ["weekend", "holidays", "twoDays", "education", "entry", "remote", "transfer"];
  $("#quick-heading").textContent = filters.area ? "こだわり条件の追加設定を忘れていませんか？" : "勤務地の追加設定を忘れていませんか？";
  $("#quick-options").innerHTML = filters.area
    ? keys.map(key => {
      const selected = filters.preferences.includes(key);
      return `<button type="button" data-quick="${key}" aria-pressed="${selected}"><span aria-hidden="true">${selected ? "✓" : "＋"}</span>${preferences[key]}</button>`;
    }).join("")
    : Object.keys(areaOptions).filter(Boolean).map(area => `<button type="button" data-area="${area}"><span aria-hidden="true">＋</span>${area}</button>`).join("");
}

function renderSearch() {
  const results = jobs.filter(jobMatches);
  if (sortValue === "recent") results.sort((left, right) => Number(Boolean(right.new)) - Number(Boolean(left.new)));
  const noun = [filters.area, filters.role && roles[filters.role], filters.keyword].filter(Boolean).join(" ");
  $("#page-title").textContent = noun ? noun + "の転職・求人・中途採用情報" : "転職・求人・中途採用情報";
  document.title = $("#page-title").textContent + "｜リクルートエージェント 試作";
  $("#area-breadcrumb").hidden = !filters.area;
  $("#area-divider").hidden = !filters.area;
  $("#area-breadcrumb").textContent = filters.area;
  if (filters.area) {
    const slug = filters.area === "東京都" ? "tokyo" : "kanagawa";
    $("#area-breadcrumb").href = `${origin}/job_search/area-${slug}/`;
  }
  $("#breadcrumb-current").textContent = [filters.role && roles[filters.role], filters.keyword].filter(Boolean).join(" ") || "求人検索";
  $("#count").textContent = results.length + "件";
  $("#result-range").textContent = results.length ? `1〜${results.length}件目を表示中` : "";
  $("#sort").hidden = results.length < 2;
  $("#quick-conditions").hidden = results.length === 0;
  if (results.length) renderQuickOptions();
  if (!results.length) {
    $("#jobs").innerHTML = '<section class="empty"><h2>条件に合った求人が0件でした</h2><p>検索条件を緩めて、再度検索してください。</p><button class="plain" type="button" data-clear-all>すべての条件をクリア</button></section>';
    return;
  }

  const firstFeatured = showInsertions ? results.find(job => job.companyId === companyFeature.companyId)?.key : undefined;
  $("#jobs").innerHTML = results.map(job => jobCard(job, { featured: job.key === firstFeatured })).join("");
  const corporate = normal(filters.keyword).includes("法人営業") || filters.role === "corporate";
  if (showInsertions && corporate && results.length > 1) insertCareer();
}

function updateSearch(update, focus = true) {
  filters = { ...filters, ...update };
  syncForm();
  renderSearch();
  if (focus) {
    window.scrollTo(0, 0);
    $("#page-title").focus({ preventScroll: true });
  }
}

function showRoute() {
  const hash = window.location.hash.slice(1);
  const [route, params] = hash.split("?");
  const query = new URLSearchParams(params);
  const isCompany = route === "company";
  $("#search-page").hidden = isCompany;
  $("#company-page").hidden = !isCompany;
  $("#mobile-nav").hidden = true;
  $(".mobile-menu").setAttribute("aria-expanded", "false");

  $(".company-feature-band").hidden = !showInsertions;
  if (isCompany) {
    if (showInsertions) $("#company-feature").innerHTML = featureDetail();
    $("#company-jobs").innerHTML = jobs.filter(job => job.companyId === companyFeature.companyId)
      .map(job => jobCard(job, { companyPage: true })).join("");
    document.title = $("#company-title").textContent + "｜リクルートエージェント 試作";
    if (showInsertions && query.get("section") === "feature") {
      $("#company-feature-title").focus({ preventScroll: true });
      document.querySelector(".company-feature-band").scrollIntoView({ block: "start" });
    } else {
      window.scrollTo(0, 0);
      $("#company-title").focus({ preventScroll: true });
    }
  } else {
    const role = query.get("role");
    const changed = previousHash !== hash;
    const update = Object.hasOwn(roles, role) && role ? { role, keyword: "" }
      : previousHash?.startsWith("jobs?role=") ? { role: "", keyword: defaultFilters.keyword } : {};
    updateSearch(update, changed && previousHash !== undefined);
  }
  previousHash = hash;
}

function positionComparison() {
  const spots = {
    career: { anchor: "#jobs > .job", inserted: ".career" },
    "job-feature": {
      anchor: `#jobs .job[data-company-id="${companyFeature.companyId}"]`,
      inserted: ".company-teaser"
    },
    "company-feature": {
      anchor: ".company-overview > div:last-child",
      inserted: ".feature-detail"
    }
  };
  const target = previewParams.get("focus");
  if (!Object.hasOwn(spots, target)) return;
  const { anchor, inserted } = spots[target];
  if (previewParams.has("highlight")) $(inserted)?.classList.add("comparison-highlight");
  const node = $(anchor);
  if (node?.getClientRects().length) {
    const top = Math.max(0, window.scrollY + node.getBoundingClientRect().top - 12);
    const missingSpace = top + window.innerHeight - document.documentElement.scrollHeight;
    if (missingSpace > 0) document.body.style.paddingBottom = Math.ceil(missingSpace) + "px";
    window.scrollTo(0, top);
  }
}

function showDialog(title, html, trigger) {
  dialogTrigger = trigger;
  $("#dialog-title").textContent = title;
  $("#dialog-body").innerHTML = html;
  dialog.showModal();
  $("#dialog-title").focus();
}

function showFacet(key, trigger) {
  const { label, options } = facets[key];
  let content;
  if (key === "keyword") {
    content = `<label for="facet-keyword">キーワード</label><input type="search" id="facet-keyword" name="value" maxlength="80" value="${escapeHtml(filters.keyword)}" placeholder="仕事内容 スキル 企業名など">`;
  } else if (key === "preferences") {
    content = '<div class="facet-options">' + checkboxes("value") + '</div>';
  } else {
    const choices = Object.keys(options).sort((a, b) => (a === "" ? -1 : b === "" ? 1 : 0));
    content = choices.map(value => `<label class="check"><input type="radio" name="value" value="${value}" ${filters[key] === value ? "checked" : ""}>${options[value]}</label>`).join("");
  }
  showDialog(label, `<form class="facet-options" id="facet-form" data-key="${key}">
    ${content}<button type="submit" class="primary-button">この条件で検索</button>
  </form>`, trigger);
  if (key === "keyword") $("#facet-keyword").focus();
}

form.addEventListener("input", () => { $(".search-submit").disabled = false; });
form.addEventListener("submit", event => {
  event.preventDefault();
  const fields = new FormData(form);
  updateSearch({
    keyword: $("#keyword").value.trim() || filters.keyword,
    preferences: fields.getAll("preference"),
    newOnly: fields.has("newOnly")
  });
});
$("#sort").addEventListener("change", event => {
  sortValue = event.target.value;
  renderSearch();
});

dialog.addEventListener("close", () => {
  dialogTrigger?.focus();
  dialogTrigger = null;
});
dialog.addEventListener("submit", event => {
  if (event.target.id !== "facet-form") return;
  event.preventDefault();
  const { key } = event.target.dataset;
  const values = new FormData(event.target);
  const value = key === "preferences" ? values.getAll("value") : (values.get("value") ?? "").trim();
  dialogTrigger = null;
  dialog.close();
  updateSearch({ [key]: value });
});
document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const { facet, clear, quick, area, tab, path, story, sample } = button.dataset;
  if (facet) showFacet(facet, button);
  if (clear) {
    updateSearch({ [clear]: "" }, false);
    $(clear === "keyword" ? "#keyword" : `[data-facet="${clear}"].facet-button`).focus();
  }
  if (button.hasAttribute("data-clear-all")) updateSearch({ ...defaultFilters, area: "", keyword: "" });
  if (quick) {
    const keys = new Set(filters.preferences);
    if (keys.has(quick)) keys.delete(quick);
    else keys.add(quick);
    updateSearch({ preferences: [...keys] });
  }
  if (area) updateSearch({ area });
  if (tab) selectTab(tab);
  if (path) {
    activePath = path;
    renderPath();
  }
  if (story) {
    const item = stories.find(entry => entry.id === story);
    const html = `${transition(item)}<p>年収 ${item.pay}</p>
      <div><h3>転職を考えた理由</h3><p>${item.context}</p></div>
      <div><h3>転職先を決めるまで</h3><p>${item.point}</p></div>
      <a class="text-link" href="${item.url}" target="_blank" rel="noopener noreferrer">公式記事を読む ↗</a>`;
    showDialog(item.title, html, button);
  }
  if (sample) {
    const item = jobs.find(entry => entry.key === sample);
    showDialog(item.title, `<p>サンプル求人・${item.company}</p><p>${item.city}｜${item.salary}</p><p>${item.description}</p>`, button);
  }
  if (button.matches(".mobile-menu")) {
    const opening = $("#mobile-nav").hidden;
    $("#mobile-nav").hidden = !opening;
    button.setAttribute("aria-expanded", opening);
  }
  if (button.matches(".dismiss-banner")) $("#app-banner").hidden = true;
});

document.addEventListener("keydown", event => {
  const tab = event.target.closest("[data-tab]");
  if (!tab || !["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  const nextTab = event.key === "Home" ? "stories" : event.key === "End" ? "paths"
    : tab.dataset.tab === "stories" ? "paths" : "stories";
  selectTab(nextTab, true);
});

window.addEventListener("hashchange", showRoute);
showRoute();
if (previewParams.has("focus")) window.addEventListener("load", positionComparison, { once: true });

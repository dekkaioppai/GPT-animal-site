const animals = [
  {
    id: "dog", name: "犬", english: "DOG", category: "pet", categoryName: "身近な動物",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85",
    description: "人と長い歴史をともにしてきた、親しみやすい動物です。犬種によって大きさや性格、得意なことが異なります。",
    habitat: "人と暮らす地域など", food: "ドッグフードなど（犬に適した食事）", lifespan: "犬種などによって異なる",
    feature: "優れた嗅覚を持ち、人の仕事を手伝う犬もいます。"
  },
  {
    id: "cat", name: "猫", english: "CAT", category: "pet", categoryName: "身近な動物",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85",
    description: "しなやかな体と優れたバランス感覚を持つ動物です。気ままに過ごす姿や、遊ぶ様子が人気です。",
    habitat: "人と暮らす地域など", food: "キャットフードなど（猫に適した食事）", lifespan: "飼育環境などによって異なる",
    feature: "暗い場所でも物を見つけやすく、音を聞き取る能力にも優れています。"
  },
  {
    id: "rabbit", name: "ウサギ", english: "RABBIT", category: "pet", categoryName: "身近な動物",
    image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=900&q=85",
    description: "長い耳と発達した後ろ足が特徴の動物です。草などを食べ、跳ねるように移動します。",
    habitat: "草原や森林、人と暮らす環境など", food: "牧草、野菜など", lifespan: "種類や飼育環境によって異なる",
    feature: "周囲の音を聞き取るために、耳をさまざまな方向へ動かします。"
  },
  {
    id: "lion", name: "ライオン", english: "LION", category: "wild", categoryName: "野生の動物",
    image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=900&q=85",
    description: "ネコ科の大型動物で、主にアフリカの草原などに生息しています。オスにはたてがみがあります。",
    habitat: "アフリカのサバンナなど", food: "肉（主に大型の草食動物など）", lifespan: "野生か飼育下かなどによって異なる",
    feature: "ネコ科の動物の中では珍しく、群れで生活することがあります。"
  },
  {
    id: "elephant", name: "ゾウ", english: "ELEPHANT", category: "wild", categoryName: "野生の動物",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=85",
    description: "大きな体と長い鼻が特徴の陸上動物です。鼻を使って水を飲んだり、食べ物をつかんだりします。",
    habitat: "アフリカやアジアの草原・森林など", food: "草、木の葉、果実など", lifespan: "種類や環境によって異なる",
    feature: "仲間とのつながりが強く、鼻を器用に使ってさまざまな行動をします。"
  }
];

const homePage = document.getElementById("homePage");
const animalsPage = document.getElementById("animalsPage");
const detailPage = document.getElementById("detailPage");
const animalGrid = document.getElementById("animalGrid");
const featuredGrid = document.getElementById("featuredGrid");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");
const detailContent = document.getElementById("detailContent");
const mainNav = document.getElementById("mainNav");
const menuToggle = document.getElementById("menuToggle");

function animalCard(animal) {
  return `
    <article class="animal-card">
      <img class="card-image" src="${animal.image}" alt="${animal.name}の写真" loading="lazy">
      <div class="card-body">
        <div class="card-topline">
          <h3>${animal.name}</h3>
          <span class="category-tag">${animal.categoryName}</span>
        </div>
        <p>${animal.description}</p>
        <button class="card-link" data-animal-id="${animal.id}">詳しく見る →</button>
      </div>
    </article>
  `;
}

function renderFeatured() {
  featuredGrid.innerHTML = animals.slice(0, 3).map(animalCard).join("");
}

function renderAnimals() {
  const keyword = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;
  const filtered = animals.filter(animal => {
    const matchesKeyword = animal.name.toLowerCase().includes(keyword) ||
      animal.english.toLowerCase().includes(keyword);
    const matchesCategory = category === "all" || animal.category === category;
    return matchesKeyword && matchesCategory;
  });

  animalGrid.innerHTML = filtered.map(animalCard).join("");
  resultCount.textContent = `${filtered.length}件の動物が見つかりました`;
  noResults.classList.toggle("hidden", filtered.length !== 0);
}

function showDetail(id) {
  const animal = animals.find(item => item.id === id);
  if (!animal) return;

  detailContent.innerHTML = `
    <div class="detail-card">
      <img class="detail-image" src="${animal.image}" alt="${animal.name}の写真">
      <div class="detail-info">
        <span class="category-tag">${animal.categoryName}</span>
        <h1>${animal.name}</h1>
        <p class="eyebrow">${animal.english}</p>
        <p class="detail-description">${animal.description}</p>
        <div class="info-list">
          <div class="info-row"><strong>生息地</strong><span>${animal.habitat}</span></div>
          <div class="info-row"><strong>食べ物</strong><span>${animal.food}</span></div>
          <div class="info-row"><strong>寿命</strong><span>${animal.lifespan}</span></div>
        </div>
        <div class="fact-box"><strong>豆知識</strong><br>${animal.feature}</div>
      </div>
    </div>
  `;
  showPage("detail");
}

function showPage(pageName) {
  homePage.classList.toggle("hidden", pageName !== "home");
  animalsPage.classList.toggle("hidden", pageName !== "animals");
  detailPage.classList.toggle("hidden", pageName !== "detail");

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.page === pageName);
  });

  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    showPage(pageButton.dataset.page);
    return;
  }

  const animalButton = event.target.closest("[data-animal-id]");
  if (animalButton) {
    showDetail(animalButton.dataset.animalId);
  }
});

searchInput.addEventListener("input", renderAnimals);
categorySelect.addEventListener("change", renderAnimals);

document.getElementById("backToList").addEventListener("click", () => {
  showPage("animals");
});

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

renderFeatured();
renderAnimals();

const breedItems = [
  {
    id: 1,
    name: "Французький бульдог",
    price: 35000,
    category: "Для квартири",
    activity: "Низька",
    image: "images/bulldog.jpg",
    description: "Спокійний компаньйон для міського ритму. Чутливий до спеки та потребує контролю фізичного навантаження.",
    badge: "Компактна"
  },
  {
    id: 2,
    name: "Чихуахуа",
    price: 18000,
    category: "Для квартири",
    activity: "Середня",
    image: "images/chihuahua.jpg",
    description: "Мініатюрна порода, яка добре підходить для невеликого житла. Потребує обережного ставлення та стабільного режиму.",
    badge: "Малий розмір"
  },
  {
    id: 3,
    name: "Коргі",
    price: 40000,
    category: "Сімейні",
    activity: "Висока",
    image: "images/corgi.jpg",
    description: "Жвава та контактна порода з хорошою здатністю до навчання. Потребує прогулянок і регулярної активності.",
    badge: "Контактна"
  },
  {
    id: 4,
    name: "Шиба-іну",
    price: 45000,
    category: "Активні",
    activity: "Висока",
    image: "images/shiba.jpg",
    description: "Незалежна та охайна порода з яскравим характером. Підходить власникам, які готові до послідовного виховання.",
    badge: "Самостійна"
  },
  {
    id: 5,
    name: "Хаскі",
    price: 30000,
    category: "Активні",
    activity: "Дуже висока",
    image: "images/husky.jpg",
    description: "Енергійна порода, якій потрібні тривалі прогулянки, навантаження та простір. Не підходить для пасивного способу життя.",
    badge: "Витривала"
  },
  {
    id: 6,
    name: "Лабрадор",
    price: 28000,
    category: "Сімейні",
    activity: "Висока",
    image: "images/labrador.jpg",
    description: "Доброзичлива сімейна порода, яка любить спілкування та рух. Підходить для активної родини.",
    badge: "Сімейна"
  },
  {
    id: 7,
    name: "Мопс",
    price: 22000,
    category: "Для квартири",
    activity: "Низька",
    image: "images/pug.jpeg",
    description: "Лагідна порода для спокійного домашнього ритму. Потребує уваги до ваги, дихання та температурного режиму.",
    badge: "Спокійна"
  },
  {
    id: 8,
    name: "Німецька вівчарка",
    price: 25000,
    category: "Службові",
    activity: "Висока",
    image: "images/shepherd.jpg",
    description: "Розумна та віддана порода, якій потрібні навчання, режим і достатньо фізичної активності.",
    badge: "Службова"
  }
];

const STORAGE_KEYS = {
  theme: "theme",
  category: "selectedCategory"
};

const cardsContainer = document.getElementById("cards-container");
const controlsContainer = document.getElementById("controls");
const themeToggleButton = document.getElementById("themeToggle");
const yearNode = document.getElementById("currentYear");

const priceFormatter = new Intl.NumberFormat("uk-UA");

function getCategories() {
  return ["Усі", ...new Set(breedItems.map((item) => item.category))];
}

function filterItems(category) {
  if (category === "Усі") {
    return breedItems;
  }
  return breedItems.filter((item) => item.category === category);
}

function renderCards(data) {
  cardsContainer.innerHTML = "";

  if (!data.length) {
    cardsContainer.innerHTML = "<p class='text-secondary'>За обраним фільтром породи не знайдено.</p>";
    console.table(data);
    console.log("Відрендерено карток:", data.length);
    return;
  }

  data.forEach((item) => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-xl-4";
    col.innerHTML = `
      <article class="card breed-card h-100">
        <img src="${item.image}" class="card-img-top breed-image" alt="${item.name}">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-start gap-2">
            <h3 class="h5 mb-0">${item.name}</h3>
            <span class="badge text-bg-secondary">${item.badge}</span>
          </div>
          <p class="breed-description">${item.description}</p>
          <p class="breed-price">Середня вартість: ${priceFormatter.format(item.price)} грн</p>
          <div class="breed-meta">
            <span class="badge text-bg-light border">Тип: ${item.category}</span>
            <span class="badge text-bg-warning">Активність: ${item.activity}</span>
          </div>
        </div>
      </article>
    `;
    cardsContainer.appendChild(col);
  });

  console.table(data);
  console.log("Відрендерено карток:", data.length);
}

function updateActiveFilter(category) {
  document.querySelectorAll("#controls .btn-filter").forEach((button) => {
    button.classList.toggle("active", button.dataset.category === category);
  });
}

function applyFilter(category) {
  const safeCategory = getCategories().includes(category) ? category : "Усі";
  const filteredData = filterItems(safeCategory);
  localStorage.setItem(STORAGE_KEYS.category, safeCategory);
  updateActiveFilter(safeCategory);
  renderCards(filteredData);
  console.log("Фільтр:", safeCategory);
}

function renderFilterControls(initialCategory) {
  controlsContainer.innerHTML = "";
  getCategories().forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-filter me-2 mb-2";
    button.dataset.category = category;
    button.textContent = category;
    button.addEventListener("click", () => applyFilter(category));
    controlsContainer.appendChild(button);
  });
  updateActiveFilter(initialCategory);
}

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.setAttribute("data-bs-theme", "dark");
    themeToggleButton.textContent = "Світла тема";
    themeToggleButton.classList.remove("btn-outline-light");
    themeToggleButton.classList.add("btn-light");
    return;
  }

  document.body.removeAttribute("data-bs-theme");
  themeToggleButton.textContent = "Темна тема";
  themeToggleButton.classList.add("btn-outline-light");
  themeToggleButton.classList.remove("btn-light");
}

function toggleTheme() {
  const current = localStorage.getItem(STORAGE_KEYS.theme) || "light";
  const next = current === "light" ? "dark" : "light";
  localStorage.setItem(STORAGE_KEYS.theme, next);
  applyTheme(next);
  console.log("Тема змінена на:", next);
}

document.addEventListener("DOMContentLoaded", () => {
  yearNode.textContent = String(new Date().getFullYear());

  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || "light";
  applyTheme(savedTheme);
  themeToggleButton.addEventListener("click", toggleTheme);

  const categories = getCategories();
  const savedCategory = localStorage.getItem(STORAGE_KEYS.category) || "Усі";
  const initialCategory = categories.includes(savedCategory) ? savedCategory : "Усі";

  renderFilterControls(initialCategory);
  renderCards(filterItems(initialCategory));
  localStorage.setItem(STORAGE_KEYS.category, initialCategory);

  console.log("Каталог порід:");
  console.table(breedItems);
  console.log("localStorage:", {
    theme: localStorage.getItem(STORAGE_KEYS.theme),
    selectedCategory: localStorage.getItem(STORAGE_KEYS.category)
  });
});
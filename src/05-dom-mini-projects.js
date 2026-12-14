/**
 * Частина 5: DOM Міні-проекти (Інтерактивні компоненти та HTML/CSS)
 * Створення та маніпуляція DOM-елементами, робота з подіями, перемикання класів, таби, модалки, списки задач, форми та анімації.
 */

/**
 * Завдання 5.1: DOM: Кнопка-лічильник кліків (Counter Button) (Базовий рівень)
 * Напишіть функцію createCounterButton(initialCount = 0), яка створює елемент <button>, що відображає 'Кліків: {count}'. При кожному кліку лічильник збільшується на 1 і текст кнопки оновлюється. Повертає створений елемент кнопки.
 * Вимоги:
 * - Створіть кнопку через document.createElement('button').
 * - Встановіть початковий текст 'Кліків: ' + initialCount.
 * - Додайте слухач події 'click', що інкрементує лічильник та оновлює textContent.
 * - Поверніть елемент кнопки.
 */
export function createCounterButton(initialCount = 0) {
  let count = initialCount;
  const button = document.createElement("button");
  button.textContent = `Кліків: ${count}`;
  button.addEventListener("click", () => { count += 1; button.textContent = `Кліків: ${count}`; });
  return button;
}

/**
 * Завдання 5.2: DOM: Перемикач темної теми (Theme Toggle Switch) (Базовий рівень)
 * Напишіть функцію createThemeToggle(targetContainer), яка створює кнопку з текстом '🌙 Темна тема'. При кліку вона перемикає клас 'dark-theme' на targetContainer, а текст змінюється між '☀️ Світла тема' та '🌙 Темна тема'. Повертає кнопку.
 * Вимоги:
 * - Створіть кнопку з початковим текстом '🌙 Темна тема'.
 * - При кліку викличте targetContainer.classList.toggle('dark-theme').
 * - Змініть textContent кнопки відповідно до наявності класу.
 * - Поверніть кнопку.
 */
export function createThemeToggle(targetContainer) {
  const button = document.createElement("button");
  button.textContent = "🌙 Темна тема";
  button.addEventListener("click", () => {
    if (targetContainer && targetContainer.classList) {
      targetContainer.classList.toggle("dark-theme");
      button.textContent = targetContainer.classList.contains("dark-theme") ? "☀️ Світла тема" : "🌙 Темна тема";
    }
  });
  return button;
}

/**
 * Завдання 5.3: DOM: Кастомний бейдж статусу (Status Badge) (Базовий рівень)
 * Напишіть функцію createStatusBadge(status, label), яка створює елемент <span> з класами 'badge' та 'badge-{status}' (наприклад, 'badge-success'), і встановлює textContent у значення label.
 * Вимоги:
 * - Створіть span через document.createElement('span').
 * - Додайте класи через className або classList.add.
 * - Встановіть textContent = label.
 * - Поверніть елемент.
 */
export function createStatusBadge(status, label) {
  const badge = document.createElement("span");
  badge.className = `badge badge-${status}`;
  badge.textContent = label;
  return badge;
}

/**
 * Завдання 5.4: DOM: Елемент списку задач (Todo Item) (Середній рівень)
 * Напишіть функцію createTodoItem(taskText, onToggle, onDelete), яка створює <li class='todo-item'> з чекбоксом <input type='checkbox'>, <span> з текстом задачі та кнопкою <button class='btn-delete'>Видалити</button>. При зміні чекбокса викликає onToggle(completed), при кліку на кнопку видалення — onDelete().
 * Вимоги:
 * - Створіть структуру li -> input, span, button.
 * - Підключіть слухач 'change' для чекбокса.
 * - Підключіть слухач 'click' для кнопки видалення.
 * - Поверніть елемент li.
 */
export function createTodoItem(taskText, onToggle, onDelete) {
  const item = document.createElement("li");
  item.className = "todo-item";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  const text = document.createElement("span");
  text.textContent = taskText;
  const button = document.createElement("button");
  button.className = "btn-delete";
  button.textContent = "Видалити";
  checkbox.addEventListener("change", () => { if (typeof onToggle === "function") onToggle(checkbox.checked); });
  button.addEventListener("click", () => { if (typeof onDelete === "function") onDelete(); });
  item.append(checkbox, text, button);
  return item;
}

/**
 * Завдання 5.5: DOM: Акордеон / Спойлер (Collapsible Accordion) (Середній рівень)
 * Напишіть функцію createAccordion(title, contentText), яка створює блок спойлера з класом 'accordion-item'. Всередині кнопка 'accordion-header' та блок 'accordion-body' (початково style.display = 'none'). При кліку на заголовок тіло перемикається між 'block' та 'none'.
 * Вимоги:
 * - Створіть контейнер div.accordion-item.
 * - Створіть кнопку заголовка button.accordion-header з текстом title.
 * - Створіть блок тіла div.accordion-body з текстом contentText і початковим display = 'none'.
 * - При кліку на заголовок змінюйте display тіла.
 */
export function createAccordion(title, contentText) {
  const item = document.createElement("div");
  item.className = "accordion-item";
  const header = document.createElement("button");
  header.className = "accordion-header";
  header.textContent = title;
  const body = document.createElement("div");
  body.className = "accordion-body";
  body.textContent = contentText;
  body.style.display = "none";
  header.addEventListener("click", () => { body.style.display = body.style.display === "none" ? "block" : "none"; });
  item.append(header, body);
  return item;
}

/**
 * Завдання 5.6: DOM: Спливаюче повідомлення (Toast Notification) (Базовий рівень)
 * Напишіть функцію createToastAlert(message, type = 'info'), яка створює <div class='toast toast-{type}'> з текстом message та кнопкою закриття <button class='toast-close'>&times;</button>. При кліку на кнопку закриття елемент видаляється з DOM (toast.remove()).
 * Вимоги:
 * - Створіть div з класом `toast toast-${type}`.
 * - Додайте текст повідомлення та кнопку закриття.
 * - При кліку на кнопку закриття викличте toast.remove().
 * - Поверніть створений toast.
 */
export function createToastAlert(message, type = 'info') {
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  const close = document.createElement("button");
  close.className = "toast-close";
  close.innerHTML = "&times;";
  close.addEventListener("click", () => toast.remove());
  toast.appendChild(close);
  return toast;
}

/**
 * Завдання 5.7: DOM: Кнопка копіювання в буфер (Copy Button) (Базовий рівень)
 * Напишіть функцію createCopyButton(textToCopy, onCopied), яка створює кнопку з текстом '📋 Копіювати'. При кліку вона змінює текст на '✓ Скопійовано!', викликає onCopied(textToCopy) і повертає створену кнопку.
 * Вимоги:
 * - Створіть кнопку з текстом '📋 Копіювати'.
 * - Додайте слухач кліку, який змінює текст і викликає onCopied.
 * - Поверніть кнопку.
 */
export function createCopyButton(textToCopy, onCopied) {
  const button = document.createElement("button");
  button.textContent = "📋 Копіювати";
  button.addEventListener("click", () => {
    button.textContent = "✓ Скопійовано!";
    if (typeof onCopied === "function") onCopied(textToCopy);
  });
  return button;
}

/**
 * Завдання 5.8: DOM: Картка товару (Product Card Component) (Середній рівень)
 * Напишіть функцію createProductCard(product), де product = { title, price, discountPercent }. Створює <div class='product-card'> з заголовком <h3>, старою закресленою ціною <del> (якщо є знижка) та фінальною ціною <span class='final-price'>.
 * Вимоги:
 * - Обчисліть ціну зі знижкою: price * (1 - discountPercent / 100).
 * - Створіть розмітку картки.
 * - Поверніть елемент картки.
 */
export function createProductCard(product) {
  const card = document.createElement("div");
  card.className = "product-card";
  const title = document.createElement("h3");
  title.textContent = product?.title ?? "";
  card.appendChild(title);
  const price = Number(product?.price) || 0;
  const discount = Number(product?.discountPercent) || 0;
  if (discount) {
    const oldPrice = document.createElement("del");
    oldPrice.textContent = `${price.toFixed(2)} ₴`;
    card.appendChild(oldPrice);
  }
  const finalPrice = document.createElement("span");
  finalPrice.className = "final-price";
  finalPrice.textContent = `${(price * (1 - discount / 100)).toFixed(2)} ₴`;
  card.appendChild(finalPrice);
  return card;
}

/**
 * Завдання 5.9: DOM: Компонент вкладок (Tabs Component) (Середній рівень)
 * Напишіть функцію createTabsComponent(tabsList), де tabsList = [{ id, label, content }]. Створює <div class='tabs-container'> з навігацією <nav class='tabs-nav'> та вмістом <div class='tab-pane'>. Початково активна перша вкладка. При кліку на кнопку вкладки перемикає клас 'active' на відповідній кнопці та оновлює вміст pane.
 * Вимоги:
 * - Створіть кнопки вкладок для кожного елемента.
 * - Підключіть перемикання активного стану.
 * - Поверніть контейнер вкладок.
 */
export function createTabsComponent(tabsList) {
  const container = document.createElement("div");
  container.className = "tabs-container";
  const nav = document.createElement("nav");
  nav.className = "tabs-nav";
  const pane = document.createElement("div");
  pane.className = "tab-pane";
  const list = Array.isArray(tabsList) ? tabsList : [];
  const buttons = [];
  list.forEach((tab, index) => {
    const button = document.createElement("button");
    button.className = "tab-btn";
    button.textContent = tab.label;
    if (index === 0) button.classList.add("active");
    button.addEventListener("click", () => {
      buttons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");
      pane.textContent = tab.content;
    });
    buttons.push(button);
    nav.appendChild(button);
  });
  if (list.length) pane.textContent = list[0].content;
  container.append(nav, pane);
  return container;
}

/**
 * Завдання 5.10: DOM: Індикатор надійності пароля (Password Strength Meter) (Базовий рівень)
 * Напишіть функцію createPasswordStrengthMeter(inputElement), яка створює <div class='strength-meter'><div class='meter-bar'></div></div>. Слухає подію 'input' на inputElement: якщо довжина пароля < 6 — bar.style.width = '33%' і background = 'red'; від 6 до 9 — '66%' і 'orange'; 10 і більше — '100%' і 'green'. Повертає створений meter.
 * Вимоги:
 * - Створіть контейнер meter з внутрішнім елементом bar.
 * - Підключіть слухач 'input' до inputElement.
 * - Оновлюйте ширину та колір смужки.
 * - Поверніть контейнер meter.
 */
export function createPasswordStrengthMeter(inputElement) {
  const meter = document.createElement("div");
  meter.className = "strength-meter";
  const bar = document.createElement("div");
  bar.className = "meter-bar";
  meter.appendChild(bar);
  if (inputElement) {
    inputElement.addEventListener("input", () => {
      const length = inputElement.value.length;
      if (length < 6) { bar.style.width = "33%"; bar.style.backgroundColor = "red"; }
      else if (length <= 9) { bar.style.width = "66%"; bar.style.backgroundColor = "orange"; }
      else { bar.style.width = "100%"; bar.style.backgroundColor = "green"; }
    });
  }
  return meter;
}

/**
 * Завдання 5.11: DOM: Кнопка показу/приховування пароля (Show/Hide Toggle) (Базовий рівень)
 * Напишіть функцію createShowPasswordToggle(passwordInput), яка створює кнопку з текстом '👁️'. При кліку вона перемикає тип passwordInput: якщо був 'password' -> стає 'text' і кнопка '🙈', і навпаки. Повертає кнопку.
 * Вимоги:
 * - Створіть кнопку з початковим текстом '👁️'.
 * - При кліку перевіряйте passwordInput.type.
 * - Змінюйте type інпуту та текст кнопки.
 * - Поверніть кнопку.
 */
export function createShowPasswordToggle(passwordInput) {
  const button = document.createElement("button");
  button.textContent = "👁️";
  button.addEventListener("click", () => {
    if (!passwordInput) return;
    passwordInput.type = passwordInput.type === "password" ? "text" : "password";
    button.textContent = passwordInput.type === "password" ? "👁️" : "🙈";
  });
  return button;
}

/**
 * Завдання 5.12: DOM: Палітра кольорів (Color Swatch Picker) (Середній рівень)
 * Напишіть функцію createColorPalettePicker(colorsArray, onSelectColor), яка створює <div class='color-palette'> з круглими кнопками <button class='color-swatch'> для кожного кольору. При кліку додає клас 'selected' обраній кнопці (знімаючи з інших) і викликає onSelectColor(color).
 * Вимоги:
 * - Створіть кнопки для кожного кольору зі style.backgroundColor = color.
 * - Обробляйте клік із виділенням однієї активної кнопки.
 * - Поверніть контейнер палітри.
 */
export function createColorPalettePicker(colorsArray, onSelectColor) {
  const palette = document.createElement("div");
  palette.className = "color-palette";
  const buttons = [];
  for (const color of Array.isArray(colorsArray) ? colorsArray : []) {
    const button = document.createElement("button");
    button.className = "color-swatch";
    button.style.backgroundColor = color;
    button.addEventListener("click", () => {
      buttons.forEach(item => item.classList.remove("selected"));
      button.classList.add("selected");
      if (typeof onSelectColor === "function") onSelectColor(color);
    });
    buttons.push(button);
    palette.appendChild(button);
  }
  return palette;
}

/**
 * Завдання 5.13: DOM: Лічильник залишку символів у textarea (Базовий рівень)
 * Напишіть функцію createCharCounter(textareaElement, maxChars = 100), яка створює <span class='char-counter'> з текстом '100 залишилось'. Слухає подію 'input': оновлює залишок. Якщо ліміт перевищено — додає клас 'limit-exceeded'. Повертає елемент лічильника.
 * Вимоги:
 * - Створіть span.char-counter.
 * - Підключіть слухач 'input' до textareaElement.
 * - Оновлюйте залишок (maxChars - len).
 * - Додавайте/знімайте клас 'limit-exceeded' якщо залишок < 0.
 */
export function createCharCounter(textareaElement, maxChars = 100) {
  const counter = document.createElement("span");
  counter.className = "char-counter";
  counter.textContent = `${maxChars} залишилось`;
  if (textareaElement) {
    textareaElement.addEventListener("input", () => {
      const remaining = maxChars - textareaElement.value.length;
      counter.textContent = `${remaining} залишилось`;
      counter.classList.toggle("limit-exceeded", remaining < 0);
    });
  }
  return counter;
}

/**
 * Завдання 5.14: DOM: Модальне вікно (Modal Dialog Component) (Середній рівень)
 * Напишіть функцію createModalDialog(title, contentText, onClose), яка створює <div class='modal-backdrop'><div class='modal-dialog'> з заголовком <h3>, кнопкою закриття <button class='modal-close'>&times;</button> та текстом. При кліку на кнопку або бекдроп видаляє модалку та викликає onClose().
 * Вимоги:
 * - Створіть бекдроп та діалогове вікно.
 * - Обробіть клік закриття.
 * - Поверніть бекдроп.
 */
export function createModalDialog(title, contentText, onClose) {
  const backdrop = document.createElement("div");
  backdrop.className = "modal-backdrop";
  const dialog = document.createElement("div");
  dialog.className = "modal-dialog";
  const heading = document.createElement("h3");
  heading.textContent = title;
  const close = document.createElement("button");
  close.className = "modal-close";
  close.innerHTML = "&times;";
  const text = document.createElement("div");
  text.textContent = contentText;
  dialog.append(heading, close, text);
  backdrop.appendChild(dialog);
  const closeModal = () => {
    backdrop.remove();
    if (typeof onClose === "function") onClose();
  };
  close.addEventListener("click", closeModal);
  backdrop.addEventListener("click", event => { if (event.target === backdrop) closeModal(); });
  return backdrop;
}

/**
 * Завдання 5.15: DOM: Живий пошук/фільтр по списку (Search Filter List) (Середній рівень)
 * Напишіть функцію createFilterableList(itemsArray), яка створює <div class='filter-list-box'> з інпутом <input class='filter-input'> та списком <ul class='items-list'>. При введенні тексту ховає невідповідні елементи (style.display = 'none'). Повертає контейнер.
 * Вимоги:
 * - Створіть інпут та список ul з li для кожного елемента.
 * - Слухайте 'input' на текстовому полі.
 * - Фільтруйте li без урахування регістру.
 * - Поверніть контейнер.
 */
export function createFilterableList(itemsArray) {
  const box = document.createElement("div");
  box.className = "filter-list-box";
  const input = document.createElement("input");
  input.className = "filter-input";
  const list = document.createElement("ul");
  list.className = "items-list";
  for (const itemText of Array.isArray(itemsArray) ? itemsArray : []) {
    const li = document.createElement("li");
    li.textContent = itemText;
    list.appendChild(li);
  }
  input.addEventListener("input", () => {
    const query = input.value.toLowerCase();
    list.querySelectorAll("li").forEach(li => { li.style.display = li.textContent.toLowerCase().includes(query) ? "" : "none"; });
  });
  box.append(input, list);
  return box;
}

/**
 * Завдання 5.16: DOM: Навігаційний ланцюжок (Breadcrumbs Component) (Базовий рівень)
 * Напишіть функцію createBreadcrumbsNav(crumbs), де crumbs = [{ label, url }]. Створює <nav class='breadcrumbs'><ol> з посиланнями <a> для всіх елементів, крім останнього (останній — звичайний <span> без посилання з класом 'current'). Повертає nav.
 * Вимоги:
 * - Створіть nav та ol.
 * - Для проміжних елементів створіть li > a[href].
 * - Для останнього створіть li > span.current.
 * - Поверніть nav.
 */
export function createBreadcrumbsNav(crumbs) {
  const nav = document.createElement("nav");
  nav.className = "breadcrumbs";
  const ol = document.createElement("ol");
  const list = Array.isArray(crumbs) ? crumbs : [];
  list.forEach((crumb, index) => {
    const li = document.createElement("li");
    if (index === list.length - 1) {
      const current = document.createElement("span");
      current.className = "current";
      current.textContent = crumb.label;
      li.appendChild(current);
    } else {
      const link = document.createElement("a");
      link.href = crumb.url;
      link.textContent = crumb.label;
      li.appendChild(link);
    }
    ol.appendChild(li);
  });
  nav.appendChild(ol);
  return nav;
}

/**
 * Завдання 5.17: DOM: Генератор аватара з ініціалами (Avatar Generator) (Базовий рівень)
 * Напишіть функцію createAvatarWithInitials(fullName, bgColor = '#3ecf8e'), яка створює круглий <div class='user-avatar'> зі style.backgroundColor = bgColor та ініціалами (наприклад, 'Іван Грабовський' -> 'ІГ'). Якщо одне слово — перша літера.
 * Вимоги:
 * - Отримайте ініціали з fullName.
 * - Створіть div з класом 'user-avatar'.
 * - Встановіть фоновий колір та текст.
 * - Поверніть div.
 */
export function createAvatarWithInitials(fullName, bgColor = '#3ecf8e') {
  const avatar = document.createElement("div");
  avatar.className = "user-avatar";
  avatar.style.backgroundColor = bgColor;
  const words = typeof fullName === "string" ? fullName.trim().split(/\s+/).filter(Boolean) : [];
  avatar.textContent = words.length ? (words.length === 1 ? words[0][0] : `${words[0][0]}${words[words.length - 1][0]}`) : "";
  return avatar;
}

/**
 * Завдання 5.18: DOM: Інтерактивний зірковий рейтинг (Star Rating Widget) (Середній рівень)
 * Напишіть функцію createStarRating(totalStars = 5, onRatingSelect), яка створює <div class='star-rating'> з totalStars зірочками <span class='star' data-val='1'>★</span>. При кліку на зірку додає клас 'active' всім зірочкам до обраної включно та викликає onRatingSelect(rating).
 * Вимоги:
 * - Створіть зірочки з data-val від 1 до totalStars.
 * - При кліку підсвічуйте зірки від 1 до N.
 * - Поверніть контейнер рейтингу.
 */
export function createStarRating(totalStars = 5, onRatingSelect) {
  const widget = document.createElement("div");
  widget.className = "star-rating";
  const stars = [];
  for (let value = 1; value <= totalStars; value++) {
    const star = document.createElement("span");
    star.className = "star";
    star.dataset.val = String(value);
    star.textContent = "★";
    star.addEventListener("click", () => {
      stars.forEach(item => item.classList.toggle("active", Number(item.dataset.val) <= value));
      if (typeof onRatingSelect === "function") onRatingSelect(value);
    });
    stars.push(star);
    widget.appendChild(star);
  }
  return widget;
}

/**
 * Завдання 5.19: DOM: Пагінація сторінок (Pagination Bar) (Середній рівень)
 * Напишіть функцію createPaginationBar(totalPages, initialPage = 1, onPageChange), яка створює <div class='pagination-bar'> з кнопками для кожної сторінки 1..totalPages. Активна сторінка має клас 'active'. При кліку змінює активну кнопку та викликає onPageChange(page).
 * Вимоги:
 * - Створіть кнопки для сторінок 1..totalPages.
 * - Встановіть початкову активну кнопку.
 * - Підключіть перемикання.
 * - Поверніть елемент.
 */
export function createPaginationBar(totalPages, initialPage = 1, onPageChange) {
  const bar = document.createElement("div");
  bar.className = "pagination-bar";
  const buttons = [];
  for (let page = 1; page <= totalPages; page++) {
    const button = document.createElement("button");
    button.className = "page-btn";
    button.textContent = String(page);
    if (page === initialPage) button.classList.add("active");
    button.addEventListener("click", () => {
      buttons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      if (typeof onPageChange === "function") onPageChange(page);
    });
    buttons.push(button);
    bar.appendChild(button);
  }
  return bar;
}

/**
 * Завдання 5.20: DOM: Прогрес-бар з динамічним оновленням (Progress Bar) (Базовий рівень)
 * Напишіть функцію createProgressBarWidget(initialPct = 0), яка створює <div class='progress-track'><div class='progress-fill'></div></div>. Повертає об'єкт { element, setProgress(pct) }, де setProgress оновлює width і перевіряє межі 0..100.
 * Вимоги:
 * - Створіть track та fill.
 * - Реалізуйте метод setProgress(pct).
 * - Поверніть { element, setProgress }.
 */
export function createProgressBarWidget(initialPct = 0) {
  const track = document.createElement("div");
  track.className = "progress-track";
  const fill = document.createElement("div");
  fill.className = "progress-fill";
  track.appendChild(fill);
  const setProgress = pct => { const bounded = Math.max(0, Math.min(100, Number(pct) || 0)); fill.style.width = `${bounded}%`; };
  setProgress(initialPct);
  return { element: track, setProgress };
}

/**
 * Завдання 5.21: DOM: Інпут створення тегів (Tag Input Component) (Просунутий рівень)
 * Напишіть функцію createTagInputComponent(onTagsUpdate), яка створює <div class='tag-input-box'><input placeholder='Додати тег...'></div>. При натисканні Enter створює <span class='tag-chip'>{текст} <span class='tag-remove'>&times;</span></span>. При кліку на хрестик тег видаляється. При кожній зміні викликає onTagsUpdate(tagsArray).
 * Вимоги:
 * - Слухайте keydown 'Enter' на інпуті.
 * - Додавайте чіпи тегів перед інпутом.
 * - Оновлюйте масив тегів і викликайте onTagsUpdate.
 * - Поверніть контейнер.
 */
export function createTagInputComponent(onTagsUpdate) {
  const box = document.createElement("div");
  box.className = "tag-input-box";
  const input = document.createElement("input");
  input.placeholder = "Додати тег...";
  box.appendChild(input);
  const tags = [];
  const update = () => { if (typeof onTagsUpdate === "function") onTagsUpdate(tags.slice()); };
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      const value = input.value.trim();
      if (!value) return;
      tags.push(value);
      const chip = document.createElement("span");
      chip.className = "tag-chip";
      chip.append(document.createTextNode(`${value} `));
      const remove = document.createElement("span");
      remove.className = "tag-remove";
      remove.innerHTML = "&times;";
      remove.addEventListener("click", () => { const index = tags.indexOf(value); if (index >= 0) tags.splice(index, 1); chip.remove(); update(); });
      chip.appendChild(remove);
      box.insertBefore(chip, input);
      input.value = "";
      update();
    }
  });
  return box;
}

/**
 * Завдання 5.22: DOM: Підсвітка знайденого тексту (Highlight Keywords) (Середній рівень)
 * Напишіть функцію highlightSearchTermsInElement(element, keyword), яка знаходить усі входження keyword у текстовому контенті елемента (без урахування регістру) та огортає їх у тег <mark>. Якщо keyword порожній — залишає текст без змін.
 * Вимоги:
 * - Якщо !keyword.trim() — return.
 * - Використайте регулярний вираз з прапорцем 'gi'.
 * - Замініть збіги на `<mark>$&</mark>` через innerHTML.
 * - Поверніть element.
 */
export function highlightSearchTermsInElement(element, keyword) {
  if (!element || typeof keyword !== "string" || !keyword.trim()) return element;
  const text = element.textContent;
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\$&");
  element.innerHTML = text.replace(new RegExp(escaped, "gi"), match => `<mark>${match}</mark>`);
  return element;
}

/**
 * Завдання 5.23: DOM: Калькулятор чайових (Tip Calculator) (Середній рівень)
 * Напишіть функцію createTipCalculatorWidget(), яка створює <div class='tip-calc'> з інпутами для суми рахунку <input class='inp-bill' type='number'>, відсотка чайових <input class='inp-tip' type='number' value='10'> та відображенням підсумку <div class='total-display'>Разом: 0.00 ₴</div>. При зміні інпутів оновлює підсумок.
 * Вимоги:
 * - Створіть інпути та блок відображення підсумку.
 * - Підключіть перерахунок: bill * (1 + tip / 100).
 * - Поверніть контейнер віджета.
 */
export function createTipCalculatorWidget() {
  const widget = document.createElement("div");
  widget.className = "tip-calc";
  const bill = document.createElement("input");
  bill.className = "inp-bill";
  bill.type = "number";
  const tip = document.createElement("input");
  tip.className = "inp-tip";
  tip.type = "number";
  tip.value = "10";
  const total = document.createElement("div");
  total.className = "total-display";
  const update = () => {
    const billValue = Number(bill.value) || 0;
    const tipValue = Number(tip.value) || 0;
    total.textContent = `Разом: ${(billValue * (1 + tipValue / 100)).toFixed(2)} ₴`;
  };
  bill.addEventListener("input", update);
  tip.addEventListener("input", update);
  update();
  widget.append(bill, tip, total);
  return widget;
}

/**
 * Завдання 5.24: DOM: Динамічна генерація HTML-таблиці з масиву об'єктів (Середній рівень)
 * Напишіть функцію createTableFromData(columns, dataRows), де columns = [{ key: 'id', title: 'ID' }, ...], а dataRows — масив об'єктів. Створює та повертає <table> з <thead> і <tbody> з відповідними даними.
 * Вимоги:
 * - Створіть table, thead, tbody.
 * - Згенеруйте tr з th для кожної колонки.
 * - Згенеруйте tr з td для кожного рядка даних.
 * - Поверніть таблицю.
 */
export function createTableFromData(columns, dataRows) {
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");
  for (const column of Array.isArray(columns) ? columns : []) {
    const th = document.createElement("th");
    th.textContent = column.title;
    headerRow.appendChild(th);
  }
  thead.appendChild(headerRow);
  const tbody = document.createElement("tbody");
  for (const rowData of Array.isArray(dataRows) ? dataRows : []) {
    const row = document.createElement("tr");
    for (const column of Array.isArray(columns) ? columns : []) {
      const td = document.createElement("td");
      td.textContent = rowData[column.key] ?? "";
      row.appendChild(td);
    }
    tbody.appendChild(row);
  }
  table.append(thead, tbody);
  return table;
}

/**
 * Завдання 5.25: DOM: Перемикач тарифних планів (Місяць / Рік зі знижкою 20%) (Середній рівень)
 * Напишіть функцію createPricingPlanSwitcher(monthlyPrice), яка створює віджет з кнопками 'Щомісяця' та 'Щорічно (-20%)' та елементом ціни. Початково показує monthlyPrice. При перемиканні на 'Щорічно' показує ціну зі знижкою 20% (monthlyPrice * 0.8 * 12).
 * Вимоги:
 * - Створіть перемикачі та блок ціни.
 * - Розрахуйте річну вартість зі знижкою.
 * - Поверніть віджет.
 */
export function createPricingPlanSwitcher(monthlyPrice) {
  const widget = document.createElement("div");
  const monthly = document.createElement("button");
  monthly.className = "plan-btn";
  monthly.textContent = "Щомісяця";
  const yearly = document.createElement("button");
  yearly.className = "plan-btn";
  yearly.textContent = "Щорічно (-20%)";
  const price = document.createElement("div");
  price.className = "plan-price";
  price.textContent = `${monthlyPrice} ₴/місяць`;
  monthly.addEventListener("click", () => { price.textContent = `${monthlyPrice} ₴/місяць`; });
  yearly.addEventListener("click", () => { price.textContent = `${monthlyPrice * 0.8 * 12} ₴/рік`; });
  widget.append(monthly, yearly, price);
  return widget;
}

/**
 * Завдання 5.26: DOM: Числовий кроковий інпут (Stepper +/- Input) (Базовий рівень)
 * Напишіть функцію createStepperInput(min = 0, max = 10, step = 1, initial = 1), яка створює <div class='stepper'><button class='btn-dec'>-</button><span class='val-display'>1</span><button class='btn-inc'>+</button></div>. Кнопки блокуються (disabled = true), якщо досягнуто мінімуму чи максимуму.
 * Вимоги:
 * - Створіть кнопки + / - та спан відображення значення.
 * - Оновлюйте стан disabled для кнопок.
 * - Поверніть контейнер степпера.
 */
export function createStepperInput(min = 0, max = 10, step = 1, initial = 1) {
  let value = initial;
  const stepper = document.createElement("div");
  stepper.className = "stepper";
  const dec = document.createElement("button");
  dec.className = "btn-dec";
  dec.textContent = "-";
  const display = document.createElement("span");
  display.className = "val-display";
  const inc = document.createElement("button");
  inc.className = "btn-inc";
  inc.textContent = "+";
  const update = () => {
    display.textContent = String(value);
    dec.disabled = value <= min;
    inc.disabled = value >= max;
  };
  dec.addEventListener("click", () => { value = Math.max(min, value - step); update(); });
  inc.addEventListener("click", () => { value = Math.min(max, value + step); update(); });
  update();
  stepper.append(dec, display, inc);
  return stepper;
}

/**
 * Завдання 5.27: DOM: Банер сповіщення (Alert Banner) (Базовий рівень)
 * Напишіть функцію createAlertBanner(message, type = 'warning', isDismissible = true), яка створює <div class='alert alert-{type}'> з текстом і опціональною кнопкою закриття. При закритті банер плавно видаляється.
 * Вимоги:
 * - Створіть div.alert.alert-{type}.
 * - Додайте текст.
 * - Якщо isDismissible — додайте кнопку закриття.
 * - Поверніть банер.
 */
export function createAlertBanner(message, type = 'warning', isDismissible = true) {
  const banner = document.createElement("div");
  banner.className = `alert alert-${type}`;
  banner.append(document.createTextNode(message));
  if (isDismissible) {
    const close = document.createElement("button");
    close.className = "alert-close";
    close.innerHTML = "&times;";
    close.addEventListener("click", () => { banner.style.opacity = "0"; banner.remove(); });
    banner.appendChild(close);
  }
  return banner;
}

/**
 * Завдання 5.28: DOM: Блок коду з кнопкою копіювання (Code Snippet Block) (Базовий рівень)
 * Напишіть функцію createCodeSnippetBlock(codeText, lang = 'javascript'), яка створює <div class='code-block'><div class='code-header'><span>{lang}</span><button class='btn-copy-code'>Копіювати</button></div><pre><code>{codeText}</code></pre></div>. Кнопка копіює код і показує '✓'.
 * Вимоги:
 * - Створіть структуру блоку коду.
 * - Підключіть копіювання.
 * - Поверніть елемент.
 */
export function createCodeSnippetBlock(codeText, lang = 'javascript') {
  const block = document.createElement("div");
  block.className = "code-block";
  const header = document.createElement("div");
  header.className = "code-header";
  const label = document.createElement("span");
  label.textContent = lang;
  const copy = document.createElement("button");
  copy.className = "btn-copy-code";
  copy.textContent = "Копіювати";
  copy.addEventListener("click", () => { copy.textContent = "✓"; });
  header.append(label, copy);
  const pre = document.createElement("pre");
  const code = document.createElement("code");
  code.textContent = codeText;
  pre.appendChild(code);
  block.append(header, pre);
  return block;
}

/**
 * Завдання 5.29: DOM: Віджет лайків і дизлайків (Like / Dislike Counters) (Базовий рівень)
 * Напишіть функцію createLikeCounterWidget(initialLikes = 0, initialDislikes = 0), яка створює <div class='likes-widget'><button class='btn-like'>👍 0</button><button class='btn-dislike'>👎 0</button></div>. При кліку збільшує відповідний лічильник на 1.
 * Вимоги:
 * - Створіть кнопки з відповідними іконками та числами.
 * - Інкрементуйте лічильники по кліку.
 * - Поверніть віджет.
 */
export function createLikeCounterWidget(initialLikes = 0, initialDislikes = 0) {
  let likes = initialLikes;
  let dislikes = initialDislikes;
  const widget = document.createElement("div");
  widget.className = "likes-widget";
  const like = document.createElement("button");
  like.className = "btn-like";
  const dislike = document.createElement("button");
  dislike.className = "btn-dislike";
  const update = () => { like.textContent = `👍 ${likes}`; dislike.textContent = `👎 ${dislikes}`; };
  like.addEventListener("click", () => { likes++; update(); });
  dislike.addEventListener("click", () => { dislikes++; update(); });
  update();
  widget.append(like, dislike);
  return widget;
}

/**
 * Завдання 5.30: DOM: Живий пошук із підсвічуванням збігів у тексті (Середній рівень)
 * Напишіть функцію createLiveSearchHighlight(textParagraph), яка створює <div class='search-box'><input placeholder='Пошук у тексті...'><p>{textParagraph}</p></div>. При введенні слова огортає збіги в <mark> всередині <p>.
 * Вимоги:
 * - Збережіть оригінальний текст.
 * - При вході оновлюйте innerHTML тега p.
 * - Поверніть контейнер.
 */
export function createLiveSearchHighlight(textParagraph) {
  const box = document.createElement("div");
  box.className = "search-box";
  const input = document.createElement("input");
  input.placeholder = "Пошук у тексті...";
  const paragraph = document.createElement("p");
  paragraph.textContent = textParagraph;
  input.addEventListener("input", () => {
    const query = input.value.trim();
    if (!query) { paragraph.textContent = textParagraph; return; }
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\$&");
    paragraph.innerHTML = textParagraph.replace(new RegExp(escaped, "gi"), match => `<mark>${match}</mark>`);
  });
  box.append(input, paragraph);
  return box;
}

/**
 * Завдання 5.31: DOM: Бейдж кількості сповіщень (Notification Bell & Badge) (Базовий рівень)
 * Напишіть функцію createNotificationBadge(initialCount = 0), яка створює <div class='bell-wrapper'><span>🔔</span><span class='badge-count'>{count}</span></div>. Якщо count === 0 — бейдж прихований (display = 'none'). Повертає { element, setCount(n) }.
 * Вимоги:
 * - Створіть елементи дзвіночка та бейджа.
 * - Реалізуйте метод setCount(n).
 * - Приховуйте бейдж при n <= 0.
 */
export function createNotificationBadge(initialCount = 0) {
  const wrapper = document.createElement("div");
  wrapper.className = "bell-wrapper";
  const bell = document.createElement("span");
  bell.textContent = "🔔";
  const badge = document.createElement("span");
  badge.className = "badge-count";
  wrapper.append(bell, badge);
  const setCount = count => {
    badge.textContent = String(count);
    badge.style.display = count <= 0 ? "none" : "";
  };
  setCount(initialCount);
  return { element: wrapper, setCount };
}

/**
 * Завдання 5.32: DOM: Інлайн редагування тексту (Inline Text Editor) (Середній рівень)
 * Напишіть функцію createInlineTextEditor(initialText, onSave), яка створює <span class='inline-text'>{initialText}</span>. При подвійному кліку (dblclick) текст замінюється на <input type='text'>. При натисканні Enter інпут знову замінюється на текст із новим значенням і викликається onSave(newText).
 * Вимоги:
 * - Створіть span.inline-text.
 * - По dblclick замінюйте span на input.
 * - По Enter зберігайте нове значення та повертайте span.
 * - Поверніть початковий контейнер або елемент.
 */
export function createInlineTextEditor(initialText, onSave) {
  const span = document.createElement("span");
  span.className = "inline-text";
  span.textContent = initialText;
  span.addEventListener("dblclick", () => {
    const input = document.createElement("input");
    input.type = "text";
    input.value = span.textContent;
    span.replaceWith(input);
    input.focus();
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        span.textContent = input.value;
        input.replaceWith(span);
        if (typeof onSave === "function") onSave(input.value);
      }
    });
  });
  return span;
}

/**
 * Завдання 5.33: DOM: Скелетон-заглушка завантаження (Skeleton Card) (Базовий рівень)
 * Напишіть функцію createSkeletonLoader(), яка створює <div class='skeleton-card'><div class='skeleton-avatar'></div><div class='skeleton-line short'></div><div class='skeleton-line'></div></div> для відображення стану очікування даних.
 * Вимоги:
 * - Створіть структуру скелетона картки.
 * - Призначте відповідні CSS-класи.
 * - Поверніть елемент.
 */
export function createSkeletonLoader() {
  const card = document.createElement("div");
  card.className = "skeleton-card";
  const avatar = document.createElement("div");
  avatar.className = "skeleton-avatar";
  const short = document.createElement("div");
  short.className = "skeleton-line short";
  const line = document.createElement("div");
  line.className = "skeleton-line";
  card.append(avatar, short, line);
  return card;
}

/**
 * Завдання 5.34: DOM: Поле введення з живою валідацією (Validation Feedback) (Базовий рівень)
 * Напишіть функцію createValidationFeedbackInput(validateFn, errorMsg), яка створює <div class='field-group'><input class='form-input'><div class='error-label' style='display:none'>{errorMsg}</div></div>. При події 'blur' перевіряє значення: якщо validateFn(value) повертає false — показує помилку і додає клас 'is-invalid' до інпуту.
 * Вимоги:
 * - Створіть поле введення та лейбл помилки.
 * - При blur перевіряйте значення через validateFn.
 * - Поверніть контейнер field-group.
 */
export function createValidationFeedbackInput(validateFn, errorMsg) {
  const group = document.createElement("div");
  group.className = "field-group";
  const input = document.createElement("input");
  input.className = "form-input";
  const error = document.createElement("div");
  error.className = "error-label";
  error.style.display = "none";
  error.textContent = errorMsg;
  input.addEventListener("blur", () => {
    const valid = typeof validateFn === "function" ? validateFn(input.value) : true;
    input.classList.toggle("is-invalid", !valid);
    error.style.display = valid ? "none" : "block";
  });
  group.append(input, error);
  return group;
}

/**
 * Завдання 5.35: DOM: Слайдер зображень (Image Carousel) (Середній рівень)
 * Напишіть функцію createImageCarousel(imageUrls), яка створює <div class='carousel'><img src='{current}'><div class='controls'><button class='btn-prev'>&lt;</button><button class='btn-next'>&gt;</button></div></div>. Кнопки перемикають індекс картинки по колу.
 * Вимоги:
 * - Створіть img та кнопки вперед/назад.
 * - Перемикайте індекс зображення по колу: (idx + 1) % len.
 * - Поверніть карусель.
 */
export function createImageCarousel(imageUrls) {
  const carousel = document.createElement("div");
  carousel.className = "carousel";
  const image = document.createElement("img");
  const urls = Array.isArray(imageUrls) ? imageUrls : [];
  let index = 0;
  if (urls.length) image.src = urls[0];
  const controls = document.createElement("div");
  controls.className = "controls";
  const prev = document.createElement("button");
  prev.className = "btn-prev";
  prev.innerHTML = "&lt;";
  const next = document.createElement("button");
  next.className = "btn-next";
  next.innerHTML = "&gt;";
  const update = () => { if (urls.length) image.src = urls[index]; };
  prev.addEventListener("click", () => { if (urls.length) { index = (index - 1 + urls.length) % urls.length; update(); } });
  next.addEventListener("click", () => { if (urls.length) { index = (index + 1) % urls.length; update(); } });
  controls.append(prev, next);
  carousel.append(image, controls);
  return carousel;
}

/**
 * Завдання 5.36: DOM: Панель з можливістю згортання (Collapsible Panel) (Базовий рівень)
 * Напишіть функцію createCollapsiblePanel(titleText, bodyHtml), яка створює <div class='panel'><div class='panel-header'><span>{title}</span><button class='toggle-btn'>-</button></div><div class='panel-body'>{bodyHtml}</div></div>. Кнопка перемикає видимість тіла та змінює свій текст між '-' та '+'.
 * Вимоги:
 * - Створіть панель із шапкою та тілом.
 * - Перемикайте style.display тіла та текст кнопки.
 * - Поверніть панель.
 */
export function createCollapsiblePanel(titleText, bodyHtml) {
  const panel = document.createElement("div");
  panel.className = "panel";
  const header = document.createElement("div");
  header.className = "panel-header";
  const title = document.createElement("span");
  title.textContent = titleText;
  const toggle = document.createElement("button");
  toggle.className = "toggle-btn";
  toggle.textContent = "-";
  header.append(title, toggle);
  const body = document.createElement("div");
  body.className = "panel-body";
  body.innerHTML = bodyHtml;
  toggle.addEventListener("click", () => {
    const hidden = body.style.display === "none";
    body.style.display = hidden ? "" : "none";
    toggle.textContent = hidden ? "-" : "+";
  });
  panel.append(header, body);
  return panel;
}

/**
 * Завдання 5.37: DOM: Кастомний селект з пошуком (Searchable Dropdown) (Просунутий рівень)
 * Напишіть функцію createSearchableDropdown(optionsArray, onSelect), яка створює <div class='dropdown'><button class='dropdown-trigger'>Оберіть...</button><div class='dropdown-menu' style='display:none'><input class='dropdown-search' placeholder='Пошук...'><ul class='dropdown-options'></ul></div></div>. Клік на кнопку відкриває меню, ввід у пошук фільтрує варіанти, клік на варіант обирає його і закриває меню.
 * Вимоги:
 * - Створіть розмітку випадаючого списку.
 * - Фільтруйте варіанти в ul.
 * - Оновлюйте текст кнопки при виборі.
 * - Поверніть контейнер.
 */
export function createSearchableDropdown(optionsArray, onSelect) {
  const dropdown = document.createElement("div");
  dropdown.className = "dropdown";
  const trigger = document.createElement("button");
  trigger.className = "dropdown-trigger";
  trigger.textContent = "Оберіть...";
  const menu = document.createElement("div");
  menu.className = "dropdown-menu";
  menu.style.display = "none";
  const search = document.createElement("input");
  search.className = "dropdown-search";
  search.placeholder = "Пошук...";
  const list = document.createElement("ul");
  list.className = "dropdown-options";
  const options = Array.isArray(optionsArray) ? optionsArray : [];
  const render = query => {
    list.textContent = "";
    for (const option of options) {
      if (!String(option).toLowerCase().includes(query.toLowerCase())) continue;
      const li = document.createElement("li");
      li.textContent = option;
      li.addEventListener("click", () => {
        trigger.textContent = option;
        menu.style.display = "none";
        if (typeof onSelect === "function") onSelect(option);
      });
      list.appendChild(li);
    }
  };
  trigger.addEventListener("click", () => { menu.style.display = menu.style.display === "none" ? "block" : "none"; });
  search.addEventListener("input", () => render(search.value));
  render("");
  menu.append(search, list);
  dropdown.append(trigger, menu);
  return dropdown;
}

/**
 * Завдання 5.38: DOM: Кнопка швидкого повернення вгору (Scroll to Top) (Базовий рівень)
 * Напишіть функцію createScrollToTopButton(targetContainer), яка створює <button class='btn-scroll-top' style='display:none'>⬆</button>. Слухає подію 'scroll' на targetContainer: якщо scrollTop > 200 — показує кнопку (display = 'block'), інакше ховає. При кліку викликає targetContainer.scrollTo({ top: 0, behavior: 'smooth' }).
 * Вимоги:
 * - Створіть кнопку ⬆.
 * - Слухайте подію scroll.
 * - Клікайте для прокрутки наверх.
 * - Поверніть кнопку.
 */
export function createScrollToTopButton(targetContainer) {
  const button = document.createElement("button");
  button.className = "btn-scroll-top";
  button.textContent = "⬆";
  button.style.display = "none";
  if (targetContainer) {
    targetContainer.addEventListener("scroll", () => { button.style.display = targetContainer.scrollTop > 200 ? "block" : "none"; });
  }
  button.addEventListener("click", () => {
    if (targetContainer && typeof targetContainer.scrollTo === "function") targetContainer.scrollTo({ top: 0, behavior: "smooth" });
  });
  return button;
}

/**
 * Завдання 5.39: DOM: Віджет зворотного відліку з контролерами (Countdown Timer) (Середній рівень)
 * Напишіть функцію createCountdownTimerWidget(initialSeconds, onComplete), яка створює <div class='timer-widget'><div class='timer-time'>00:00</div><button class='btn-start'>Старт</button><button class='btn-stop'>Стоп</button></div>. Повертає елемент віджета.
 * Вимоги:
 * - Форматуйте секунди у MM:SS.
 * - Реалізуйте кнопки старт та стоп.
 * - Поверніть віджет.
 */
export function createCountdownTimerWidget(initialSeconds, onComplete) {
  let remaining = initialSeconds;
  let interval = null;
  const widget = document.createElement("div");
  widget.className = "timer-widget";
  const time = document.createElement("div");
  time.className = "timer-time";
  const start = document.createElement("button");
  start.className = "btn-start";
  start.textContent = "Старт";
  const stop = document.createElement("button");
  stop.className = "btn-stop";
  stop.textContent = "Стоп";
  const render = () => {
    const seconds = Math.max(0, remaining);
    const minutes = Math.floor(seconds / 60);
    time.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  };
  start.addEventListener("click", () => {
    if (interval) return;
    interval = setInterval(() => {
      remaining--;
      render();
      if (remaining <= 0) { clearInterval(interval); interval = null; if (typeof onComplete === "function") onComplete(); }
    }, 1000);
  });
  stop.addEventListener("click", () => { if (interval) { clearInterval(interval); interval = null; } });
  render();
  widget.append(time, start, stop);
  return widget;
}

/**
 * Завдання 5.40: DOM: Комплексна валідація форми (Form Validation Summary) (Просунутий рівень)
 * Напишіть функцію createMiniFormValidator(formElement, onSubmitSuccess), яка перехоплює подію 'submit' на formElement (preventDefault). Перевіряє всі інпути з атрибутом 'required'. Якщо є порожні — додає їм клас 'field-error'. Якщо всі заповнені — збирає об'єкт { [name]: value } і викликає onSubmitSuccess(data).
 * Вимоги:
 * - Перехопіть подію 'submit' через e.preventDefault().
 * - Знайдіть усі input[required].
 * - Призначте клас 'field-error' для порожніх полів.
 * - Якщо помилок немає — зберіть дані форми та викличте onSubmitSuccess.
 */
export function createMiniFormValidator(formElement, onSubmitSuccess) {
  formElement.addEventListener("submit", event => {
    event.preventDefault();
    const inputs = formElement.querySelectorAll("input[required]");
    let valid = true;
    const data = {};
    inputs.forEach(input => {
      const empty = input.value.trim() === "";
      input.classList.toggle("field-error", empty);
      if (empty) valid = false;
      if (input.name) data[input.name] = input.value;
    });
    if (valid && typeof onSubmitSuccess === "function") onSubmitSuccess(data);
  });
  return formElement;
}


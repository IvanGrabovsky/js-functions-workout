/**
 * Частина 6: Прикладні функції та робота з об’єктами
 * Практика функцій із циклами, рядками, масивами та об’єктами: обробка записів, пошук, групування, підрахунки та формування коротких звітів.
 */

/**
 * Завдання 6.1: Космічні квести: список виконаних місій (Базовий рівень)
 * Напишіть getCompletedQuestTitles(quests), яка повертає назви лише завершених квестів. Пропускайте записи без рядкової назви або з порожньою назвою.
 * Вимоги:
 * - Переберіть масив циклом.
 * - Перевірте поле completed та рядок title.
 * - Приберіть зайві пробіли в назвах.
 */
export function getCompletedQuestTitles(quests) {
  if (!Array.isArray(quests)) return [];
  const titles = [];
  for (const quest of quests) {
    if (quest && quest.completed === true && typeof quest.title === "string") {
      const title = quest.title.trim();
      if (title) titles.push(title);
    }
  }
  return titles;
}

/**
 * Завдання 6.2: Інвентар геймера: загальна вартість (Базовий рівень)
 * Напишіть calculateInventoryValue(items), яка підсумовує price × quantity для коректних предметів інвентарю.
 * Вимоги:
 * - Переберіть список предметів.
 * - Враховуйте лише числові невід’ємні price та quantity.
 * - Для некоректного списку поверніть 0.
 */
export function calculateInventoryValue(items) {
  if (!Array.isArray(items)) return 0;
  let total = 0;
  for (const item of items) {
    if (!item) continue;
    const { price, quantity } = item;
    if (typeof price === "number" && typeof quantity === "number" &&
        Number.isFinite(price) && Number.isFinite(quantity) &&
        price >= 0 && quantity >= 0) {
      total += price * quantity;
    }
  }
  return total;
}

/**
 * Завдання 6.3: Картка гравця: зібрати дані з об’єкта (Базовий рівень)
 * Напишіть createPlayerCard(player), яка повертає об’єкт { name, level, badgeCount, hasRareBadge }. Якщо даних немає, використайте ім’я 'Гість', рівень 1 і порожній список значків.
 * Вимоги:
 * - Безпечно прочитайте властивості об’єкта.
 * - Порахуйте значки у масиві badges.
 * - hasRareBadge має бути true, якщо є значок зі значенням rare: true.
 */
export function createPlayerCard(player) {
  if (!player || typeof player !== "object") {
    return { name: "Гість", level: 1, badgeCount: 0, hasRareBadge: false };
  }
  const name = typeof player.name === "string" && player.name.trim()
    ? player.name.trim()
    : "Гість";
  const level = typeof player.level === "number" && Number.isFinite(player.level) && player.level > 0
    ? player.level
    : 1;
  const badges = Array.isArray(player.badges) ? player.badges : [];
  let hasRareBadge = false;
  for (const badge of badges) {
    if (badge && badge.rare === true) hasRareBadge = true;
  }
  return { name, level, badgeCount: badges.length, hasRareBadge };
}

/**
 * Завдання 6.4: Музичний плейлист: згрупувати треки за настроєм (Середній рівень)
 * Напишіть groupTracksByMood(tracks), яка повертає об’єкт, де ключ — mood, а значення — масив назв треків цього настрою.
 * Вимоги:
 * - Створіть порожній об’єкт для груп.
 * - Переберіть масив і перевірте title та mood.
 * - Не додавайте елементи з порожніми рядками.
 */
export function groupTracksByMood(tracks) {
  const groups = {};
  if (!Array.isArray(tracks)) return groups;
  for (const track of tracks) {
    if (!track || typeof track.mood !== "string" || typeof track.title !== "string") continue;
    const mood = track.mood.trim();
    const title = track.title.trim();
    if (!mood || !title) continue;
    if (!Object.prototype.hasOwnProperty.call(groups, mood)) groups[mood] = [];
    groups[mood].push(title);
  }
  return groups;
}

/**
 * Завдання 6.5: Клуб мемів: найпопулярніший тег (Середній рівень)
 * Напишіть findMostPopularTag(posts), яка повертає тег, що трапляється найчастіше в масиві posts. Якщо тегів немає — поверніть порожній рядок. За однакової кількості залиште той, який зустрівся першим.
 * Вимоги:
 * - У кожного допису може бути масив tags.
 * - Порахуйте кількість тегів у звичайному об’єкті.
 * - Знайдіть найбільшу кількість проходом по ключах.
 */
export function findMostPopularTag(posts) {
  if (!Array.isArray(posts)) return "";
  const counts = {};
  for (const post of posts) {
    if (!post || !Array.isArray(post.tags)) continue;
    for (const tag of post.tags) {
      if (typeof tag !== "string") continue;
      const normalized = tag.trim().toLowerCase();
      if (!normalized) continue;
      counts[normalized] = (counts[normalized] || 0) + 1;
    }
  }
  let popular = "";
  let highest = 0;
  for (const tag of Object.keys(counts)) {
    if (counts[tag] > highest) {
      highest = counts[tag];
      popular = tag;
    }
  }
  return popular;
}

/**
 * Завдання 6.6: Чат команди: знайти повідомлення за словом (Середній рівень)
 * Напишіть searchMessages(messages, query), яка повертає id повідомлень, у яких текст містить query без урахування регістру.
 * Вимоги:
 * - Працюйте з масивом об’єктів { id, text }.
 * - Якщо query порожній або не рядок — поверніть порожній масив.
 * - Для порівняння використайте toLowerCase() та includes().
 */
export function searchMessages(messages, query) {
  if (!Array.isArray(messages) || typeof query !== "string" || !query.trim()) return [];
  const needle = query.trim().toLowerCase();
  const ids = [];
  for (const message of messages) {
    if (message && typeof message.text === "string" &&
        message.text.toLowerCase().includes(needle)) {
      ids.push(message.id);
    }
  }
  return ids;
}

/**
 * Завдання 6.7: Реакції спільноти: підсумувати емодзі (Середній рівень)
 * Напишіть countReactions(posts), яка повертає об’єкт із кількістю кожної реакції з масивів reactions у дописах.
 * Вимоги:
 * - Обробіть вкладені масиви.
 * - Пропускайте порожні або не рядкові реакції.
 * - Ключами об’єкта мають бути назви реакцій.
 */
export function countReactions(posts) {
  const counts = {};
  if (!Array.isArray(posts)) return counts;
  for (const post of posts) {
    if (!post || !Array.isArray(post.reactions)) continue;
    for (const reaction of post.reactions) {
      if (typeof reaction !== "string" || !reaction.trim()) continue;
      counts[reaction] = (counts[reaction] || 0) + 1;
    }
  }
  return counts;
}

/**
 * Завдання 6.8: Кіберспортивна команда: короткий звіт (Середній рівень)
 * Напишіть createTeamReport(players), яка повертає { playerCount, averageScore, names }. Некоректні записи без рядкового імені або числового score пропускайте.
 * Вимоги:
 * - Використайте цикл для підрахунку.
 * - Округліть середній бал до цілого через Math.round().
 * - Якщо гравців немає, поверніть нульові значення та порожній масив.
 */
export function createTeamReport(players) {
  if (!Array.isArray(players)) return { playerCount: 0, averageScore: 0, names: [] };
  const names = [];
  let total = 0;
  for (const player of players) {
    if (!player || typeof player.name !== "string" || !player.name.trim() ||
        typeof player.score !== "number" || !Number.isFinite(player.score)) continue;
    names.push(player.name.trim());
    total += player.score;
  }
  return {
    playerCount: names.length,
    averageScore: names.length ? Math.round(total / names.length) : 0,
    names
  };
}

/**
 * Завдання 6.9: Прогрес пригоди: виконано та залишилось (Середній рівень)
 * Напишіть getQuestProgress(quests), яка повертає { total, completed, remaining, percent }. Відсоток — ціле число, для порожнього списку дорівнює 0.
 * Вимоги:
 * - Порахуйте завершені квести completed === true.
 * - remaining дорівнює total мінус completed.
 * - Порахуйте відсоток через Math.round().
 */
export function getQuestProgress(quests) {
  if (!Array.isArray(quests)) return { total: 0, completed: 0, remaining: 0, percent: 0 };
  let completed = 0;
  for (const quest of quests) {
    if (quest && quest.completed === true) completed++;
  }
  const total = quests.length;
  return {
    total,
    completed,
    remaining: total - completed,
    percent: total ? Math.round((completed / total) * 100) : 0
  };
}

/**
 * Завдання 6.10: Магазин пригод: сформувати чек (Середній рівень)
 * Напишіть buildStoreReceipt(items), яка повертає { lines, total }. Кожен рядок має вигляд 'Назва × кількість — ціна грн'. У суму включайте лише коректні товари.
 * Вимоги:
 * - Переберіть масив об’єктів { name, price, quantity }.
 * - Назву очистьте від крайніх пробілів.
 * - Для валідного товару додайте рядок у lines і price × quantity до total.
 */
export function buildStoreReceipt(items) {
  const lines = [];
  let total = 0;
  if (!Array.isArray(items)) return { lines, total };
  for (const item of items) {
    if (!item || typeof item.name !== "string") continue;
    const name = item.name.trim();
    const { price, quantity } = item;
    if (!name || typeof price !== "number" || typeof quantity !== "number" ||
        !Number.isFinite(price) || !Number.isFinite(quantity) ||
        price < 0 || quantity < 0) continue;
    const lineTotal = price * quantity;
    lines.push(`${name} × ${quantity} — ${lineTotal} грн`);
    total += lineTotal;
  }
  return { lines, total };
}


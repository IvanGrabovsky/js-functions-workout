import { describe, it, expect } from "vitest";
import {
  getCompletedQuestTitles,
  calculateInventoryValue,
  createPlayerCard,
  groupTracksByMood,
  findMostPopularTag,
  searchMessages,
  countReactions,
  createTeamReport,
  getQuestProgress,
  buildStoreReceipt
} from "../src/06-integrated-objects-practice.js";

describe("Частина 6: Прикладні функції та робота з об’єктами", () => {
  describe("6.1 getCompletedQuestTitles - Космічні квести: список виконаних місій", () => {
    it("тест 1: getCompletedQuestTitles([{ title: 'Місячна база', completed: true }, { title: 'Марс', completed: false }, { title: '  Орбіта  ', completed: true }])", () => {
      expect(getCompletedQuestTitles([{ title: 'Місячна база', completed: true }, { title: 'Марс', completed: false }, { title: '  Орбіта  ', completed: true }])).toEqual(["Місячна база","Орбіта"]);
    });
    it("тест 2: getCompletedQuestTitles([{ title: ' ', completed: true }, { title: 'Сигнал', completed: 1 }])", () => {
      expect(getCompletedQuestTitles([{ title: ' ', completed: true }, { title: 'Сигнал', completed: 1 }])).toEqual([]);
    });
    it("тест 3: getCompletedQuestTitles([])", () => {
      expect(getCompletedQuestTitles([])).toEqual([]);
    });
    it("тест 4: getCompletedQuestTitles([{ title: 'Фінал', completed: true }, null, { title: 'Текст без статусу' }, { title: 'Текстовий статус', completed: 'true' }])", () => {
      expect(getCompletedQuestTitles([{ title: 'Фінал', completed: true }, null, { title: 'Текст без статусу' }, { title: 'Текстовий статус', completed: 'true' }])).toEqual(["Фінал"]);
    });
    it("тест 5: getCompletedQuestTitles('not an array')", () => {
      expect(getCompletedQuestTitles('not an array')).toEqual([]);
    });
  });

  describe("6.2 calculateInventoryValue - Інвентар геймера: загальна вартість", () => {
    it("тест 1: calculateInventoryValue([{ price: 20, quantity: 3 }, { price: 5, quantity: 2 }])", () => {
      expect(calculateInventoryValue([{ price: 20, quantity: 3 }, { price: 5, quantity: 2 }])).toEqual(70);
    });
    it("тест 2: calculateInventoryValue([{ price: 10, quantity: -1 }, { price: '5', quantity: 2 }, { price: 4, quantity: 1 }])", () => {
      expect(calculateInventoryValue([{ price: 10, quantity: -1 }, { price: '5', quantity: 2 }, { price: 4, quantity: 1 }])).toEqual(4);
    });
    it("тест 3: calculateInventoryValue(null)", () => {
      expect(calculateInventoryValue(null)).toEqual(0);
    });
    it("тест 4: calculateInventoryValue([{ price: 0, quantity: 8 }, { price: 3.5, quantity: 2 }])", () => {
      expect(calculateInventoryValue([{ price: 0, quantity: 8 }, { price: 3.5, quantity: 2 }])).toEqual(7);
    });
    it("тест 5: calculateInventoryValue([{ price: Infinity, quantity: 2 }, { price: 8, quantity: NaN }, null])", () => {
      expect(calculateInventoryValue([{ price: Infinity, quantity: 2 }, { price: 8, quantity: NaN }, null])).toEqual(0);
    });
    it("тест 6: calculateInventoryValue([])", () => {
      expect(calculateInventoryValue([])).toEqual(0);
    });
  });

  describe("6.3 createPlayerCard - Картка гравця: зібрати дані з об’єкта", () => {
    it("тест 1: createPlayerCard({ name: '  Луна ', level: 7, badges: [{ name: 'Зірка' }, { name: 'Комета', rare: true }] })", () => {
      expect(createPlayerCard({ name: '  Луна ', level: 7, badges: [{ name: 'Зірка' }, { name: 'Комета', rare: true }] })).toEqual({"name":"Луна","level":7,"badgeCount":2,"hasRareBadge":true});
    });
    it("тест 2: createPlayerCard({ name: '', level: 0, badges: [] })", () => {
      expect(createPlayerCard({ name: '', level: 0, badges: [] })).toEqual({"name":"Гість","level":1,"badgeCount":0,"hasRareBadge":false});
    });
    it("тест 3: createPlayerCard(null)", () => {
      expect(createPlayerCard(null)).toEqual({"name":"Гість","level":1,"badgeCount":0,"hasRareBadge":false});
    });
    it("тест 4: createPlayerCard({ name: 'Іра', level: 2, badges: [{ rare: false }, null] })", () => {
      expect(createPlayerCard({ name: 'Іра', level: 2, badges: [{ rare: false }, null] })).toEqual({"name":"Іра","level":2,"badgeCount":2,"hasRareBadge":false});
    });
    it("тест 5: createPlayerCard({ name: 42, level: NaN, badges: 'one' })", () => {
      expect(createPlayerCard({ name: 42, level: NaN, badges: 'one' })).toEqual({"name":"Гість","level":1,"badgeCount":0,"hasRareBadge":false});
    });
    it("тест 6: createPlayerCard(undefined)", () => {
      expect(createPlayerCard(undefined)).toEqual({"name":"Гість","level":1,"badgeCount":0,"hasRareBadge":false});
    });
  });

  describe("6.4 groupTracksByMood - Музичний плейлист: згрупувати треки за настроєм", () => {
    it("тест 1: groupTracksByMood([{ mood: 'focus', title: 'Orbit' }, { mood: 'chill', title: 'Blue' }, { mood: 'focus', title: 'Signal' }])", () => {
      expect(groupTracksByMood([{ mood: 'focus', title: 'Orbit' }, { mood: 'chill', title: 'Blue' }, { mood: 'focus', title: 'Signal' }])).toEqual({"focus":["Orbit","Signal"],"chill":["Blue"]});
    });
    it("тест 2: groupTracksByMood([{ mood: ' ', title: 'Nope' }])", () => {
      expect(groupTracksByMood([{ mood: ' ', title: 'Nope' }])).toEqual({});
    });
    it("тест 3: groupTracksByMood([])", () => {
      expect(groupTracksByMood([])).toEqual({});
    });
    it("тест 4: groupTracksByMood([{ mood: 'focus', title: 'One' }, null, { mood: 'focus', title: '  ' }])", () => {
      expect(groupTracksByMood([{ mood: 'focus', title: 'One' }, null, { mood: 'focus', title: '  ' }])).toEqual({"focus":["One"]});
    });
    it("тест 5: groupTracksByMood('not an array')", () => {
      expect(groupTracksByMood('not an array')).toEqual({});
    });
    it("тест 6: groupTracksByMood([{ mood: 'relax', title: 'Rain' }, { mood: 'relax', title: 'Waves' }])", () => {
      expect(groupTracksByMood([{ mood: 'relax', title: 'Rain' }, { mood: 'relax', title: 'Waves' }])).toEqual({"relax":["Rain","Waves"]});
    });
  });

  describe("6.5 findMostPopularTag - Клуб мемів: найпопулярніший тег", () => {
    it("тест 1: findMostPopularTag([{ tags: ['games', 'music'] }, { tags: ['games'] }, { tags: [' art '] }])", () => {
      expect(findMostPopularTag([{ tags: ['games', 'music'] }, { tags: ['games'] }, { tags: [' art '] }])).toEqual("games");
    });
    it("тест 2: findMostPopularTag([{ tags: ['Art'] }, { tags: ['art'] }])", () => {
      expect(findMostPopularTag([{ tags: ['Art'] }, { tags: ['art'] }])).toEqual("art");
    });
    it("тест 3: findMostPopularTag([{ tags: [] }, {}])", () => {
      expect(findMostPopularTag([{ tags: [] }, {}])).toEqual("");
    });
    it("тест 4: findMostPopularTag([{ tags: ['first', 'second'] }])", () => {
      expect(findMostPopularTag([{ tags: ['first', 'second'] }])).toEqual("first");
    });
    it("тест 5: findMostPopularTag([{ tags: ['fun'] }, null, { tags: ['fun', 'fun'] }])", () => {
      expect(findMostPopularTag([{ tags: ['fun'] }, null, { tags: ['fun', 'fun'] }])).toEqual("fun");
    });
    it("тест 6: findMostPopularTag('not an array')", () => {
      expect(findMostPopularTag('not an array')).toEqual("");
    });
  });

  describe("6.6 searchMessages - Чат команди: знайти повідомлення за словом", () => {
    it("тест 1: searchMessages([{ id: 1, text: 'New level unlocked' }, { id: 2, text: 'Find the hidden key' }, { id: 3, text: 'LEVEL UP' }], 'level')", () => {
      expect(searchMessages([{ id: 1, text: 'New level unlocked' }, { id: 2, text: 'Find the hidden key' }, { id: 3, text: 'LEVEL UP' }], 'level')).toEqual([1,3]);
    });
    it("тест 2: searchMessages([{ id: 'x', text: 'hello' }], '  ')", () => {
      expect(searchMessages([{ id: 'x', text: 'hello' }], '  ')).toEqual([]);
    });
    it("тест 3: searchMessages([], 'key')", () => {
      expect(searchMessages([], 'key')).toEqual([]);
    });
    it("тест 4: searchMessages([{ id: 8, text: 'quest complete' }, { id: 9, text: 'quest started' }], 'quest')", () => {
      expect(searchMessages([{ id: 8, text: 'quest complete' }, { id: 9, text: 'quest started' }], 'quest')).toEqual([8,9]);
    });
    it("тест 5: searchMessages([{ id: 1, text: 'a long story' }, { id: 2, text: 'hi' }], 'long story')", () => {
      expect(searchMessages([{ id: 1, text: 'a long story' }, { id: 2, text: 'hi' }], 'long story')).toEqual([1]);
    });
    it("тест 6: searchMessages(null, 'hello')", () => {
      expect(searchMessages(null, 'hello')).toEqual([]);
    });
  });

  describe("6.7 countReactions - Реакції спільноти: підсумувати емодзі", () => {
    it("тест 1: countReactions([{ reactions: ['🔥', '💡'] }, { reactions: ['🔥', '🔥'] }])", () => {
      expect(countReactions([{ reactions: ['🔥', '💡'] }, { reactions: ['🔥', '🔥'] }])).toEqual({"🔥":3,"💡":1});
    });
    it("тест 2: countReactions([{ reactions: ['ok', '', null] }, {}])", () => {
      expect(countReactions([{ reactions: ['ok', '', null] }, {}])).toEqual({"ok":1});
    });
    it("тест 3: countReactions(null)", () => {
      expect(countReactions(null)).toEqual({});
    });
    it("тест 4: countReactions([{ reactions: ['🎯'] }, { reactions: ['🎯'] }, { reactions: ['🎉'] }])", () => {
      expect(countReactions([{ reactions: ['🎯'] }, { reactions: ['🎯'] }, { reactions: ['🎉'] }])).toEqual({"🎯":2,"🎉":1});
    });
    it("тест 5: countReactions([{ reactions: [] }, null, { reactions: '🔥' }])", () => {
      expect(countReactions([{ reactions: [] }, null, { reactions: '🔥' }])).toEqual({});
    });
    it("тест 6: countReactions([])", () => {
      expect(countReactions([])).toEqual({});
    });
  });

  describe("6.8 createTeamReport - Кіберспортивна команда: короткий звіт", () => {
    it("тест 1: createTeamReport([{ name: 'Mira', score: 80 }, { name: 'Oleh', score: 91 }, { name: '', score: 100 }])", () => {
      expect(createTeamReport([{ name: 'Mira', score: 80 }, { name: 'Oleh', score: 91 }, { name: '', score: 100 }])).toEqual({"playerCount":2,"averageScore":86,"names":["Mira","Oleh"]});
    });
    it("тест 2: createTeamReport([{ name: 'No score' }])", () => {
      expect(createTeamReport([{ name: 'No score' }])).toEqual({"playerCount":0,"averageScore":0,"names":[]});
    });
    it("тест 3: createTeamReport([])", () => {
      expect(createTeamReport([])).toEqual({"playerCount":0,"averageScore":0,"names":[]});
    });
    it("тест 4: createTeamReport([{ name: 'A', score: 1 }, { name: 'B', score: 2 }])", () => {
      expect(createTeamReport([{ name: 'A', score: 1 }, { name: 'B', score: 2 }])).toEqual({"playerCount":2,"averageScore":2,"names":["A","B"]});
    });
    it("тест 5: createTeamReport([{ name: 'C', score: Infinity }, { name: 'D', score: NaN }])", () => {
      expect(createTeamReport([{ name: 'C', score: Infinity }, { name: 'D', score: NaN }])).toEqual({"playerCount":0,"averageScore":0,"names":[]});
    });
    it("тест 6: createTeamReport('not an array')", () => {
      expect(createTeamReport('not an array')).toEqual({"playerCount":0,"averageScore":0,"names":[]});
    });
  });

  describe("6.9 getQuestProgress - Прогрес пригоди: виконано та залишилось", () => {
    it("тест 1: getQuestProgress([{ completed: true }, { completed: false }, { completed: true }, {}])", () => {
      expect(getQuestProgress([{ completed: true }, { completed: false }, { completed: true }, {}])).toEqual({"total":4,"completed":2,"remaining":2,"percent":50});
    });
    it("тест 2: getQuestProgress([{ completed: true }, { completed: true }])", () => {
      expect(getQuestProgress([{ completed: true }, { completed: true }])).toEqual({"total":2,"completed":2,"remaining":0,"percent":100});
    });
    it("тест 3: getQuestProgress(null)", () => {
      expect(getQuestProgress(null)).toEqual({"total":0,"completed":0,"remaining":0,"percent":0});
    });
    it("тест 4: getQuestProgress([{ completed: true }, { completed: false }, { completed: false }])", () => {
      expect(getQuestProgress([{ completed: true }, { completed: false }, { completed: false }])).toEqual({"total":3,"completed":1,"remaining":2,"percent":33});
    });
    it("тест 5: getQuestProgress([{ completed: 1 }, null, { completed: true }])", () => {
      expect(getQuestProgress([{ completed: 1 }, null, { completed: true }])).toEqual({"total":3,"completed":1,"remaining":2,"percent":33});
    });
    it("тест 6: getQuestProgress([])", () => {
      expect(getQuestProgress([])).toEqual({"total":0,"completed":0,"remaining":0,"percent":0});
    });
  });

  describe("6.10 buildStoreReceipt - Магазин пригод: сформувати чек", () => {
    it("тест 1: buildStoreReceipt([{ name: '  Плазмовий м’яч ', price: 12, quantity: 2 }, { name: 'Карта', price: 5, quantity: 1 }])", () => {
      expect(buildStoreReceipt([{ name: '  Плазмовий м’яч ', price: 12, quantity: 2 }, { name: 'Карта', price: 5, quantity: 1 }])).toEqual({"lines":["Плазмовий м’яч × 2 — 24 грн","Карта × 1 — 5 грн"],"total":29});
    });
    it("тест 2: buildStoreReceipt([{ name: 'Зламаний предмет', price: -2, quantity: 1 }])", () => {
      expect(buildStoreReceipt([{ name: 'Зламаний предмет', price: -2, quantity: 1 }])).toEqual({"lines":[],"total":0});
    });
    it("тест 3: buildStoreReceipt([])", () => {
      expect(buildStoreReceipt([])).toEqual({"lines":[],"total":0});
    });
    it("тест 4: buildStoreReceipt([{ name: 'Нульовий бонус', price: 0, quantity: 3 }, { name: '   ', price: 3, quantity: 1 }])", () => {
      expect(buildStoreReceipt([{ name: 'Нульовий бонус', price: 0, quantity: 3 }, { name: '   ', price: 3, quantity: 1 }])).toEqual({"lines":["Нульовий бонус × 3 — 0 грн"],"total":0});
    });
    it("тест 5: buildStoreReceipt([{ name: 'Безкінечний предмет', price: Infinity, quantity: 1 }, null])", () => {
      expect(buildStoreReceipt([{ name: 'Безкінечний предмет', price: Infinity, quantity: 1 }, null])).toEqual({"lines":[],"total":0});
    });
    it("тест 6: buildStoreReceipt('not an array')", () => {
      expect(buildStoreReceipt('not an array')).toEqual({"lines":[],"total":0});
    });
  });

});

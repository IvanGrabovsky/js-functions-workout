/**
 * Частина 2: Області видимості, Hoisting та Замикання (з циклами й масивами)
 * Scope (Global, Function, Block), Scope Chain, Hoisting var vs let/const, Closures (замикання), приватний стан, робота з 2D-матрицями, циклами й масивами.
 */

/**
 * Завдання 2.1: Класичне замикання (Closure): Незалежний лічильник (Базовий рівень)
 * Напишіть функцію createCounter(initial = 0), яка повертає функцію. Кожен виклик цієї повернутої функції повинен збільшувати закриту змінну на 1 та повертати її нове значення.
 * Вимоги:
 * - Оголосіть змінну count всередині createCounter.
 * - Поверніть функцію () => ++count.
 * - Кожен екземпляр повинен мати ізольований стан.
 */
export function createCounter(initial = 0) {
  let count = initial;
  return () => ++count;
}

/**
 * Завдання 2.2: Приватний стан банківського рахунку (Private State) (Середній рівень)
 * Напишіть функцію createBankAccount(initialBalance = 0), яка інкапсулює баланс і повертає методи: getBalance(), deposit(amount), withdraw(amount).
 * Вимоги:
 * - Баланс повинен зберігатися виключно у замиканні.
 * - deposit додає кошти при amount > 0 і повертає true.
 * - withdraw списує кошти при достатності балансу і повертає true, інакше false.
 */
export function createBankAccount(initialBalance = 0) {
  let balance = initialBalance;
  return {
    getBalance: () => balance,
    deposit: amount => {
      if (typeof amount !== 'number' || amount <= 0) return false;
      balance += amount;
      return true;
    },
    withdraw: amount => {
      if (typeof amount !== 'number' || amount <= 0 || amount > balance) return false;
      balance -= amount;
      return true;
    }
  };
}

/**
 * Завдання 2.3: Генератор послідовних ID з префіксом (Базовий рівень)
 * Напишіть функцію createUniqueIdGenerator(prefix = 'id_'), яка повертає функцію генерації унікального ID. Кожен виклик повертає `${prefix}${seq}` ('id_1', 'id_2'...).
 * Вимоги:
 * - Збережіть лічильник у замиканні.
 * - Повертайте рядок виду `${prefix}${seq}`.
 */
export function createUniqueIdGenerator(prefix = 'id_') {
  let seq = 0;
  return () => `${prefix}${++seq}`;
}

/**
 * Завдання 2.4: Реактивне сховище списку (Замикання + Масиви) (Середній рівень)
 * Напишіть функцію createListStore(initialItems = []), яка створює приватний масив у замиканні і надає методи: add(item), remove(item), getAll(), count().
 * Вимоги:
 * - getAll() повертає копію масиву [...items].
 * - remove(item) видаляє перше входження елемента.
 * - count() повертає поточну кількість елементів.
 */
export function createListStore(initialItems = []) {
  const items = Array.isArray(initialItems) ? [...initialItems] : [];
  return {
    add: item => items.push(item),
    remove: item => {
      const index = items.indexOf(item);
      if (index !== -1) items.splice(index, 1);
    },
    getAll: () => [...items],
    count: () => items.length
  };
}

/**
 * Завдання 2.5: Акумулятор значень через замикання (Базовий рівень)
 * Напишіть функцію createAccumulator(start = 0), яка повертає функцію (val). Кожен виклик додає val до внутрішньої суми і повертає актуальний підсумок.
 * Вимоги:
 * - Збережіть суму у замиканні.
 * - Додайте val і поверніть нову суму.
 */
export function createAccumulator(start = 0) {
  let sum = start;
  return val => (sum += val);
}

/**
 * Завдання 2.6: Двопозиційний перемикач (Toggle closure) (Базовий рівень)
 * Напишіть функцію createToggle(initialState = false), яка повертає функцію. Кожен виклик інвертує стан (true <-> false) та повертає його.
 * Вимоги:
 * - Збережіть стан у замиканні.
 * - Інвертуйте стан при виклику.
 */
export function createToggle(initialState = false) {
  let state = initialState;
  return () => (state = !state);
}

/**
 * Завдання 2.7: Обмеження кількості викликів (Call Limiter) (Середній рівень)
 * Напишіть функцію createLimitedCaller(fn, maxCalls), яка дозволяє виконати fn не більше maxCalls разів. Після цього повертає рядок 'Call limit reached'.
 * Вимоги:
 * - Збережіть лічильник викликів.
 * - Якщо ліміт перевищено — поверніть 'Call limit reached'.
 */
export function createLimitedCaller(fn, maxCalls) {
  let calls = 0;
  return (...args) => {
    if (calls >= maxCalls) return 'Call limit reached';
    calls++;
    return typeof fn === 'function' ? fn(...args) : undefined;
  };
}

/**
 * Завдання 2.8: Трекер подій з історією у замиканні (Замикання + Масиви) (Середній рівень)
 * Напишіть функцію createEventTracker(), яка повертає методи: track(eventName, data), getHistory(), reset(). Кожен виклик track додає подію з порядковим номером order.
 * Вимоги:
 * - Збережіть історію в масиві.
 * - getHistory() повертає копію масиву.
 * - reset() очищає історію.
 */
export function createEventTracker() {
  let history = [];
  let order = 0;
  return {
    track: (eventName, data = null) => {
      history.push({ eventName, data, order: ++order });
    },
    getHistory: () => history.map(item => ({ ...item, data: item.data })),
    reset: () => { history = []; order = 0; }
  };
}

/**
 * Завдання 2.9: Rate Limiter запитів з методом скидання (Просунутий рівень)
 * Напишіть функцію createRateLimiter(maxRequests), яка повертає функцію canRequest(). Вона повертає true до maxRequests разів, потім false. Метод canRequest.reset() скидає ліміт.
 * Вимоги:
 * - Збережіть лічильник запитів у замиканні.
 * - Додайте метод reset() до функції.
 */
export function createRateLimiter(maxRequests) {
  let count = 0;
  const canRequest = () => {
    if (count >= maxRequests) return false;
    count++;
    return true;
  };
  canRequest.reset = () => { count = 0; };
  return canRequest;
}

/**
 * Завдання 2.10: Стек (LIFO) на замиканнях (Середній рівень)
 * Напишіть функцію createStackWithClosure(), яка реалізує Стек: push(item), pop(), peek(), isEmpty(), size().
 * Вимоги:
 * - Масив стека прихований у замиканні.
 * - pop() повертає останній доданий елемент або undefined.
 */
export function createStackWithClosure() {
  const stack = [];
  return {
    push: item => stack.push(item),
    pop: () => stack.pop(),
    peek: () => stack.length ? stack[stack.length - 1] : undefined,
    isEmpty: () => stack.length === 0,
    size: () => stack.length
  };
}

/**
 * Завдання 2.11: Черга (FIFO) на замиканнях (Середній рівень)
 * Напишіть функцію createQueueWithClosure(), яка реалізує Чергу: enqueue(item), dequeue(), peek(), isEmpty(), size().
 * Вимоги:
 * - enqueue додає в кінець черги.
 * - dequeue повертає і видаляє перший елемент.
 */
export function createQueueWithClosure() {
  const queue = [];
  return {
    enqueue: item => queue.push(item),
    dequeue: () => queue.shift(),
    peek: () => queue.length ? queue[0] : undefined,
    isEmpty: () => queue.length === 0,
    size: () => queue.length
  };
}

/**
 * Завдання 2.12: Фільтр відкидання повторних ідентифікаторів (Дедуплікація) (Середній рівень)
 * Напишіть функцію createIdFilter(), яка повертає функцію (id) => boolean. Вона повертає true, якщо id бачиться вперше, і false для дублікатів.
 * Вимоги:
 * - Використайте Set у замиканні.
 * - Поверніть true для унікальних, false для повторів.
 */
export function createIdFilter() {
  const seen = new Set();
  return id => {
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  };
}

/**
 * Завдання 2.13: Лічильник з діапазонними межами [min, max] (Базовий рівень)
 * Напишіть функцію createCounterWithLimit(min, max, start = min), яка надає методи: inc(), dec(), value(). Значення не виходить за межі [min, max].
 * Вимоги:
 * - inc() збільшує, але не вище max.
 * - dec() зменшує, але не нижче min.
 */
export function createCounterWithLimit(min, max, start = min) {
  let value = Math.max(min, Math.min(max, start));
  return {
    inc: () => { value = Math.min(max, value + 1); return value; },
    dec: () => { value = Math.max(min, value - 1); return value; },
    value: () => value
  };
}

/**
 * Завдання 2.14: Форматування часу сесії HH:MM:SS через замикання (Середній рівень)
 * Напишіть функцію createSessionTimer(), яка повертає методи: tick(seconds), getFormattedTime() ('HH:MM:SS'), reset().
 * Вимоги:
 * - Збережіть кількість секунд.
 * - Форматуйте через padStart(2, '0').
 */
export function createSessionTimer() {
  let seconds = 0;
  return {
    tick: amount => { if (typeof amount === 'number' && amount > 0) seconds += Math.floor(amount); },
    getFormattedTime: () => {
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      const secs = seconds % 60;
      return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    },
    reset: () => { seconds = 0; }
  };
}

/**
 * Завдання 2.15: Підрахунок сум рядків двовимірної матриці (Функція + Вкладені цикли) (Середній рівень)
 * Напишіть функцію matrixRowSumFunction(matrix), яка за допомогою вкладених циклів for обчислює суму кожного рядка 2D-матриці і повертає масив сум. Якщо matrix порожня — поверніть [].
 * Вимоги:
 * - Використайте вкладені цикли для обходу рядків та колонок.
 * - Для кожного рядка просумуйте всі числа.
 * - Поверніть масив сум рядків.
 */
export function matrixRowSumFunction(matrix) {
  if (!Array.isArray(matrix) || matrix.length === 0) return [];
  const sums = [];
  for (let r = 0; r < matrix.length; r++) {
    let sum = 0;
    if (Array.isArray(matrix[r])) for (const value of matrix[r]) if (typeof value === 'number') sum += value;
    sums.push(sum);
  }
  return sums;
}

/**
 * Завдання 2.16: Пошук координат максимуму в матриці (Середній рівень)
 * Напишіть функцію findMatrixMaxCoordinates(matrix), яка за допомогою циклів знаходить найбільший елемент у 2D-матриці і повертає об'єкт { maxVal, row, col }. Якщо матриця порожня — поверніть null.
 * Вимоги:
 * - Пройдіться рядками і стовпчиками вкладеними циклами.
 * - Знайдіть максимальне число та збережіть координати [row, col].
 * - Поверніть { maxVal, row, col } або null.
 */
export function findMatrixMaxCoordinates(matrix) {
  if (!Array.isArray(matrix) || matrix.length === 0) return null;
  let found = false;
  let maxVal = null, row = -1, col = -1;
  for (let r = 0; r < matrix.length; r++) {
    if (!Array.isArray(matrix[r])) continue;
    for (let c = 0; c < matrix[r].length; c++) {
      const value = matrix[r][c];
      if (typeof value === 'number' && (!found || value > maxVal)) {
        found = true; maxVal = value; row = r; col = c;
      }
    }
  }
  return found ? { maxVal, row, col } : null;
}

/**
 * Завдання 2.17: Частотний словник слів через функцію (Функції + Рядки + Цикл) (Середній рівень)
 * Напишіть функцію countWordsFrequencyFunction(text), яка розбиває текст на слова, очищає від розділових знаків, приводить до нижнього регістру та за допомогою циклу рахує частоту появи кожного слова. Повертає об'єкт { word: count }.
 * Вимоги:
 * - Приведіть рядок до нижнього регістру та приберіть пунктуацію.
 * - Пройдіться циклом по словах.
 * - Накопичіть частоту в об'єкті.
 */
export function countWordsFrequencyFunction(text) {
  const frequencies = {};
  if (typeof text !== 'string') return frequencies;
  const words = text.toLowerCase().replace(/[^\p{L}\p{N}\s'-]/gu, '').trim().split(/\s+/);
  for (const word of words) {
    if (!word) continue;
    frequencies[word] = (frequencies[word] || 0) + 1;
  }
  return frequencies;
}

/**
 * Завдання 2.18: Фільтрація та підсумок транзакцій за типом (Середній рівень)
 * Напишіть функцію filterAndSumTransactions(transactions, targetType), яка приймає масив об'єктів { type: 'income'|'expense', amount: number } і за допомогою циклу підраховує загальну суму тільки тих транзакцій, де type === targetType.
 * Вимоги:
 * - Пройдіться циклом по транзакціях.
 * - Додавайте amount якщо type === targetType.
 * - Поверніть загальну суму.
 */
export function filterAndSumTransactions(transactions, targetType) {
  if (!Array.isArray(transactions)) return 0;
  let sum = 0;
  for (const transaction of transactions) {
    if (transaction && transaction.type === targetType && typeof transaction.amount === 'number') sum += transaction.amount;
  }
  return sum;
}

/**
 * Завдання 2.19: Розбиття масиву на чанки (Пагінація через функцію) (Середній рівень)
 * Напишіть функцію chunkArrayFunction(arr, size), яка розбиває масив arr на підмасиви розміром size за допомогою циклу for або while. Наприклад: chunk([1, 2, 3, 4, 5], 2) -> [[1, 2], [3, 4], [5]].
 * Вимоги:
 * - Якщо size <= 0 або arr не масив — поверніть [].
 * - Розбийте елементи на порції через arr.slice(i, i + size).
 * - Поверніть масив чанків.
 */
export function chunkArrayFunction(arr, size) {
  if (!Array.isArray(arr) || size <= 0) return [];
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
  return chunks;
}

/**
 * Завдання 2.20: Видалення дублікатів з масиву через цикл у функції (Базовий рівень)
 * Напишіть функцію removeDuplicatesWithLoop(arr), яка приймає масив і повертає новий масив тільки з унікальними значеннями у порядку їх першої появи за допомогою циклу.
 * Вимоги:
 * - Не використовуйте [...new Set(arr)].
 * - Використайте цикл for та перевірку includes/indexOf.
 * - Поверніть масив без дублікатів.
 */
export function removeDuplicatesWithLoop(arr) {
  if (!Array.isArray(arr)) return [];
  const result = [];
  for (const item of arr) if (!result.includes(item)) result.push(item);
  return result;
}

/**
 * Завдання 2.21: Перетин двох масивів (Intersection via loops) (Середній рівень)
 * Напишіть функцію findCommonElements(arr1, arr2), яка знаходить спільні елементи двох масивів і повертає їх у вигляді масиву унікальних значень.
 * Вимоги:
 * - Пройдіться по arr1 і перевірте наявність в arr2.
 * - Переконайтеся, що результат не містить дублікатів.
 * - Поверніть масив спільних елементів.
 */
export function findCommonElements(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) return [];
  const result = [];
  for (const item of arr1) {
    if (arr2.includes(item) && !result.includes(item)) result.push(item);
  }
  return result;
}

/**
 * Завдання 2.22: Генерація HTML-списку з масиву рядків (Базовий рівень)
 * Напишіть функцію buildHtmlListFunction(items, listType = 'ul'), яка приймає масив рядків і генерує HTML: `<{listType}>\n  <li>Item 1</li>\n  <li>Item 2</li>\n</{listType}>`. Якщо масив порожній — поверніть `<{listType}></{listType}>`.
 * Вимоги:
 * - Пройдіться по масиву items циклом.
 * - Огорніть кожен елемент у `  <li>${item}</li>`.
 * - Поверніть сформований HTML рядок.
 */
export function buildHtmlListFunction(items, listType = 'ul') {
  if (!Array.isArray(items) || items.length === 0) return `<${listType}></${listType}>`;
  const lines = [];
  for (const item of items) lines.push(`  <li>${item}</li>`);
  return `<${listType}>\n${lines.join('\n')}\n</${listType}>`;
}

/**
 * Завдання 2.23: Стиснення рядка RLE через функцію з циклом (Середній рівень)
 * Напишіть функцію compressStringRLEFunction(str), яка за допомогою циклу реалізує алгоритм стиснення RLE: рахує послідовні однакові символи ('aaabbc' -> 'a3b2c1'). Якщо рядок порожній — поверніть ''.
 * Вимоги:
 * - Пройдіться циклом по символах.
 * - Підрахуйте послідовні збіги.
 * - Запишіть символ та кількість.
 */
export function compressStringRLEFunction(str) {
  if (typeof str !== 'string' || str === '') return '';
  let result = '';
  let count = 1;
  for (let i = 1; i <= str.length; i++) {
    if (i < str.length && str[i] === str[i - 1]) count++;
    else {
      result += `${str[i - 1]}${count}`;
      count = 1;
    }
  }
  return result;
}

/**
 * Завдання 2.24: Парсинг CSV-рядків у масив об'єктів (Функції + Рядки + Масиви) (Просунутий рівень)
 * Напишіть функцію parseCsvRowsFunction(csvText), яка приймає CSV-текст із заголовком ('name,role,age\nAlex,admin,25\nOlena,user,22') і повертає масив об'єктів: `[{ name: 'Alex', role: 'admin', age: '25' }, ...]`. Ігноруйте порожні рядки.
 * Вимоги:
 * - Розбийте рядок на рядки за перенесенням '\n'.
 * - Перший рядок — це заголовки полів (keys).
 * - Кожен наступний рядок перетворіть на об'єкт і додайте у масив.
 */
export function parseCsvRowsFunction(csvText) {
  if (typeof csvText !== 'string' || csvText.trim() === '') return [];
  const lines = csvText.split(/\r?\n/).filter(line => line.trim() !== '');
  if (lines.length === 0) return [];
  const headers = lines[0].split(',').map(header => header.trim());
  const result = [];
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',');
    const obj = {};
    for (let c = 0; c < headers.length; c++) obj[headers[c]] = values[c] !== undefined ? values[c].trim() : '';
    result.push(obj);
  }
  return result;
}

/**
 * Завдання 2.25: Пошук простих чисел до N (Функції + Вкладені цикли) (Середній рівень)
 * Напишіть функцію generatePrimesUpTo(limit), яка за допомогою вкладених циклів знаходить усі прості числа (числа > 1, що діляться лише на 1 і на себе) від 2 до limit включно і повертає їх у вигляді масиву.
 * Вимоги:
 * - Якщо limit < 2 — поверніть [].
 * - Для кожного числа від 2 до limit перевірте дільники.
 * - Поверніть масив знайдених простих чисел.
 */
export function generatePrimesUpTo(limit) {
  if (limit < 2) return [];
  const primes = [];
  for (let n = 2; n <= limit; n++) {
    let isPrime = true;
    for (let divisor = 2; divisor * divisor <= n; divisor++) {
      if (n % divisor === 0) { isPrime = false; break; }
    }
    if (isPrime) primes.push(n);
  }
  return primes;
}

/**
 * Завдання 2.26: Підрахунок елементів у вкладеному 2D масиві (Базовий рівень)
 * Напишіть функцію countTargetInNestedArray(nestedArr, target), яка за допомогою вкладених циклів підраховує кількість входжень значення target у 2D масиві.
 * Вимоги:
 * - Використайте зовнішній та внутрішній цикл.
 * - Підрахуйте всі входження елемента target.
 * - Поверніть загальне число.
 */
export function countTargetInNestedArray(nestedArr, target) {
  if (!Array.isArray(nestedArr)) return 0;
  let count = 0;
  for (let r = 0; r < nestedArr.length; r++) {
    if (!Array.isArray(nestedArr[r])) continue;
    for (let c = 0; c < nestedArr[r].length; c++) if (nestedArr[r][c] === target) count++;
  }
  return count;
}

/**
 * Завдання 2.27: Сортування слів за довжиною (Функції + Рядки + Масиви) (Базовий рівень)
 * Напишіть функцію sortWordsByLengthFunction(words), яка приймає масив слів і повертає новий масив, відсортований за зростанням довжини слова (від найкоротших до найдовших). При однаковій довжині зберігається вихідний порядок.
 * Вимоги:
 * - Зробіть копію масиву [...words].
 * - Відсортуйте за критерієм a.length - b.length.
 * - Поверніть відсортований масив.
 */
export function sortWordsByLengthFunction(words) {
  if (!Array.isArray(words)) return [];
  return [...words].sort((a, b) => String(a).length - String(b).length);
}

/**
 * Завдання 2.28: Розрахунок вартості кошика покупок через функцію (Середній рівень)
 * Напишіть функцію calculateCartTotalFunction(items, taxRate = 0.2), яка приймає масив товарів `[{ name: 'book', price: 100, qty: 2 }]` та ставку податку taxRate. Обчислює загальну суму товарів (price * qty), додає податок і повертає число, округлене до 2 знаків.
 * Вимоги:
 * - Пройдіться циклом і обчисліть проміжну суму subtotal.
 * - Додайте податок: subtotal + (subtotal * taxRate).
 * - Поверніть число, округлене до 2 десяткових знаків.
 */
export function calculateCartTotalFunction(items, taxRate = 0.2) {
  if (!Array.isArray(items)) return 0;
  let subtotal = 0;
  for (const item of items) {
    if (item && typeof item.price === 'number' && typeof item.qty === 'number') subtotal += item.price * item.qty;
  }
  return Number((subtotal * (1 + taxRate)).toFixed(2));
}

/**
 * Завдання 2.29: Власний алгоритм indexOf через цикл у функції (Базовий рівень)
 * Напишіть функцію findIndexOfElementFunction(arr, target), яка шукає елемент target у масиві arr за допомогою циклу for і повертає перший індекс входження або -1, якщо елемент відсутній.
 * Вимоги:
 * - Не викликайте arr.indexOf().
 * - Пройдіться циклом від 0 до arr.length - 1.
 * - Поверніть індекс збігу або -1.
 */
export function findIndexOfElementFunction(arr, target) {
  if (!Array.isArray(arr)) return -1;
  for (let i = 0; i < arr.length; i++) if (arr[i] === target) return i;
  return -1;
}

/**
 * Завдання 2.30: Очищення та склеювання масиву слів у рядок (Базовий рівень)
 * Напишіть функцію cleanAndJoinWordsFunction(words, separator = ' - '), яка приймає масив слів, видаляє порожні значення і пробіли на краях кожного слова за допомогою циклу, і зшиває їх через separator.
 * Вимоги:
 * - Очистіть кожне слово від пробілів trim().
 * - Відкиньте порожні елементи.
 * - Об'єднайте через separator.
 */
export function cleanAndJoinWordsFunction(words, separator = ' - ') {
  if (!Array.isArray(words)) return '';
  const cleaned = [];
  for (const word of words) {
    if (typeof word === 'string') {
      const value = word.trim();
      if (value !== '') cleaned.push(value);
    }
  }
  return cleaned.join(separator);
}

/**
 * Завдання 2.31: Замикання: Генератор унікальних ID з префіксом (Базовий рівень)
 * Напишіть функцію createIdGenerator(prefix = 'item'), яка повертає функцію без аргументів. Кожен виклик цієї внутрішньої функції повертає новий унікальний рядок формату '{prefix}_1', '{prefix}_2', '{prefix}_3' тощо.
 * Вимоги:
 * - Збережіть лічильник count у замиканні.
 * - Поверніть функцію, що інкрементує count і повертає шаблонний рядок.
 */
export function createIdGenerator(prefix = 'item') {
  let count = 0;
  return () => `${prefix}_${++count}`;
}

/**
 * Завдання 2.32: Замикання: Обчислення середнього арифметичного на льоту (Moving Average) (Середній рівень)
 * Напишіть функцію createRunningAverage(), яка повертає функцію (num). Щоразу при передачі нового числа вона повертає поточне середнє арифметичне усіх чисел, переданих з моменту створення.
 * Вимоги:
 * - Збережіть sum та totalCount у замиканні.
 * - При виклику додавайте num до sum, інкрементуйте totalCount.
 * - Поверніть sum / totalCount.
 */
export function createRunningAverage() {
  let sum = 0;
  let totalCount = 0;
  return num => {
    sum += num;
    totalCount++;
    return sum / totalCount;
  };
}

/**
 * Завдання 2.33: Синтез: 2D Матриці та цикли. Транспонування матриці (рядки у стовпці) (Середній рівень)
 * Напишіть функцію transposeMatrix(matrix), яка приймає двовимірний масив M x N і повертає нову матрицю N x M, де рядки замінені відповідними стовпцями.
 * Вимоги:
 * - Перевірте валідність матриці.
 * - Створіть нову матрицю розмірності matrix[0].length на matrix.length.
 * - Заповніть result[c][r] = matrix[r][c] за допомогою вкладених циклів.
 */
export function transposeMatrix(matrix) {
  if (!Array.isArray(matrix) || matrix.length === 0 || !Array.isArray(matrix[0])) return [];
  const result = [];
  for (let c = 0; c < matrix[0].length; c++) {
    result[c] = [];
    for (let r = 0; r < matrix.length; r++) result[c][r] = matrix[r][c];
  }
  return result;
}

/**
 * Завдання 2.34: Очищення чутливих ключів в об'єкті (Sanitize Keys) (Середній рівень)
 * Напишіть функцію sanitizeObjectKeys(obj, blacklist = ['password', 'token', 'secret']), яка повертає копію об'єкта, з якої видалено всі ключі, зазначені у масиві blacklist.
 * Вимоги:
 * - Створіть копію об'єкта.
 * - Видаліть ключі, що є у blacklist (без урахування регістру або за точним співпадінням).
 * - Поверніть очищений об'єкт.
 */
export function sanitizeObjectKeys(obj, blacklist = ['password', 'token', 'secret']) {
  const copy = obj && typeof obj === 'object' ? { ...obj } : {};
  const blocked = Array.isArray(blacklist) ? blacklist.map(key => String(key).toLowerCase()) : [];
  for (const key of Object.keys(copy)) {
    if (blocked.includes(key.toLowerCase())) delete copy[key];
  }
  return copy;
}

/**
 * Завдання 2.35: Замикання: Менеджер історії дій (Undo / Redo) (Просунутий рівень)
 * Напишіть функцію createHistoryManager(initialState), яка керує станом через замикання: getState(), set(newState), undo(), redo().
 * Вимоги:
 * - Збережіть стек past, поточний present та стек future.
 * - set(newVal): зберігає present у past, встановлює present, очищає future.
 * - undo(): повертає попередній стан, переміщуючи present у future.
 * - redo(): повертає скасований стан.
 */
export function createHistoryManager(initialState) {
  const past = [];
  let present = initialState;
  const future = [];
  return {
    getState: () => present,
    set: newVal => {
      past.push(present);
      present = newVal;
      future.length = 0;
    },
    undo: () => {
      if (past.length === 0) return present;
      future.push(present);
      present = past.pop();
      return present;
    },
    redo: () => {
      if (future.length === 0) return present;
      past.push(present);
      present = future.pop();
      return present;
    }
  };
}

/**
 * Завдання 2.36: Синтез: 2D Матриці та цикли. Спіральний обхід матриці (Просунутий рівень)
 * Напишіть функцію flattenMatrixBySpiral(matrix), яка обходить прямокутну матрицю по спіралі (за годинниковою стрілкою) та повертає одновимірний масив елементів.
 * Вимоги:
 * - Відслідковуйте межі: top, bottom, left, right.
 * - Рухайтеся вправо -> вниз -> вліво -> вгору, зсуваючи межі у циклі.
 * - Поверніть масив елементів.
 */
export function flattenMatrixBySpiral(matrix) {
  if (!Array.isArray(matrix) || matrix.length === 0) return [];
  const result = [];
  let top = 0, bottom = matrix.length - 1, left = 0, right = (matrix[0]?.length || 0) - 1;
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) result.push(matrix[top][c]);
    top++;
    for (let r = top; r <= bottom; r++) result.push(matrix[r][right]);
    right--;
    if (top <= bottom) {
      for (let c = right; c >= left; c--) result.push(matrix[bottom][c]);
      bottom--;
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r--) result.push(matrix[r][left]);
      left++;
    }
  }
  return result;
}

/**
 * Завдання 2.37: Замикання: Власний Event Emitter (Підписник та сповіщення) (Просунутий рівень)
 * Напишіть функцію createEventListenerHub(), яка повертає об'єкт з методами: on(event, callback), emit(event, data), off(event, callback).
 * Вимоги:
 * - Збережіть мапу подій events Map у замиканні.
 * - on додає обробник, off видаляє конкретний обробник.
 * - emit викликає всі підписані функції для даної події з аргументом data.
 */
export function createEventListenerHub() {
  const events = new Map();
  return {
    on: (event, callback) => {
      if (!events.has(event)) events.set(event, []);
      events.get(event).push(callback);
    },
    emit: (event, data) => {
      if (!events.has(event)) return;
      for (const callback of [...events.get(event)]) callback(data);
    },
    off: (event, callback) => {
      if (!events.has(event)) return;
      const callbacks = events.get(event);
      const index = callbacks.indexOf(callback);
      if (index !== -1) callbacks.splice(index, 1);
    }
  };
}

/**
 * Завдання 2.38: Синтез: 2D Матриці та цикли. Частотний аналіз матриці (Базовий рівень)
 * Напишіть функцію countOccurrencesInMatrix(matrix, target), яка підраховує, скільки разів значення target зустрічається в усій двовимірній матриці.
 * Вимоги:
 * - Використайте вкладені цикли.
 * - Перевірте кожну комірку matrix[r][c] === target.
 * - Поверніть кількість входжень.
 */
export function countOccurrencesInMatrix(matrix, target) {
  if (!Array.isArray(matrix)) return 0;
  let count = 0;
  for (let r = 0; r < matrix.length; r++) {
    if (!Array.isArray(matrix[r])) continue;
    for (let c = 0; c < matrix[r].length; c++) if (matrix[r][c] === target) count++;
  }
  return count;
}

/**
 * Завдання 2.39: Замикання: Система голосування з фіксацією результатів (Базовий рівень)
 * Напишіть функцію createVotingSystem(), яка керує голосуванням: vote(candidate), getResults(), getWinner().
 * Вимоги:
 * - Збережіть голоси в об'єкті votes у замиканні.
 * - vote інкрементує лічильник кандидата.
 * - getWinner повертає ім'я кандидата з найбільшою кількістю голосів.
 */
export function createVotingSystem() {
  const votes = {};
  return {
    vote: candidate => { votes[candidate] = (votes[candidate] || 0) + 1; },
    getResults: () => ({ ...votes }),
    getWinner: () => {
      let winner = null;
      let highest = -1;
      for (const candidate of Object.keys(votes)) {
        if (votes[candidate] > highest) {
          highest = votes[candidate];
          winner = candidate;
        }
      }
      return winner;
    }
  };
}

/**
 * Завдання 2.40: Замикання: Пакетний накопичувач елементів (Batch Flusher) (Середній рівень)
 * Напишіть функцію createBatchAggregator(batchSize = 3, onFlush), яка приймає елементи add(item). Щойно назбиралося batchSize елементів, вона викликає onFlush(batch) і скидає накопичувач.
 * Вимоги:
 * - Збережіть масив buffer у замиканні.
 * - Коли buffer.length === batchSize, викличте onFlush([...buffer]) та очистіть buffer.
 * - Додайте метод flush() для примусового скидання залишку.
 */
export function createBatchAggregator(batchSize = 3, onFlush) {
  const buffer = [];
  const flush = () => {
    if (buffer.length === 0) return;
    const batch = [...buffer];
    buffer.length = 0;
    if (typeof onFlush === 'function') onFlush(batch);
  };
  return {
    add: item => {
      buffer.push(item);
      if (buffer.length >= batchSize) flush();
    },
    flush
  };
}


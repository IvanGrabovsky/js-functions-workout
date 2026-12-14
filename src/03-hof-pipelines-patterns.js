/**
 * Частина 3: Функції вищого порядку, пайплайни та бойові алгоритми
 * First-Class Citizens, поліфіли map/filter/reduce, конвеєри pipe/compose, каррінг, мемоізація, рекурсія, ASCII-таблиці, бінарний пошук та Circuit Breaker.
 */

/**
 * Завдання 3.1: Поліфіл map через функцію вищого порядку (Функції + Масиви) (Базовий рівень)
 * Напишіть функцію customMap(arr, callback), яка емулює роботу Array.prototype.map без використання вбудованого .map(). Вона приймає масив та колбек callback(element, index, arr) і повертає новий масив трансформованих елементів.
 * Вимоги:
 * - Не використовуйте вбудований arr.map().
 * - Викличте callback для кожного елемента через цикл.
 * - Поверніть новий масив.
 */
export function customMap(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i], i, arr));
  }
  return result;
}

/**
 * Завдання 3.2: Поліфіл filter через функцію вищого порядку (Базовий рівень)
 * Напишіть функцію customFilter(arr, predicate), яка емулює Array.prototype.filter без виклику вбудованого .filter(). Вона повертає новий масив лише з тими елементами, для яких predicate повернув true.
 * Вимоги:
 * - Не використовуйте вбудований arr.filter().
 * - Зберіть елементи, для яких predicate повертає true.
 * - Поверніть новий масив.
 */
export function customFilter(arr, predicate) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (predicate(arr[i], i, arr)) result.push(arr[i]);
  }
  return result;
}

/**
 * Завдання 3.3: Поліфіл reduce через функцію вищого порядку (Середній рівень)
 * Напишіть функцію customReduce(arr, callback, initialValue), яка емулює роботу Array.prototype.reduce. Якщо initialValue не передано — першим акумулятором стає arr[0], а ітерація починається з індексу 1.
 * Вимоги:
 * - Не використовуйте вбудований arr.reduce().
 * - Обробіть початкове значення.
 * - Поверніть результат акумуляції.
 */
export function customReduce(arr, callback, initialValue) {
  if (arguments.length >= 3) {
    let accumulator = initialValue;
    for (let i = 0; i < arr.length; i++) {
      accumulator = callback(accumulator, arr[i], i, arr);
    }
    return accumulator;
  }
  if (arr.length === 0) return undefined;
  let accumulator = arr[0];
  for (let i = 1; i < arr.length; i++) {
    accumulator = callback(accumulator, arr[i], i, arr);
  }
  return accumulator;
}

/**
 * Завдання 3.4: Функціональний конвеєр: pipe(fn1, fn2, ...)(val) (Середній рівень)
 * Напишіть функцію pipe(...functions), яка реалізує конвеєр зліва направо: результат кожної функції передається наступній: pipe(f, g, h)(x) === h(g(f(x))). Якщо functions порожній — поверніть (x) => x.
 * Вимоги:
 * - Поверніть функцію (initialValue) => result.
 * - Послідовно застосуйте кожну функцію через reduce зліва направо.
 */
export function pipe(...functions) {
  return initialValue => functions.reduce((value, fn) => fn(value), initialValue);
}

/**
 * Завдання 3.5: Математична композиція: compose(f, g, h)(x) (Середній рівень)
 * Напишіть функцію compose(...functions), яка реалізує класичну композицію справа наліво: compose(f, g, h)(x) === f(g(h(x))).
 * Вимоги:
 * - Застосуйте функції у зворотному порядку через reduceRight.
 * - Поверніть результат.
 */
export function compose(...functions) {
  return initialValue => functions.reduceRight((value, fn) => fn(value), initialValue);
}

/**
 * Завдання 3.6: Каррінг для бінарної функції (Curry Binary) (Базовий рівень)
 * Напишіть функцію curryTwo(fn), яка перетворює функцію двох аргументів fn(a, b) на карровану форму fn(a)(b).
 * Вимоги:
 * - Поверніть функцію a => b => fn(a, b).
 */
export function curryTwo(fn) {
  return a => b => fn(a, b);
}

/**
 * Завдання 3.7: Мемоізація функції одного аргументу (Кешування) (Середній рівень)
 * Напишіть функцію memoizeUnary(fn), яка кешує результати обчислень для кожного унікального аргументу у замиканні за допомогою Map.
 * Вимоги:
 * - Якщо результат є в кеші — поверніть його.
 * - Якщо немає — обчисліть, збережіть у кеш і поверніть.
 */
export function memoizeUnary(fn) {
  const cache = new Map();
  return arg => {
    if (cache.has(arg)) return cache.get(arg);
    const result = fn(arg);
    cache.set(arg, result);
    return result;
  };
}

/**
 * Завдання 3.8: Обчислення факторіалу рекурсивно (Базовий рівень)
 * Напишіть функцію factorialRecursive(n), яка рекурсивно обчислює факторіал числа n. Базовий випадок: якщо n <= 1, повернути 1. Для n < 0 поверніть null.
 * Вимоги:
 * - Якщо n < 0 поверніть null.
 * - Базовий випадок: n <= 1 -> 1.
 * - Рекурсивний виклик: n * factorial(n - 1).
 */
export function factorialRecursive(n) {
  if (n < 0) return null;
  if (n <= 1) return 1;
  return n * factorialRecursive(n - 1);
}

/**
 * Завдання 3.9: Числа Фібоначчі рекурсивно (Середній рівень)
 * Напишіть функцію fibonacciRecursive(n), яка повертає n-те число Фібоначчі (F(0) = 0, F(1) = 1, F(2) = 1, F(3) = 2, F(4) = 3, F(5) = 5, F(6) = 8). Для n < 0 поверніть 0.
 * Вимоги:
 * - Для n <= 0 поверніть 0, для n === 1 поверніть 1.
 * - Розрахуйте значення циклом або рекурсією.
 */
export function fibonacciRecursive(n) {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  let previous = 0;
  let current = 1;
  for (let i = 2; i <= n; i++) {
    [previous, current] = [current, previous + current];
  }
  return current;
}

/**
 * Завдання 3.10: Рекурсивне вирівнювання глибоких масивів (Середній рівень)
 * Напишіть функцію deepFlattenRecursive(arr), яка рекурсивно розгортає вкладений масив будь-якої глибини в одновимірний масив.
 * Вимоги:
 * - Не використовуйте .flat().
 * - Рекурсивно розгортайте елементи, якщо вони є масивами.
 */
export function deepFlattenRecursive(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) result.push(...deepFlattenRecursive(item));
    else result.push(item);
  }
  return result;
}

/**
 * Завдання 3.11: Рекурсивний підрахунок суми дерева об'єктів (Середній рівень)
 * Напишіть функцію sumNestedTree(node), яка приймає вузол дерева `{ value: 10, children: [...] }` і рекурсивно обчислює суму значень value кореня та всіх його нащадків.
 * Вимоги:
 * - Якщо node невалідна — поверніть 0.
 * - Додайте value та суми всіх дітей у node.children.
 */
export function sumNestedTree(node) {
  if (!node || typeof node !== 'object') return 0;
  let sum = typeof node.value === 'number' ? node.value : 0;
  if (Array.isArray(node.children)) {
    for (const child of node.children) sum += sumNestedTree(child);
  }
  return sum;
}

/**
 * Завдання 3.12: Рекурсивний пошук ключа у глибокому об'єкті (Просунутий рівень)
 * Напишіть функцію findInObjectRecursive(obj, targetKey), яка рекурсивно шукає ключ targetKey у глибоко вкладеному об'єкті і повертає його значення.
 * Вимоги:
 * - Перевірте пряму наявність targetKey in obj.
 * - Якщо ні — рекурсивно обійдіть усі вкладені об'єкти.
 */
export function findInObjectRecursive(obj, targetKey) {
  if (obj === null || typeof obj !== 'object') return undefined;
  if (Object.prototype.hasOwnProperty.call(obj, targetKey)) return obj[targetKey];
  for (const value of Object.values(obj)) {
    if (value !== null && typeof value === 'object') {
      const found = findInObjectRecursive(value, targetKey);
      if (found !== undefined) return found;
    }
  }
  return undefined;
}

/**
 * Завдання 3.13: Групування елементів за ключем селектора (Функції + Масиви) (Середній рівень)
 * Напишіть функцію groupByKey(arr, keySelector), яка групує елементи масиву в об'єкт списків `{ groupKey: [items...] }`, де ключ визначається функцією keySelector(item).
 * Вимоги:
 * - Пройдіться циклом по елементах.
 * - Отримайте ключ групи через keySelector(item).
 * - Згрупуйте елементи у відповідні масиви.
 */
export function groupByKey(arr, keySelector) {
  const result = {};
  for (const item of arr) {
    const key = String(keySelector(item));
    if (!Object.prototype.hasOwnProperty.call(result, key)) result[key] = [];
    result[key].push(item);
  }
  return result;
}

/**
 * Завдання 3.14: Розбиття масиву за предикатом: [pass, fail] (Базовий рівень)
 * Напишіть функцію partitionArray(arr, predicate), яка розділяє масив на два масиви: [passArray, failArray].
 * Вимоги:
 * - pass містить елементи, для яких predicate === true.
 * - fail містить решту елементів.
 * - Поверніть [pass, fail].
 */
export function partitionArray(arr, predicate) {
  const pass = [], fail = [];
  for (const item of arr) (predicate(item) ? pass : fail).push(item);
  return [pass, fail];
}

/**
 * Завдання 3.15: Універсальний авто-каррінг за арністю функції (Просунутий рівень)
 * Напишіть функцію curryDynamic(fn), яка перетворює функцію будь-якої арності на автокарровану (якщо аргументів достатньо — викликає fn, інакше повертає функцію очікування).
 * Вимоги:
 * - Порівняйте зібрані аргументи з fn.length.
 * - Поверніть результат або функцію накопичення.
 */
export function curryDynamic(fn) {
  const accumulated = [];
  const next = (...args) => {
    accumulated.push(...args);
    return accumulated.length >= fn.length ? fn(...accumulated) : next;
  };
  return next;
}

/**
 * Завдання 3.16: Трансформація значень об'єкта через колбек (Базовий рівень)
 * Напишіть функцію mapObjectValues(obj, fn), яка приймає об'єкт obj і функцію fn(value, key) та повертає новий об'єкт із трансформованими значеннями.
 * Вимоги:
 * - Пройдіться по записах Object.entries(obj).
 * - Запишіть res[k] = fn(v, k).
 * - Поверніть новий об'єкт.
 */
export function mapObjectValues(obj, fn) {
  const result = {};
  for (const [key, value] of Object.entries(obj)) result[key] = fn(value, key);
  return result;
}

/**
 * Завдання 3.17: Фільтрація полів об'єкта за предикатом (Базовий рівень)
 * Напишіть функцію filterObjectEntries(obj, predicate), яка повертає новий об'єкт, що містить тільки ті пари [key, value], для яких predicate(value, key) повернув true.
 * Вимоги:
 * - Залиште лише пари, де predicate(v, k) === true.
 * - Поверніть новий об'єкт.
 */
export function filterObjectEntries(obj, predicate) {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    if (predicate(value, key)) result[key] = value;
  }
  return result;
}

/**
 * Завдання 3.18: Часткове застосування аргументів (Partial Application) (Середній рівень)
 * Напишіть функцію partialApply(fn, ...fixedArgs), яка повертає нову функцію (...remainingArgs) => fn(...fixedArgs, ...remainingArgs).
 * Вимоги:
 * - Зафіксуйте fixedArgs.
 * - Поверніть функцію з рештою аргументів.
 */
export function partialApply(fn, ...fixedArgs) {
  return (...remainingArgs) => fn(...fixedArgs, ...remainingArgs);
}

/**
 * Завдання 3.19: Групування анаграм (Функції + Рядки + Масиви + Цикли) (Просунутий рівень)
 * Напишіть функцію groupAnagramsFunction(words), яка приймає масив слів і групує анаграми в окремі підмасиви: `[['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]`.
 * Вимоги:
 * - Для кожного слова відсортуйте літери [...word].sort().join('').
 * - Використайте відсортований рядок як ключ у Map.
 * - Поверніть масив згрупованих масивів анаграм.
 */
export function groupAnagramsFunction(words) {
  const groups = new Map();
  for (const word of words) {
    const key = [...word].sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
}

/**
 * Завдання 3.20: Функціональне зшивання масивів: zipWith(fn, arr1, arr2) (Середній рівень)
 * Напишіть функцію zipWith(fn, arr1, arr2), яка попарно об'єднує елементи двох масивів за допомогою функції fn(arr1[i], arr2[i]).
 * Вимоги:
 * - Пройдіться циклом до довжини коротшого масиву.
 * - Поверніть масив результатів fn(arr1[i], arr2[i]).
 */
export function zipWith(fn, arr1, arr2) {
  const result = [];
  const length = Math.min(arr1.length, arr2.length);
  for (let i = 0; i < length; i++) result.push(fn(arr1[i], arr2[i]));
  return result;
}

/**
 * Завдання 3.21: Очищення та алфавітне сортування слів у реченні (Середній рівень)
 * Напишіть функцію cleanAndSortWordsFunction(text), яка приймає рядок тексту, видаляє знаки пунктуації, розбиває на слова, приводить до нижнього регістру, видаляє дублікати циклом та повертає масив слів, відсортованих за алфавітом.
 * Вимоги:
 * - Видаліть знаки пунктуації та розбийте за /\s+/.
 * - Залиште тільки унікальні слова в нижньому регістрі.
 * - Відсортуйте за алфавітом .sort() і поверніть результат.
 */
export function cleanAndSortWordsFunction(text) {
  const words = text.replace(/[^\p{L}\p{N}\s]/gu, ' ').trim().toLowerCase()
    .split(/\s+/).filter(Boolean);
  const unique = [];
  for (const word of words) if (!unique.includes(word)) unique.push(word);
  return unique.sort();
}

/**
 * Завдання 3.22: Побудова ASCII-таблиці з масиву рядків (Функція + Рядки + Цикли) (Просунутий рівень)
 * Напишіть функцію formatAsciiTableFunction(headers, rows), яка приймає масив назв колонок headers та 2D-масив rows і повертає відформатований рядок таблиці формату: `| ID | Name |\n|----|------|\n| 1  | Alex |`.
 * Вимоги:
 * - Обчисліть максимальну ширину кожної колонки.
 * - Доповніть кожне значення пробілами справа через padEnd.
 * - Сформуйте рядок заголовків, роздільник з дефісів та рядки даних.
 */
export function formatAsciiTableFunction(headers, rows) {
  const widths = headers.map((header, i) =>
    Math.max(String(header).length, ...rows.map(row => String(row[i] ?? '').length)));
  const formatRow = row => '| ' + row.map((value, i) => String(value).padEnd(widths[i])).join(' | ') + ' |';
  const headerLine = formatRow(headers);
  const separator = '|' + widths.map(width => '-'.repeat(width + 2)).join('|') + '|';
  const dataLines = rows.map(row => formatRow(row));
  return [headerLine, separator, ...dataLines].join('\n');
}

/**
 * Завдання 3.23: Бінарний пошук у відсортованому масиві (Binary Search) (Середній рівень)
 * Напишіть функцію binarySearchFunction(sortedArr, target), яка реалізує алгоритм бінарного пошуку за допомогою циклу while. Повертає індекс знайденого target або -1, якщо елемент відсутній.
 * Вимоги:
 * - Використайте покажчики low = 0 та high = sortedArr.length - 1.
 * - У циклі while (low <= high) обчислюйте mid.
 * - Поверніть індекс або -1.
 */
export function binarySearchFunction(sortedArr, target) {
  let low = 0, high = sortedArr.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (sortedArr[mid] === target) return mid;
    if (sortedArr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

/**
 * Завдання 3.24: Пакетне перетворення колекції за ланцюжком правил (Середній рівень)
 * Напишіть функцію createBatchTransformer(...transformFns), яка повертає функцію transformAll(items). Для кожного елемента послідовно викликаються всі transformFns.
 * Вимоги:
 * - Об'єднайте transformFns у пайплайн для кожного елемента.
 * - Поверніть масив трансформованих елементів.
 */
export function createBatchTransformer(...transformFns) {
  return items => items.map(item => transformFns.reduce((value, fn) => fn(value), item));
}

/**
 * Завдання 3.25: Пайплайн проміжних обробників (Middleware Pattern) (Просунутий рівень)
 * Напишіть функцію createMiddlewarePipeline(), яка реалізує патерн Middleware: метод use(fn) додає обробник fn(context, next). Метод run(context) послідовно запускає обробники.
 * Вимоги:
 * - Збережіть чергу мідлварів у замиканні.
 * - Реалізуйте виклик наступного обробника через next().
 * - Поверніть фінальний об'єкт контексту.
 */
export function createMiddlewarePipeline() {
  const middleware = [];
  return {
    use(fn) { middleware.push(fn); return this; },
    run(context) {
      let index = 0;
      const next = () => {
        if (index >= middleware.length) return;
        const fn = middleware[index++];
        fn(context, next);
      };
      next();
      return context;
    }
  };
}

/**
 * Завдання 3.26: Профілювання часу виконання функції (Середній рівень)
 * Напишіть функцію measureExecutionTime(fn, ...args), яка викликає fn(...args) та повертає об'єкт `{ result: any, durationMs: number }`.
 * Вимоги:
 * - Зафіксуйте час початку.
 * - Викличте fn(...args).
 * - Поверніть об'єкт { result, durationMs: >= 0 }.
 */
export function measureExecutionTime(fn, ...args) {
  const start = Date.now();
  const result = fn(...args);
  return { result, durationMs: Math.max(0, Date.now() - start) };
}

/**
 * Завдання 3.27: Реактивна змінна з відслідковуванням змін (Середній рівень)
 * Напишіть функцію createObservableValue(initialValue), яка створює реактивну змінну: get(), set(newValue), watch(callback). При зміні викликаються всі callback(newValue, oldValue).
 * Вимоги:
 * - Збережіть значення та масив слухачів.
 * - Сповіщайте слухачів лише коли newValue !== oldValue.
 */
export function createObservableValue(initialValue) {
  let value = initialValue;
  const listeners = [];
  return {
    get() { return value; },
    set(newValue) {
      if (newValue !== value) {
        const oldValue = value;
        value = newValue;
        listeners.forEach(callback => callback(value, oldValue));
      }
    },
    watch(callback) { listeners.push(callback); }
  };
}

/**
 * Завдання 3.28: Патерн Fallback (Безпечне резервне значення при винятку) (Базовий рівень)
 * Напишіть функцію createSafeFallback(fn, fallbackValue), яка повертає функцію, що перехоплює будь-які помилки у fn(...args) і замість падіння повертає fallbackValue.
 * Вимоги:
 * - Огорніть виклик у try/catch.
 * - Поверніть результат або fallbackValue.
 */
export function createSafeFallback(fn, fallbackValue) {
  return (...args) => {
    try { return fn(...args); } catch (_) { return fallbackValue; }
  };
}

/**
 * Завдання 3.29: Ледаче обчислення (Lazy Evaluation) (Середній рівень)
 * Напишіть функцію createLazyEvaluator(computeFn), яка відкладає виконання computeFn до першого виклику .value(), кешує результат, а метод .isEvaluated() показує статус.
 * Вимоги:
 * - Обчисліть значення лише під час першого виклику .value().
 * - Кешуйте результат для наступних викликів.
 */
export function createLazyEvaluator(computeFn) {
  let evaluated = false, cached;
  return {
    value() {
      if (!evaluated) { cached = computeFn(); evaluated = true; }
      return cached;
    },
    isEvaluated() { return evaluated; }
  };
}

/**
 * Завдання 3.30: Уникнення переповнення стека: Трамплін (Trampoline Pattern) (Просунутий рівень)
 * Напишіть функцію trampoline(fn), яка виконує рекурсивну функцію через цикл while (typeof result === 'function'), запобігаючи переповненню стека викликів.
 * Вимоги:
 * - Виконайте початковий виклик fn(...args).
 * - Поки результат є функцією: результат = результат().
 * - Поверніть кінцеве значення.
 */
export function trampoline(fn) {
  return (...args) => {
    let result = fn(...args);
    while (typeof result === 'function') result = result();
    return result;
  };
}

/**
 * Завдання 3.31: Патерн Circuit Breaker (Автоматичний запобіжник збоїв) (Просунутий рівень)
 * Напишіть функцію createCircuitBreaker(fn, failureThreshold = 3), яка після failureThreshold послідовних збоїв переходить у стан OPEN і повертає 'Circuit Open: Service Unavailable'.
 * Вимоги:
 * - Збережіть лічильник послідовних збоїв.
 * - Якщо ліміт перевищено — повертайте статус блокування.
 */
export function createCircuitBreaker(fn, failureThreshold = 3) {
  let failures = 0;
  return (...args) => {
    if (failures >= failureThreshold) return 'Circuit Open: Service Unavailable';
    try {
      const result = fn(...args);
      failures = 0;
      return result;
    } catch (_) {
      failures++;
      return 'Execution Failed';
    }
  };
}

/**
 * Завдання 3.32: Модульна система плагінів (Micro-kernel architecture) (Просунутий рівень)
 * Напишіть функцію createPluginManager(), яка керує плагінами та хуками: registerPlugin(pluginObj), addHook(hookName, fn), triggerHook(hookName, payload).
 * Вимоги:
 * - registerPlugin викликає plugin.install(manager).
 * - triggerHook послідовно пропускає payload крізь зареєстровані хуки.
 */
export function createPluginManager() {
  const hooks = new Map();
  const manager = {
    registerPlugin(pluginObj) {
      if (pluginObj && typeof pluginObj.install === 'function') pluginObj.install(manager);
    },
    addHook(hookName, fn) {
      if (!hooks.has(hookName)) hooks.set(hookName, []);
      hooks.get(hookName).push(fn);
    },
    triggerHook(hookName, payload) {
      const hookFns = hooks.get(hookName) || [];
      return hookFns.reduce((value, fn) => fn(value), payload);
    }
  };
  return manager;
}

/**
 * Завдання 3.33: HOF: Декоратор Debounce (Відкладення виконання) (Просунутий рівень)
 * Напишіть функцію createDebounce(fn, delayMs = 300), яка повертає функцію, що відкладає виконання fn доти, доки не мине delayMs мілісекунд з моменту останнього виклику.
 * Вимоги:
 * - Збережіть timerId у замиканні.
 * - При кожному виклику очищайте попередній clearTimeout(timerId).
 * - Встановлюйте новий setTimeout.
 */
export function createDebounce(fn, delayMs = 300) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delayMs);
  };
}

/**
 * Завдання 3.34: HOF: Декоратор Throttle (Обмеження частоти викликів) (Просунутий рівень)
 * Напишіть функцію createThrottle(fn, intervalMs = 200), яка гарантує, що fn викликається не частіше ніж один раз на intervalMs мілісекунд.
 * Вимоги:
 * - Збережіть lastCallTime у замиканні.
 * - Якщо Date.now() - lastCallTime >= intervalMs — виконуйте fn і оновлюйте час.
 */
export function createThrottle(fn, intervalMs = 200) {
  let lastCallTime = -Infinity;
  return (...args) => {
    const now = Date.now();
    if (now - lastCallTime >= intervalMs) {
      lastCallTime = now;
      return fn(...args);
    }
    return null;
  };
}

/**
 * Завдання 3.35: Рекурсія: Глибоке клонування об'єкта (Deep Clone) (Просунутий рівень)
 * Напишіть рекурсивну функцію deepCloneObject(obj), яка створює повну глибоку копію довільного вкладеного об'єкта чи масиву, копіюючи всі рівні без посилань на оригінал.
 * Вимоги:
 * - Якщо obj не є об'єктом або null — повертайте його без змін (базовий випадок).
 * - Обробіть масиви через obj.map(deepCloneObject).
 * - Обробіть об'єкти через рекурсивний прохід по ключах.
 */
export function deepCloneObject(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(item => deepCloneObject(item));
  const clone = {};
  for (const [key, value] of Object.entries(obj)) clone[key] = deepCloneObject(value);
  return clone;
}

/**
 * Завдання 3.36: Рекурсія: Пошук файлу у файловій системі (Tree Search) (Просунутий рівень)
 * Напишіть функцію findFileInTree(treeNode, filename), яка шукає файл у структурі папок { name: 'src', type: 'dir', children: [...] }. Повертає повний шлях 'src/components/Button.js' або null.
 * Вимоги:
 * - Якщо поточний вузол є файлом і назва збігається — поверніть node.name.
 * - Якщо це папка — рекурсивно обійдіть children.
 * - Формуйте шлях через '/'. Якщо не знайдено — return null.
 */
export function findFileInTree(treeNode, filename) {
  if (!treeNode) return null;
  if (treeNode.type === 'file') {
    return treeNode.name === filename ? treeNode.name : null;
  }
  if (treeNode.type === 'dir') {
    for (const child of treeNode.children || []) {
      const found = findFileInTree(child, filename);
      if (found) return treeNode.name + '/' + found;
    }
  }
  return null;
}

/**
 * Завдання 3.37: HOF: Попарне об'єднання масивів за функцією (zipWith) (Середній рівень)
 * Напишіть функцію zipArraysWith(arr1, arr2, combineFn), яка попарно бере елементи arr1[i] та arr2[i], пропускає їх крізь combineFn(a, b) і повертає новий масив. Довжина дорівнює найкоротшому з двох масивів.
 * Вимоги:
 * - Визначте довжину minLen = Math.min(arr1.length, arr2.length).
 * - У циклі викличте combineFn(arr1[i], arr2[i]).
 * - Поверніть результуючий масив.
 */
export function zipArraysWith(arr1, arr2, combineFn) {
  const length = Math.min(arr1.length, arr2.length);
  const result = [];
  for (let i = 0; i < length; i++) result.push(combineFn(arr1[i], arr2[i]));
  return result;
}

/**
 * Завдання 3.38: Патерни: Черга з пріоритетами (Priority Queue) (Просунутий рівень)
 * Напишіть функцію createPriorityQueue(), яка створює чергу задач: enqueue(item, priority), dequeue(), peek(), isEmpty(). dequeue повертає елемент з найвищим пріоритетом (найменше число = вищий пріоритет).
 * Вимоги:
 * - Збережіть масив items у замиканні.
 * - При enqueue вставляйте або сортуйте за priority.
 * - dequeue видаляє та повертає перший елемент.
 */
export function createPriorityQueue() {
  const items = [];
  return {
    enqueue(item, priority) { items.push({ item, priority }); items.sort((a, b) => a.priority - b.priority); },
    dequeue() { return items.shift()?.item; },
    peek() { return items.length ? items[0].item : undefined; },
    isEmpty() { return items.length === 0; }
  };
}

/**
 * Завдання 3.39: Патерни: Шина подій з підтримкою once (одноразові підписки) (Просунутий рівень)
 * Напишіть функцію createEventBus(), яка підтримує: on(event, fn), once(event, fn), emit(event, payload). Метод once повинен спрацювати лише один раз і автоматично відписатися.
 * Вимоги:
 * - Збережіть обробники в Map.
 * - once загортає функцію у внутрішній обробник, який видаляє себе після першого виклику.
 * - emit передає payload усім активним обробникам.
 */
export function createEventBus() {
  const handlers = new Map();
  return {
    on(event, fn) {
      if (!handlers.has(event)) handlers.set(event, []);
      handlers.get(event).push(fn);
    },
    once(event, fn) {
      const wrapped = payload => {
        const list = handlers.get(event);
        if (list) handlers.set(event, list.filter(handler => handler !== wrapped));
        fn(payload);
      };
      if (!handlers.has(event)) handlers.set(event, []);
      handlers.get(event).push(wrapped);
    },
    emit(event, payload) {
      for (const fn of [...(handlers.get(event) || [])]) fn(payload);
    }
  };
}

/**
 * Завдання 3.40: Рекурсія: Глибоке розгортання вкладених масивів (Flat Polyfill) (Середній рівень)
 * Напишіть функцію flattenDeepArray(arr), яка рекурсивно перетворює багатовимірний масив будь-якої глибини вкладеності [1, [2, [3, [4, [5]]]]] у плоский одновимірний масив [1, 2, 3, 4, 5].
 * Вимоги:
 * - Пройдіть по елементах через цикл або reduce.
 * - Якщо елемент Array.isArray -> рекурсивний виклик.
 * - Поверніть одновимірний масив.
 */
export function flattenDeepArray(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) result.push(...flattenDeepArray(item));
    else result.push(item);
  }
  return result;
}

/**
 * Завдання 3.41: Патерни: Послідовне виконання синхронних задач (Waterfall Runner) (Середній рівень)
 * Напишіть функцію asyncTaskWaterfall(initialVal, tasksArray), яка по черзі пропускає результат виконання попередньої задачі як аргумент для наступної tasksArray[i](prevResult).
 * Вимоги:
 * - Збережіть curr = initialVal.
 * - Пройдіться циклом по tasksArray.
 * - Поверніть кінцевий результат.
 */
export function asyncTaskWaterfall(initialVal, tasksArray) {
  let current = initialVal;
  for (const task of tasksArray) current = task(current);
  return current;
}

/**
 * Завдання 3.42: Генераторні функції / Ітератори: Лінивий генератор діапазону (Lazy Range) (Просунутий рівень)
 * Напишіть функцію createLazyRange(start, end, step = 1), яка повертає ітерований об'єкт { next() }, що генерує числа по черзі без попереднього створення всього масиву в пам'яті.
 * Вимоги:
 * - Збережіть поточне значення curr = start.
 * - Метод next() повертає { value, done }.
 * - Коли curr > end — встановлює done: true.
 */
export function createLazyRange(start, end, step = 1) {
  let curr = start;
  return {
    next() {
      const positive = step >= 0;
      if ((positive && curr > end) || (!positive && curr < end) || step === 0) {
        return { value: undefined, done: true };
      }
      const value = curr;
      curr += step;
      return { value, done: false };
    }
  };
}


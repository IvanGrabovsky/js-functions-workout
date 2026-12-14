/**
 * Частина 1: Синтаксис функцій, параметри та повернення значень
 * Що таке функція, Function Declaration vs Expression vs Arrow, параметри за замовчуванням, Rest ...args, Early Return, валідація рядків і чисел.
 */

/**
 * Завдання 1.1: Оголошення функції (Function Declaration): Привітання (Базовий рівень)
 * Напишіть функцію simpleGreeting(name), яка повертає рядок 'Привіт, {name}!' або 'Привіт, гостю!' якщо ім'я не передано чи складається лише з пробілів.
 * Вимоги:
 * - Перевірте, чи name є непорожнім рядком через trim().
 * - Поверніть шаблонний рядок 'Привіт, {name}!' або 'Привіт, гостю!'.
 */
export function simpleGreeting(name) {
  if (typeof name !== 'string' || name.trim() === '') return 'Привіт, гостю!';
  return `Привіт, ${name.trim()}!`;
}

/**
 * Завдання 1.2: Обчислення площі прямокутника з валідацією (Базовий рівень)
 * Напишіть функцію calculateRectangleArea(width, height), яка приймає ширину і висоту та повертає площу (width * height). Якщо будь-який з аргументів <= 0 або не є числом — поверніть 0.
 * Вимоги:
 * - Перевірте: typeof width === 'number' && typeof height === 'number'.
 * - Перевірте, що обидва аргументи строго більші за 0.
 * - Поверніть добуток або 0.
 */
export function calculateRectangleArea(width, height) {
  if (typeof width !== 'number' || typeof height !== 'number' || width <= 0 || height <= 0) return 0;
  return width * height;
}

/**
 * Завдання 1.3: Функціональний вираз (Function Expression) (Базовий рівень)
 * Створіть функціональний вираз, збережений у змінну addExpression, який приймає два числа a та b і повертає їхню суму (a + b). Забезпечте значення за замовчуванням 0 для обох аргументів.
 * Вимоги:
 * - Використайте синтаксис: const addExpression = function(a = 0, b = 0) { ... }.
 * - Поверніть a + b.
 */
export function addExpression(a = 0, b = 0) {
  return a + b;
}

/**
 * Завдання 1.4: Стрілкова функція (Arrow Function) з неявним поверненням (Базовий рівень)
 * Напишіть функцію multiplyArrow(x, y), яка перемножує два числа x та y за допомогою компактного синтаксису стрілкової функції (x, y) => x * y.
 * Вимоги:
 * - Використайте синтаксис стрілкової функції.
 * - Поверніть x * y.
 */
export function multiplyArrow(x, y) {
  return x * y;
}

/**
 * Завдання 1.5: Форматування рядка валюти (Функції + Рядки) (Базовий рівень)
 * Напишіть функцію formatPriceCurrency(amount, currency = 'грн'), яка приймає число і повертає рядок формату '150.00 грн' (округлення до 2 знаків після коми через .toFixed(2)). Якщо передано некоректне число — поверніть '0.00 грн'.
 * Вимоги:
 * - Перевірте, чи є amount числом.
 * - Використайте amount.toFixed(2).
 * - Сформуйте рядок `${formatted} ${currency}`.
 */
export function formatPriceCurrency(amount, currency = 'грн') {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return `0.00 ${currency}`;
  return `${amount.toFixed(2)} ${currency}`;
}

/**
 * Завдання 1.6: Раннє повернення (Early Return / Guard Clauses) (Базовий рівень)
 * Напишіть функцію getUserRoleAccess(role), яка повертає рівень доступу: 'admin' -> 'full', 'manager' -> 'limited', 'guest' -> 'read-only', для будь-яких інших значень — 'forbidden'. Використайте патерн Guard Clause.
 * Вимоги:
 * - Використайте ранній вихід (early return) для кожної ролі.
 * - Обробіть нерядкові або невідомі значення, повернувши 'forbidden'.
 */
export function getUserRoleAccess(role) {
  if (typeof role !== 'string') return 'forbidden';
  if (role === 'admin') return 'full';
  if (role === 'manager') return 'limited';
  if (role === 'guest') return 'read-only';
  return 'forbidden';
}

/**
 * Завдання 1.7: Повернення об'єкта зі стрілкової функції: ({ ... }) (Базовий рівень)
 * Напишіть функцію createConfigObject(host, port, ssl = false), яка повертає об'єкт конфігурації: { host, port, ssl, url }. Де url сформовано як `${ssl ? 'https' : 'http'}://${host}:${port}`.
 * Вимоги:
 * - Сформуйте властивості: host, port, ssl, url.
 * - Поверніть готовий об'єкт.
 */
export function createConfigObject(host, port, ssl = false) {
  const url = `${ssl ? 'https' : 'http'}://${host}:${port}`;
  return { host, port, ssl, url };
}

/**
 * Завдання 1.8: Залишок параметрів (Rest Parameters: ...numbers) (Базовий рівень)
 * Напишіть функцію sumAllArgs(...numbers), яка приймає довільну кількість числових аргументів через rest-параметр ...numbers і повертає їхню суму. Якщо аргументи не передані — поверніть 0.
 * Вимоги:
 * - Використайте rest-параметр ...numbers.
 * - Просумуйте лише валідні числа.
 * - Поверніть суму.
 */
export function sumAllArgs(...numbers) {
  let sum = 0;
  for (const number of numbers) {
    if (typeof number === 'number' && !Number.isNaN(number)) sum += number;
  }
  return sum;
}

/**
 * Завдання 1.9: Форматування ПІБ з параметрами за замовчуванням (Базовий рівень)
 * Напишіть функцію formatFullName(firstName, lastName = '', middleName = ''), яка об'єднує складові імені в один рядок. Якщо firstName порожній — поверніть 'Анонім'.
 * Вимоги:
 * - Якщо firstName порожній — поверніть 'Анонім'.
 * - Зберіть непорожні частини [firstName, middleName, lastName].
 * - Об'єднайте через один пробіл.
 */
export function formatFullName(firstName, lastName = '', middleName = '') {
  if (typeof firstName !== 'string' || firstName.trim() === '') return 'Анонім';
  const parts = [firstName.trim(), middleName.trim(), lastName.trim()].filter(part => part !== '');
  return parts.join(' ');
}

/**
 * Завдання 1.10: Обмеження числа в діапазоні (Clamp pattern) (Базовий рівень)
 * Напишіть функцію clampNumber(value, min, max), яка обмежує число value в межах [min, max].
 * Вимоги:
 * - Якщо value < min, повертається min.
 * - Якщо value > max, повертається max.
 * - Інакше повертається value.
 */
export function clampNumber(value, min, max) {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

/**
 * Завдання 1.11: Повторення рядка через цикл у функції (Функції + Рядки + Цикли) (Базовий рівень)
 * Напишіть функцію repeatStringFunction(str, count, delimiter = ''), яка за допомогою циклу for повторює рядок str рівно count разів через роздільник delimiter. Якщо count <= 0 — поверніть ''.
 * Вимоги:
 * - Використайте цикл for.
 * - З'єднайте копії рядка через delimiter.
 * - Поверніть отриманий рядок.
 */
export function repeatStringFunction(str, count, delimiter = '') {
  if (count <= 0) return '';
  const copies = [];
  for (let i = 0; i < count; i++) copies.push(str);
  return copies.join(delimiter);
}

/**
 * Завдання 1.12: Підрахунок голосних літер (Функції + Цикл + Рядки) (Базовий рівень)
 * Напишіть функцію countVowelsInString(str), яка приймає рядок і за допомогою циклу підраховує кількість голосних літер (латинських a, e, i, o, u та українських а, е, є, и, і, ї, о, у, ю, я) незалежно від регістру.
 * Вимоги:
 * - Пройдіться циклом по символах рядка.
 * - Перевірте, чи є символ голосною.
 * - Поверніть загальну кількість.
 */
export function countVowelsInString(str) {
  if (typeof str !== 'string') return 0;
  const vowels = 'aeiouаеиіоуєюяії';
  let count = 0;
  for (const char of str.toLowerCase()) if (vowels.includes(char)) count++;
  return count;
}

/**
 * Завдання 1.13: Перевірка паліндрому через функцію (Базовий рівень)
 * Напишіть функцію isPalindromeFunction(word), яка перевіряє, чи є слово паліндромом (читається однаково вперед і назад). Ігноруйте регістр.
 * Вимоги:
 * - Приведіть рядок до нижнього регістру.
 * - Порівняйте символи з початку і кінця циклом або перевернутим рядком.
 * - Поверніть true або false.
 */
export function isPalindromeFunction(word) {
  if (typeof word !== 'string') return false;
  const normalized = word.toLowerCase();
  return normalized === normalized.split('').reverse().join('');
}

/**
 * Завдання 1.14: Калькулятор вартості зі знижкою та промокодом (Середній рівень)
 * Напишіть функцію discountCalculator(price, discountPercent, promoCode = null), яка обчислює фінальну вартість. Якщо promoCode === 'SUPABASE', додається додаткова фіксована знижка 100 грн після відсотка. Ціна не може бути < 0.
 * Вимоги:
 * - Обчисліть ціну зі знижкою.
 * - Якщо promoCode === 'SUPABASE', відніміть 100.
 * - Поверніть число не менше 0.
 */
export function discountCalculator(price, discountPercent, promoCode = null) {
  const safePrice = typeof price === 'number' && !Number.isNaN(price) ? Math.max(0, price) : 0;
  const safePercent = typeof discountPercent === 'number' && !Number.isNaN(discountPercent) ? discountPercent : 0;
  let finalPrice = safePrice * (1 - safePercent / 100);
  if (promoCode === 'SUPABASE') finalPrice -= 100;
  return Math.max(0, finalPrice);
}

/**
 * Завдання 1.15: Перевірка чи значення є функцією: typeof === 'function' (Базовий рівень)
 * Напишіть функцію isFunction(val), яка повертає true, якщо передане значення є функцією, і false для всіх інших типів.
 * Вимоги:
 * - Використайте typeof val === 'function'.
 * - Поверніть булеве значення.
 */
export function isFunction(val) {
  return typeof val === 'function';
}

/**
 * Завдання 1.16: Безпечний виклик функції (Safe Invocation) (Середній рівень)
 * Напишіть функцію safeInvoke(fn, ...args), яка перевіряє, чи є перший аргумент функцією. Якщо так — викликає fn(...args) і повертає результат, інакше повертає null.
 * Вимоги:
 * - Якщо typeof fn === 'function': поверніть fn(...args).
 * - Інакше поверніть null.
 */
export function safeInvoke(fn, ...args) {
  return typeof fn === 'function' ? fn(...args) : null;
}

/**
 * Завдання 1.17: Фабрика арифметичних операцій за типом (Середній рівень)
 * Напишіть функцію createMathOperation(opName), яка приймає назву ('add', 'subtract', 'multiply', 'divide') і повертає відповідну бінарну функцію (a, b) => result. Для невідомої операції поверніть null.
 * Вимоги:
 * - Реалізуйте операції add, subtract, multiply, divide.
 * - Для невідомих поверніть null.
 */
export function createMathOperation(opName) {
  if (opName === 'add') return (a, b) => a + b;
  if (opName === 'subtract') return (a, b) => a - b;
  if (opName === 'multiply') return (a, b) => a * b;
  if (opName === 'divide') return (a, b) => a / b;
  return null;
}

/**
 * Завдання 1.18: Валідація пароля (Функція + Рядки + Регулярні вирази) (Середній рівень)
 * Напишіть функцію validatePasswordStrength(password), яка повертає об'єкт { isValid: boolean, errors: string[] }. Вимоги: довжина >= 8, містить цифру, містить велику літеру.
 * Вимоги:
 * - Перевірте довжину >= 8.
 * - Перевірте наявність хоча б 1 цифри та 1 великої літери.
 * - Поверніть об'єкт { isValid, errors }.
 */
export function validatePasswordStrength(password) {
  const errors = [];
  if (typeof password !== 'string' || password.length < 8) errors.push('Мінімум 8 символів');
  if (typeof password !== 'string' || !/\d/.test(password)) errors.push('Має містити хоча б одну цифру');
  if (typeof password !== 'string' || !/[A-ZА-ЯІЇЄҐ]/.test(password)) errors.push('Має містити хоча б одну велику літеру');
  return { isValid: errors.length === 0, errors };
}

/**
 * Завдання 1.19: Фабрика функцій-множників (Function returning function) (Базовий рівень)
 * Напишіть функцію createMultiplier(factor), яка повертає функцію (number) => number * factor.
 * Вимоги:
 * - Поверніть функцію number => number * factor.
 */
export function createMultiplier(factor) {
  return number => number * factor;
}

/**
 * Завдання 1.20: Інверсія порядку аргументів (Flip pattern) (Базовий рівень)
 * Напишіть функцію flipArguments(fn), яка приймає функцію fn(a, b) і повертає нову функцію, що викликає fn(b, a).
 * Вимоги:
 * - Поверніть функцію (a, b) => fn(b, a).
 */
export function flipArguments(fn) {
  return (a, b) => fn(b, a);
}

/**
 * Завдання 1.21: Фільтрація слів за довжиною (Функції + Рядки + Масиви) (Базовий рівень)
 * Напишіть функцію extractWordsLongerThan(text, minLength), яка розбиває рядок на слова (за пробілами) і повертає масив слів, довжина яких строго більша за minLength.
 * Вимоги:
 * - Очистіть краї рядка та розбийте за /\s+/.
 * - Відфільтруйте слова за умовою word.length > minLength.
 * - Поверніть масив слів.
 */
export function extractWordsLongerThan(text, minLength) {
  if (typeof text !== 'string') return [];
  const words = text.trim() === '' ? [] : text.trim().split(/\s+/);
  return words.filter(word => word.length > minLength);
}

/**
 * Завдання 1.22: Маскування банківської картки всередині функції (Середній рівень)
 * Напишіть функцію maskCreditCardFunction(cardNumber), яка приймає 16-значний номер картки і повертає рядок '1234-****-****-3456'. Якщо цифр не 16 — повертає вихідний рядок.
 * Вимоги:
 * - Очистіть номер від дефісів і пробілів.
 * - Якщо цифр не 16 — поверніть вхідне значення.
 * - Сформуйте рядок `${first4}-****-****-${last4}`.
 */
export function maskCreditCardFunction(cardNumber) {
  if (typeof cardNumber !== 'string') return cardNumber;
  const digits = cardNumber.replace(/[\s-]/g, '');
  if (digits.length !== 16) return cardNumber;
  return `${digits.slice(0, 4)}-****-****-${digits.slice(-4)}`;
}

/**
 * Завдання 1.23: Підрахунок входжень елемента (Функції + Масиви + Цикли) (Базовий рівень)
 * Напишіть функцію countOccurrencesInArray(arr, target), яка за допомогою циклу for або for...of підраховує, скільки разів значення target зустрічається у масиві arr.
 * Вимоги:
 * - Пройдіться циклом по масиву arr.
 * - Підрахуйте всі елементи, що строго дорівнюють target.
 * - Поверніть кількість.
 */
export function countOccurrencesInArray(arr, target) {
  if (!Array.isArray(arr)) return 0;
  let count = 0;
  for (const item of arr) if (item === target) count++;
  return count;
}

/**
 * Завдання 1.24: Генерація послідовності чисел циклом (Функція + Цикл + Масив) (Базовий рівень)
 * Напишіть функцію generateRangeArray(start, end, step = 1), яка генерує та повертає масив чисел від start до end включно з кроком step. Якщо start > end або step <= 0 — поверніть [].
 * Вимоги:
 * - Якщо start > end або step <= 0, поверніть [].
 * - Заповніть масив циклом for (let i = start; i <= end; i += step).
 * - Поверніть сформований масив.
 */
export function generateRangeArray(start, end, step = 1) {
  if (start > end || step <= 0) return [];
  const result = [];
  for (let i = start; i <= end; i += step) result.push(i);
  return result;
}

/**
 * Завдання 1.25: Сума елементів масиву через функцію з циклом (Базовий рівень)
 * Напишіть функцію sumArrayElements(numbers), яка приймає масив чисел і за допомогою циклу for або while повертає їхню суму. Нечислові значення ігноруйте.
 * Вимоги:
 * - Якщо numbers не масив — поверніть 0.
 * - Пройдіться циклом по елементах.
 * - Поверніть загальну суму.
 */
export function sumArrayElements(numbers) {
  if (!Array.isArray(numbers)) return 0;
  let sum = 0;
  for (const number of numbers) if (typeof number === 'number' && !Number.isNaN(number)) sum += number;
  return sum;
}

/**
 * Завдання 1.26: Реверс масиву вручну за допомогою циклу (Базовий рівень)
 * Напишіть функцію reverseArrayManual(arr), яка приймає масив і повертає новий перевернутий масив БЕЗ використання вбудованого .reverse().
 * Вимоги:
 * - Не використовуйте arr.reverse().
 * - Пройдіться циклом від arr.length - 1 до 0.
 * - Поверніть новий масив.
 */
export function reverseArrayManual(arr) {
  if (!Array.isArray(arr)) return [];
  const result = [];
  for (let i = arr.length - 1; i >= 0; i--) result.push(arr[i]);
  return result;
}

/**
 * Завдання 1.27: Пошук максимуму в масиві через цикл у функції (Базовий рівень)
 * Напишіть функцію findMaxInArray(numbers), яка знаходить і повертає найбільше число в масиві за допомогою циклу. Якщо масив порожній — поверніть null.
 * Вимоги:
 * - Якщо numbers порожній або не масив — поверніть null.
 * - Знайдіть максимальне значення через цикл for.
 * - Поверніть найбільше число.
 */
export function findMaxInArray(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0) return null;
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) if (numbers[i] > max) max = numbers[i];
  return max;
}

/**
 * Завдання 1.28: Фільтрація парних чисел циклом (Базовий рівень)
 * Напишіть функцію filterEvenNumbers(numbers), яка за допомогою циклу for або while відбирає тільки парні числа у новий масив.
 * Вимоги:
 * - Не використовуйте вбудований .filter().
 * - Пройдіться циклом і зберіть числа з num % 2 === 0.
 * - Поверніть масив парних чисел.
 */
export function filterEvenNumbers(numbers) {
  if (!Array.isArray(numbers)) return [];
  const result = [];
  for (const number of numbers) if (typeof number === 'number' && number % 2 === 0) result.push(number);
  return result;
}

/**
 * Завдання 1.29: Форматування масиву рядків у нумерований список (Базовий рівень)
 * Напишіть функцію formatListString(items), яка приймає масив рядків і за допомогою циклу формує єдиний рядок, де кожен елемент пронумеровано: '1. First\n2. Second'. Якщо масив порожній — поверніть ''.
 * Вимоги:
 * - Пройдіться циклом по елементах.
 * - Сформуйте рядки `${index + 1}. ${item}`.
 * - Об'єднайте через перенос рядка '\n'.
 */
export function formatListString(items) {
  if (!Array.isArray(items) || items.length === 0) return '';
  const lines = [];
  for (let i = 0; i < items.length; i++) lines.push(`${i + 1}. ${items[i]}`);
  return lines.join('\n');
}

/**
 * Завдання 1.30: Капіталізація слів у реченні через функцію (Базовий рівень)
 * Напишіть функцію capitalizeWordsInSentence(sentence), яка розбиває речення на слова, робить першу літеру кожного слова великою через цикл, і зшиває речення назад через пробіл.
 * Вимоги:
 * - Розбийте рядок на слова.
 * - Для кожного слова: word[0].toUpperCase() + word.slice(1).toLowerCase().
 * - Об'єднайте назад через пробіл.
 */
export function capitalizeWordsInSentence(sentence) {
  if (typeof sentence !== 'string') return '';
  const words = sentence.trim() === '' ? [] : sentence.trim().split(/\s+/);
  const result = [];
  for (const word of words) {
    if (word) result.push(word[0].toUpperCase() + word.slice(1).toLowerCase());
  }
  return result.join(' ');
}

/**
 * Завдання 1.31: Форматування грошової суми у гривнях (UAH) (Базовий рівень)
 * Напишіть функцію formatCurrencyUAH(amount), яка приймає числове значення та повертає рядок формату '1 250.00 ₴'. Якщо передано не число або NaN — повертає '0.00 ₴'.
 * Вимоги:
 * - Перевірте typeof amount === 'number' && !Number.isNaN(amount).
 * - Округліть до 2 знаків після коми (toFixed(2)).
 * - Розділіть тисячі пробілом.
 * - Додайте символ ' ₴'.
 */
export function formatCurrencyUAH(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '0.00 ₴';
  const fixed = amount.toFixed(2);
  const [integer, fraction] = fixed.split('.');
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${grouped}.${fraction} ₴`;
}

/**
 * Завдання 1.32: Відмінювання слів за числівниками (1 яблуко, 2 яблука, 5 яблук) (Середній рівень)
 * Напишіть функцію pluralizeUk(count, one, few, many), яка обирає правильну граматичну форму слова в залежності від цілого числа count.
 * Вимоги:
 * - Врахуйте правила української граматики: закінчення на 1 (крім 11) -> one.
 * - Закінчення на 2, 3, 4 (крім 12, 13, 14) -> few.
 * - Всі інші числа (0, 5-20, тощо) -> many.
 */
export function pluralizeUk(count, one, few, many) {
  const mod100 = count % 100;
  const mod10 = count % 10;
  if (mod100 >= 11 && mod100 <= 14) return many;
  if (mod10 === 1) return one;
  if (mod10 >= 2 && mod10 <= 4) return few;
  return many;
}

/**
 * Завдання 1.33: Маскування номера банківської картки (Базовий рівень)
 * Напишіть функцію maskCreditCard(cardNumber, maskChar = '*'), яка залишає видимими перші 4 та останні 4 цифри номера, а всі символи між ними замінює на maskChar. Довжина має бути не менше 12 символів, інакше повертає 'INVALID_CARD'.
 * Вимоги:
 * - Очистіть рядок від пробілів та дефісів.
 * - Якщо довжина < 12 — return 'INVALID_CARD'.
 * - Залиште перші 4 і останні 4 символи, а середину замаскуйте.
 */
export function maskCreditCard(cardNumber, maskChar = '*') {
  if (typeof cardNumber !== 'string') return 'INVALID_CARD';
  const cleaned = cardNumber.replace(/[\s-]/g, '');
  if (cleaned.length < 12) return 'INVALID_CARD';
  return cleaned.slice(0, 4) + maskChar.repeat(cleaned.length - 8) + cleaned.slice(-4);
}

/**
 * Завдання 1.34: Генератор URL-slug із рядка заголовка (Базовий рівень)
 * Напишіть функцію generateSlug(title), яка переводить рядок у нижній регістр, замінює всі пробіли та підкреслення на дефіс, прибирає спеціальні символи (залишає лише літери, цифри та дефіси) і видаляє дублі дефісів.
 * Вимоги:
 * - Переведіть у toLowerCase().
 * - Замініть небажані символи на дефіси.
 * - Приберіть подвійні дефіси та дефіси на початку/кінці.
 */
export function generateSlug(title) {
  if (typeof title !== 'string') return '';
  return title.toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^\p{L}\p{N}-]+/gu, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Завдання 1.35: Конвертація секунд у читабельний час (HH:MM:SS) (Базовий рівень)
 * Напишіть функцію secondsToHms(seconds), яка приймає кількість секунд і повертає рядок 'ГГ:ХХ:СС' з двозначним заповненням нулями (padStart(2, '0')). Якщо seconds < 0 або не число — повертає '00:00:00'.
 * Вимоги:
 * - Обчисліть години, хвилини та залишок секунд.
 * - Доповніть кожне число до 2 знаків через String(n).padStart(2, '0').
 * - Поверніть рядок через двокрапку.
 */
export function secondsToHms(seconds) {
  if (typeof seconds !== 'number' || Number.isNaN(seconds) || seconds < 0) return '00:00:00';
  const total = Math.floor(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Завдання 1.36: Калькулятор знижки з урахуванням ПДВ (Базовий рівень)
 * Напишіть функцію calculateTaxDiscount(basePrice, discountPercent = 0, taxPercent = 20), яка застосовує знижку до basePrice, а потім нараховує податок. Повертає округлене до 2 знаків число.
 * Вимоги:
 * - Ціна зі знижкою = basePrice * (1 - discountPercent / 100).
 * - Ціна з податком = ціна зі знижкою * (1 + taxPercent / 100).
 * - Поверніть число Number(res.toFixed(2)).
 */
export function calculateTaxDiscount(basePrice, discountPercent = 0, taxPercent = 20) {
  const discounted = basePrice * (1 - discountPercent / 100);
  const result = discounted * (1 + taxPercent / 100);
  return Number(result.toFixed(2));
}

/**
 * Завдання 1.37: Обмеження числа в діапазоні (Clamp Helper) (Базовий рівень)
 * Напишіть функцію clampToRange(val, min, max), яка обмежує число val між мінімальним та максимальним значенням. Якщо val < min — повертає min, якщо val > max — повертає max, інакше val.
 * Вимоги:
 * - Використайте Math.min та Math.max або умови if.
 * - Поверніть обмежене число.
 */
export function clampToRange(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

/**
 * Завдання 1.38: Перевірка тексту на паліндром без урахування регістру й розділових знаків (Середній рівень)
 * Напишіть функцію isPalindromeText(text), яка перевіряє, чи є фраза паліндромом (читається однаково вперед і назад). Ігнорує пробіли, коми, крапки та регістр літер.
 * Вимоги:
 * - Очистіть рядок: приведіть до нижнього регістру та видаліть усі не-літери/цифри через регулярний вираз.
 * - Порівняйте рядок із його реверсом.
 * - Поверніть true або false.
 */
export function isPalindromeText(text) {
  if (typeof text !== 'string') return false;
  const cleaned = text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  return cleaned === cleaned.split('').reverse().join('');
}

/**
 * Завдання 1.39: Обрізання тексту за кількістю слів з трикрапкою (Базовий рівень)
 * Напишіть функцію truncateWords(text, maxWords = 5), яка розбиває текст на слова. Якщо слів більше за maxWords — повертає перші maxWords слів і додає '...'. Якщо менше або дорівнює — повертає весь текст без змін.
 * Вимоги:
 * - Розбийте рядок на слова за пробілами (\s+).
 * - Порівняйте кількість слів із maxWords.
 * - Поверніть обрізаний рядок з '...' або вихідний рядок.
 */
export function truncateWords(text, maxWords = 5) {
  if (typeof text !== 'string') return '';
  if (text.trim() === '') return '';
  const words = text.trim().split(/\s+/);
  if (words.length <= maxWords) return text.trim();
  return `${words.slice(0, maxWords).join(' ')}...`;
}

/**
 * Завдання 1.40: Парсинг URL Query String в об'єкт параметрів (Середній рівень)
 * Напишіть функцію parseQueryString(queryString), яка приймає рядок параметрів URL (наприклад, '?page=2&sort=asc&tab=profile' або 'page=2&sort=asc') і перетворює його на об'єкт { page: '2', sort: 'asc', tab: 'profile' }.
 * Вимоги:
 * - Приберіть знак '?' на початку за наявності.
 * - Розбийте за символом '&'.
 * - Розбийте кожну пару за '=' та запишіть у результат.
 */
export function parseQueryString(queryString) {
  const result = {};
  if (typeof queryString !== 'string') return result;
  const query = queryString.startsWith('?') ? queryString.slice(1) : queryString;
  if (query === '') return result;
  for (const pair of query.split('&')) {
    if (!pair) continue;
    const index = pair.indexOf('=');
    const key = index === -1 ? pair : pair.slice(0, index);
    const value = index === -1 ? '' : pair.slice(index + 1);
    if (key) {
      try {
        result[decodeURIComponent(key)] = decodeURIComponent(value);
      } catch {
        result[key] = value;
      }
    }
  }
  return result;
}


/**
 * Частина 4: Винятки та обробка помилок (try...catch...finally, throw)
 * Що таке виняток, типи стандартних помилок, try/catch/finally, оператор throw, кастомні помилки та defensive programming.
 */

/**
 * Завдання 4.1: Безпечний парсинг JSON (try...catch): fallback значення (Базовий рівень)
 * Напишіть функцію safeJsonParse(jsonString, fallback = null), яка намагається розпарсити рядок через JSON.parse(). Якщо виникає помилка синтаксису (SyntaxError) або будь-яка інша — повертає fallback значення замість аварійної зупинки програми.
 * Вимоги:
 * - Огорніть JSON.parse(jsonString) у блок try.
 * - У блоці catch поверніть значення fallback.
 * - Якщо парсинг успішний — поверніть отриманий результат.
 */
export function safeJsonParse(jsonString, fallback = null) {
  try {
    return JSON.parse(jsonString);
  } catch (_) {
    return fallback;
  }
}

/**
 * Завдання 4.2: Генерація винятку: оператор throw та TypeError (Базовий рівень)
 * Напишіть функцію validatePositiveNumber(val), яка перевіряє, чи є val числом і чи є воно строго більше за 0. Якщо ні — функція повинна викинути помилку: throw new TypeError('Значення має бути додатним числом'). Якщо валідація пройдена — повертає val.
 * Вимоги:
 * - Перевірте: typeof val === 'number' && !Number.isNaN(val) && val > 0.
 * - Якщо умова не виконується — викиньте TypeError з вказаним повідомленням.
 * - Поверніть val у разі успіху.
 */
export function validatePositiveNumber(val) {
  if (typeof val !== 'number' || Number.isNaN(val) || val <= 0) {
    throw new TypeError('Значення має бути додатним числом');
  }
  return val;
}

/**
 * Завдання 4.3: Ділення з генерацією RangeError при діленні на нуль (Базовий рівень)
 * Напишіть функцію safeDivision(a, b), яка повертає результат a / b. Якщо b === 0 або b === -0, функція викидає RangeError('Ділення на нуль неможливе'). Якщо a або b не є числами — викидає TypeError('Обидва аргументи мають бути числами').
 * Вимоги:
 * - Перевірте типи аргументів (typeof number).
 * - Перевірте ділення на нуль через b === 0.
 * - Поверніть частку a / b.
 */
export function safeDivision(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Обидва аргументи мають бути числами');
  }
  if (b === 0) throw new RangeError('Ділення на нуль неможливе');
  return a / b;
}

/**
 * Завдання 4.4: Анатомія об'єкта помилки (Error Object: name, message, stack) (Базовий рівень)
 * Напишіть функцію extractErrorInfo(fn), яка виконує передану функцію fn(). Якщо вона виконується без помилок — повертає { success: true, result: <результат> }. Якщо виникає виняток — перехоплює його і повертає { success: false, name: err.name, message: err.message, hasStack: Boolean(err.stack) }.
 * Вимоги:
 * - Використайте try...catch для перехоплення помилки.
 * - Витягніть властивості name та message перехопленого об'єкта.
 * - Перевірте наявність stack через Boolean(err && err.stack).
 */
export function extractErrorInfo(fn) {
  try {
    return { success: true, result: fn() };
  } catch (err) {
    return {
      success: false,
      name: err?.name,
      message: err?.message,
      hasStack: Boolean(err && err.stack)
    };
  }
}

/**
 * Завдання 4.5: Комплексна валідація віку: диференціація TypeError та RangeError (Базовий рівень)
 * Напишіть функцію validateUserAge(age), яка перевіряє вік користувача. Якщо age не є цілим числом — кидає TypeError('Вік повинен бути цілим числом'). Якщо age < 0 або age > 130 — кидає RangeError('Вік повинен бути в діапазоні від 0 до 130'). Якщо все вірно — повертає age.
 * Вимоги:
 * - Перевірка на ціле число: Number.isInteger(age).
 * - Перевірка діапазону: age >= 0 && age <= 130.
 * - Викидання відповідних типів помилок.
 */
export function validateUserAge(age) {
  if (!Number.isInteger(age)) throw new TypeError('Вік повинен бути цілим числом');
  if (age < 0 || age > 130) throw new RangeError('Вік повинен бути в діапазоні від 0 до 130');
  return age;
}

/**
 * Завдання 4.6: Обробка вбудованої помилки URIError (Базовий рівень)
 * Напишіть функцію safeUriDecode(encodedStr), яка викликає decodeURIComponent(encodedStr). Якщо рядок містить некоректну послідовність байтів (що викликає URIError) — функція перехоплює помилку і повертає рядок 'INVALID_URI'.
 * Вимоги:
 * - Використайте try...catch навколо decodeURIComponent.
 * - Якщо сталася помилка — поверніть 'INVALID_URI'.
 * - Якщо все гаразд — поверніть декодований рядок.
 */
export function safeUriDecode(encodedStr) {
  try { return decodeURIComponent(encodedStr); } catch (_) { return 'INVALID_URI'; }
}

/**
 * Завдання 4.7: Блок finally: Гарантоване виконання очищення ресурсів (Середній рівень)
 * Напишіть функцію executeWithCleanup(actionFn, cleanupFn), яка виконує actionFn() у блоці try, і ГАРАНТОВАНО викликає cleanupFn() у блоці finally, незалежно від того, успішно завершилася actionFn чи викинула помилку. Якщо actionFn викинула помилку — вона має бути прокинута далі після cleanup.
 * Вимоги:
 * - Організуйте блок try...finally (без придушення помилки в catch).
 * - Зафіксуйте повернення результату з try.
 * - Переконайтеся, що cleanupFn() виконується завжди.
 */
export function executeWithCleanup(actionFn, cleanupFn) {
  try {
    return actionFn();
  } finally {
    cleanupFn();
  }
}

/**
 * Завдання 4.8: Контракт функції: Захисне програмування рядків (Defensive Programming) (Базовий рівень)
 * Напишіть функцію validateStringLength(str, min, max), яка перевіряє довжину рядка після trim(). Якщо str не є рядком — кидає TypeError('Параметр повинен бути рядком'). Якщо min > max — кидає RangeError('min не може бути більшим за max'). Якщо довжина < min або > max — кидає RangeError('Довжина поза дозволеним діапазоном'). Повертає очищений рядок.
 * Вимоги:
 * - Перевірте typeof str === 'string'.
 * - Очистіть через str.trim().
 * - Перевірте коректність меж min та max.
 */
export function validateStringLength(str, min = 1, max = 100) {
  if (typeof str !== 'string') throw new TypeError('Параметр повинен бути рядком');
  if (min > max) throw new RangeError('min не може бути більшим за max');
  const cleaned = str.trim();
  if (cleaned.length < min || cleaned.length > max) {
    throw new RangeError('Довжина поза дозволеним діапазоном');
  }
  return cleaned;
}

/**
 * Завдання 4.9: Створення спеціалізованого об'єкта помилки з метаданими (Базовий рівень)
 * Напишіть функцію createCustomError(name, message, code = 500), яка створює новий об'єкт помилки new Error(message), змінює його властивість name на передане значення, додає властивість code і повертає цей об'єкт помилки (не викидаючи його через throw).
 * Вимоги:
 * - Створіть const err = new Error(message).
 * - Встановіть err.name = name.
 * - Встановіть err.code = code і поверніть err.
 */
export function createCustomError(name, message, code = 500) {
  const err = new Error(message);
  err.name = name;
  err.code = code;
  return err;
}

/**
 * Завдання 4.10: Кастомний клас помилки: Наслідування від Error (class ValidationError) (Середній рівень)
 * Напишіть функцію createValidationErrorClass(), яка оголошує і повертає клас ValidationError, успадкований від Error. Конструктор класу приймає message та field, викликає super(message), встановлює this.name = 'ValidationError' та this.field = field.
 * Вимоги:
 * - Оголосіть class ValidationError extends Error { ... }.
 * - У конструкторі викличте super(message).
 * - Встановіть this.name = 'ValidationError' та this.field = field.
 * - Поверніть сам клас.
 */
export function createValidationErrorClass() {
  class ValidationError extends Error {
    constructor(message, field) {
      super(message);
      this.name = 'ValidationError';
      this.field = field;
    }
  }
  return ValidationError;
}

/**
 * Завдання 4.11: Синтез: Рядки + Винятки. Парсинг рядка користувача з валідацією (Середній рівень)
 * Напишіть функцію parseUserRecord(csvLine), яка парсить рядок формату 'id,name,role'. Якщо csvLine не є рядком або після розбивки через кому не містить рівно 3 непорожні частини — функція кидає Error('Невірний формат запису: очікується id,name,role'). Повертає об'єкт { id: Number(id), name, role }.
 * Вимоги:
 * - Перевірте typeof csvLine === 'string'.
 * - Розбийте рядок на частини за комою та очистіть кожну частину через trim().
 * - Якщо кількість частин !== 3 або будь-яка з них порожня — викиньте Error.
 * - Поверніть об'єкт { id, name, role }.
 */
export function parseUserRecord(csvLine) {
  if (typeof csvLine !== 'string') throw new Error('Невірний формат запису: очікується id,name,role');
  const parts = csvLine.split(',').map(part => part.trim());
  if (parts.length !== 3 || parts.some(part => part === '')) {
    throw new Error('Невірний формат запису: очікується id,name,role');
  }
  const id = Number(parts[0]);
  if (!Number.isFinite(id)) throw new Error('Невірний id: очікується число');
  return { id, name: parts[1], role: parts[2] };
}

/**
 * Завдання 4.12: Синтез: Масиви + RangeError. Безпечний доступ за індексом (Базовий рівень)
 * Напишіть функцію safeArrayAccess(arr, index), яка перевіряє переданий масив та індекс. Якщо arr не є масивом — кидає TypeError('Очікується масив'). Якщо index не є цілим числом або виходить за межі [0, arr.length - 1] — кидає RangeError(`Індекс ${index} поза межами масиву`). Повертає arr[index].
 * Вимоги:
 * - Перевірте Array.isArray(arr).
 * - Перевірте ціле число та діапазон 0 <= index < arr.length.
 * - Поверніть елемент.
 */
export function safeArrayAccess(arr, index) {
  if (!Array.isArray(arr)) throw new TypeError('Очікується масив');
  if (!Number.isInteger(index) || index < 0 || index >= arr.length) {
    throw new RangeError(`Індекс ${index} поза межами масиву`);
  }
  return arr[index];
}

/**
 * Завдання 4.13: Патерн Re-throwing: Вибіркове перехоплення та прокидання винятків (Середній рівень)
 * Напишіть функцію rethrowSpecific(fn), яка викликає fn() у try...catch. Якщо помилка є екземпляром TypeError — функція обробляє її та повертає рядок 'HANDLED_TYPE_ERROR: ' + err.message. Якщо помилка іншого типу (наприклад, RangeError чи SyntaxError) — вона повторно викидається далі через throw err.
 * Вимоги:
 * - Перевірте: err instanceof TypeError.
 * - Якщо так — поверніть статус 'HANDLED_TYPE_ERROR: ...'.
 * - Якщо ні — здійсніть повторне викидання: throw err.
 */
export function rethrowSpecific(fn) {
  try {
    return fn();
  } catch (err) {
    if (err instanceof TypeError) return 'HANDLED_TYPE_ERROR: ' + err.message;
    throw err;
  }
}

/**
 * Завдання 4.14: Синтез: Цикли + Масиви + Винятки. Пакетна обробка без зупинки (Середній рівень)
 * Напишіть функцію batchProcessWithErrors(items, processor), яка в циклі проходить по масиву items і викликає processor(item) для кожного елемента. Якщо виникає помилка — вона фіксується, але цикл не зупиняється. Поверніть { successes: [...], errors: [{ item, error }] }.
 * Вимоги:
 * - Ініціалізуйте масиви successes та errors.
 * - Для кожного елемента використайте try...catch навколо processor(item).
 * - У разі успіху додайте результат у successes, у разі збою — запис у errors.
 */
export function batchProcessWithErrors(items, processor) {
  const successes = [], errors = [];
  for (const item of items) {
    try { successes.push(processor(item)); }
    catch (err) { errors.push({ item, error: err?.message ?? String(err) }); }
  }
  return { successes, errors };
}

/**
 * Завдання 4.15: Безпечний мікро-калькулятор рядкових виразів (Середній рівень)
 * Напишіть функцію safeMathEvaluate(exprStr), яка обчислює простий вираз формату 'A + B', 'A - B', 'A * B', 'A / B'. Якщо рядок некоректний — кидає SyntaxError('Невірний вираз'). При діленні на 0 — кидає RangeError('Ділення на нуль'). Повертає числове значення результату.
 * Вимоги:
 * - Розбийте рядок на 3 частини через пробіл або регулярний вираз.
 * - Перевірте, чи операнди є валідними числами.
 * - Обробіть операції +, -, *, / та перевірте ділення на 0.
 */
export function safeMathEvaluate(exprStr) {
  if (typeof exprStr !== 'string') throw new SyntaxError('Невірний вираз');
  const parts = exprStr.trim().split(/\s+/);
  if (parts.length !== 3) throw new SyntaxError('Невірний вираз');
  const left = Number(parts[0]), right = Number(parts[2]);
  if (!Number.isFinite(left) || !Number.isFinite(right)) throw new SyntaxError('Невірний вираз');
  switch (parts[1]) {
    case '+': return left + right;
    case '-': return left - right;
    case '*': return left * right;
    case '/':
      if (right === 0) throw new RangeError('Ділення на нуль');
      return left / right;
    default: throw new SyntaxError('Невірний вираз');
  }
}

/**
 * Завдання 4.16: Патерн керування станом (Loading Flag) з блоком finally (Базовий рівень)
 * Напишіть функцію runWithLoadingState(stateObj, taskFn), яка встановлює stateObj.isLoading = true, виконує taskFn(), і обов'язково у блоці finally скидає stateObj.isLoading = false. Повертає результат taskFn() або прокидає помилку далі.
 * Вимоги:
 * - Встановіть stateObj.isLoading = true.
 * - У блоці try викличте taskFn().
 * - У блоці finally встановіть stateObj.isLoading = false.
 */
export function runWithLoadingState(stateObj, taskFn) {
  stateObj.isLoading = true;
  try { return taskFn(); } finally { stateObj.isLoading = false; }
}

/**
 * Завдання 4.17: Патерн повторних спроб (Retry Pattern з лічильником) (Середній рівень)
 * Напишіть функцію retryOperation(fn, maxRetries = 3), яка намагається виконати fn(). Якщо виникає помилка, функція повторює виклик у циклі до maxRetries разів. Якщо всі спроби вичерпано — викидає останню отриману помилку. Повертає результат при першому успіху.
 * Вимоги:
 * - Організуйте цикл for або while до maxRetries.
 * - Огорніть виклик fn() у try...catch.
 * - Збережіть останню помилку lastError і викиньте її, якщо спроби вичерпано.
 */
export function retryOperation(fn, maxRetries = 3) {
  let lastError;
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try { return fn(); } catch (err) { lastError = err; }
  }
  throw lastError;
}

/**
 * Завдання 4.18: Синтез: Рядки + Валідація email з генерацією винятків (Базовий рівень)
 * Напишіть функцію validateEmail(email), яка перевіряє адресу ел. пошти. Якщо email не рядок — кидає TypeError('Email має бути рядком'). Якщо після trim() не містить символ '@' або крапку після '@' — кидає Error('Некоректний формат email'). Повертає очищений рядок у нижньому регістрі.
 * Вимоги:
 * - Перевірте typeof email === 'string'.
 * - Очистіть через trim().toLowerCase().
 * - Перевірте наявність '@' та '.' після '@'.
 * - Поверніть валідний email.
 */
export function validateEmail(email) {
  if (typeof email !== 'string') throw new TypeError('Email має бути рядком');
  const cleaned = email.trim().toLowerCase();
  const at = cleaned.indexOf('@');
  if (at < 0 || cleaned.indexOf('.', at + 1) < 0) {
    throw new Error('Некоректний формат email');
  }
  return cleaned;
}

/**
 * Завдання 4.19: Універсальна функція перевірки тверджень (Assert Helper) (Базовий рівень)
 * Напишіть функцію assertCondition(condition, message = 'Assertion failed', ErrorConstructor = Error), яка перевіряє умову condition. Якщо умова хибна (falsy) — генерує виняток new ErrorConstructor(message). Якщо істинна — повертає true.
 * Вимоги:
 * - Перевірте !condition.
 * - Якщо хибна — throw new ErrorConstructor(message).
 * - Якщо істинна — return true.
 */
export function assertCondition(condition, message = 'Assertion failed', ErrorConstructor = Error) {
  if (!condition) throw new ErrorConstructor(message);
  return true;
}

/**
 * Завдання 4.20: Форматування діагностичного логу помилки у рядок (Базовий рівень)
 * Напишіть функцію formatErrorLog(error, context = 'Core'), яка приймає об'єкт помилки та рядок контексту, і повертає рядок формату: '[ERROR:{context}] {error.name}: {error.message}'. Якщо error не є об'єктом — використовує 'UnknownError' та текстове представлення помилки.
 * Вимоги:
 * - Визначте name помилки (або 'UnknownError').
 * - Визначте message помилки (або String(error)).
 * - Поверніть відформатований рядок логу.
 */
export function formatErrorLog(error, context = 'Core') {
  if (error !== null && typeof error === 'object') {
    return `[ERROR:${context}] ${error.name || 'UnknownError'}: ${error.message || String(error)}`;
  }
  return `[ERROR:${context}] UnknownError: ${String(error)}`;
}

/**
 * Завдання 4.21: Безпечний доступ до глибоких властивостей об'єкта (Optional Chaining polyfill) (Середній рівень)
 * Напишіть функцію safeDeepProperty(obj, pathString, fallback = undefined), яка приймає об'єкт та рядок шляху через крапку (наприклад, 'user.profile.address.city'). Використовує цикл або ланцюжок доступу. Якщо на будь-якому рівні виникає TypeError або властивість відсутня — повертає fallback.
 * Вимоги:
 * - Огорніть пошук у try...catch.
 * - Розбийте pathString на сегменти через split('.').
 * - Послідовно перейдіть по сегментах.
 * - Поверніть fallback при помилці чи відсутності значення.
 */
export function safeDeepProperty(obj, pathString, fallback = undefined) {
  try {
    let current = obj;
    for (const segment of pathString.split('.')) {
      if (current == null) return fallback;
      current = current[segment];
      if (current === undefined) return fallback;
    }
    return current;
  } catch (_) {
    return fallback;
  }
}

/**
 * Завдання 4.22: Кастомний клас HttpError зі статус-кодом (Середній рівень)
 * Напишіть функцію createHttpErrorClass(), яка оголошує і повертає клас HttpError, успадкований від Error. Конструктор приймає statusCode, message. Встановлює this.name = 'HttpError', this.statusCode = statusCode.
 * Вимоги:
 * - Клас наслідує Error.
 * - super(message) ініціалізує повідомлення.
 * - Встановіть this.name = 'HttpError' та this.statusCode = statusCode.
 */
export function createHttpErrorClass() {
  class HttpError extends Error {
    constructor(statusCode, message) {
      super(message);
      this.name = 'HttpError';
      this.statusCode = statusCode;
    }
  }
  return HttpError;
}

/**
 * Завдання 4.23: Синтез: Масиви + Валідатор. Фільтрація елементів за безпечним предикатом (Середній рівень)
 * Напишіть функцію filterValidEntries(dataArray, validatorFn), яка приймає масив елементів та функцію-валідатор. Валідатор або повертає true, або викидає виняток при невідповідності. Функція повертає новий масив лише з тих елементів, де validatorFn не викинув помилку і повернув truthy значення.
 * Вимоги:
 * - Пройдіть по dataArray через цикл або filter.
 * - Огорніть validatorFn(item) у try...catch.
 * - Залиште лише елементи, які успішно пройшли валідацію.
 */
export function filterValidEntries(dataArray, validatorFn) {
  const result = [];
  for (const item of dataArray) {
    try {
      if (validatorFn(item)) result.push(item);
    } catch (_) {}
  }
  return result;
}

/**
 * Завдання 4.24: Конвеєр функцій із фіксацією кроку аварії (Pipelines with error tracing) (Просунутий рівень)
 * Напишіть функцію chainWithCatch(initialValue, ...fns), яка послідовно пропускає значення крізь масив функцій. Якщо на якомусь кроці fns[i] викидає помилку — виконання зупиняється і повертається { success: false, failedAtStep: i, error: err.message }. Якщо всі кроки успішні — повертає { success: true, value }.
 * Вимоги:
 * - Зберігайте поточне значення curr = initialValue.
 * - Проходьте по функціях за індексом i від 0 до fns.length - 1.
 * - При виникненні винятку негайно поверніть статус помилки з індексом кроку.
 */
export function chainWithCatch(initialValue, ...fns) {
  let curr = initialValue;
  for (let i = 0; i < fns.length; i++) {
    try { curr = fns[i](curr); }
    catch (err) {
      return { success: false, failedAtStep: i, error: err?.message ?? String(err) };
    }
  }
  return { success: true, value: curr };
}

/**
 * Завдання 4.25: Синтез: Масиви + Цикли. Трансформація з заміщенням збійних елементів (Середній рівень)
 * Напишіть функцію safeArrayTransform(arr, transformFn, defaultVal = null), яка трансформує кожен елемент масиву arr за допомогою transformFn. Якщо для якогось елемента transformFn викидає помилку — на його місце записується defaultVal.
 * Вимоги:
 * - Створіть результуючий масив.
 * - Огорніть transformFn(arr[i], i) у try...catch.
 * - Поверніть трансформований масив однакової довжини з arr.
 */
export function safeArrayTransform(arr, transformFn, defaultVal = null) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    try { result.push(transformFn(arr[i], i)); } catch (_) { result.push(defaultVal); }
  }
  return result;
}

/**
 * Завдання 4.26: Синтез: 2D Матриці + Вкладені цикли + Винятки (Середній рівень)
 * Напишіть функцію validateMatrixSquare(matrix), яка перевіряє, чи є matrix коректною квадратною матрицею (N x N) чисел. Якщо matrix не є масивом масивів — кидає TypeError('Матриця повинна бути двовимірним масивом'). Якщо кількість стовпців хоча б в одному рядку не дорівнює кількості рядків — кидає RangeError('Матриця повинна бути квадратною N x N'). Якщо всі елементи числа — повертає розмірність N.
 * Вимоги:
 * - Перевірте, що matrix є непорожнім масивом і кожен елемент — масив.
 * - Перевірте довжину кожного рядка (row.length === matrix.length).
 * - Перевірте, що всі комірки — валідні числа.
 * - Поверніть розмірність N.
 */
export function validateMatrixSquare(matrix) {
  if (!Array.isArray(matrix) || matrix.length === 0 || !matrix.every(row => Array.isArray(row))) {
    throw new TypeError('Матриця повинна бути двовимірним масивом');
  }
  const n = matrix.length;
  if (matrix.some(row => row.length !== n)) throw new RangeError('Матриця повинна бути квадратною N x N');
  if (matrix.some(row => row.some(value => typeof value !== 'number' || !Number.isFinite(value)))) {
    throw new TypeError('Матриця повинна містити лише числа');
  }
  return n;
}

/**
 * Завдання 4.27: Патерн Golang/Rust: Кортежне повернення результату [data, error] (Просунутий рівень)
 * Напишіть функцію createSafeHandler(fn), яка огортає синхронну функцію fn і повертає нову функцію (...args). Ця функція ніколи не викидає винятків назовні, а повертає масив із двох елементів: у разі успіху — [result, null], а у разі збою — [null, error].
 * Вимоги:
 * - Поверніть функцію (...args).
 * - У try викличте fn(...args) і поверніть [result, null].
 * - У catch поверніть [null, err].
 */
export function createSafeHandler(fn) {
  return (...args) => {
    try { return [fn(...args), null]; } catch (err) { return [null, err]; }
  };
}

/**
 * Завдання 4.28: Комплексний парсер конфігураційних рядків із зазначенням рядка збою (Просунутий рівень)
 * Напишіть функцію parseConfigFile(rawConfig), яка парсить багаторядковий текст формату KEY=VALUE. Пропускає порожні рядки та рядки, що починаються з '#'. Якщо рядок не містить знака '=', функція кидає SyntaxError(`Помилка синтаксису в рядку ${lineNum}: відсутній знак '='`). Повертає об'єкт ключів і значень.
 * Вимоги:
 * - Розбийте рядок на лінії через split('\n').
 * - Відслідковуйте номер рядка lineNum (1-indexed).
 * - Пропускайте коментарі '#' та порожні рядки.
 * - При відсутності '=' викиньте SyntaxError із зазначенням номера рядка.
 * - Поверніть об'єкт ключ-значення.
 */
export function parseConfigFile(rawConfig) {
  const result = {};
  const lines = String(rawConfig).split('\n');
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith('#')) continue;
    const separator = line.indexOf('=');
    if (separator < 0) throw new SyntaxError(`Помилка синтаксису в рядку ${i + 1}: відсутній знак '='`);
    result[line.slice(0, separator).trim()] = line.slice(separator + 1).trim();
  }
  return result;
}

/**
 * Завдання 4.29: Патерн обгортання винятків (Exception Wrapping з властивістю cause) (Просунутий рівень)
 * Напишіть функцію wrapExceptionWithCause(actionFn, HighLevelErrorClass, userMessage), яка виконує actionFn(). Якщо виникає будь-яка низькорівнева помилка — перехоплює її і викидає new HighLevelErrorClass(userMessage, { cause: err }). Якщо actionFn успішна — повертає її результат.
 * Вимоги:
 * - Огорніть виклик actionFn() у блок try...catch.
 * - У блоці catch створіть помилку: const wrapped = new HighLevelErrorClass(userMessage, { cause: err });
 * - Якщо середовище не підтримує options.cause автоматично, встановіть wrapped.cause = err вручну.
 * - Викиньте throw wrapped.
 */
export function wrapExceptionWithCause(actionFn, HighLevelErrorClass, userMessage) {
  try {
    return actionFn();
  } catch (err) {
    const wrapped = new HighLevelErrorClass(userMessage, { cause: err });
    if (!Object.prototype.hasOwnProperty.call(wrapped, 'cause')) wrapped.cause = err;
    throw wrapped;
  }
}

/**
 * Завдання 4.30: Динамічний базовий клас помилок (this.constructor.name та поліморфізм) (Просунутий рівень)
 * Напишіть функцію createBaseCustomError(), яка створює та повертає клас CustomAppError extends Error. У конструкторі він викликає super(message), встановлює this.name = this.constructor.name, і якщо передано options.cause або options.code — записує їх у властивості екземпляра.
 * Вимоги:
 * - Оголосіть class CustomAppError extends Error { constructor(message, options = {}) { ... } }.
 * - Встановіть this.name = this.constructor.name (щоб класи-нащадки автоматично мали правильне ім'я).
 * - Призначте this.code та this.cause за наявності.
 * - Поверніть клас CustomAppError.
 */
export function createBaseCustomError() {
  class CustomAppError extends Error {
    constructor(message, options = {}) {
      super(message);
      this.name = this.constructor.name;
      if ('cause' in options) this.cause = options.cause;
      if ('code' in options) this.code = options.code;
    }
  }
  return CustomAppError;
}

/**
 * Завдання 4.31: Контракт валідації схеми об'єкта (Aggregate Validation Errors) (Просунутий рівень)
 * Напишіть функцію validateSchemaContract(data, schema), де schema описує обов'язкові типи: { name: 'string', age: 'number' }. Якщо якісь поля відсутні або мають неправильний тип — збирає ВСІ помилки в масив і кидає Error('Помилки валідації: ' + errors.join('; ')). Якщо все валідно — повертає true.
 * Вимоги:
 * - Перевірте кожне поле схеми.
 * - Накопичуйте всі знайдені помилки в масив errors.
 * - Якщо масив errors не порожній — throw new Error(...).
 * - Інакше return true.
 */
export function validateSchemaContract(data, schema) {
  const errors = [];
  for (const [key, expectedType] of Object.entries(schema)) {
    if (data == null || !Object.prototype.hasOwnProperty.call(data, key)) {
      errors.push(`Поле ${key} повинно мати тип ${expectedType}`);
    } else if (typeof data[key] !== expectedType) {
      errors.push(`Поле ${key} повинно мати тип ${expectedType}`);
    }
  }
  if (errors.length) throw new Error('Помилки валідації: ' + errors.join('; '));
  return true;
}

/**
 * Завдання 4.32: Безпечна ізоляція колбека в таймері (Async Exception Trap) (Середній рівень)
 * Напишіть функцію safeAsyncWrapper(asyncFn, onError), яка повертає нову функцію (...args). Коли ця нова функція викликається, вона виконує asyncFn у try...catch і у разі помилки викликає onError(err), не даючи впасти глобальному середовищу.
 * Вимоги:
 * - Поверніть функцію (...args).
 * - У try викличте asyncFn(...args).
 * - У catch передайте помилку в onError(err).
 */
export function safeAsyncWrapper(asyncFn, onError) {
  return async (...args) => {
    try { return await asyncFn(...args); }
    catch (err) { onError(err); return undefined; }
  };
}

/**
 * Завдання 4.33: Суворий парсер URL з перехопленням URIError та TypeError (Середній рівень)
 * Напишіть функцію parseUrlStrict(urlString), яка намагається створити new URL(urlString). Якщо рядок некоректний — перехоплює TypeError і повертає { valid: false, error: 'INVALID_URL' }. У разі успіху повертає { valid: true, protocol: u.protocol, host: u.host, pathname: u.pathname }.
 * Вимоги:
 * - Використайте try...catch навколо new URL(urlString).
 * - Поверніть розпарсені властивості або статус помилки.
 */
export function parseUrlStrict(urlString) {
  try {
    const u = new URL(urlString);
    return { valid: true, protocol: u.protocol, host: u.host, pathname: u.pathname };
  } catch (_) {
    return { valid: false, error: 'INVALID_URL' };
  }
}

/**
 * Завдання 4.34: Патерн аварійного тайм-ауту (Fallback on Failure) (Середній рівень)
 * Напишіть функцію executeWithTimeoutFallback(operationFn, fallbackValue), яка запускає operationFn(). Якщо операція викидає будь-яку помилку — негайно повертає fallbackValue.
 * Вимоги:
 * - Огорніть виклик у try...catch.
 * - Поверніть результат або fallbackValue.
 */
export function executeWithTimeoutFallback(operationFn, fallbackValue) {
  try { return operationFn(); } catch (_) { return fallbackValue; }
}

/**
 * Завдання 4.35: Захисний контракт: Перевірка непорожнього масиву (Базовий рівень)
 * Напишіть функцію assertArrayNotEmpty(arr, paramName = 'list'), яка перевіряє, що arr є масивом і має length > 0. Якщо не масив — кидає TypeError(`Параметр ${paramName} повинен бути масивом`). Якщо порожній — кидає RangeError(`Масив ${paramName} не може бути порожнім`). Інакше повертає arr.
 * Вимоги:
 * - Перевірте Array.isArray(arr).
 * - Перевірте arr.length > 0.
 * - Поверніть arr.
 */
export function assertArrayNotEmpty(arr, paramName = 'list') {
  if (!Array.isArray(arr)) throw new TypeError(`Параметр ${paramName} повинен бути масивом`);
  if (arr.length === 0) throw new RangeError(`Масив ${paramName} не може бути порожнім`);
  return arr;
}

/**
 * Завдання 4.36: Синтез: Рядки + JSON + Винятки. Парсинг з попереднім очищенням (Середній рівень)
 * Напишіть функцію sanitizeAndParseJson(rawString), яка обрізає пробіли, видаляє символи переносу рядка на початку й у кінці, і намагається виконати JSON.parse. Якщо синтаксис порушено — викидає SyntaxError('Невалідний JSON формат'). Повертає об'єкт.
 * Вимоги:
 * - Очистіть rawString.trim().
 * - У try викличте JSON.parse.
 * - У catch викиньте зрозумілий SyntaxError.
 */
export function sanitizeAndParseJson(rawString) {
  try {
    return JSON.parse(String(rawString).trim());
  } catch (_) {
    throw new SyntaxError('Невалідний JSON формат');
  }
}

/**
 * Завдання 4.37: Синтез: Стек з обмеженою місткістю та переповненням (Середній рівень)
 * Напишіть функцію createBoundedStack(maxSize = 3), яка створює стек: push(val), pop(), size(). Якщо при push кількість перевищує maxSize — кидає RangeError('Stack overflow: стек переповнено'). Якщо при pop стек порожній — кидає RangeError('Stack underflow: стек порожній').
 * Вимоги:
 * - Збережіть масив items у замиканні.
 * - Перевіряйте межі при push та pop і генеруйте RangeError.
 * - Повертайте видалений елемент при pop.
 */
export function createBoundedStack(maxSize = 3) {
  const items = [];
  return {
    push(val) {
      if (items.length >= maxSize) throw new RangeError('Stack overflow: стек переповнено');
      items.push(val);
    },
    pop() {
      if (items.length === 0) throw new RangeError('Stack underflow: стек порожній');
      return items.pop();
    },
    size() { return items.length; }
  };
}

/**
 * Завдання 4.38: Патерн Guard Clauses: Багаторівнева фільтрація операцій (Базовий рівень)
 * Напишіть функцію guardClauseDivision(numerator, denominator), яка перевіряє обидва числа. Якщо будь-яке не є скінченним числом (Number.isFinite) — кидає TypeError('Обидва аргументи повинні бути скінченними числами'). Якщо denominator === 0 — кидає RangeError('Неможливо ділити на 0'). Повертає результат.
 * Вимоги:
 * - Використайте Guard Clauses на початку.
 * - Поверніть numerator / denominator.
 */
export function guardClauseDivision(numerator, denominator) {
  if (!Number.isFinite(numerator) || !Number.isFinite(denominator)) {
    throw new TypeError('Обидва аргументи повинні бути скінченними числами');
  }
  if (denominator === 0) throw new RangeError('Неможливо ділити на 0');
  return numerator / denominator;
}

/**
 * Завдання 4.39: HOF: Безпечна трансформація елементів із колбеком помилки (Середній рівень)
 * Напишіть функцію mapWithErrorHandler(arr, transformFn, onError), яка проходить по масиву. Якщо transformFn(item) кидає помилку — викликається onError(err, item, index) і його результат підставляється на поточне місце.
 * Вимоги:
 * - Пройдіть по arr циклом.
 * - Огорніть transformFn у try...catch.
 * - При збої поверніть onError(err, item, i).
 */
export function mapWithErrorHandler(arr, transformFn, onError) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    try { result.push(transformFn(arr[i], i)); }
    catch (err) { result.push(onError(err, arr[i], i)); }
  }
  return result;
}

/**
 * Завдання 4.40: Метрика виконання функції у блоці finally (Середній рівень)
 * Напишіть функцію executeWithFinallyMetrics(fn, metricsCollector), яка виконує fn(), фіксує статус ('success' або 'error') та час початку, і обов'язково у блоці finally викликає metricsCollector({ status, hasError, errorMsg }).
 * Вимоги:
 * - Встановіть status = 'success'.
 * - У try викличте fn().
 * - У catch запишіть статус 'error' та прокиньте помилку далі.
 * - У finally викличте metricsCollector.
 */
export function executeWithFinallyMetrics(fn, metricsCollector) {
  let status = 'success', hasError = false, errorMsg = null;
  try {
    const result = fn();
    return result;
  } catch (err) {
    status = 'error';
    hasError = true;
    errorMsg = err?.message ?? String(err);
    throw err;
  } finally {
    metricsCollector({ status, hasError, errorMsg });
  }
}


// Catalog metadata and encrypted mentor vault.
export const MODULES = [
  {
    "idx": 1,
    "id": "01-syntax-params-return",
    "title": "Частина 1: Синтаксис функцій, параметри та повернення значень",
    "shortTitle": "1. Синтаксис, параметри та return",
    "desc": "Що таке функція, Function Declaration vs Expression vs Arrow, параметри за замовчуванням, Rest ...args, Early Return, валідація рядків і чисел."
  },
  {
    "idx": 2,
    "id": "02-scope-hoisting-closures",
    "title": "Частина 2: Області видимості, Hoisting та Замикання (з циклами й масивами)",
    "shortTitle": "2. Області видимості та замикання",
    "desc": "Scope (Global, Function, Block), Scope Chain, Hoisting var vs let/const, Closures (замикання), приватний стан, робота з 2D матрицями, циклами й масивами."
  },
  {
    "idx": 3,
    "id": "03-hof-pipelines-patterns",
    "title": "Частина 3: Функції вищого порядку, пайплайни та бойові алгоритми",
    "shortTitle": "3. HOF, пайплайни та алгоритми",
    "desc": "First-Class Citizens, поліфіли map/filter/reduce, конвеєри pipe/compose, каррінг, мемоізація, рекурсія, ASCII-таблиці, бінарний пошук та Circuit Breaker."
  },
  {
    "idx": 4,
    "id": "04-exceptions-error-handling",
    "title": "Частина 4: Винятки та обробка помилок (try...catch...finally, throw)",
    "shortTitle": "4. Винятки та try...catch...finally",
    "desc": "Що таке виняток, типи стандартних помилок (TypeError, RangeError тощо), try catch finally, оператор throw, кастомні класи помилок, defensive programming."
  },
  {
    "idx": 5,
    "id": "05-dom-mini-projects",
    "title": "Частина 5: DOM Міні-проекти (Інтерактивні компоненти та HTML/CSS)",
    "shortTitle": "5. DOM Міні-проекти",
    "desc": "Створення та маніпуляція DOM-елементами, робота з подіями (click, input, change, submit), перемикання класів, таби, модалки, списки задач, форми та анімації."
  }
];

export const ALL_TASKS = [
  {
    "id": "1.1",
    "moduleIdx": 1,
    "name": "simpleGreeting",
    "title": "Оголошення функції (Function Declaration): Привітання",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію simpleGreeting(name), яка повертає рядок 'Привіт, {name}!' або 'Привіт, гостю!' якщо ім'я не передано чи складається лише з пробілів.",
    "reqs": [
      "Перевірте, чи name є непорожнім рядком через trim().",
      "Поверніть шаблонний рядок 'Привіт, {name}!' або 'Привіт, гостю!'."
    ],
    "starterParams": "name",
    "starterBody": "// Поверніть привітання",
    "tests": [
      {
        "expr": "simpleGreeting('Олена')",
        "expected": "Привіт, Олена!"
      },
      {
        "expr": "simpleGreeting('Тарас')",
        "expected": "Привіт, Тарас!"
      },
      {
        "expr": "simpleGreeting('')",
        "expected": "Привіт, гостю!"
      },
      {
        "expr": "simpleGreeting('   ')",
        "expected": "Привіт, гостю!"
      },
      {
        "expr": "simpleGreeting(undefined)",
        "expected": "Привіт, гостю!"
      }
    ]
  },
  {
    "id": "1.2",
    "moduleIdx": 1,
    "name": "calculateRectangleArea",
    "title": "Обчислення площі прямокутника з валідацією",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію calculateRectangleArea(width, height), яка приймає ширину і висоту та повертає площу (width * height). Якщо будь-який з аргументів <= 0 або не є числом — поверніть 0.",
    "reqs": [
      "Перевірте: typeof width === 'number' && typeof height === 'number'.",
      "Перевірте, що обидва аргументи строго більші за 0.",
      "Поверніть добуток або 0."
    ],
    "starterParams": "width, height",
    "starterBody": "// Обчисліть та поверніть площу",
    "tests": [
      {
        "expr": "calculateRectangleArea(5, 10)",
        "expected": 50
      },
      {
        "expr": "calculateRectangleArea(7, 3)",
        "expected": 21
      },
      {
        "expr": "calculateRectangleArea(-5, 10)",
        "expected": 0
      },
      {
        "expr": "calculateRectangleArea(5, 0)",
        "expected": 0
      },
      {
        "expr": "calculateRectangleArea('5', 10)",
        "expected": 0
      }
    ]
  },
  {
    "id": "1.3",
    "moduleIdx": 1,
    "name": "addExpression",
    "title": "Функціональний вираз (Function Expression)",
    "level": "Базовий рівень",
    "goal": "Створіть функціональний вираз, збережений у змінну addExpression, який приймає два числа a та b і повертає їхню суму (a + b). Забезпечте значення за замовчуванням 0 для обох аргументів.",
    "reqs": [
      "Використайте синтаксис: const addExpression = function(a = 0, b = 0) { ... }.",
      "Поверніть a + b."
    ],
    "starterParams": "a = 0, b = 0",
    "starterBody": "// Поверніть суму a та b",
    "tests": [
      {
        "expr": "addExpression(10, 20)",
        "expected": 30
      },
      {
        "expr": "addExpression(5)",
        "expected": 5
      },
      {
        "expr": "addExpression()",
        "expected": 0
      },
      {
        "expr": "addExpression(-5, 5)",
        "expected": 0
      }
    ]
  },
  {
    "id": "1.4",
    "moduleIdx": 1,
    "name": "multiplyArrow",
    "title": "Стрілкова функція (Arrow Function) з неявним поверненням",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію multiplyArrow(x, y), яка перемножує два числа x та y за допомогою компактного синтаксису стрілкової функції (x, y) => x * y.",
    "reqs": [
      "Використайте синтаксис стрілкової функції.",
      "Поверніть x * y."
    ],
    "starterParams": "x, y",
    "starterBody": "// Поверніть x * y",
    "tests": [
      {
        "expr": "multiplyArrow(4, 5)",
        "expected": 20
      },
      {
        "expr": "multiplyArrow(3, -2)",
        "expected": -6
      },
      {
        "expr": "multiplyArrow(0, 100)",
        "expected": 0
      }
    ]
  },
  {
    "id": "1.5",
    "moduleIdx": 1,
    "name": "formatPriceCurrency",
    "title": "Форматування рядка валюти (Функції + Рядки)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію formatPriceCurrency(amount, currency = 'грн'), яка приймає число і повертає рядок формату '150.00 грн' (округлення до 2 знаків після коми через .toFixed(2)). Якщо передано некоректне число — поверніть '0.00 грн'.",
    "reqs": [
      "Перевірте, чи є amount числом.",
      "Використайте amount.toFixed(2).",
      "Сформуйте рядок `${formatted} ${currency}`."
    ],
    "starterParams": "amount, currency = 'грн'",
    "starterBody": "// Відформатуйте ціну з валютою",
    "tests": [
      {
        "expr": "formatPriceCurrency(150)",
        "expected": "150.00 грн"
      },
      {
        "expr": "formatPriceCurrency(49.9, '$')",
        "expected": "49.90 $"
      },
      {
        "expr": "formatPriceCurrency(null)",
        "expected": "0.00 грн"
      }
    ]
  },
  {
    "id": "1.6",
    "moduleIdx": 1,
    "name": "getUserRoleAccess",
    "title": "Раннє повернення (Early Return / Guard Clauses)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію getUserRoleAccess(role), яка повертає рівень доступу: 'admin' -> 'full', 'manager' -> 'limited', 'guest' -> 'read-only', для будь-яких інших значень — 'forbidden'. Використайте патерн Guard Clause.",
    "reqs": [
      "Використайте ранній вихід (early return) для кожної ролі.",
      "Обробіть нерядкові або невідомі значення, повернувши 'forbidden'."
    ],
    "starterParams": "role",
    "starterBody": "// Поверніть рівень доступу за роллю",
    "tests": [
      {
        "expr": "getUserRoleAccess('admin')",
        "expected": "full"
      },
      {
        "expr": "getUserRoleAccess('manager')",
        "expected": "limited"
      },
      {
        "expr": "getUserRoleAccess('guest')",
        "expected": "read-only"
      },
      {
        "expr": "getUserRoleAccess('hacker')",
        "expected": "forbidden"
      },
      {
        "expr": "getUserRoleAccess(null)",
        "expected": "forbidden"
      }
    ]
  },
  {
    "id": "1.7",
    "moduleIdx": 1,
    "name": "createConfigObject",
    "title": "Повернення об'єкта зі стрілкової функції: ({ ... })",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createConfigObject(host, port, ssl = false), яка повертає об'єкт конфігурації: { host, port, ssl, url }. Де url сформовано як `${ssl ? 'https' : 'http'}://${host}:${port}`.",
    "reqs": [
      "Сформуйте властивості: host, port, ssl, url.",
      "Поверніть готовий об'єкт."
    ],
    "starterParams": "host, port, ssl = false",
    "starterBody": "// Поверніть об'єкт конфігурації",
    "tests": [
      {
        "expr": "createConfigObject('localhost', 3000)",
        "expected": {
          "host": "localhost",
          "port": 3000,
          "ssl": false,
          "url": "http://localhost:3000"
        }
      },
      {
        "expr": "createConfigObject('supabase.co', 443, true)",
        "expected": {
          "host": "supabase.co",
          "port": 443,
          "ssl": true,
          "url": "https://supabase.co:443"
        }
      }
    ]
  },
  {
    "id": "1.8",
    "moduleIdx": 1,
    "name": "sumAllArgs",
    "title": "Залишок параметрів (Rest Parameters: ...numbers)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію sumAllArgs(...numbers), яка приймає довільну кількість числових аргументів через rest-параметр ...numbers і повертає їхню суму. Якщо аргументи не передані — поверніть 0.",
    "reqs": [
      "Використайте rest-параметр ...numbers.",
      "Просумуйте лише валідні числа.",
      "Поверніть суму."
    ],
    "starterParams": "...numbers",
    "starterBody": "// Просумуйте всі передані аргументи",
    "tests": [
      {
        "expr": "sumAllArgs(1, 2, 3, 4, 5)",
        "expected": 15
      },
      {
        "expr": "sumAllArgs(10, -5, 20)",
        "expected": 25
      },
      {
        "expr": "sumAllArgs()",
        "expected": 0
      },
      {
        "expr": "sumAllArgs(10, 'invalid', null, 5)",
        "expected": 15
      }
    ]
  },
  {
    "id": "1.9",
    "moduleIdx": 1,
    "name": "formatFullName",
    "title": "Форматування ПІБ з параметрами за замовчуванням",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію formatFullName(firstName, lastName = '', middleName = ''), яка об'єднує складові імені в один рядок. Якщо firstName порожній — поверніть 'Анонім'.",
    "reqs": [
      "Якщо firstName порожній — поверніть 'Анонім'.",
      "Зберіть непорожні частини [firstName, middleName, lastName].",
      "Об'єднайте через один пробіл."
    ],
    "starterParams": "firstName, lastName = '', middleName = ''",
    "starterBody": "// Відформатуйте повне ім'я",
    "tests": [
      {
        "expr": "formatFullName('Іван', 'Франко', 'Якович')",
        "expected": "Іван Якович Франко"
      },
      {
        "expr": "formatFullName('Тарас', 'Шевченко')",
        "expected": "Тарас Шевченко"
      },
      {
        "expr": "formatFullName('')",
        "expected": "Анонім"
      }
    ]
  },
  {
    "id": "1.10",
    "moduleIdx": 1,
    "name": "clampNumber",
    "title": "Обмеження числа в діапазоні (Clamp pattern)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію clampNumber(value, min, max), яка обмежує число value в межах [min, max].",
    "reqs": [
      "Якщо value < min, повертається min.",
      "Якщо value > max, повертається max.",
      "Інакше повертається value."
    ],
    "starterParams": "value, min, max",
    "starterBody": "// Обмежте число в діапазоні",
    "tests": [
      {
        "expr": "clampNumber(15, 0, 10)",
        "expected": 10
      },
      {
        "expr": "clampNumber(-5, 0, 10)",
        "expected": 0
      },
      {
        "expr": "clampNumber(7, 0, 10)",
        "expected": 7
      }
    ]
  },
  {
    "id": "1.11",
    "moduleIdx": 1,
    "name": "repeatStringFunction",
    "title": "Повторення рядка через цикл у функції (Функції + Рядки + Цикли)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію repeatStringFunction(str, count, delimiter = ''), яка за допомогою циклу for повторює рядок str рівно count разів через роздільник delimiter. Якщо count <= 0 — поверніть ''.",
    "reqs": [
      "Використайте цикл for.",
      "З'єднайте копії рядка через delimiter.",
      "Поверніть отриманий рядок."
    ],
    "starterParams": "str, count, delimiter = ''",
    "starterBody": "// Повторіть рядок count разів",
    "tests": [
      {
        "expr": "repeatStringFunction('JS', 3, '-')",
        "expected": "JS-JS-JS"
      },
      {
        "expr": "repeatStringFunction('code', 2)",
        "expected": "codecode"
      },
      {
        "expr": "repeatStringFunction('test', 0)",
        "expected": ""
      }
    ]
  },
  {
    "id": "1.12",
    "moduleIdx": 1,
    "name": "countVowelsInString",
    "title": "Підрахунок голосних літер (Функції + Цикл + Рядки)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію countVowelsInString(str), яка приймає рядок і за допомогою циклу підраховує кількість голосних літер (латинських a, e, i, o, u та українських а, е, є, и, і, ї, о, у, ю, я) незалежно від регістру.",
    "reqs": [
      "Пройдіться циклом по символах рядка.",
      "Перевірте, чи є символ голосною.",
      "Поверніть загальну кількість."
    ],
    "starterParams": "str",
    "starterBody": "// Порахуйте кількість голосних літер",
    "tests": [
      {
        "expr": "countVowelsInString('JavaScript')",
        "expected": 3
      },
      {
        "expr": "countVowelsInString('Київ')",
        "expected": 2
      },
      {
        "expr": "countVowelsInString('sky')",
        "expected": 0
      },
      {
        "expr": "countVowelsInString('')",
        "expected": 0
      }
    ]
  },
  {
    "id": "1.13",
    "moduleIdx": 1,
    "name": "isPalindromeFunction",
    "title": "Перевірка паліндрому через функцію",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію isPalindromeFunction(word), яка перевіряє, чи є слово паліндромом (читається однаково вперед і назад). Ігноруйте регістр.",
    "reqs": [
      "Приведіть рядок до нижнього регістру.",
      "Порівняйте символи з початку і кінця циклом або перевернутим рядком.",
      "Поверніть true або false."
    ],
    "starterParams": "word",
    "starterBody": "// Перевірте чи слово є паліндромом",
    "tests": [
      {
        "expr": "isPalindromeFunction('Radar')",
        "expected": true
      },
      {
        "expr": "isPalindromeFunction('level')",
        "expected": true
      },
      {
        "expr": "isPalindromeFunction('supabase')",
        "expected": false
      }
    ]
  },
  {
    "id": "1.14",
    "moduleIdx": 1,
    "name": "discountCalculator",
    "title": "Калькулятор вартості зі знижкою та промокодом",
    "level": "Середній рівень",
    "goal": "Напишіть функцію discountCalculator(price, discountPercent, promoCode = null), яка обчислює фінальну вартість. Якщо promoCode === 'SUPABASE', додається додаткова фіксована знижка 100 грн після відсотка. Ціна не може бути < 0.",
    "reqs": [
      "Обчисліть ціну зі знижкою.",
      "Якщо promoCode === 'SUPABASE', відніміть 100.",
      "Поверніть число не менше 0."
    ],
    "starterParams": "price, discountPercent, promoCode = null",
    "starterBody": "// Обчисліть фінальну вартість",
    "tests": [
      {
        "expr": "discountCalculator(1000, 10)",
        "expected": 900
      },
      {
        "expr": "discountCalculator(1000, 10, 'SUPABASE')",
        "expected": 800
      },
      {
        "expr": "discountCalculator(80, 0, 'SUPABASE')",
        "expected": 0
      }
    ]
  },
  {
    "id": "1.15",
    "moduleIdx": 1,
    "name": "isFunction",
    "title": "Перевірка чи значення є функцією: typeof === 'function'",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію isFunction(val), яка повертає true, якщо передане значення є функцією, і false для всіх інших типів.",
    "reqs": [
      "Використайте typeof val === 'function'.",
      "Поверніть булеве значення."
    ],
    "starterParams": "val",
    "starterBody": "// Перевірте чи val є функцією",
    "tests": [
      {
        "expr": "isFunction(() => {})",
        "expected": true
      },
      {
        "expr": "isFunction(function test() {})",
        "expected": true
      },
      {
        "expr": "isFunction('function')",
        "expected": false
      },
      {
        "expr": "isFunction(null)",
        "expected": false
      }
    ]
  },
  {
    "id": "1.16",
    "moduleIdx": 1,
    "name": "safeInvoke",
    "title": "Безпечний виклик функції (Safe Invocation)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію safeInvoke(fn, ...args), яка перевіряє, чи є перший аргумент функцією. Якщо так — викликає fn(...args) і повертає результат, інакше повертає null.",
    "reqs": [
      "Якщо typeof fn === 'function': поверніть fn(...args).",
      "Інакше поверніть null."
    ],
    "starterParams": "fn, ...args",
    "starterBody": "// Викличте fn якщо вона валідна або поверніть null",
    "tests": [
      {
        "expr": "safeInvoke((a, b) => a + b, 5, 7)",
        "expected": 12
      },
      {
        "expr": "safeInvoke(x => x.toUpperCase(), 'supabase')",
        "expected": "SUPABASE"
      },
      {
        "expr": "safeInvoke(null, 1, 2)",
        "expected": null
      }
    ]
  },
  {
    "id": "1.17",
    "moduleIdx": 1,
    "name": "createMathOperation",
    "title": "Фабрика арифметичних операцій за типом",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createMathOperation(opName), яка приймає назву ('add', 'subtract', 'multiply', 'divide') і повертає відповідну бінарну функцію (a, b) => result. Для невідомої операції поверніть null.",
    "reqs": [
      "Реалізуйте операції add, subtract, multiply, divide.",
      "Для невідомих поверніть null."
    ],
    "starterParams": "opName",
    "starterBody": "// Поверніть функцію відповідної операції",
    "tests": [
      {
        "expr": "createMathOperation('add')(10, 5)",
        "expected": 15
      },
      {
        "expr": "createMathOperation('multiply')(4, 5)",
        "expected": 20
      },
      {
        "expr": "createMathOperation('divide')(20, 4)",
        "expected": 5
      },
      {
        "expr": "createMathOperation('unknown')",
        "expected": null
      }
    ]
  },
  {
    "id": "1.18",
    "moduleIdx": 1,
    "name": "validatePasswordStrength",
    "title": "Валідація пароля (Функція + Рядки + Регулярні вирази)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію validatePasswordStrength(password), яка повертає об'єкт { isValid: boolean, errors: string[] }. Вимоги: довжина >= 8, містить цифру, містить велику літеру.",
    "reqs": [
      "Перевірте довжину >= 8.",
      "Перевірте наявність хоча б 1 цифри та 1 великої літери.",
      "Поверніть об'єкт { isValid, errors }."
    ],
    "starterParams": "password",
    "starterBody": "// Перевірте пароль та поверніть звіт",
    "tests": [
      {
        "expr": "validatePasswordStrength('SuperPass2026')",
        "expected": {
          "isValid": true,
          "errors": []
        }
      },
      {
        "expr": "validatePasswordStrength('short')",
        "expected": {
          "isValid": false,
          "errors": [
            "Мінімум 8 символів",
            "Має містити хоча б одну цифру",
            "Має містити хоча б одну велику літеру"
          ]
        }
      }
    ]
  },
  {
    "id": "1.19",
    "moduleIdx": 1,
    "name": "createMultiplier",
    "title": "Фабрика функцій-множників (Function returning function)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createMultiplier(factor), яка повертає функцію (number) => number * factor.",
    "reqs": [
      "Поверніть функцію number => number * factor."
    ],
    "starterParams": "factor",
    "starterBody": "// Поверніть функцію-множник",
    "tests": [
      {
        "expr": "createMultiplier(3)(10)",
        "expected": 30
      },
      {
        "expr": "createMultiplier(2)(7)",
        "expected": 14
      }
    ]
  },
  {
    "id": "1.20",
    "moduleIdx": 1,
    "name": "flipArguments",
    "title": "Інверсія порядку аргументів (Flip pattern)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію flipArguments(fn), яка приймає функцію fn(a, b) і повертає нову функцію, що викликає fn(b, a).",
    "reqs": [
      "Поверніть функцію (a, b) => fn(b, a)."
    ],
    "starterParams": "fn",
    "starterBody": "// Поверніть функцію з інвертованими аргументами",
    "tests": [
      {
        "expr": "flipArguments((a, b) => a - b)(5, 20)",
        "expected": 15
      },
      {
        "expr": "flipArguments((a, b) => a / b)(2, 10)",
        "expected": 5
      }
    ]
  },
  {
    "id": "1.21",
    "moduleIdx": 1,
    "name": "extractWordsLongerThan",
    "title": "Фільтрація слів за довжиною (Функції + Рядки + Масиви)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію extractWordsLongerThan(text, minLength), яка розбиває рядок на слова (за пробілами) і повертає масив слів, довжина яких строго більша за minLength.",
    "reqs": [
      "Очистіть краї рядка та розбийте за /\\s+/.",
      "Відфільтруйте слова за умовою word.length > minLength.",
      "Поверніть масив слів."
    ],
    "starterParams": "text, minLength",
    "starterBody": "// Поверніть масив слів довше minLength",
    "tests": [
      {
        "expr": "extractWordsLongerThan('JavaScript is super fast and awesome', 4)",
        "expected": [
          "JavaScript",
          "super",
          "awesome"
        ]
      },
      {
        "expr": "extractWordsLongerThan('Short words only', 10)",
        "expected": []
      }
    ]
  },
  {
    "id": "1.22",
    "moduleIdx": 1,
    "name": "maskCreditCardFunction",
    "title": "Маскування банківської картки всередині функції",
    "level": "Середній рівень",
    "goal": "Напишіть функцію maskCreditCardFunction(cardNumber), яка приймає 16-значний номер картки і повертає рядок '1234-****-****-3456'. Якщо цифр не 16 — повертає вихідний рядок.",
    "reqs": [
      "Очистіть номер від дефісів і пробілів.",
      "Якщо цифр не 16 — поверніть вхідне значення.",
      "Сформуйте рядок `${first4}-****-****-${last4}`."
    ],
    "starterParams": "cardNumber",
    "starterBody": "// Замаскуйте номер картки",
    "tests": [
      {
        "expr": "maskCreditCardFunction('1234-5678-9012-3456')",
        "expected": "1234-****-****-3456"
      },
      {
        "expr": "maskCreditCardFunction('1111222233334444')",
        "expected": "1111-****-****-4444"
      },
      {
        "expr": "maskCreditCardFunction('123')",
        "expected": "123"
      }
    ]
  },
  {
    "id": "1.23",
    "moduleIdx": 1,
    "name": "countOccurrencesInArray",
    "title": "Підрахунок входжень елемента (Функції + Масиви + Цикли)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію countOccurrencesInArray(arr, target), яка за допомогою циклу for або for...of підраховує, скільки разів значення target зустрічається у масиві arr.",
    "reqs": [
      "Пройдіться циклом по масиву arr.",
      "Підрахуйте всі елементи, що строго дорівнюють target.",
      "Поверніть кількість."
    ],
    "starterParams": "arr, target",
    "starterBody": "// Підрахуйте входження target",
    "tests": [
      {
        "expr": "countOccurrencesInArray(['a', 'b', 'a', 'c', 'a'], 'a')",
        "expected": 3
      },
      {
        "expr": "countOccurrencesInArray([1, 2, 3, 2, 1], 2)",
        "expected": 2
      },
      {
        "expr": "countOccurrencesInArray([1, 2, 3], 99)",
        "expected": 0
      }
    ]
  },
  {
    "id": "1.24",
    "moduleIdx": 1,
    "name": "generateRangeArray",
    "title": "Генерація послідовності чисел циклом (Функція + Цикл + Масив)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію generateRangeArray(start, end, step = 1), яка генерує та повертає масив чисел від start до end включно з кроком step. Якщо start > end або step <= 0 — поверніть [].",
    "reqs": [
      "Якщо start > end або step <= 0, поверніть [].",
      "Заповніть масив циклом for (let i = start; i <= end; i += step).",
      "Поверніть сформований масив."
    ],
    "starterParams": "start, end, step = 1",
    "starterBody": "// Згенеруйте масив чисел діапазону",
    "tests": [
      {
        "expr": "generateRangeArray(1, 5)",
        "expected": [
          1,
          2,
          3,
          4,
          5
        ]
      },
      {
        "expr": "generateRangeArray(0, 10, 2)",
        "expected": [
          0,
          2,
          4,
          6,
          8,
          10
        ]
      },
      {
        "expr": "generateRangeArray(5, 1)",
        "expected": []
      }
    ]
  },
  {
    "id": "1.25",
    "moduleIdx": 1,
    "name": "sumArrayElements",
    "title": "Сума елементів масиву через функцію з циклом",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію sumArrayElements(numbers), яка приймає масив чисел і за допомогою циклу for або while повертає їхню суму. Нечислові значення ігноруйте.",
    "reqs": [
      "Якщо numbers не масив — поверніть 0.",
      "Пройдіться циклом по елементах.",
      "Поверніть загальну суму."
    ],
    "starterParams": "numbers",
    "starterBody": "// Поверніть суму елементів масиву",
    "tests": [
      {
        "expr": "sumArrayElements([10, 20, 30])",
        "expected": 60
      },
      {
        "expr": "sumArrayElements([5, 'test', 15, null])",
        "expected": 20
      },
      {
        "expr": "sumArrayElements([])",
        "expected": 0
      }
    ]
  },
  {
    "id": "1.26",
    "moduleIdx": 1,
    "name": "reverseArrayManual",
    "title": "Реверс масиву вручну за допомогою циклу",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію reverseArrayManual(arr), яка приймає масив і повертає новий перевернутий масив БЕЗ використання вбудованого .reverse().",
    "reqs": [
      "Не використовуйте arr.reverse().",
      "Пройдіться циклом від arr.length - 1 до 0.",
      "Поверніть новий масив."
    ],
    "starterParams": "arr",
    "starterBody": "// Переверніть масив циклом",
    "tests": [
      {
        "expr": "reverseArrayManual([1, 2, 3, 4])",
        "expected": [
          4,
          3,
          2,
          1
        ]
      },
      {
        "expr": "reverseArrayManual(['a', 'b', 'c'])",
        "expected": [
          "c",
          "b",
          "a"
        ]
      },
      {
        "expr": "reverseArrayManual([])",
        "expected": []
      }
    ]
  },
  {
    "id": "1.27",
    "moduleIdx": 1,
    "name": "findMaxInArray",
    "title": "Пошук максимуму в масиві через цикл у функції",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію findMaxInArray(numbers), яка знаходить і повертає найбільше число в масиві за допомогою циклу. Якщо масив порожній — поверніть null.",
    "reqs": [
      "Якщо numbers порожній або не масив — поверніть null.",
      "Знайдіть максимальне значення через цикл for.",
      "Поверніть найбільше число."
    ],
    "starterParams": "numbers",
    "starterBody": "// Знайдіть максимальне число в масиві",
    "tests": [
      {
        "expr": "findMaxInArray([3, 7, 2, 9, 4])",
        "expected": 9
      },
      {
        "expr": "findMaxInArray([-10, -5, -20])",
        "expected": -5
      },
      {
        "expr": "findMaxInArray([])",
        "expected": null
      }
    ]
  },
  {
    "id": "1.28",
    "moduleIdx": 1,
    "name": "filterEvenNumbers",
    "title": "Фільтрація парних чисел циклом",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію filterEvenNumbers(numbers), яка за допомогою циклу for або while відбирає тільки парні числа у новий масив.",
    "reqs": [
      "Не використовуйте вбудований .filter().",
      "Пройдіться циклом і зберіть числа з num % 2 === 0.",
      "Поверніть масив парних чисел."
    ],
    "starterParams": "numbers",
    "starterBody": "// Відфільтруйте парні числа циклом",
    "tests": [
      {
        "expr": "filterEvenNumbers([1, 2, 3, 4, 5, 6])",
        "expected": [
          2,
          4,
          6
        ]
      },
      {
        "expr": "filterEvenNumbers([7, 9, 11])",
        "expected": []
      }
    ]
  },
  {
    "id": "1.29",
    "moduleIdx": 1,
    "name": "formatListString",
    "title": "Форматування масиву рядків у нумерований список",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію formatListString(items), яка приймає масив рядків і за допомогою циклу формує єдиний рядок, де кожен елемент пронумеровано: '1. First\\n2. Second'. Якщо масив порожній — поверніть ''.",
    "reqs": [
      "Пройдіться циклом по елементах.",
      "Сформуйте рядки `${index + 1}. ${item}`.",
      "Об'єднайте через перенос рядка '\\n'."
    ],
    "starterParams": "items",
    "starterBody": "// Сформуйте нумерований список",
    "tests": [
      {
        "expr": "formatListString(['Auth', 'Database', 'Storage'])",
        "expected": "1. Auth\n2. Database\n3. Storage"
      },
      {
        "expr": "formatListString(['Single'])",
        "expected": "1. Single"
      },
      {
        "expr": "formatListString([])",
        "expected": ""
      }
    ]
  },
  {
    "id": "1.30",
    "moduleIdx": 1,
    "name": "capitalizeWordsInSentence",
    "title": "Капіталізація слів у реченні через функцію",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію capitalizeWordsInSentence(sentence), яка розбиває речення на слова, робить першу літеру кожного слова великою через цикл, і зшиває речення назад через пробіл.",
    "reqs": [
      "Розбийте рядок на слова.",
      "Для кожного слова: word[0].toUpperCase() + word.slice(1).toLowerCase().",
      "Об'єднайте назад через пробіл."
    ],
    "starterParams": "sentence",
    "starterBody": "// Капіталізуйте кожне слово в реченні",
    "tests": [
      {
        "expr": "capitalizeWordsInSentence('learn javascript functions')",
        "expected": "Learn Javascript Functions"
      },
      {
        "expr": "capitalizeWordsInSentence('SUPABASE DATABASE')",
        "expected": "Supabase Database"
      }
    ]
  },
  {
    "id": "1.31",
    "moduleIdx": 1,
    "name": "formatCurrencyUAH",
    "title": "Форматування грошової суми у гривнях (UAH)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію formatCurrencyUAH(amount), яка приймає числове значення та повертає рядок формату '1 250.00 ₴'. Якщо передано не число або NaN — повертає '0.00 ₴'.",
    "reqs": [
      "Перевірте typeof amount === 'number' && !Number.isNaN(amount).",
      "Округліть до 2 знаків після коми (toFixed(2)).",
      "Розділіть тисячі пробілом.",
      "Додайте символ ' ₴'."
    ],
    "starterParams": "amount",
    "starterBody": "// Відформатуйте суму у гривнях",
    "tests": [
      {
        "expr": "formatCurrencyUAH(1250)",
        "expected": "1 250.00 ₴"
      },
      {
        "expr": "formatCurrencyUAH(99.5)",
        "expected": "99.50 ₴"
      },
      {
        "expr": "formatCurrencyUAH(1000000)",
        "expected": "1 000 000.00 ₴"
      },
      {
        "expr": "formatCurrencyUAH(null)",
        "expected": "0.00 ₴"
      }
    ]
  },
  {
    "id": "1.32",
    "moduleIdx": 1,
    "name": "pluralizeUk",
    "title": "Відмінювання слів за числівниками (1 яблуко, 2 яблука, 5 яблук)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію pluralizeUk(count, one, few, many), яка обирає правильну граматичну форму слова в залежності від цілого числа count.",
    "reqs": [
      "Врахуйте правила української граматики: закінчення на 1 (крім 11) -> one.",
      "Закінчення на 2, 3, 4 (крім 12, 13, 14) -> few.",
      "Всі інші числа (0, 5-20, тощо) -> many."
    ],
    "starterParams": "count, one, few, many",
    "starterBody": "// Поверніть форму слова залежно від числа",
    "tests": [
      {
        "expr": "pluralizeUk(1, 'студент', 'студенти', 'студентів')",
        "expected": "студент"
      },
      {
        "expr": "pluralizeUk(3, 'студент', 'студенти', 'студентів')",
        "expected": "студенти"
      },
      {
        "expr": "pluralizeUk(5, 'студент', 'студенти', 'студентів')",
        "expected": "студентів"
      },
      {
        "expr": "pluralizeUk(21, 'бал', 'бали', 'балів')",
        "expected": "бал"
      },
      {
        "expr": "pluralizeUk(12, 'бал', 'бали', 'балів')",
        "expected": "балів"
      }
    ]
  },
  {
    "id": "1.33",
    "moduleIdx": 1,
    "name": "maskCreditCard",
    "title": "Маскування номера банківської картки",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію maskCreditCard(cardNumber, maskChar = '*'), яка залишає видимими перші 4 та останні 4 цифри номера, а всі символи між ними замінює на maskChar. Довжина має бути не менше 12 символів, інакше повертає 'INVALID_CARD'.",
    "reqs": [
      "Очистіть рядок від пробілів та дефісів.",
      "Якщо довжина < 12 — return 'INVALID_CARD'.",
      "Залиште перші 4 і останні 4 символи, а середину замаскуйте."
    ],
    "starterParams": "cardNumber, maskChar = '*'",
    "starterBody": "// Замаскуйте номер картки",
    "tests": [
      {
        "expr": "maskCreditCard('4111-2222-3333-4444')",
        "expected": "4111********4444"
      },
      {
        "expr": "maskCreditCard('123456789012', '#')",
        "expected": "1234####9012"
      },
      {
        "expr": "maskCreditCard('12345')",
        "expected": "INVALID_CARD"
      }
    ]
  },
  {
    "id": "1.34",
    "moduleIdx": 1,
    "name": "generateSlug",
    "title": "Генератор URL-slug із рядка заголовка",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію generateSlug(title), яка переводить рядок у нижній регістр, замінює всі пробіли та підкреслення на дефіс, прибирає спеціальні символи (залишає лише літери, цифри та дефіси) і видаляє дублі дефісів.",
    "reqs": [
      "Переведіть у toLowerCase().",
      "Замініть небажані символи на дефіси.",
      "Приберіть подвійні дефіси та дефіси на початку/кінці."
    ],
    "starterParams": "title",
    "starterBody": "// Створіть чистий URL slug",
    "tests": [
      {
        "expr": "generateSlug('JavaScript & React Fundamentals 2026!')",
        "expected": "javascript-react-fundamentals-2026"
      },
      {
        "expr": "generateSlug('  Модуль 7: Функції в JS   ')",
        "expected": "модуль-7-функції-в-js"
      }
    ]
  },
  {
    "id": "1.35",
    "moduleIdx": 1,
    "name": "secondsToHms",
    "title": "Конвертація секунд у читабельний час (HH:MM:SS)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію secondsToHms(seconds), яка приймає кількість секунд і повертає рядок 'ГГ:ХХ:СС' з двозначним заповненням нулями (padStart(2, '0')). Якщо seconds < 0 або не число — повертає '00:00:00'.",
    "reqs": [
      "Обчисліть години, хвилини та залишок секунд.",
      "Доповніть кожне число до 2 знаків через String(n).padStart(2, '0').",
      "Поверніть рядок через двокрапку."
    ],
    "starterParams": "seconds",
    "starterBody": "// Конвертуйте секунди у формат часу",
    "tests": [
      {
        "expr": "secondsToHms(3665)",
        "expected": "01:01:05"
      },
      {
        "expr": "secondsToHms(45)",
        "expected": "00:00:45"
      },
      {
        "expr": "secondsToHms(0)",
        "expected": "00:00:00"
      },
      {
        "expr": "secondsToHms(7200)",
        "expected": "02:00:00"
      }
    ]
  },
  {
    "id": "1.36",
    "moduleIdx": 1,
    "name": "calculateTaxDiscount",
    "title": "Калькулятор знижки з урахуванням ПДВ",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію calculateTaxDiscount(basePrice, discountPercent = 0, taxPercent = 20), яка застосовує знижку до basePrice, а потім нараховує податок. Повертає округлене до 2 знаків число.",
    "reqs": [
      "Ціна зі знижкою = basePrice * (1 - discountPercent / 100).",
      "Ціна з податком = ціна зі знижкою * (1 + taxPercent / 100).",
      "Поверніть число Number(res.toFixed(2))."
    ],
    "starterParams": "basePrice, discountPercent = 0, taxPercent = 20",
    "starterBody": "// Обчисліть фінальну вартість",
    "tests": [
      {
        "expr": "calculateTaxDiscount(100, 10, 20)",
        "expected": 108
      },
      {
        "expr": "calculateTaxDiscount(200, 0, 20)",
        "expected": 240
      },
      {
        "expr": "calculateTaxDiscount(50, 50, 0)",
        "expected": 25
      }
    ]
  },
  {
    "id": "1.37",
    "moduleIdx": 1,
    "name": "clampNumber",
    "title": "Обмеження числа в діапазоні (Clamp Helper)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію clampNumber(val, min, max), яка обмежує число val між мінімальним та максимальним значенням. Якщо val < min — повертає min, якщо val > max — повертає max, інакше val.",
    "reqs": [
      "Використайте Math.min та Math.max або умови if.",
      "Поверніть обмежене число."
    ],
    "starterParams": "val, min, max",
    "starterBody": "// Обмежте число діапазоном",
    "tests": [
      {
        "expr": "clampNumber(15, 0, 10)",
        "expected": 10
      },
      {
        "expr": "clampNumber(-5, 0, 10)",
        "expected": 0
      },
      {
        "expr": "clampNumber(7, 0, 10)",
        "expected": 7
      }
    ]
  },
  {
    "id": "1.38",
    "moduleIdx": 1,
    "name": "isPalindromeText",
    "title": "Перевірка тексту на паліндром без урахування регістру й розділових знаків",
    "level": "Середній рівень",
    "goal": "Напишіть функцію isPalindromeText(text), яка перевіряє, чи є фраза паліндромом (читається однаково вперед і назад). Ігнорує пробіли, коми, крапки та регістр літер.",
    "reqs": [
      "Очистіть рядок: приведіть до нижнього регістру та видаліть усі не-літери/цифри через регулярний вираз.",
      "Порівняйте рядок із його реверсом.",
      "Поверніть true або false."
    ],
    "starterParams": "text",
    "starterBody": "// Перевірте чи фраза є паліндромом",
    "tests": [
      {
        "expr": "isPalindromeText('А роза упала на лапу Азора')",
        "expected": true
      },
      {
        "expr": "isPalindromeText('racecar')",
        "expected": true
      },
      {
        "expr": "isPalindromeText('hello world')",
        "expected": false
      }
    ]
  },
  {
    "id": "1.39",
    "moduleIdx": 1,
    "name": "truncateWords",
    "title": "Обрізання тексту за кількістю слів з трикрапкою",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію truncateWords(text, maxWords = 5), яка розбиває текст на слова. Якщо слів більше за maxWords — повертає перші maxWords слів і додає '...'. Якщо менше або дорівнює — повертає весь текст без змін.",
    "reqs": [
      "Розбийте рядок на слова за пробілами (\\s+).",
      "Порівняйте кількість слів із maxWords.",
      "Поверніть обрізаний рядок з '...' або вихідний рядок."
    ],
    "starterParams": "text, maxWords = 5",
    "starterBody": "// Обріжте текст за кількістю слів",
    "tests": [
      {
        "expr": "truncateWords('Один два три чотири пʼять шість сім', 4)",
        "expected": "Один два три чотири..."
      },
      {
        "expr": "truncateWords('Короткий текст', 5)",
        "expected": "Короткий текст"
      }
    ]
  },
  {
    "id": "1.40",
    "moduleIdx": 1,
    "name": "parseQueryString",
    "title": "Парсинг URL Query String в об'єкт параметрів",
    "level": "Середній рівень",
    "goal": "Напишіть функцію parseQueryString(queryString), яка приймає рядок параметрів URL (наприклад, '?page=2&sort=asc&tab=profile' або 'page=2&sort=asc') і перетворює його на об'єкт { page: '2', sort: 'asc', tab: 'profile' }.",
    "reqs": [
      "Приберіть знак '?' на початку за наявності.",
      "Розбийте за символом '&'.",
      "Розбийте кожну пару за '=' та запишіть у результат."
    ],
    "starterParams": "queryString",
    "starterBody": "// Перетворіть query string в об'єкт",
    "tests": [
      {
        "expr": "parseQueryString('?page=2&sort=asc&tab=profile')",
        "expected": {
          "page": "2",
          "sort": "asc",
          "tab": "profile"
        }
      },
      {
        "expr": "parseQueryString('name=%D0%86%D0%B2%D0%B0%D0%BD&role=admin')",
        "expected": {
          "name": "Іван",
          "role": "admin"
        }
      },
      {
        "expr": "parseQueryString('')",
        "expected": {}
      }
    ]
  },
  {
    "id": "2.1",
    "moduleIdx": 2,
    "name": "createCounter",
    "title": "Класичне замикання (Closure): Незалежний лічильник",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCounter(initial = 0), яка повертає функцію. Кожен виклик цієї повернутої функції повинен збільшувати закриту змінну на 1 та повертати її нове значення.",
    "reqs": [
      "Оголосіть змінну count всередині createCounter.",
      "Поверніть функцію () => ++count.",
      "Кожен екземпляр повинен мати ізольований стан."
    ],
    "starterParams": "initial = 0",
    "starterBody": "// Поверніть функцію-лічильник",
    "tests": [
      {
        "expr": "(() => { const c = createCounter(0); return [c(), c(), c()]; })()",
        "expected": [
          1,
          2,
          3
        ]
      },
      {
        "expr": "(() => { const c1 = createCounter(10); const c2 = createCounter(100); return [c1(), c2(), c1()]; })()",
        "expected": [
          11,
          101,
          12
        ]
      }
    ]
  },
  {
    "id": "2.2",
    "moduleIdx": 2,
    "name": "createBankAccount",
    "title": "Приватний стан банківського рахунку (Private State)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createBankAccount(initialBalance = 0), яка інкапсулює баланс і повертає методи: getBalance(), deposit(amount), withdraw(amount).",
    "reqs": [
      "Баланс повинен зберігатися виключно у замиканні.",
      "deposit додає кошти при amount > 0 і повертає true.",
      "withdraw списує кошти при достатності балансу і повертає true, інакше false."
    ],
    "starterParams": "initialBalance = 0",
    "starterBody": "// Створіть банківський рахунок",
    "tests": [
      {
        "expr": "(() => { const acc = createBankAccount(100); acc.deposit(50); const w1 = acc.withdraw(30); const w2 = acc.withdraw(200); return [acc.getBalance(), w1, w2]; })()",
        "expected": [
          120,
          true,
          false
        ]
      }
    ]
  },
  {
    "id": "2.3",
    "moduleIdx": 2,
    "name": "createUniqueIdGenerator",
    "title": "Генератор послідовних ID з префіксом",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createUniqueIdGenerator(prefix = 'id_'), яка повертає функцію генерації унікального ID. Кожен виклик повертає `${prefix}${seq}` ('id_1', 'id_2'...).",
    "reqs": [
      "Збережіть лічильник у замиканні.",
      "Повертайте рядок виду `${prefix}${seq}`."
    ],
    "starterParams": "prefix = 'id_'",
    "starterBody": "// Поверніть генератор ідентифікаторів",
    "tests": [
      {
        "expr": "(() => { const gen = createUniqueIdGenerator('user_'); return [gen(), gen(), gen()]; })()",
        "expected": [
          "user_1",
          "user_2",
          "user_3"
        ]
      }
    ]
  },
  {
    "id": "2.4",
    "moduleIdx": 2,
    "name": "createListStore",
    "title": "Реактивне сховище списку (Замикання + Масиви)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createListStore(initialItems = []), яка створює приватний масив у замиканні і надає методи: add(item), remove(item), getAll(), count().",
    "reqs": [
      "getAll() повертає копію масиву [...items].",
      "remove(item) видаляє перше входження елемента.",
      "count() повертає поточну кількість елементів."
    ],
    "starterParams": "initialItems = []",
    "starterBody": "// Створіть сховище списку",
    "tests": [
      {
        "expr": "(() => { const s = createListStore(['apple', 'banana']); s.add('cherry'); s.remove('banana'); return [s.getAll(), s.count()]; })()",
        "expected": [
          [
            "apple",
            "cherry"
          ],
          2
        ]
      }
    ]
  },
  {
    "id": "2.5",
    "moduleIdx": 2,
    "name": "createAccumulator",
    "title": "Акумулятор значень через замикання",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createAccumulator(start = 0), яка повертає функцію (val). Кожен виклик додає val до внутрішньої суми і повертає актуальний підсумок.",
    "reqs": [
      "Збережіть суму у замиканні.",
      "Додайте val і поверніть нову суму."
    ],
    "starterParams": "start = 0",
    "starterBody": "// Поверніть акумулятор",
    "tests": [
      {
        "expr": "(() => { const acc = createAccumulator(5); return [acc(10), acc(20), acc(-5)]; })()",
        "expected": [
          15,
          35,
          30
        ]
      }
    ]
  },
  {
    "id": "2.6",
    "moduleIdx": 2,
    "name": "createToggle",
    "title": "Двопозиційний перемикач (Toggle closure)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createToggle(initialState = false), яка повертає функцію. Кожен виклик інвертує стан (true <-> false) та повертає його.",
    "reqs": [
      "Збережіть стан у замиканні.",
      "Інвертуйте стан при виклику."
    ],
    "starterParams": "initialState = false",
    "starterBody": "// Поверніть перемикач",
    "tests": [
      {
        "expr": "(() => { const t = createToggle(false); return [t(), t(), t(), t()]; })()",
        "expected": [
          true,
          false,
          true,
          false
        ]
      }
    ]
  },
  {
    "id": "2.7",
    "moduleIdx": 2,
    "name": "createLimitedCaller",
    "title": "Обмеження кількості викликів (Call Limiter)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createLimitedCaller(fn, maxCalls), яка дозволяє виконати fn не більше maxCalls разів. Після цього повертає рядок 'Call limit reached'.",
    "reqs": [
      "Збережіть лічильник викликів.",
      "Якщо ліміт перевищено — поверніть 'Call limit reached'."
    ],
    "starterParams": "fn, maxCalls",
    "starterBody": "// Обмежте кількість викликів",
    "tests": [
      {
        "expr": "(() => { const l = createLimitedCaller(x => x * 2, 2); return [l(5), l(10), l(15)]; })()",
        "expected": [
          10,
          20,
          "Call limit reached"
        ]
      }
    ]
  },
  {
    "id": "2.8",
    "moduleIdx": 2,
    "name": "createEventTracker",
    "title": "Трекер подій з історією у замиканні (Замикання + Масиви)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createEventTracker(), яка повертає методи: track(eventName, data), getHistory(), reset(). Кожен виклик track додає подію з порядковим номером order.",
    "reqs": [
      "Збережіть історію в масиві.",
      "getHistory() повертає копію масиву.",
      "reset() очищає історію."
    ],
    "starterParams": "",
    "starterBody": "// Створіть трекер подій",
    "tests": [
      {
        "expr": "(() => { const t = createEventTracker(); t.track('click', { btn: 'save' }); t.track('submit'); return t.getHistory(); })()",
        "expected": [
          {
            "eventName": "click",
            "data": {
              "btn": "save"
            },
            "order": 1
          },
          {
            "eventName": "submit",
            "data": null,
            "order": 2
          }
        ]
      }
    ]
  },
  {
    "id": "2.9",
    "moduleIdx": 2,
    "name": "createRateLimiter",
    "title": "Rate Limiter запитів з методом скидання",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createRateLimiter(maxRequests), яка повертає функцію canRequest(). Вона повертає true до maxRequests разів, потім false. Метод canRequest.reset() скидає ліміт.",
    "reqs": [
      "Збережіть лічильник запитів у замиканні.",
      "Додайте метод reset() до функції."
    ],
    "starterParams": "maxRequests",
    "starterBody": "// Створіть Rate Limiter",
    "tests": [
      {
        "expr": "(() => { const r = createRateLimiter(2); const res = [r(), r(), r()]; r.reset(); res.push(r()); return res; })()",
        "expected": [
          true,
          true,
          false,
          true
        ]
      }
    ]
  },
  {
    "id": "2.10",
    "moduleIdx": 2,
    "name": "createStackWithClosure",
    "title": "Стек (LIFO) на замиканнях",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createStackWithClosure(), яка реалізує Стек: push(item), pop(), peek(), isEmpty(), size().",
    "reqs": [
      "Масив стека прихований у замиканні.",
      "pop() повертає останній доданий елемент або undefined."
    ],
    "starterParams": "",
    "starterBody": "// Реалізуйте стек",
    "tests": [
      {
        "expr": "(() => { const s = createStackWithClosure(); s.push(10); s.push(20); const top = s.peek(); const p1 = s.pop(); return [top, p1, s.size(), s.isEmpty()]; })()",
        "expected": [
          20,
          20,
          1,
          false
        ]
      }
    ]
  },
  {
    "id": "2.11",
    "moduleIdx": 2,
    "name": "createQueueWithClosure",
    "title": "Черга (FIFO) на замиканнях",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createQueueWithClosure(), яка реалізує Чергу: enqueue(item), dequeue(), peek(), isEmpty(), size().",
    "reqs": [
      "enqueue додає в кінець черги.",
      "dequeue повертає і видаляє перший елемент."
    ],
    "starterParams": "",
    "starterBody": "// Реалізуйте чергу",
    "tests": [
      {
        "expr": "(() => { const q = createQueueWithClosure(); q.enqueue('A'); q.enqueue('B'); return [q.dequeue(), q.peek(), q.size()]; })()",
        "expected": [
          "A",
          "B",
          1
        ]
      }
    ]
  },
  {
    "id": "2.12",
    "moduleIdx": 2,
    "name": "createIdFilter",
    "title": "Фільтр відкидання повторних ідентифікаторів (Дедуплікація)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createIdFilter(), яка повертає функцію (id) => boolean. Вона повертає true, якщо id бачиться вперше, і false для дублікатів.",
    "reqs": [
      "Використайте Set у замиканні.",
      "Поверніть true для унікальних, false для повторів."
    ],
    "starterParams": "",
    "starterBody": "// Поверніть фільтр дублікатів",
    "tests": [
      {
        "expr": "(() => { const filter = createIdFilter(); return [filter('a'), filter('b'), filter('a'), filter('c')]; })()",
        "expected": [
          true,
          true,
          false,
          true
        ]
      }
    ]
  },
  {
    "id": "2.13",
    "moduleIdx": 2,
    "name": "createCounterWithLimit",
    "title": "Лічильник з діапазонними межами [min, max]",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCounterWithLimit(min, max, start = min), яка надає методи: inc(), dec(), value(). Значення не виходить за межі [min, max].",
    "reqs": [
      "inc() збільшує, але не вище max.",
      "dec() зменшує, але не нижче min."
    ],
    "starterParams": "min, max, start = min",
    "starterBody": "// Створіть лічильник з межами",
    "tests": [
      {
        "expr": "(() => { const c = createCounterWithLimit(0, 3, 2); return [c.inc(), c.inc(), c.dec(), c.dec(), c.dec()]; })()",
        "expected": [
          3,
          3,
          2,
          1,
          0
        ]
      }
    ]
  },
  {
    "id": "2.14",
    "moduleIdx": 2,
    "name": "createSessionTimer",
    "title": "Форматування часу сесії HH:MM:SS через замикання",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createSessionTimer(), яка повертає методи: tick(seconds), getFormattedTime() ('HH:MM:SS'), reset().",
    "reqs": [
      "Збережіть кількість секунд.",
      "Форматуйте через padStart(2, '0')."
    ],
    "starterParams": "",
    "starterBody": "// Створіть таймер сесії",
    "tests": [
      {
        "expr": "(() => { const timer = createSessionTimer(); timer.tick(3665); return timer.getFormattedTime(); })()",
        "expected": "01:01:05"
      },
      {
        "expr": "(() => { const timer = createSessionTimer(); timer.tick(75); return timer.getFormattedTime(); })()",
        "expected": "00:01:15"
      }
    ]
  },
  {
    "id": "2.15",
    "moduleIdx": 2,
    "name": "matrixRowSumFunction",
    "title": "Підрахунок сум рядків двовимірної матриці (Функція + Вкладені цикли)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію matrixRowSumFunction(matrix), яка за допомогою вкладених циклів for обчислює суму кожного рядка 2D-матриці і повертає масив сум. Якщо matrix порожня — поверніть [].",
    "reqs": [
      "Використайте вкладені цикли для обходу рядків та колонок.",
      "Для кожного рядка просумуйте всі числа.",
      "Поверніть масив сум рядків."
    ],
    "starterParams": "matrix",
    "starterBody": "// Обчисліть суму кожного рядка матриці",
    "tests": [
      {
        "expr": "matrixRowSumFunction([[1, 2, 3], [4, 5, 6], [7, 8, 9]])",
        "expected": [
          6,
          15,
          24
        ]
      },
      {
        "expr": "matrixRowSumFunction([[10], [20, 30]])",
        "expected": [
          10,
          50
        ]
      },
      {
        "expr": "matrixRowSumFunction([])",
        "expected": []
      }
    ]
  },
  {
    "id": "2.16",
    "moduleIdx": 2,
    "name": "findMatrixMaxCoordinates",
    "title": "Пошук координат максимуму в матриці",
    "level": "Середній рівень",
    "goal": "Напишіть функцію findMatrixMaxCoordinates(matrix), яка за допомогою циклів знаходить найбільший елемент у 2D-матриці і повертає об'єкт { maxVal, row, col }. Якщо матриця порожня — поверніть null.",
    "reqs": [
      "Пройдіться рядками і стовпчиками вкладеними циклами.",
      "Знайдіть максимальне число та збережіть координати [row, col].",
      "Поверніть { maxVal, row, col } або null."
    ],
    "starterParams": "matrix",
    "starterBody": "// Знайдіть координати максимуму в матриці",
    "tests": [
      {
        "expr": "findMatrixMaxCoordinates([[1, 5, 2], [8, 3, 4]])",
        "expected": {
          "maxVal": 8,
          "row": 1,
          "col": 0
        }
      },
      {
        "expr": "findMatrixMaxCoordinates([[10, 20], [40, 30]])",
        "expected": {
          "maxVal": 40,
          "row": 1,
          "col": 0
        }
      },
      {
        "expr": "findMatrixMaxCoordinates([])",
        "expected": null
      }
    ]
  },
  {
    "id": "2.17",
    "moduleIdx": 2,
    "name": "countWordsFrequencyFunction",
    "title": "Частотний словник слів через функцію (Функції + Рядки + Цикл)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію countWordsFrequencyFunction(text), яка розбиває текст на слова, очищає від розділових знаків, приводить до нижнього регістру та за допомогою циклу рахує частоту появи кожного слова. Повертає об'єкт { word: count }.",
    "reqs": [
      "Приведіть рядок до нижнього регістру та приберіть пунктуацію.",
      "Пройдіться циклом по словах.",
      "Накопичіть частоту в об'єкті."
    ],
    "starterParams": "text",
    "starterBody": "// Порахуйте частоту слів у тексті",
    "tests": [
      {
        "expr": "countWordsFrequencyFunction('Supabase is great, supabase is fast')",
        "expected": {
          "supabase": 2,
          "is": 2,
          "great": 1,
          "fast": 1
        }
      },
      {
        "expr": "countWordsFrequencyFunction('Code, code, CODE!')",
        "expected": {
          "code": 3
        }
      }
    ]
  },
  {
    "id": "2.18",
    "moduleIdx": 2,
    "name": "filterAndSumTransactions",
    "title": "Фільтрація та підсумок транзакцій за типом",
    "level": "Середній рівень",
    "goal": "Напишіть функцію filterAndSumTransactions(transactions, targetType), яка приймає масив об'єктів { type: 'income'|'expense', amount: number } і за допомогою циклу підраховує загальну суму тільки тих транзакцій, де type === targetType.",
    "reqs": [
      "Пройдіться циклом по транзакціях.",
      "Додавайте amount якщо type === targetType.",
      "Поверніть загальну суму."
    ],
    "starterParams": "transactions, targetType",
    "starterBody": "// Підсумуйте транзакції відповідного типу",
    "tests": [
      {
        "expr": "filterAndSumTransactions([{ type: 'income', amount: 1000 }, { type: 'expense', amount: 200 }, { type: 'income', amount: 500 }], 'income')",
        "expected": 1500
      },
      {
        "expr": "filterAndSumTransactions([{ type: 'expense', amount: 50 }, { type: 'expense', amount: 150 }], 'expense')",
        "expected": 200
      },
      {
        "expr": "filterAndSumTransactions([], 'income')",
        "expected": 0
      }
    ]
  },
  {
    "id": "2.19",
    "moduleIdx": 2,
    "name": "chunkArrayFunction",
    "title": "Розбиття масиву на чанки (Пагінація через функцію)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію chunkArrayFunction(arr, size), яка розбиває масив arr на підмасиви розміром size за допомогою циклу for або while. Наприклад: chunk([1, 2, 3, 4, 5], 2) -> [[1, 2], [3, 4], [5]].",
    "reqs": [
      "Якщо size <= 0 або arr не масив — поверніть [].",
      "Розбийте елементи на порції через arr.slice(i, i + size).",
      "Поверніть масив чанків."
    ],
    "starterParams": "arr, size",
    "starterBody": "// Розбийте масив на частини розміром size",
    "tests": [
      {
        "expr": "chunkArrayFunction([1, 2, 3, 4, 5], 2)",
        "expected": [
          [
            1,
            2
          ],
          [
            3,
            4
          ],
          [
            5
          ]
        ]
      },
      {
        "expr": "chunkArrayFunction(['a', 'b', 'c'], 1)",
        "expected": [
          [
            "a"
          ],
          [
            "b"
          ],
          [
            "c"
          ]
        ]
      },
      {
        "expr": "chunkArrayFunction([1, 2], 5)",
        "expected": [
          [
            1,
            2
          ]
        ]
      },
      {
        "expr": "chunkArrayFunction([], 3)",
        "expected": []
      }
    ]
  },
  {
    "id": "2.20",
    "moduleIdx": 2,
    "name": "removeDuplicatesWithLoop",
    "title": "Видалення дублікатів з масиву через цикл у функції",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію removeDuplicatesWithLoop(arr), яка приймає масив і повертає новий масив тільки з унікальними значеннями у порядку їх першої появи за допомогою циклу.",
    "reqs": [
      "Не використовуйте [...new Set(arr)].",
      "Використайте цикл for та перевірку includes/indexOf.",
      "Поверніть масив без дублікатів."
    ],
    "starterParams": "arr",
    "starterBody": "// Видаліть дублікати циклом",
    "tests": [
      {
        "expr": "removeDuplicatesWithLoop([1, 2, 2, 3, 4, 4, 5])",
        "expected": [
          1,
          2,
          3,
          4,
          5
        ]
      },
      {
        "expr": "removeDuplicatesWithLoop(['a', 'b', 'a', 'c'])",
        "expected": [
          "a",
          "b",
          "c"
        ]
      }
    ]
  },
  {
    "id": "2.21",
    "moduleIdx": 2,
    "name": "findCommonElements",
    "title": "Перетин двох масивів (Intersection via loops)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію findCommonElements(arr1, arr2), яка знаходить спільні елементи двох масивів і повертає їх у вигляді масиву унікальних значень.",
    "reqs": [
      "Пройдіться по arr1 і перевірте наявність в arr2.",
      "Переконайтеся, що результат не містить дублікатів.",
      "Поверніть масив спільних елементів."
    ],
    "starterParams": "arr1, arr2",
    "starterBody": "// Знайдіть спільні елементи",
    "tests": [
      {
        "expr": "findCommonElements([1, 2, 3, 4], [3, 4, 5, 6])",
        "expected": [
          3,
          4
        ]
      },
      {
        "expr": "findCommonElements(['a', 'b'], ['c', 'd'])",
        "expected": []
      }
    ]
  },
  {
    "id": "2.22",
    "moduleIdx": 2,
    "name": "buildHtmlListFunction",
    "title": "Генерація HTML-списку з масиву рядків",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію buildHtmlListFunction(items, listType = 'ul'), яка приймає масив рядків і генерує HTML: `<{listType}>\\n  <li>Item 1</li>\\n  <li>Item 2</li>\\n</{listType}>`. Якщо масив порожній — поверніть `<{listType}></{listType}>`.",
    "reqs": [
      "Пройдіться по масиву items циклом.",
      "Огорніть кожен елемент у `  <li>${item}</li>`.",
      "Поверніть сформований HTML рядок."
    ],
    "starterParams": "items, listType = 'ul'",
    "starterBody": "// Згенеруйте HTML-список",
    "tests": [
      {
        "expr": "buildHtmlListFunction(['Home', 'About'])",
        "expected": "<ul>\n  <li>Home</li>\n  <li>About</li>\n</ul>"
      },
      {
        "expr": "buildHtmlListFunction(['Step 1'], 'ol')",
        "expected": "<ol>\n  <li>Step 1</li>\n</ol>"
      },
      {
        "expr": "buildHtmlListFunction([], 'ul')",
        "expected": "<ul></ul>"
      }
    ]
  },
  {
    "id": "2.23",
    "moduleIdx": 2,
    "name": "compressStringRLEFunction",
    "title": "Стиснення рядка RLE через функцію з циклом",
    "level": "Середній рівень",
    "goal": "Напишіть функцію compressStringRLEFunction(str), яка за допомогою циклу реалізує алгоритм стиснення RLE: рахує послідовні однакові символи ('aaabbc' -> 'a3b2c1'). Якщо рядок порожній — поверніть ''.",
    "reqs": [
      "Пройдіться циклом по символах.",
      "Підрахуйте послідовні збіги.",
      "Запишіть символ та кількість."
    ],
    "starterParams": "str",
    "starterBody": "// Стисніть рядок алгоритмом RLE",
    "tests": [
      {
        "expr": "compressStringRLEFunction('aaabbc')",
        "expected": "a3b2c1"
      },
      {
        "expr": "compressStringRLEFunction('wwwwww')",
        "expected": "w6"
      },
      {
        "expr": "compressStringRLEFunction('')",
        "expected": ""
      }
    ]
  },
  {
    "id": "2.24",
    "moduleIdx": 2,
    "name": "parseCsvRowsFunction",
    "title": "Парсинг CSV-рядків у масив об'єктів (Функції + Рядки + Масиви)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію parseCsvRowsFunction(csvText), яка приймає CSV-текст із заголовком ('name,role,age\\nAlex,admin,25\\nOlena,user,22') і повертає масив об'єктів: `[{ name: 'Alex', role: 'admin', age: '25' }, ...]`. Ігноруйте порожні рядки.",
    "reqs": [
      "Розбийте рядок на рядки за перенесенням '\\n'.",
      "Перший рядок — це заголовки полів (keys).",
      "Кожен наступний рядок перетворіть на об'єкт і додайте у масив."
    ],
    "starterParams": "csvText",
    "starterBody": "// Розпарсьте CSV у масив об'єктів",
    "tests": [
      {
        "expr": "parseCsvRowsFunction('name,role\\nAlex,admin\\nOlena,user')",
        "expected": [
          {
            "name": "Alex",
            "role": "admin"
          },
          {
            "name": "Olena",
            "role": "user"
          }
        ]
      },
      {
        "expr": "parseCsvRowsFunction('')",
        "expected": []
      }
    ]
  },
  {
    "id": "2.25",
    "moduleIdx": 2,
    "name": "generatePrimesUpTo",
    "title": "Пошук простих чисел до N (Функції + Вкладені цикли)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію generatePrimesUpTo(limit), яка за допомогою вкладених циклів знаходить усі прості числа (числа > 1, що діляться лише на 1 і на себе) від 2 до limit включно і повертає їх у вигляді масиву.",
    "reqs": [
      "Якщо limit < 2 — поверніть [].",
      "Для кожного числа від 2 до limit перевірте дільники.",
      "Поверніть масив знайдених простих чисел."
    ],
    "starterParams": "limit",
    "starterBody": "// Знайдіть прості числа до limit",
    "tests": [
      {
        "expr": "generatePrimesUpTo(10)",
        "expected": [
          2,
          3,
          5,
          7
        ]
      },
      {
        "expr": "generatePrimesUpTo(20)",
        "expected": [
          2,
          3,
          5,
          7,
          11,
          13,
          17,
          19
        ]
      },
      {
        "expr": "generatePrimesUpTo(1)",
        "expected": []
      }
    ]
  },
  {
    "id": "2.26",
    "moduleIdx": 2,
    "name": "countTargetInNestedArray",
    "title": "Підрахунок елементів у вкладеному 2D масиві",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію countTargetInNestedArray(nestedArr, target), яка за допомогою вкладених циклів підраховує кількість входжень значення target у 2D масиві.",
    "reqs": [
      "Використайте зовнішній та внутрішній цикл.",
      "Підрахуйте всі входження елемента target.",
      "Поверніть загальне число."
    ],
    "starterParams": "nestedArr, target",
    "starterBody": "// Порахуйте входження у 2D масиві",
    "tests": [
      {
        "expr": "countTargetInNestedArray([[1, 2], [2, 3], [2, 2]], 2)",
        "expected": 4
      },
      {
        "expr": "countTargetInNestedArray([['a', 'b'], ['c', 'd']], 'z')",
        "expected": 0
      }
    ]
  },
  {
    "id": "2.27",
    "moduleIdx": 2,
    "name": "sortWordsByLengthFunction",
    "title": "Сортування слів за довжиною (Функції + Рядки + Масиви)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію sortWordsByLengthFunction(words), яка приймає масив слів і повертає новий масив, відсортований за зростанням довжини слова (від найкоротших до найдовших). При однаковій довжині зберігається вихідний порядок.",
    "reqs": [
      "Зробіть копію масиву [...words].",
      "Відсортуйте за критерієм a.length - b.length.",
      "Поверніть відсортований масив."
    ],
    "starterParams": "words",
    "starterBody": "// Відсортуйте слова за довжиною",
    "tests": [
      {
        "expr": "sortWordsByLengthFunction(['elephant', 'cat', 'dog', 'hi'])",
        "expected": [
          "hi",
          "cat",
          "dog",
          "elephant"
        ]
      },
      {
        "expr": "sortWordsByLengthFunction(['a', 'bbb', 'cc'])",
        "expected": [
          "a",
          "cc",
          "bbb"
        ]
      }
    ]
  },
  {
    "id": "2.28",
    "moduleIdx": 2,
    "name": "calculateCartTotalFunction",
    "title": "Розрахунок вартості кошика покупок через функцію",
    "level": "Середній рівень",
    "goal": "Напишіть функцію calculateCartTotalFunction(items, taxRate = 0.2), яка приймає масив товарів `[{ name: 'book', price: 100, qty: 2 }]` та ставку податку taxRate. Обчислює загальну суму товарів (price * qty), додає податок і повертає число, округлене до 2 знаків.",
    "reqs": [
      "Пройдіться циклом і обчисліть проміжну суму subtotal.",
      "Додайте податок: subtotal + (subtotal * taxRate).",
      "Поверніть число, округлене до 2 десяткових знаків."
    ],
    "starterParams": "items, taxRate = 0.2",
    "starterBody": "// Обчисліть фінальну вартість кошика з податком",
    "tests": [
      {
        "expr": "calculateCartTotalFunction([{ name: 'item1', price: 100, qty: 2 }, { name: 'item2', price: 50, qty: 1 }], 0.2)",
        "expected": 300
      },
      {
        "expr": "calculateCartTotalFunction([{ price: 45.5, qty: 2 }], 0)",
        "expected": 91
      },
      {
        "expr": "calculateCartTotalFunction([])",
        "expected": 0
      }
    ]
  },
  {
    "id": "2.29",
    "moduleIdx": 2,
    "name": "findIndexOfElementFunction",
    "title": "Власний алгоритм indexOf через цикл у функції",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію findIndexOfElementFunction(arr, target), яка шукає елемент target у масиві arr за допомогою циклу for і повертає перший індекс входження або -1, якщо елемент відсутній.",
    "reqs": [
      "Не викликайте arr.indexOf().",
      "Пройдіться циклом від 0 до arr.length - 1.",
      "Поверніть індекс збігу або -1."
    ],
    "starterParams": "arr, target",
    "starterBody": "// Реалізуйте ручний пошук індексу",
    "tests": [
      {
        "expr": "findIndexOfElementFunction(['a', 'b', 'c'], 'b')",
        "expected": 1
      },
      {
        "expr": "findIndexOfElementFunction([10, 20, 30], 40)",
        "expected": -1
      }
    ]
  },
  {
    "id": "2.30",
    "moduleIdx": 2,
    "name": "cleanAndJoinWordsFunction",
    "title": "Очищення та склеювання масиву слів у рядок",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію cleanAndJoinWordsFunction(words, separator = ' - '), яка приймає масив слів, видаляє порожні значення і пробіли на краях кожного слова за допомогою циклу, і зшиває їх через separator.",
    "reqs": [
      "Очистіть кожне слово від пробілів trim().",
      "Відкиньте порожні елементи.",
      "Об'єднайте через separator."
    ],
    "starterParams": "words, separator = ' - '",
    "starterBody": "// Очистіть та зшийте слова",
    "tests": [
      {
        "expr": "cleanAndJoinWordsFunction(['  Auth  ', '', '  Database  ', 'Storage  '])",
        "expected": "Auth - Database - Storage"
      },
      {
        "expr": "cleanAndJoinWordsFunction(['One', 'Two'], '/')",
        "expected": "One/Two"
      }
    ]
  },
  {
    "id": "2.31",
    "moduleIdx": 2,
    "name": "createIdGenerator",
    "title": "Замикання: Генератор унікальних ID з префіксом",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createIdGenerator(prefix = 'item'), яка повертає функцію без аргументів. Кожен виклик цієї внутрішньої функції повертає новий унікальний рядок формату '{prefix}_1', '{prefix}_2', '{prefix}_3' тощо.",
    "reqs": [
      "Збережіть лічильник count у замиканні.",
      "Поверніть функцію, що інкрементує count і повертає шаблонний рядок."
    ],
    "starterParams": "prefix = 'item'",
    "starterBody": "// Реалізуйте генератор унікальних ID",
    "tests": [
      {
        "expr": "(() => { const gen = createIdGenerator('user'); return [gen(), gen(), gen()]; })()",
        "expected": [
          "user_1",
          "user_2",
          "user_3"
        ]
      },
      {
        "expr": "(() => { const gen = createIdGenerator('btn'); return [gen(), gen()]; })()",
        "expected": [
          "btn_1",
          "btn_2"
        ]
      }
    ]
  },
  {
    "id": "2.32",
    "moduleIdx": 2,
    "name": "createRunningAverage",
    "title": "Замикання: Обчислення середнього арифметичного на льоту (Moving Average)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createRunningAverage(), яка повертає функцію (num). Щоразу при передачі нового числа вона повертає поточне середнє арифметичне усіх чисел, переданих з моменту створення.",
    "reqs": [
      "Збережіть sum та totalCount у замиканні.",
      "При виклику додавайте num до sum, інкрементуйте totalCount.",
      "Поверніть sum / totalCount."
    ],
    "starterParams": "",
    "starterBody": "// Обчислюйте середнє арифметичне на льоту",
    "tests": [
      {
        "expr": "(() => { const avg = createRunningAverage(); return [avg(10), avg(20), avg(30)]; })()",
        "expected": [
          10,
          15,
          20
        ]
      },
      {
        "expr": "(() => { const avg = createRunningAverage(); return [avg(4), avg(8)]; })()",
        "expected": [
          4,
          6
        ]
      }
    ]
  },
  {
    "id": "2.33",
    "moduleIdx": 2,
    "name": "transposeMatrix",
    "title": "Синтез: 2D Матриці та цикли. Транспонування матриці (рядки у стовпці)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію transposeMatrix(matrix), яка приймає двовимірний масив M x N і повертає нову матрицю N x M, де рядки замінені відповідними стовпцями.",
    "reqs": [
      "Перевірте валідність матриці.",
      "Створіть нову матрицю розмірності matrix[0].length на matrix.length.",
      "Заповніть result[c][r] = matrix[r][c] за допомогою вкладених циклів."
    ],
    "starterParams": "matrix",
    "starterBody": "// Транспонуйте матрицю",
    "tests": [
      {
        "expr": "transposeMatrix([[1, 2, 3], [4, 5, 6]])",
        "expected": [
          [
            1,
            4
          ],
          [
            2,
            5
          ],
          [
            3,
            6
          ]
        ]
      },
      {
        "expr": "transposeMatrix([[1, 2], [3, 4]])",
        "expected": [
          [
            1,
            3
          ],
          [
            2,
            4
          ]
        ]
      }
    ]
  },
  {
    "id": "2.34",
    "moduleIdx": 2,
    "name": "sanitizeObjectKeys",
    "title": "Очищення чутливих ключів в об'єкті (Sanitize Keys)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію sanitizeObjectKeys(obj, blacklist = ['password', 'token', 'secret']), яка повертає копію об'єкта, з якої видалено всі ключі, зазначені у масиві blacklist.",
    "reqs": [
      "Створіть копію об'єкта.",
      "Видаліть ключі, що є у blacklist (без урахування регістру або за точним співпадінням).",
      "Поверніть очищений об'єкт."
    ],
    "starterParams": "obj, blacklist = ['password', 'token', 'secret']",
    "starterBody": "// Видаліть конфіденційні ключі з об'єкта",
    "tests": [
      {
        "expr": "sanitizeObjectKeys({ id: 1, name: 'Іван', password: '123', token: 'xyz' })",
        "expected": {
          "id": 1,
          "name": "Іван"
        }
      },
      {
        "expr": "sanitizeObjectKeys({ apiKey: 'key', SECRET: 'shh' })",
        "expected": {
          "apiKey": "key"
        }
      }
    ]
  },
  {
    "id": "2.35",
    "moduleIdx": 2,
    "name": "createHistoryManager",
    "title": "Замикання: Менеджер історії дій (Undo / Redo)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createHistoryManager(initialState), яка керує станом через замикання: getState(), set(newState), undo(), redo().",
    "reqs": [
      "Збережіть стек past, поточний present та стек future.",
      "set(newVal): зберігає present у past, встановлює present, очищає future.",
      "undo(): повертає попередній стан, переміщуючи present у future.",
      "redo(): повертає скасований стан."
    ],
    "starterParams": "initialState",
    "starterBody": "// Реалізуйте менеджер історії стану",
    "tests": [
      {
        "expr": "(() => { const hm = createHistoryManager('step1'); hm.set('step2'); hm.set('step3'); const u1 = hm.undo(); const u2 = hm.undo(); const r1 = hm.redo(); return [u1, u2, r1, hm.getState()]; })()",
        "expected": [
          "step2",
          "step1",
          "step2",
          "step2"
        ]
      }
    ]
  },
  {
    "id": "2.36",
    "moduleIdx": 2,
    "name": "flattenMatrixBySpiral",
    "title": "Синтез: 2D Матриці та цикли. Спіральний обхід матриці",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію flattenMatrixBySpiral(matrix), яка обходить прямокутну матрицю по спіралі (за годинниковою стрілкою) та повертає одновимірний масив елементів.",
    "reqs": [
      "Відслідковуйте межі: top, bottom, left, right.",
      "Рухайтеся вправо -> вниз -> вліво -> вгору, зсуваючи межі у циклі.",
      "Поверніть масив елементів."
    ],
    "starterParams": "matrix",
    "starterBody": "// Обійдіть матрицю по спіралі",
    "tests": [
      {
        "expr": "flattenMatrixBySpiral([[1, 2, 3], [4, 5, 6], [7, 8, 9]])",
        "expected": [
          1,
          2,
          3,
          6,
          9,
          8,
          7,
          4,
          5
        ]
      },
      {
        "expr": "flattenMatrixBySpiral([[1, 2], [3, 4]])",
        "expected": [
          1,
          2,
          4,
          3
        ]
      }
    ]
  },
  {
    "id": "2.37",
    "moduleIdx": 2,
    "name": "createEventListenerHub",
    "title": "Замикання: Власний Event Emitter (Підписник та сповіщення)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createEventListenerHub(), яка повертає об'єкт з методами: on(event, callback), emit(event, data), off(event, callback).",
    "reqs": [
      "Збережіть мапу подій events Map у замиканні.",
      "on додає обробник, off видаляє конкретний обробник.",
      "emit викликає всі підписані функції для даної події з аргументом data."
    ],
    "starterParams": "",
    "starterBody": "// Реалізуйте менеджер подій",
    "tests": [
      {
        "expr": "(() => { const hub = createEventListenerHub(); const msgs = []; const handler = d => msgs.push(d); hub.on('msg', handler); hub.emit('msg', 'hello'); hub.off('msg', handler); hub.emit('msg', 'ignored'); return msgs; })()",
        "expected": [
          "hello"
        ]
      }
    ]
  },
  {
    "id": "2.38",
    "moduleIdx": 2,
    "name": "countOccurrencesInMatrix",
    "title": "Синтез: 2D Матриці та цикли. Частотний аналіз матриці",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію countOccurrencesInMatrix(matrix, target), яка підраховує, скільки разів значення target зустрічається в усій двовимірній матриці.",
    "reqs": [
      "Використайте вкладені цикли.",
      "Перевірте кожну комірку matrix[r][c] === target.",
      "Поверніть кількість входжень."
    ],
    "starterParams": "matrix, target",
    "starterBody": "// Підрахуйте кількість входжень target у матриці",
    "tests": [
      {
        "expr": "countOccurrencesInMatrix([[1, 2, 1], [3, 1, 4]], 1)",
        "expected": 3
      },
      {
        "expr": "countOccurrencesInMatrix([['a', 'b'], ['c', 'd']], 'z')",
        "expected": 0
      }
    ]
  },
  {
    "id": "2.39",
    "moduleIdx": 2,
    "name": "createVotingSystem",
    "title": "Замикання: Система голосування з фіксацією результатів",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createVotingSystem(), яка керує голосуванням: vote(candidate), getResults(), getWinner().",
    "reqs": [
      "Збережіть голоси в об'єкті votes у замиканні.",
      "vote інкрементує лічильник кандидата.",
      "getWinner повертає ім'я кандидата з найбільшою кількістю голосів."
    ],
    "starterParams": "",
    "starterBody": "// Реалізуйте систему голосування",
    "tests": [
      {
        "expr": "(() => { const vs = createVotingSystem(); vs.vote('Олена'); vs.vote('Тарас'); vs.vote('Олена'); return { res: vs.getResults(), winner: vs.getWinner() }; })()",
        "expected": {
          "res": {
            "Олена": 2,
            "Тарас": 1
          },
          "winner": "Олена"
        }
      }
    ]
  },
  {
    "id": "2.40",
    "moduleIdx": 2,
    "name": "createBatchAggregator",
    "title": "Замикання: Пакетний накопичувач елементів (Batch Flusher)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createBatchAggregator(batchSize = 3, onFlush), яка приймає елементи add(item). Щойно назбиралося batchSize елементів, вона викликає onFlush(batch) і скидає накопичувач.",
    "reqs": [
      "Збережіть масив buffer у замиканні.",
      "Коли buffer.length === batchSize, викличте onFlush([...buffer]) та очистіть buffer.",
      "Додайте метод flush() для примусового скидання залишку."
    ],
    "starterParams": "batchSize = 3, onFlush",
    "starterBody": "// Накопичуйте та скидайте пачки елементів",
    "tests": [
      {
        "expr": "(() => { const batches = []; const agg = createBatchAggregator(2, b => batches.push(b)); agg.add('a'); agg.add('b'); agg.add('c'); agg.flush(); return batches; })()",
        "expected": [
          [
            "a",
            "b"
          ],
          [
            "c"
          ]
        ]
      }
    ]
  },
  {
    "id": "3.1",
    "moduleIdx": 3,
    "name": "customMap",
    "title": "Поліфіл map через функцію вищого порядку (Функції + Масиви)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію customMap(arr, callback), яка емулює роботу Array.prototype.map без використання вбудованого .map(). Вона приймає масив та колбек callback(element, index, arr) і повертає новий масив трансформованих елементів.",
    "reqs": [
      "Не використовуйте вбудований arr.map().",
      "Викличте callback для кожного елемента через цикл.",
      "Поверніть новий масив."
    ],
    "starterParams": "arr, callback",
    "starterBody": "// Реалізуйте аналог Array.prototype.map",
    "tests": [
      {
        "expr": "customMap([1, 2, 3], x => x * 10)",
        "expected": [
          10,
          20,
          30
        ]
      },
      {
        "expr": "customMap(['a', 'b'], (ch, idx) => `${idx}:${ch}`)",
        "expected": [
          "0:a",
          "1:b"
        ]
      },
      {
        "expr": "customMap([], x => x)",
        "expected": []
      }
    ]
  },
  {
    "id": "3.2",
    "moduleIdx": 3,
    "name": "customFilter",
    "title": "Поліфіл filter через функцію вищого порядку",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію customFilter(arr, predicate), яка емулює Array.prototype.filter без виклику вбудованого .filter(). Вона повертає новий масив лише з тими елементами, для яких predicate повернув true.",
    "reqs": [
      "Не використовуйте вбудований arr.filter().",
      "Зберіть елементи, для яких predicate повертає true.",
      "Поверніть новий масив."
    ],
    "starterParams": "arr, predicate",
    "starterBody": "// Реалізуйте аналог Array.prototype.filter",
    "tests": [
      {
        "expr": "customFilter([1, 2, 3, 4, 5], x => x % 2 === 0)",
        "expected": [
          2,
          4
        ]
      },
      {
        "expr": "customFilter(['cat', 'elephant', 'dog'], s => s.length > 3)",
        "expected": [
          "elephant"
        ]
      }
    ]
  },
  {
    "id": "3.3",
    "moduleIdx": 3,
    "name": "customReduce",
    "title": "Поліфіл reduce через функцію вищого порядку",
    "level": "Середній рівень",
    "goal": "Напишіть функцію customReduce(arr, callback, initialValue), яка емулює роботу Array.prototype.reduce. Якщо initialValue не передано — першим акумулятором стає arr[0], а ітерація починається з індексу 1.",
    "reqs": [
      "Не використовуйте вбудований arr.reduce().",
      "Обробіть початкове значення.",
      "Поверніть результат акумуляції."
    ],
    "starterParams": "arr, callback, initialValue",
    "starterBody": "// Реалізуйте аналог Array.prototype.reduce",
    "tests": [
      {
        "expr": "customReduce([1, 2, 3, 4], (sum, n) => sum + n, 0)",
        "expected": 10
      },
      {
        "expr": "customReduce([2, 3, 4], (prod, n) => prod * n)",
        "expected": 24
      }
    ]
  },
  {
    "id": "3.4",
    "moduleIdx": 3,
    "name": "pipe",
    "title": "Функціональний конвеєр: pipe(fn1, fn2, ...)(val)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію pipe(...functions), яка реалізує конвеєр зліва направо: результат кожної функції передається наступній: pipe(f, g, h)(x) === h(g(f(x))). Якщо functions порожній — поверніть (x) => x.",
    "reqs": [
      "Поверніть функцію (initialValue) => result.",
      "Послідовно застосуйте кожну функцію через reduce зліва направо."
    ],
    "starterParams": "...functions",
    "starterBody": "// Реалізуйте конвеєр функцій",
    "tests": [
      {
        "expr": "pipe(x => x + 2, x => x * 3, x => `Result: ${x}`)(4)",
        "expected": "Result: 18"
      },
      {
        "expr": "pipe(s => s.trim(), s => s.toLowerCase(), s => s.replace(/\\s+/g, '-'))('  Learn JS Functions  ')",
        "expected": "learn-js-functions"
      },
      {
        "expr": "pipe()(42)",
        "expected": 42
      }
    ]
  },
  {
    "id": "3.5",
    "moduleIdx": 3,
    "name": "compose",
    "title": "Математична композиція: compose(f, g, h)(x)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію compose(...functions), яка реалізує класичну композицію справа наліво: compose(f, g, h)(x) === f(g(h(x))).",
    "reqs": [
      "Застосуйте функції у зворотному порядку через reduceRight.",
      "Поверніть результат."
    ],
    "starterParams": "...functions",
    "starterBody": "// Реалізуйте композицію справа наліво",
    "tests": [
      {
        "expr": "compose(x => `Value: ${x}`, x => x * 2, x => x + 5)(10)",
        "expected": "Value: 30"
      }
    ]
  },
  {
    "id": "3.6",
    "moduleIdx": 3,
    "name": "curryTwo",
    "title": "Каррінг для бінарної функції (Curry Binary)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію curryTwo(fn), яка перетворює функцію двох аргументів fn(a, b) на карровану форму fn(a)(b).",
    "reqs": [
      "Поверніть функцію a => b => fn(a, b)."
    ],
    "starterParams": "fn",
    "starterBody": "// Карруйте функцію двох аргументів",
    "tests": [
      {
        "expr": "curryTwo((a, b) => a + b)(10)(25)",
        "expected": 35
      },
      {
        "expr": "curryTwo((a, b) => a * b)(7)(6)",
        "expected": 42
      }
    ]
  },
  {
    "id": "3.7",
    "moduleIdx": 3,
    "name": "memoizeUnary",
    "title": "Мемоізація функції одного аргументу (Кешування)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію memoizeUnary(fn), яка кешує результати обчислень для кожного унікального аргументу у замиканні за допомогою Map.",
    "reqs": [
      "Якщо результат є в кеші — поверніть його.",
      "Якщо немає — обчисліть, збережіть у кеш і поверніть."
    ],
    "starterParams": "fn",
    "starterBody": "// Реалізуйте мемоізацію результатів",
    "tests": [
      {
        "expr": "(() => { let count = 0; const square = memoizeUnary(x => { count++; return x * x; }); const r1 = square(5); const r2 = square(5); return [r1, r2, count]; })()",
        "expected": [
          25,
          25,
          1
        ]
      }
    ]
  },
  {
    "id": "3.8",
    "moduleIdx": 3,
    "name": "factorialRecursive",
    "title": "Обчислення факторіалу рекурсивно",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію factorialRecursive(n), яка рекурсивно обчислює факторіал числа n. Базовий випадок: якщо n <= 1, повернути 1. Для n < 0 поверніть null.",
    "reqs": [
      "Якщо n < 0 поверніть null.",
      "Базовий випадок: n <= 1 -> 1.",
      "Рекурсивний виклик: n * factorial(n - 1)."
    ],
    "starterParams": "n",
    "starterBody": "// Обчисліть факторіал рекурсивно",
    "tests": [
      {
        "expr": "factorialRecursive(5)",
        "expected": 120
      },
      {
        "expr": "factorialRecursive(0)",
        "expected": 1
      },
      {
        "expr": "factorialRecursive(1)",
        "expected": 1
      },
      {
        "expr": "factorialRecursive(-3)",
        "expected": null
      }
    ]
  },
  {
    "id": "3.9",
    "moduleIdx": 3,
    "name": "fibonacciRecursive",
    "title": "Числа Фібоначчі рекурсивно",
    "level": "Середній рівень",
    "goal": "Напишіть функцію fibonacciRecursive(n), яка повертає n-те число Фібоначчі (F(0) = 0, F(1) = 1, F(2) = 1, F(3) = 2, F(4) = 3, F(5) = 5, F(6) = 8). Для n < 0 поверніть 0.",
    "reqs": [
      "Для n <= 0 поверніть 0, для n === 1 поверніть 1.",
      "Розрахуйте значення циклом або рекурсією."
    ],
    "starterParams": "n",
    "starterBody": "// Поверніть n-те число Фібоначчі",
    "tests": [
      {
        "expr": "fibonacciRecursive(0)",
        "expected": 0
      },
      {
        "expr": "fibonacciRecursive(1)",
        "expected": 1
      },
      {
        "expr": "fibonacciRecursive(6)",
        "expected": 8
      },
      {
        "expr": "fibonacciRecursive(10)",
        "expected": 55
      }
    ]
  },
  {
    "id": "3.10",
    "moduleIdx": 3,
    "name": "deepFlattenRecursive",
    "title": "Рекурсивне вирівнювання глибоких масивів",
    "level": "Середній рівень",
    "goal": "Напишіть функцію deepFlattenRecursive(arr), яка рекурсивно розгортає вкладений масив будь-якої глибини в одновимірний масив.",
    "reqs": [
      "Не використовуйте .flat().",
      "Рекурсивно розгортайте елементи, якщо вони є масивами."
    ],
    "starterParams": "arr",
    "starterBody": "// Рекурсивно вирівняйте масив",
    "tests": [
      {
        "expr": "deepFlattenRecursive([1, [2, [3, [4]], 5]])",
        "expected": [
          1,
          2,
          3,
          4,
          5
        ]
      },
      {
        "expr": "deepFlattenRecursive([[1, 2], [3, 4]])",
        "expected": [
          1,
          2,
          3,
          4
        ]
      },
      {
        "expr": "deepFlattenRecursive([])",
        "expected": []
      }
    ]
  },
  {
    "id": "3.11",
    "moduleIdx": 3,
    "name": "sumNestedTree",
    "title": "Рекурсивний підрахунок суми дерева об'єктів",
    "level": "Середній рівень",
    "goal": "Напишіть функцію sumNestedTree(node), яка приймає вузол дерева `{ value: 10, children: [...] }` і рекурсивно обчислює суму значень value кореня та всіх його нащадків.",
    "reqs": [
      "Якщо node невалідна — поверніть 0.",
      "Додайте value та суми всіх дітей у node.children."
    ],
    "starterParams": "node",
    "starterBody": "// Обчисліть суму всіх вузлів дерева",
    "tests": [
      {
        "expr": "sumNestedTree({ value: 10, children: [{ value: 5, children: [] }, { value: 15, children: [{ value: 20 }] }] })",
        "expected": 50
      },
      {
        "expr": "sumNestedTree(null)",
        "expected": 0
      }
    ]
  },
  {
    "id": "3.12",
    "moduleIdx": 3,
    "name": "findInObjectRecursive",
    "title": "Рекурсивний пошук ключа у глибокому об'єкті",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію findInObjectRecursive(obj, targetKey), яка рекурсивно шукає ключ targetKey у глибоко вкладеному об'єкті і повертає його значення.",
    "reqs": [
      "Перевірте пряму наявність targetKey in obj.",
      "Якщо ні — рекурсивно обійдіть усі вкладені об'єкти."
    ],
    "starterParams": "obj, targetKey",
    "starterBody": "// Знайдіть ключ у вкладеному об'єкті",
    "tests": [
      {
        "expr": "findInObjectRecursive({ a: 1, b: { c: 2, d: { secret: 'supabase_key' } } }, 'secret')",
        "expected": "supabase_key"
      },
      {
        "expr": "findInObjectRecursive({ user: { id: 101 } }, 'id')",
        "expected": 101
      },
      {
        "expr": "findInObjectRecursive({ a: 1 }, 'missing')"
      }
    ]
  },
  {
    "id": "3.13",
    "moduleIdx": 3,
    "name": "groupByKey",
    "title": "Групування елементів за ключем селектора (Функції + Масиви)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію groupByKey(arr, keySelector), яка групує елементи масиву в об'єкт списків `{ groupKey: [items...] }`, де ключ визначається функцією keySelector(item).",
    "reqs": [
      "Пройдіться циклом по елементах.",
      "Отримайте ключ групи через keySelector(item).",
      "Згрупуйте елементи у відповідні масиви."
    ],
    "starterParams": "arr, keySelector",
    "starterBody": "// Згрупуйте елементи за ключем",
    "tests": [
      {
        "expr": "groupByKey(['one', 'two', 'three', 'four'], s => s.length)",
        "expected": {
          "3": [
            "one",
            "two"
          ],
          "4": [
            "four"
          ],
          "5": [
            "three"
          ]
        }
      },
      {
        "expr": "groupByKey([{ role: 'admin', name: 'A' }, { role: 'user', name: 'B' }, { role: 'admin', name: 'C' }], u => u.role)",
        "expected": {
          "admin": [
            {
              "role": "admin",
              "name": "A"
            },
            {
              "role": "admin",
              "name": "C"
            }
          ],
          "user": [
            {
              "role": "user",
              "name": "B"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "3.14",
    "moduleIdx": 3,
    "name": "partitionArray",
    "title": "Розбиття масиву за предикатом: [pass, fail]",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію partitionArray(arr, predicate), яка розділяє масив на два масиви: [passArray, failArray].",
    "reqs": [
      "pass містить елементи, для яких predicate === true.",
      "fail містить решту елементів.",
      "Поверніть [pass, fail]."
    ],
    "starterParams": "arr, predicate",
    "starterBody": "// Розділіть масив на дві групи",
    "tests": [
      {
        "expr": "partitionArray([1, 2, 3, 4, 5, 6], n => n % 2 === 0)",
        "expected": [
          [
            2,
            4,
            6
          ],
          [
            1,
            3,
            5
          ]
        ]
      },
      {
        "expr": "partitionArray(['cat', 'elephant', 'dog'], s => s.length > 3)",
        "expected": [
          [
            "elephant"
          ],
          [
            "cat",
            "dog"
          ]
        ]
      }
    ]
  },
  {
    "id": "3.15",
    "moduleIdx": 3,
    "name": "curryDynamic",
    "title": "Універсальний авто-каррінг за арністю функції",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію curryDynamic(fn), яка перетворює функцію будь-якої арності на автокарровану (якщо аргументів достатньо — викликає fn, інакше повертає функцію очікування).",
    "reqs": [
      "Порівняйте зібрані аргументи з fn.length.",
      "Поверніть результат або функцію накопичення."
    ],
    "starterParams": "fn",
    "starterBody": "// Реалізуйте авто-каррінг",
    "tests": [
      {
        "expr": "curryDynamic((a, b, c) => a + b + c)(1)(2)(3)",
        "expected": 6
      },
      {
        "expr": "curryDynamic((a, b, c) => a + b + c)(1, 2)(3)",
        "expected": 6
      },
      {
        "expr": "curryDynamic((a, b, c) => a + b + c)(1, 2, 3)",
        "expected": 6
      }
    ]
  },
  {
    "id": "3.16",
    "moduleIdx": 3,
    "name": "mapObjectValues",
    "title": "Трансформація значень об'єкта через колбек",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію mapObjectValues(obj, fn), яка приймає об'єкт obj і функцію fn(value, key) та повертає новий об'єкт із трансформованими значеннями.",
    "reqs": [
      "Пройдіться по записах Object.entries(obj).",
      "Запишіть res[k] = fn(v, k).",
      "Поверніть новий об'єкт."
    ],
    "starterParams": "obj, fn",
    "starterBody": "// Трансформуйте значення об'єкта",
    "tests": [
      {
        "expr": "mapObjectValues({ a: 1, b: 2, c: 3 }, x => x * 10)",
        "expected": {
          "a": 10,
          "b": 20,
          "c": 30
        }
      },
      {
        "expr": "mapObjectValues({ name: 'supabase' }, s => s.toUpperCase())",
        "expected": {
          "name": "SUPABASE"
        }
      }
    ]
  },
  {
    "id": "3.17",
    "moduleIdx": 3,
    "name": "filterObjectEntries",
    "title": "Фільтрація полів об'єкта за предикатом",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію filterObjectEntries(obj, predicate), яка повертає новий об'єкт, що містить тільки ті пари [key, value], для яких predicate(value, key) повернув true.",
    "reqs": [
      "Залиште лише пари, де predicate(v, k) === true.",
      "Поверніть новий об'єкт."
    ],
    "starterParams": "obj, predicate",
    "starterBody": "// Відфільтруйте поля об'єкта",
    "tests": [
      {
        "expr": "filterObjectEntries({ a: 10, b: 5, c: 20 }, v => v >= 10)",
        "expected": {
          "a": 10,
          "c": 20
        }
      },
      {
        "expr": "filterObjectEntries({ id: 1, _secret: 'x' }, (v, k) => !k.startsWith('_'))",
        "expected": {
          "id": 1
        }
      }
    ]
  },
  {
    "id": "3.18",
    "moduleIdx": 3,
    "name": "partialApply",
    "title": "Часткове застосування аргументів (Partial Application)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію partialApply(fn, ...fixedArgs), яка повертає нову функцію (...remainingArgs) => fn(...fixedArgs, ...remainingArgs).",
    "reqs": [
      "Зафіксуйте fixedArgs.",
      "Поверніть функцію з рештою аргументів."
    ],
    "starterParams": "fn, ...fixedArgs",
    "starterBody": "// Реалізуйте часткове застосування аргументів",
    "tests": [
      {
        "expr": "partialApply((a, b, c) => a + b + c, 10, 20)(30)",
        "expected": 60
      },
      {
        "expr": "partialApply((prefix, str) => `${prefix}: ${str}`, 'LOG')('Error found')",
        "expected": "LOG: Error found"
      }
    ]
  },
  {
    "id": "3.19",
    "moduleIdx": 3,
    "name": "groupAnagramsFunction",
    "title": "Групування анаграм (Функції + Рядки + Масиви + Цикли)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію groupAnagramsFunction(words), яка приймає масив слів і групує анаграми в окремі підмасиви: `[['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]`.",
    "reqs": [
      "Для кожного слова відсортуйте літери [...word].sort().join('').",
      "Використайте відсортований рядок як ключ у Map.",
      "Поверніть масив згрупованих масивів анаграм."
    ],
    "starterParams": "words",
    "starterBody": "// Згрупуйте анаграми в підмасиви",
    "tests": [
      {
        "expr": "groupAnagramsFunction(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])",
        "expected": [
          [
            "eat",
            "tea",
            "ate"
          ],
          [
            "tan",
            "nat"
          ],
          [
            "bat"
          ]
        ]
      },
      {
        "expr": "groupAnagramsFunction(['listen', 'silent', 'hello'])",
        "expected": [
          [
            "listen",
            "silent"
          ],
          [
            "hello"
          ]
        ]
      }
    ]
  },
  {
    "id": "3.20",
    "moduleIdx": 3,
    "name": "zipWith",
    "title": "Функціональне зшивання масивів: zipWith(fn, arr1, arr2)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію zipWith(fn, arr1, arr2), яка попарно об'єднує елементи двох масивів за допомогою функції fn(arr1[i], arr2[i]).",
    "reqs": [
      "Пройдіться циклом до довжини коротшого масиву.",
      "Поверніть масив результатів fn(arr1[i], arr2[i])."
    ],
    "starterParams": "fn, arr1, arr2",
    "starterBody": "// Попарно зшийте два масиви",
    "tests": [
      {
        "expr": "zipWith((a, b) => a + b, [1, 2, 3], [10, 20, 30, 40])",
        "expected": [
          11,
          22,
          33
        ]
      },
      {
        "expr": "zipWith((k, v) => `${k}=${v}`, ['name', 'age'], ['Alex', 25])",
        "expected": [
          "name=Alex",
          "age=25"
        ]
      }
    ]
  },
  {
    "id": "3.21",
    "moduleIdx": 3,
    "name": "cleanAndSortWordsFunction",
    "title": "Очищення та алфавітне сортування слів у реченні",
    "level": "Середній рівень",
    "goal": "Напишіть функцію cleanAndSortWordsFunction(text), яка приймає рядок тексту, видаляє знаки пунктуації, розбиває на слова, приводить до нижнього регістру, видаляє дублікати циклом та повертає масив слів, відсортованих за алфавітом.",
    "reqs": [
      "Видаліть знаки пунктуації та розбийте за /\\s+/.",
      "Залиште тільки унікальні слова в нижньому регістрі.",
      "Відсортуйте за алфавітом .sort() і поверніть результат."
    ],
    "starterParams": "text",
    "starterBody": "// Очистіть, дедуплікуйте та відсортуйте слова",
    "tests": [
      {
        "expr": "cleanAndSortWordsFunction('Banana, apple, banana! Cherry, apple.')",
        "expected": [
          "apple",
          "banana",
          "cherry"
        ]
      },
      {
        "expr": "cleanAndSortWordsFunction('zebra ant lion ant')",
        "expected": [
          "ant",
          "lion",
          "zebra"
        ]
      }
    ]
  },
  {
    "id": "3.22",
    "moduleIdx": 3,
    "name": "formatAsciiTableFunction",
    "title": "Побудова ASCII-таблиці з масиву рядків (Функція + Рядки + Цикли)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію formatAsciiTableFunction(headers, rows), яка приймає масив назв колонок headers та 2D-масив rows і повертає відформатований рядок таблиці формату: `| ID | Name |\\n|----|------|\\n| 1  | Alex |`.",
    "reqs": [
      "Обчисліть максимальну ширину кожної колонки.",
      "Доповніть кожне значення пробілами справа через padEnd.",
      "Сформуйте рядок заголовків, роздільник з дефісів та рядки даних."
    ],
    "starterParams": "headers, rows",
    "starterBody": "// Згенеруйте ASCII таблицю",
    "tests": [
      {
        "expr": "formatAsciiTableFunction(['ID', 'Name'], [[1, 'Alex'], [2, 'Olena']])",
        "expected": "| ID | Name  |\n|----|-------|\n| 1  | Alex  |\n| 2  | Olena |"
      },
      {
        "expr": "formatAsciiTableFunction(['Code'], [['JS'], ['TS']])",
        "expected": "| Code |\n|------|\n| JS   |\n| TS   |"
      }
    ]
  },
  {
    "id": "3.23",
    "moduleIdx": 3,
    "name": "binarySearchFunction",
    "title": "Бінарний пошук у відсортованому масиві (Binary Search)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію binarySearchFunction(sortedArr, target), яка реалізує алгоритм бінарного пошуку за допомогою циклу while. Повертає індекс знайденого target або -1, якщо елемент відсутній.",
    "reqs": [
      "Використайте покажчики low = 0 та high = sortedArr.length - 1.",
      "У циклі while (low <= high) обчислюйте mid.",
      "Поверніть індекс або -1."
    ],
    "starterParams": "sortedArr, target",
    "starterBody": "// Реалізуйте бінарний пошук",
    "tests": [
      {
        "expr": "binarySearchFunction([10, 20, 30, 40, 50, 60], 40)",
        "expected": 3
      },
      {
        "expr": "binarySearchFunction([1, 3, 5, 7, 9], 1)",
        "expected": 0
      },
      {
        "expr": "binarySearchFunction([2, 4, 6], 5)",
        "expected": -1
      }
    ]
  },
  {
    "id": "3.24",
    "moduleIdx": 3,
    "name": "createBatchTransformer",
    "title": "Пакетне перетворення колекції за ланцюжком правил",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createBatchTransformer(...transformFns), яка повертає функцію transformAll(items). Для кожного елемента послідовно викликаються всі transformFns.",
    "reqs": [
      "Об'єднайте transformFns у пайплайн для кожного елемента.",
      "Поверніть масив трансформованих елементів."
    ],
    "starterParams": "...transformFns",
    "starterBody": "// Поверніть пакетний перетворювач",
    "tests": [
      {
        "expr": "createBatchTransformer(x => x.trim(), x => x.toUpperCase(), x => `[${x}]`)(['  alex  ', '  olena '])",
        "expected": [
          "[ALEX]",
          "[OLENA]"
        ]
      }
    ]
  },
  {
    "id": "3.25",
    "moduleIdx": 3,
    "name": "createMiddlewarePipeline",
    "title": "Пайплайн проміжних обробників (Middleware Pattern)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createMiddlewarePipeline(), яка реалізує патерн Middleware: метод use(fn) додає обробник fn(context, next). Метод run(context) послідовно запускає обробники.",
    "reqs": [
      "Збережіть чергу мідлварів у замиканні.",
      "Реалізуйте виклик наступного обробника через next().",
      "Поверніть фінальний об'єкт контексту."
    ],
    "starterParams": "",
    "starterBody": "// Реалізуйте конвеєр middleware",
    "tests": [
      {
        "expr": "(() => { const p = createMiddlewarePipeline(); p.use((ctx, next) => { ctx.a = 1; next(); }); p.use((ctx, next) => { ctx.b = ctx.a + 2; next(); }); return p.run({}); })()",
        "expected": {
          "a": 1,
          "b": 3
        }
      }
    ]
  },
  {
    "id": "3.26",
    "moduleIdx": 3,
    "name": "measureExecutionTime",
    "title": "Профілювання часу виконання функції",
    "level": "Середній рівень",
    "goal": "Напишіть функцію measureExecutionTime(fn, ...args), яка викликає fn(...args) та повертає об'єкт `{ result: any, durationMs: number }`.",
    "reqs": [
      "Зафіксуйте час початку.",
      "Викличте fn(...args).",
      "Поверніть об'єкт { result, durationMs: >= 0 }."
    ],
    "starterParams": "fn, ...args",
    "starterBody": "// Виміряйте час виконання функції",
    "tests": [
      {
        "expr": "(() => { const r = measureExecutionTime((a, b) => a + b, 10, 20); return [r.result, typeof r.durationMs === 'number']; })()",
        "expected": [
          30,
          true
        ]
      }
    ]
  },
  {
    "id": "3.27",
    "moduleIdx": 3,
    "name": "createObservableValue",
    "title": "Реактивна змінна з відслідковуванням змін",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createObservableValue(initialValue), яка створює реактивну змінну: get(), set(newValue), watch(callback). При зміні викликаються всі callback(newValue, oldValue).",
    "reqs": [
      "Збережіть значення та масив слухачів.",
      "Сповіщайте слухачів лише коли newValue !== oldValue."
    ],
    "starterParams": "initialValue",
    "starterBody": "// Реалізуйте реактивну змінну",
    "tests": [
      {
        "expr": "(() => { const obs = createObservableValue(100); const changes = []; obs.watch((next, prev) => changes.push(`${prev}->${next}`)); obs.set(150); obs.set(150); obs.set(200); return changes; })()",
        "expected": [
          "100->150",
          "150->200"
        ]
      }
    ]
  },
  {
    "id": "3.28",
    "moduleIdx": 3,
    "name": "createSafeFallback",
    "title": "Патерн Fallback (Безпечне резервне значення при винятку)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createSafeFallback(fn, fallbackValue), яка повертає функцію, що перехоплює будь-які помилки у fn(...args) і замість падіння повертає fallbackValue.",
    "reqs": [
      "Огорніть виклик у try/catch.",
      "Поверніть результат або fallbackValue."
    ],
    "starterParams": "fn, fallbackValue",
    "starterBody": "// Поверніть функцію з резервним значенням",
    "tests": [
      {
        "expr": "createSafeFallback(str => JSON.parse(str), {})('{\"valid\":true}')",
        "expected": {
          "valid": true
        }
      },
      {
        "expr": "createSafeFallback(str => JSON.parse(str), { error: true })('invalid_json')",
        "expected": {
          "error": true
        }
      }
    ]
  },
  {
    "id": "3.29",
    "moduleIdx": 3,
    "name": "createLazyEvaluator",
    "title": "Ледаче обчислення (Lazy Evaluation)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createLazyEvaluator(computeFn), яка відкладає виконання computeFn до першого виклику .value(), кешує результат, а метод .isEvaluated() показує статус.",
    "reqs": [
      "Обчисліть значення лише під час першого виклику .value().",
      "Кешуйте результат для наступних викликів."
    ],
    "starterParams": "computeFn",
    "starterBody": "// Реалізуйте відкладене обчислення",
    "tests": [
      {
        "expr": "(() => { let runs = 0; const lazy = createLazyEvaluator(() => { runs++; return 999; }); const b = lazy.isEvaluated(); const v1 = lazy.value(); const v2 = lazy.value(); return [b, v1, v2, lazy.isEvaluated(), runs]; })()",
        "expected": [
          false,
          999,
          999,
          true,
          1
        ]
      }
    ]
  },
  {
    "id": "3.30",
    "moduleIdx": 3,
    "name": "trampoline",
    "title": "Уникнення переповнення стека: Трамплін (Trampoline Pattern)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію trampoline(fn), яка виконує рекурсивну функцію через цикл while (typeof result === 'function'), запобігаючи переповненню стека викликів.",
    "reqs": [
      "Виконайте початковий виклик fn(...args).",
      "Поки результат є функцією: результат = результат().",
      "Поверніть кінцеве значення."
    ],
    "starterParams": "fn",
    "starterBody": "// Реалізуйте трамплін",
    "tests": [
      {
        "expr": "(() => { const countDec = trampoline((n, sum = 0) => n <= 0 ? sum : () => countDec(n - 1, sum + n)); return countDec(100); })()",
        "expected": 5050
      }
    ]
  },
  {
    "id": "3.31",
    "moduleIdx": 3,
    "name": "createCircuitBreaker",
    "title": "Патерн Circuit Breaker (Автоматичний запобіжник збоїв)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createCircuitBreaker(fn, failureThreshold = 3), яка після failureThreshold послідовних збоїв переходить у стан OPEN і повертає 'Circuit Open: Service Unavailable'.",
    "reqs": [
      "Збережіть лічильник послідовних збоїв.",
      "Якщо ліміт перевищено — повертайте статус блокування."
    ],
    "starterParams": "fn, failureThreshold = 3",
    "starterBody": "// Реалізуйте Circuit Breaker",
    "tests": [
      {
        "expr": "(() => { const failing = () => { throw new Error('fail'); }; const cb = createCircuitBreaker(failing, 2); const r1 = cb(); const r2 = cb(); const r3 = cb(); return [r1, r2, r3]; })()",
        "expected": [
          "Execution Failed",
          "Execution Failed",
          "Circuit Open: Service Unavailable"
        ]
      }
    ]
  },
  {
    "id": "3.32",
    "moduleIdx": 3,
    "name": "createPluginManager",
    "title": "Модульна система плагінів (Micro-kernel architecture)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createPluginManager(), яка керує плагінами та хуками: registerPlugin(pluginObj), addHook(hookName, fn), triggerHook(hookName, payload).",
    "reqs": [
      "registerPlugin викликає plugin.install(manager).",
      "triggerHook послідовно пропускає payload крізь зареєстровані хуки."
    ],
    "starterParams": "",
    "starterBody": "// Реалізуйте систему плагінів",
    "tests": [
      {
        "expr": "(() => { const pm = createPluginManager(); pm.registerPlugin({ name: 'uppercase', install: m => m.addHook('format', s => s.toUpperCase()) }); pm.registerPlugin({ name: 'tag', install: m => m.addHook('format', s => `<tag>${s}</tag>`) }); return pm.triggerHook('format', 'supabase'); })()",
        "expected": "<tag>SUPABASE</tag>"
      }
    ]
  },
  {
    "id": "3.33",
    "moduleIdx": 3,
    "name": "createDebounce",
    "title": "HOF: Декоратор Debounce (Відкладення виконання)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createDebounce(fn, delayMs = 300), яка повертає функцію, що відкладає виконання fn доти, доки не мине delayMs мілісекунд з моменту останнього виклику.",
    "reqs": [
      "Збережіть timerId у замиканні.",
      "При кожному виклику очищайте попередній clearTimeout(timerId).",
      "Встановлюйте новий setTimeout."
    ],
    "starterParams": "fn, delayMs = 300",
    "starterBody": "// Реалізуйте debounce декоратор",
    "tests": [
      {
        "expr": "(() => { let called = 0; const debounced = createDebounce(() => { called++; }, 50); debounced(); debounced(); return typeof debounced === 'function'; })()",
        "expected": true
      }
    ]
  },
  {
    "id": "3.34",
    "moduleIdx": 3,
    "name": "createThrottle",
    "title": "HOF: Декоратор Throttle (Обмеження частоти викликів)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createThrottle(fn, intervalMs = 200), яка гарантує, що fn викликається не частіше ніж один раз на intervalMs мілісекунд.",
    "reqs": [
      "Збережіть lastCallTime у замиканні.",
      "Якщо Date.now() - lastCallTime >= intervalMs — виконуйте fn і оновлюйте час."
    ],
    "starterParams": "fn, intervalMs = 200",
    "starterBody": "// Реалізуйте throttle декоратор",
    "tests": [
      {
        "expr": "(() => { let count = 0; const throttled = createThrottle(() => ++count, 100); const r1 = throttled(); const r2 = throttled(); return [r1, r2, count]; })()",
        "expected": [
          1,
          null,
          1
        ]
      }
    ]
  },
  {
    "id": "3.35",
    "moduleIdx": 3,
    "name": "deepCloneObject",
    "title": "Рекурсія: Глибоке клонування об'єкта (Deep Clone)",
    "level": "Просунутий рівень",
    "goal": "Напишіть рекурсивну функцію deepCloneObject(obj), яка створює повну глибоку копію довільного вкладеного об'єкта чи масиву, копіюючи всі рівні без посилань на оригінал.",
    "reqs": [
      "Якщо obj не є об'єктом або null — повертайте його без змін (базовий випадок).",
      "Обробіть масиви через obj.map(deepCloneObject).",
      "Обробіть об'єкти через рекурсивний прохід по ключах."
    ],
    "starterParams": "obj",
    "starterBody": "// Створіть глибоку копію об'єкта",
    "tests": [
      {
        "expr": "(() => { const original = { a: 1, b: { c: [2, 3] } }; const copy = deepCloneObject(original); copy.b.c.push(4); return { origLen: original.b.c.length, copyLen: copy.b.c.length }; })()",
        "expected": {
          "origLen": 2,
          "copyLen": 3
        }
      }
    ]
  },
  {
    "id": "3.36",
    "moduleIdx": 3,
    "name": "findFileInTree",
    "title": "Рекурсія: Пошук файлу у файловій системі (Tree Search)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію findFileInTree(treeNode, filename), яка шукає файл у структурі папок { name: 'src', type: 'dir', children: [...] }. Повертає повний шлях 'src/components/Button.js' або null.",
    "reqs": [
      "Якщо поточний вузол є файлом і назва збігається — поверніть node.name.",
      "Якщо це папка — рекурсивно обійдіть children.",
      "Формуйте шлях через '/'. Якщо не знайдено — return null."
    ],
    "starterParams": "treeNode, filename",
    "starterBody": "// Знайдіть файл у дереві каталогів",
    "tests": [
      {
        "expr": "findFileInTree({ name: 'root', type: 'dir', children: [{ name: 'app.js', type: 'file' }, { name: 'src', type: 'dir', children: [{ name: 'index.html', type: 'file' }] }] }, 'index.html')",
        "expected": "root/src/index.html"
      },
      {
        "expr": "findFileInTree({ name: 'root', type: 'dir', children: [] }, 'missing.txt')",
        "expected": null
      }
    ]
  },
  {
    "id": "3.37",
    "moduleIdx": 3,
    "name": "zipArraysWith",
    "title": "HOF: Попарне об'єднання масивів за функцією (zipWith)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію zipArraysWith(arr1, arr2, combineFn), яка попарно бере елементи arr1[i] та arr2[i], пропускає їх крізь combineFn(a, b) і повертає новий масив. Довжина дорівнює найкоротшому з двох масивів.",
    "reqs": [
      "Визначте довжину minLen = Math.min(arr1.length, arr2.length).",
      "У циклі викличте combineFn(arr1[i], arr2[i]).",
      "Поверніть результуючий масив."
    ],
    "starterParams": "arr1, arr2, combineFn",
    "starterBody": "// Об'єднайте масиви попарно за допомогою функції",
    "tests": [
      {
        "expr": "zipArraysWith([1, 2, 3], [10, 20, 30], (a, b) => a + b)",
        "expected": [
          11,
          22,
          33
        ]
      },
      {
        "expr": "zipArraysWith(['Олена', 'Тарас'], [95, 88], (n, s) => `${n}: ${s}`)",
        "expected": [
          "Олена: 95",
          "Тарас: 88"
        ]
      }
    ]
  },
  {
    "id": "3.38",
    "moduleIdx": 3,
    "name": "createPriorityQueue",
    "title": "Патерни: Черга з пріоритетами (Priority Queue)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createPriorityQueue(), яка створює чергу задач: enqueue(item, priority), dequeue(), peek(), isEmpty(). dequeue повертає елемент з найвищим пріоритетом (найменше число = вищий пріоритет).",
    "reqs": [
      "Збережіть масив items у замиканні.",
      "При enqueue вставляйте або сортуйте за priority.",
      "dequeue видаляє та повертає перший елемент."
    ],
    "starterParams": "",
    "starterBody": "// Реалізуйте чергу з пріоритетом",
    "tests": [
      {
        "expr": "(() => { const pq = createPriorityQueue(); pq.enqueue('task_low', 10); pq.enqueue('task_urgent', 1); pq.enqueue('task_med', 5); return [pq.dequeue(), pq.dequeue(), pq.dequeue()]; })()",
        "expected": [
          "task_urgent",
          "task_med",
          "task_low"
        ]
      }
    ]
  },
  {
    "id": "3.39",
    "moduleIdx": 3,
    "name": "createEventBus",
    "title": "Патерни: Шина подій з підтримкою once (одноразові підписки)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createEventBus(), яка підтримує: on(event, fn), once(event, fn), emit(event, payload). Метод once повинен спрацювати лише один раз і автоматично відписатися.",
    "reqs": [
      "Збережіть обробники в Map.",
      "once загортає функцію у внутрішній обробник, який видаляє себе після першого виклику.",
      "emit передає payload усім активним обробникам."
    ],
    "starterParams": "",
    "starterBody": "// Реалізуйте шину подій з підтримкою once",
    "tests": [
      {
        "expr": "(() => { const bus = createEventBus(); let count = 0; bus.once('greet', () => { count++; }); bus.emit('greet'); bus.emit('greet'); return count; })()",
        "expected": 1
      }
    ]
  },
  {
    "id": "3.40",
    "moduleIdx": 3,
    "name": "flattenDeepArray",
    "title": "Рекурсія: Глибоке розгортання вкладених масивів (Flat Polyfill)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію flattenDeepArray(arr), яка рекурсивно перетворює багатовимірний масив будь-якої глибини вкладеності [1, [2, [3, [4, [5]]]]] у плоский одновимірний масив [1, 2, 3, 4, 5].",
    "reqs": [
      "Пройдіть по елементах через цикл або reduce.",
      "Якщо елемент Array.isArray -> рекурсивний виклик.",
      "Поверніть одновимірний масив."
    ],
    "starterParams": "arr",
    "starterBody": "// Розгорніть масив довільної вкладеності",
    "tests": [
      {
        "expr": "flattenDeepArray([1, [2, [3, [4, 5]]]])",
        "expected": [
          1,
          2,
          3,
          4,
          5
        ]
      },
      {
        "expr": "flattenDeepArray([[1], [[2]], [[[3]]]])",
        "expected": [
          1,
          2,
          3
        ]
      }
    ]
  },
  {
    "id": "3.41",
    "moduleIdx": 3,
    "name": "asyncTaskWaterfall",
    "title": "Патерни: Послідовне виконання синхронних задач (Waterfall Runner)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію asyncTaskWaterfall(initialVal, tasksArray), яка по черзі пропускає результат виконання попередньої задачі як аргумент для наступної tasksArray[i](prevResult).",
    "reqs": [
      "Збережіть curr = initialVal.",
      "Пройдіться циклом по tasksArray.",
      "Поверніть кінцевий результат."
    ],
    "starterParams": "initialVal, tasksArray",
    "starterBody": "// Послідовно передайте значення крізь масив функцій",
    "tests": [
      {
        "expr": "asyncTaskWaterfall(5, [x => x * 2, x => x + 10, x => `${x} грн`])",
        "expected": "20 грн"
      }
    ]
  },
  {
    "id": "3.42",
    "moduleIdx": 3,
    "name": "createLazyRange",
    "title": "Генераторні функції / Ітератори: Лінивий генератор діапазону (Lazy Range)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createLazyRange(start, end, step = 1), яка повертає ітерований об'єкт { next() }, що генерує числа по черзі без попереднього створення всього масиву в пам'яті.",
    "reqs": [
      "Збережіть поточне значення curr = start.",
      "Метод next() повертає { value, done }.",
      "Коли curr > end — встановлює done: true."
    ],
    "starterParams": "start, end, step = 1",
    "starterBody": "// Реалізуйте лінивий ітератор діапазону",
    "tests": [
      {
        "expr": "(() => { const range = createLazyRange(1, 5, 2); return [range.next(), range.next(), range.next(), range.next()]; })()",
        "expected": [
          {
            "value": 1,
            "done": false
          },
          {
            "value": 3,
            "done": false
          },
          {
            "value": 5,
            "done": false
          },
          {
            "done": true
          }
        ]
      }
    ]
  },
  {
    "id": "4.1",
    "moduleIdx": 4,
    "name": "safeJsonParse",
    "title": "Безпечний парсинг JSON (try...catch): fallback значення",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію safeJsonParse(jsonString, fallback = null), яка намагається розпарсити рядок через JSON.parse(). Якщо виникає помилка синтаксису (SyntaxError) або будь-яка інша — повертає fallback значення замість аварійної зупинки програми.",
    "reqs": [
      "Огорніть JSON.parse(jsonString) у блок try.",
      "У блоці catch поверніть значення fallback.",
      "Якщо парсинг успішний — поверніть отриманий результат."
    ],
    "starterParams": "jsonString, fallback = null",
    "starterBody": "// Реалізуйте безпечний парсинг JSON",
    "tests": [
      {
        "expr": "safeJsonParse('{\"name\":\"Анна\",\"age\":22}')",
        "expected": {
          "name": "Анна",
          "age": 22
        }
      },
      {
        "expr": "safeJsonParse('[1, 2, 3]')",
        "expected": [
          1,
          2,
          3
        ]
      },
      {
        "expr": "safeJsonParse('{invalid_json}', {})",
        "expected": {}
      },
      {
        "expr": "safeJsonParse('undefined', 'DEFAULT')",
        "expected": "DEFAULT"
      },
      {
        "expr": "safeJsonParse('true')",
        "expected": true
      }
    ]
  },
  {
    "id": "4.2",
    "moduleIdx": 4,
    "name": "validatePositiveNumber",
    "title": "Генерація винятку: оператор throw та TypeError",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію validatePositiveNumber(val), яка перевіряє, чи є val числом і чи є воно строго більше за 0. Якщо ні — функція повинна викинути помилку: throw new TypeError('Значення має бути додатним числом'). Якщо валідація пройдена — повертає val.",
    "reqs": [
      "Перевірте: typeof val === 'number' && !Number.isNaN(val) && val > 0.",
      "Якщо умова не виконується — викиньте TypeError з вказаним повідомленням.",
      "Поверніть val у разі успіху."
    ],
    "starterParams": "val",
    "starterBody": "// Перевірте число та згенеруйте TypeError у разі помилки",
    "tests": [
      {
        "expr": "validatePositiveNumber(42)",
        "expected": 42
      },
      {
        "expr": "validatePositiveNumber(3.14)",
        "expected": 3.14
      },
      {
        "expr": "(() => { try { validatePositiveNumber(-5); return 'NO_THROW'; } catch(e) { return e instanceof TypeError ? e.message : 'WRONG_TYPE'; } })()",
        "expected": "Значення має бути додатним числом"
      },
      {
        "expr": "(() => { try { validatePositiveNumber('10'); return 'NO_THROW'; } catch(e) { return e instanceof TypeError ? e.message : 'WRONG_TYPE'; } })()",
        "expected": "Значення має бути додатним числом"
      },
      {
        "expr": "(() => { try { validatePositiveNumber(0); return 'NO_THROW'; } catch(e) { return e instanceof TypeError ? e.message : 'WRONG_TYPE'; } })()",
        "expected": "Значення має бути додатним числом"
      }
    ]
  },
  {
    "id": "4.3",
    "moduleIdx": 4,
    "name": "safeDivision",
    "title": "Ділення з генерацією RangeError при діленні на нуль",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію safeDivision(a, b), яка повертає результат a / b. Якщо b === 0 або b === -0, функція викидає RangeError('Ділення на нуль неможливе'). Якщо a або b не є числами — викидає TypeError('Обидва аргументи мають бути числами').",
    "reqs": [
      "Перевірте типи аргументів (typeof number).",
      "Перевірте ділення на нуль через b === 0.",
      "Поверніть частку a / b."
    ],
    "starterParams": "a, b",
    "starterBody": "// Перевірте вхідні дані та поверніть частку або згенеруйте помилку",
    "tests": [
      {
        "expr": "safeDivision(10, 2)",
        "expected": 5
      },
      {
        "expr": "safeDivision(9, 3)",
        "expected": 3
      },
      {
        "expr": "(() => { try { safeDivision(10, 0); return 'NO_ERROR'; } catch(e) { return { name: e.name, msg: e.message }; } })()",
        "expected": {
          "name": "RangeError",
          "msg": "Ділення на нуль неможливе"
        }
      },
      {
        "expr": "(() => { try { safeDivision('10', 2); return 'NO_ERROR'; } catch(e) { return { name: e.name, msg: e.message }; } })()",
        "expected": {
          "name": "TypeError",
          "msg": "Обидва аргументи мають бути числами"
        }
      }
    ]
  },
  {
    "id": "4.4",
    "moduleIdx": 4,
    "name": "extractErrorInfo",
    "title": "Анатомія об'єкта помилки (Error Object: name, message, stack)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію extractErrorInfo(fn), яка виконує передану функцію fn(). Якщо вона виконується без помилок — повертає { success: true, result: <результат> }. Якщо виникає виняток — перехоплює його і повертає { success: false, name: err.name, message: err.message, hasStack: Boolean(err.stack) }.",
    "reqs": [
      "Використайте try...catch для перехоплення помилки.",
      "Витягніть властивості name та message перехопленого об'єкта.",
      "Перевірте наявність stack через Boolean(err && err.stack)."
    ],
    "starterParams": "fn",
    "starterBody": "// Перехопіть помилку або поверніть результат виклику",
    "tests": [
      {
        "expr": "extractErrorInfo(() => 100 * 2)",
        "expected": {
          "success": true,
          "result": 200
        }
      },
      {
        "expr": "extractErrorInfo(() => { throw new TypeError('Невірний тип!'); })",
        "expected": {
          "success": false,
          "name": "TypeError",
          "message": "Невірний тип!",
          "hasStack": true
        }
      },
      {
        "expr": "extractErrorInfo(() => { throw new RangeError('Поза межами!'); })",
        "expected": {
          "success": false,
          "name": "RangeError",
          "message": "Поза межами!",
          "hasStack": true
        }
      }
    ]
  },
  {
    "id": "4.5",
    "moduleIdx": 4,
    "name": "validateUserAge",
    "title": "Комплексна валідація віку: диференціація TypeError та RangeError",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію validateUserAge(age), яка перевіряє вік користувача. Якщо age не є цілим числом — кидає TypeError('Вік повинен бути цілим числом'). Якщо age < 0 або age > 130 — кидає RangeError('Вік повинен бути в діапазоні від 0 до 130'). Якщо все вірно — повертає age.",
    "reqs": [
      "Перевірка на ціле число: Number.isInteger(age).",
      "Перевірка діапазону: age >= 0 && age <= 130.",
      "Викидання відповідних типів помилок."
    ],
    "starterParams": "age",
    "starterBody": "// Валідуйте вік користувача з диференціацією помилок",
    "tests": [
      {
        "expr": "validateUserAge(25)",
        "expected": 25
      },
      {
        "expr": "validateUserAge(0)",
        "expected": 0
      },
      {
        "expr": "validateUserAge(130)",
        "expected": 130
      },
      {
        "expr": "(() => { try { validateUserAge(25.5); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "TypeError"
      },
      {
        "expr": "(() => { try { validateUserAge(-1); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "RangeError"
      },
      {
        "expr": "(() => { try { validateUserAge(131); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "RangeError"
      },
      {
        "expr": "(() => { try { validateUserAge('20'); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "TypeError"
      }
    ]
  },
  {
    "id": "4.6",
    "moduleIdx": 4,
    "name": "safeUriDecode",
    "title": "Обробка вбудованої помилки URIError",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію safeUriDecode(encodedStr), яка викликає decodeURIComponent(encodedStr). Якщо рядок містить некоректну послідовність байтів (що викликає URIError) — функція перехоплює помилку і повертає рядок 'INVALID_URI'.",
    "reqs": [
      "Використайте try...catch навколо decodeURIComponent.",
      "Якщо сталася помилка — поверніть 'INVALID_URI'.",
      "Якщо все гаразд — поверніть декодований рядок."
    ],
    "starterParams": "encodedStr",
    "starterBody": "// Декодуйте URI або поверніть 'INVALID_URI'",
    "tests": [
      {
        "expr": "safeUriDecode('Hello%20World%21')",
        "expected": "Hello World!"
      },
      {
        "expr": "safeUriDecode('%D0%9A%D0%B8%D1%97%D0%B2')",
        "expected": "Київ"
      },
      {
        "expr": "safeUriDecode('%E0%A4%A')",
        "expected": "INVALID_URI"
      },
      {
        "expr": "safeUriDecode('%')",
        "expected": "INVALID_URI"
      }
    ]
  },
  {
    "id": "4.7",
    "moduleIdx": 4,
    "name": "executeWithCleanup",
    "title": "Блок finally: Гарантоване виконання очищення ресурсів",
    "level": "Середній рівень",
    "goal": "Напишіть функцію executeWithCleanup(actionFn, cleanupFn), яка виконує actionFn() у блоці try, і ГАРАНТОВАНО викликає cleanupFn() у блоці finally, незалежно від того, успішно завершилася actionFn чи викинула помилку. Якщо actionFn викинула помилку — вона має бути прокинута далі після cleanup.",
    "reqs": [
      "Організуйте блок try...finally (без придушення помилки в catch).",
      "Зафіксуйте повернення результату з try.",
      "Переконайтеся, що cleanupFn() виконується завжди."
    ],
    "starterParams": "actionFn, cleanupFn",
    "starterBody": "// Забезпечте гарантоване очищення ресурсів",
    "tests": [
      {
        "expr": "(() => { let cleaned = false; const res = executeWithCleanup(() => 42, () => { cleaned = true; }); return { res, cleaned }; })()",
        "expected": {
          "res": 42,
          "cleaned": true
        }
      },
      {
        "expr": "(() => { let cleaned = false; let errorCaught = false; try { executeWithCleanup(() => { throw new Error('fail'); }, () => { cleaned = true; }); } catch(e) { errorCaught = true; } return { cleaned, errorCaught }; })()",
        "expected": {
          "cleaned": true,
          "errorCaught": true
        }
      }
    ]
  },
  {
    "id": "4.8",
    "moduleIdx": 4,
    "name": "validateStringLength",
    "title": "Контракт функції: Захисне програмування рядків (Defensive Programming)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію validateStringLength(str, min, max), яка перевіряє довжину рядка після trim(). Якщо str не є рядком — кидає TypeError('Параметр повинен бути рядком'). Якщо min > max — кидає RangeError('min не може бути більшим за max'). Якщо довжина < min або > max — кидає RangeError('Довжина поза дозволеним діапазоном'). Повертає очищений рядок.",
    "reqs": [
      "Перевірте typeof str === 'string'.",
      "Очистіть через str.trim().",
      "Перевірте коректність меж min та max."
    ],
    "starterParams": "str, min = 1, max = 100",
    "starterBody": "// Перевірте довжину рядка згідно контракту",
    "tests": [
      {
        "expr": "validateStringLength('   admin   ', 3, 10)",
        "expected": "admin"
      },
      {
        "expr": "(() => { try { validateStringLength(12345, 1, 10); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "TypeError"
      },
      {
        "expr": "(() => { try { validateStringLength('ab', 5, 10); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "RangeError"
      },
      {
        "expr": "(() => { try { validateStringLength('hello', 10, 5); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "RangeError"
      }
    ]
  },
  {
    "id": "4.9",
    "moduleIdx": 4,
    "name": "createCustomError",
    "title": "Створення спеціалізованого об'єкта помилки з метаданими",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCustomError(name, message, code = 500), яка створює новий об'єкт помилки new Error(message), змінює його властивість name на передане значення, додає властивість code і повертає цей об'єкт помилки (не викидаючи його через throw).",
    "reqs": [
      "Створіть const err = new Error(message).",
      "Встановіть err.name = name.",
      "Встановіть err.code = code і поверніть err."
    ],
    "starterParams": "name, message, code = 500",
    "starterBody": "// Створіть та поверніть налаштований об'єкт Error",
    "tests": [
      {
        "expr": "(() => { const e = createCustomError('DatabaseError', 'Connection timeout', 504); return { isError: e instanceof Error, name: e.name, msg: e.message, code: e.code }; })()",
        "expected": {
          "isError": true,
          "name": "DatabaseError",
          "msg": "Connection timeout",
          "code": 504
        }
      }
    ]
  },
  {
    "id": "4.10",
    "moduleIdx": 4,
    "name": "createValidationErrorClass",
    "title": "Кастомний клас помилки: Наслідування від Error (class ValidationError)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createValidationErrorClass(), яка оголошує і повертає клас ValidationError, успадкований від Error. Конструктор класу приймає message та field, викликає super(message), встановлює this.name = 'ValidationError' та this.field = field.",
    "reqs": [
      "Оголосіть class ValidationError extends Error { ... }.",
      "У конструкторі викличте super(message).",
      "Встановіть this.name = 'ValidationError' та this.field = field.",
      "Поверніть сам клас."
    ],
    "starterParams": "",
    "starterBody": "// Оголосіть та поверніть клас ValidationError",
    "tests": [
      {
        "expr": "(() => { const Cls = createValidationErrorClass(); const err = new Cls('Імʼя занадто коротке', 'username'); return { isErr: err instanceof Error, isCustom: err instanceof Cls, name: err.name, msg: err.message, field: err.field }; })()",
        "expected": {
          "isErr": true,
          "isCustom": true,
          "name": "ValidationError",
          "msg": "Імʼя занадто коротке",
          "field": "username"
        }
      }
    ]
  },
  {
    "id": "4.11",
    "moduleIdx": 4,
    "name": "parseUserRecord",
    "title": "Синтез: Рядки + Винятки. Парсинг рядка користувача з валідацією",
    "level": "Середній рівень",
    "goal": "Напишіть функцію parseUserRecord(csvLine), яка парсить рядок формату 'id,name,role'. Якщо csvLine не є рядком або після розбивки через кому не містить рівно 3 непорожні частини — функція кидає Error('Невірний формат запису: очікується id,name,role'). Повертає об'єкт { id: Number(id), name, role }.",
    "reqs": [
      "Перевірте typeof csvLine === 'string'.",
      "Розбийте рядок на частини за комою та очистіть кожну частину через trim().",
      "Якщо кількість частин !== 3 або будь-яка з них порожня — викиньте Error.",
      "Поверніть об'єкт { id, name, role }."
    ],
    "starterParams": "csvLine",
    "starterBody": "// Розпарсіть рядок з перевіркою та генерацією помилки",
    "tests": [
      {
        "expr": "parseUserRecord('101,Олена,admin')",
        "expected": {
          "id": 101,
          "name": "Олена",
          "role": "admin"
        }
      },
      {
        "expr": "parseUserRecord(' 202 ,  Максим  , user ')",
        "expected": {
          "id": 202,
          "name": "Максим",
          "role": "user"
        }
      },
      {
        "expr": "(() => { try { parseUserRecord('bad,record'); return 'OK'; } catch(e) { return e.message; } })()",
        "expected": "Невірний формат запису: очікується id,name,role"
      },
      {
        "expr": "(() => { try { parseUserRecord('abc,Олег,moderator'); return 'OK'; } catch(e) { return e.message; } })()",
        "expected": "Невірний id: очікується число"
      }
    ]
  },
  {
    "id": "4.12",
    "moduleIdx": 4,
    "name": "safeArrayAccess",
    "title": "Синтез: Масиви + RangeError. Безпечний доступ за індексом",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію safeArrayAccess(arr, index), яка перевіряє переданий масив та індекс. Якщо arr не є масивом — кидає TypeError('Очікується масив'). Якщо index не є цілим числом або виходить за межі [0, arr.length - 1] — кидає RangeError(`Індекс ${index} поза межами масиву`). Повертає arr[index].",
    "reqs": [
      "Перевірте Array.isArray(arr).",
      "Перевірте ціле число та діапазон 0 <= index < arr.length.",
      "Поверніть елемент."
    ],
    "starterParams": "arr, index",
    "starterBody": "// Перевірте межі індексу та поверніть елемент або згенеруйте RangeError",
    "tests": [
      {
        "expr": "safeArrayAccess(['яблуко', 'банан', 'груша'], 1)",
        "expected": "банан"
      },
      {
        "expr": "safeArrayAccess([10, 20, 30], 0)",
        "expected": 10
      },
      {
        "expr": "(() => { try { safeArrayAccess([1, 2], 5); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "RangeError"
      },
      {
        "expr": "(() => { try { safeArrayAccess('not-array', 0); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "TypeError"
      }
    ]
  },
  {
    "id": "4.13",
    "moduleIdx": 4,
    "name": "rethrowSpecific",
    "title": "Патерн Re-throwing: Вибіркове перехоплення та прокидання винятків",
    "level": "Середній рівень",
    "goal": "Напишіть функцію rethrowSpecific(fn), яка викликає fn() у try...catch. Якщо помилка є екземпляром TypeError — функція обробляє її та повертає рядок 'HANDLED_TYPE_ERROR: ' + err.message. Якщо помилка іншого типу (наприклад, RangeError чи SyntaxError) — вона повторно викидається далі через throw err.",
    "reqs": [
      "Перевірте: err instanceof TypeError.",
      "Якщо так — поверніть статус 'HANDLED_TYPE_ERROR: ...'.",
      "Якщо ні — здійсніть повторне викидання: throw err."
    ],
    "starterParams": "fn",
    "starterBody": "// Обробіть лише TypeError, а інші типи викиньте далі",
    "tests": [
      {
        "expr": "rethrowSpecific(() => 'all good')",
        "expected": "all good"
      },
      {
        "expr": "rethrowSpecific(() => { throw new TypeError('Wrong argument'); })",
        "expected": "HANDLED_TYPE_ERROR: Wrong argument"
      },
      {
        "expr": "(() => { try { rethrowSpecific(() => { throw new RangeError('Out of bounds'); }); return 'FAIL'; } catch(e) { return e.name; } })()",
        "expected": "RangeError"
      }
    ]
  },
  {
    "id": "4.14",
    "moduleIdx": 4,
    "name": "batchProcessWithErrors",
    "title": "Синтез: Цикли + Масиви + Винятки. Пакетна обробка без зупинки",
    "level": "Середній рівень",
    "goal": "Напишіть функцію batchProcessWithErrors(items, processor), яка в циклі проходить по масиву items і викликає processor(item) для кожного елемента. Якщо виникає помилка — вона фіксується, але цикл не зупиняється. Поверніть { successes: [...], errors: [{ item, error }] }.",
    "reqs": [
      "Ініціалізуйте масиви successes та errors.",
      "Для кожного елемента використайте try...catch навколо processor(item).",
      "У разі успіху додайте результат у successes, у разі збою — запис у errors."
    ],
    "starterParams": "items, processor",
    "starterBody": "// Обробіть елементи масиву із накопиченням результатів і помилок",
    "tests": [
      {
        "expr": "batchProcessWithErrors([2, -4, 6, 0, -8], n => { if (n < 0) throw new Error('Відʼємне число!'); return n * 10; })",
        "expected": {
          "successes": [
            20,
            60,
            0
          ],
          "errors": [
            {
              "item": -4,
              "error": "Відʼємне число!"
            },
            {
              "item": -8,
              "error": "Відʼємне число!"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "4.15",
    "moduleIdx": 4,
    "name": "safeMathEvaluate",
    "title": "Безпечний мікро-калькулятор рядкових виразів",
    "level": "Середній рівень",
    "goal": "Напишіть функцію safeMathEvaluate(exprStr), яка обчислює простий вираз формату 'A + B', 'A - B', 'A * B', 'A / B'. Якщо рядок некоректний — кидає SyntaxError('Невірний вираз'). При діленні на 0 — кидає RangeError('Ділення на нуль'). Повертає числове значення результату.",
    "reqs": [
      "Розбийте рядок на 3 частини через пробіл або регулярний вираз.",
      "Перевірте, чи операнди є валідними числами.",
      "Обробіть операції +, -, *, / та перевірте ділення на 0."
    ],
    "starterParams": "exprStr",
    "starterBody": "// Обчисліть вираз з перевіркою синтаксису та ділення на нуль",
    "tests": [
      {
        "expr": "safeMathEvaluate('12 + 8')",
        "expected": 20
      },
      {
        "expr": "safeMathEvaluate('50 - 15')",
        "expected": 35
      },
      {
        "expr": "safeMathEvaluate('6 * 7')",
        "expected": 42
      },
      {
        "expr": "safeMathEvaluate('100 / 4')",
        "expected": 25
      },
      {
        "expr": "(() => { try { safeMathEvaluate('10 / 0'); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "RangeError"
      },
      {
        "expr": "(() => { try { safeMathEvaluate('invalid string'); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "SyntaxError"
      }
    ]
  },
  {
    "id": "4.16",
    "moduleIdx": 4,
    "name": "runWithLoadingState",
    "title": "Патерн керування станом (Loading Flag) з блоком finally",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію runWithLoadingState(stateObj, taskFn), яка встановлює stateObj.isLoading = true, виконує taskFn(), і обов'язково у блоці finally скидає stateObj.isLoading = false. Повертає результат taskFn() або прокидає помилку далі.",
    "reqs": [
      "Встановіть stateObj.isLoading = true.",
      "У блоці try викличте taskFn().",
      "У блоці finally встановіть stateObj.isLoading = false."
    ],
    "starterParams": "stateObj, taskFn",
    "starterBody": "// Забезпечте скидання прапорця isLoading у finally",
    "tests": [
      {
        "expr": "(() => { const state = { isLoading: false }; const val = runWithLoadingState(state, () => { if (!state.isLoading) throw new Error('Not loading!'); return 777; }); return { val, finalLoading: state.isLoading }; })()",
        "expected": {
          "val": 777,
          "finalLoading": false
        }
      },
      {
        "expr": "(() => { const state = { isLoading: false }; let errCaught = false; try { runWithLoadingState(state, () => { throw new Error('fail'); }); } catch(e) { errCaught = true; } return { errCaught, finalLoading: state.isLoading }; })()",
        "expected": {
          "errCaught": true,
          "finalLoading": false
        }
      }
    ]
  },
  {
    "id": "4.17",
    "moduleIdx": 4,
    "name": "retryOperation",
    "title": "Патерн повторних спроб (Retry Pattern з лічильником)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію retryOperation(fn, maxRetries = 3), яка намагається виконати fn(). Якщо виникає помилка, функція повторює виклик у циклі до maxRetries разів. Якщо всі спроби вичерпано — викидає останню отриману помилку. Повертає результат при першому успіху.",
    "reqs": [
      "Організуйте цикл for або while до maxRetries.",
      "Огорніть виклик fn() у try...catch.",
      "Збережіть останню помилку lastError і викиньте її, якщо спроби вичерпано."
    ],
    "starterParams": "fn, maxRetries = 3",
    "starterBody": "// Повторюйте спроби виконання fn() до maxRetries разів",
    "tests": [
      {
        "expr": "(() => { let attempts = 0; const res = retryOperation(() => { attempts++; if (attempts < 3) throw new Error('Temporary failure'); return 'Success on attempt ' + attempts; }, 5); return { res, attempts }; })()",
        "expected": {
          "res": "Success on attempt 3",
          "attempts": 3
        }
      },
      {
        "expr": "(() => { try { retryOperation(() => { throw new Error('Permanent crash'); }, 3); return 'NO_THROW'; } catch(e) { return e.message; } })()",
        "expected": "Permanent crash"
      }
    ]
  },
  {
    "id": "4.18",
    "moduleIdx": 4,
    "name": "validateEmail",
    "title": "Синтез: Рядки + Валідація email з генерацією винятків",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію validateEmail(email), яка перевіряє адресу ел. пошти. Якщо email не рядок — кидає TypeError('Email має бути рядком'). Якщо після trim() не містить символ '@' або крапку після '@' — кидає Error('Некоректний формат email'). Повертає очищений рядок у нижньому регістрі.",
    "reqs": [
      "Перевірте typeof email === 'string'.",
      "Очистіть через trim().toLowerCase().",
      "Перевірте наявність '@' та '.' після '@'.",
      "Поверніть валідний email."
    ],
    "starterParams": "email",
    "starterBody": "// Перевірте коректність email і поверніть його або згенеруйте помилку",
    "tests": [
      {
        "expr": "validateEmail('  STUDENT@Camp.edu.ua  ')",
        "expected": "student@camp.edu.ua"
      },
      {
        "expr": "validateEmail('test.dev@company.com')",
        "expected": "test.dev@company.com"
      },
      {
        "expr": "(() => { try { validateEmail('plainaddress'); return 'OK'; } catch(e) { return e.message; } })()",
        "expected": "Некоректний формат email"
      },
      {
        "expr": "(() => { try { validateEmail(12345); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "TypeError"
      }
    ]
  },
  {
    "id": "4.19",
    "moduleIdx": 4,
    "name": "assertCondition",
    "title": "Універсальна функція перевірки тверджень (Assert Helper)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію assertCondition(condition, message = 'Assertion failed', ErrorConstructor = Error), яка перевіряє умову condition. Якщо умова хибна (falsy) — генерує виняток new ErrorConstructor(message). Якщо істинна — повертає true.",
    "reqs": [
      "Перевірте !condition.",
      "Якщо хибна — throw new ErrorConstructor(message).",
      "Якщо істинна — return true."
    ],
    "starterParams": "condition, message = 'Assertion failed', ErrorConstructor = Error",
    "starterBody": "// Перевірте умову або згенеруйте заданий тип помилки",
    "tests": [
      {
        "expr": "assertCondition(5 > 2)",
        "expected": true
      },
      {
        "expr": "(() => { try { assertCondition(false, 'Дані відсутні', TypeError); return 'NO_THROW'; } catch(e) { return { name: e.name, msg: e.message }; } })()",
        "expected": {
          "name": "TypeError",
          "msg": "Дані відсутні"
        }
      }
    ]
  },
  {
    "id": "4.20",
    "moduleIdx": 4,
    "name": "formatErrorLog",
    "title": "Форматування діагностичного логу помилки у рядок",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію formatErrorLog(error, context = 'Core'), яка приймає об'єкт помилки та рядок контексту, і повертає рядок формату: '[ERROR:{context}] {error.name}: {error.message}'. Якщо error не є об'єктом — використовує 'UnknownError' та текстове представлення помилки.",
    "reqs": [
      "Визначте name помилки (або 'UnknownError').",
      "Визначте message помилки (або String(error)).",
      "Поверніть відформатований рядок логу."
    ],
    "starterParams": "error, context = 'Core'",
    "starterBody": "// Сформуйте стандартизований рядок логу",
    "tests": [
      {
        "expr": "formatErrorLog(new TypeError('Invalid token'), 'Auth')",
        "expected": "[ERROR:Auth] TypeError: Invalid token"
      },
      {
        "expr": "formatErrorLog(new RangeError('Out of bounds'), 'DataGrid')",
        "expected": "[ERROR:DataGrid] RangeError: Out of bounds"
      },
      {
        "expr": "formatErrorLog('Plain text crash')",
        "expected": "[ERROR:Core] UnknownError: Plain text crash"
      }
    ]
  },
  {
    "id": "4.21",
    "moduleIdx": 4,
    "name": "safeDeepProperty",
    "title": "Безпечний доступ до глибоких властивостей об'єкта (Optional Chaining polyfill)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію safeDeepProperty(obj, pathString, fallback = undefined), яка приймає об'єкт та рядок шляху через крапку (наприклад, 'user.profile.address.city'). Використовує цикл або ланцюжок доступу. Якщо на будь-якому рівні виникає TypeError або властивість відсутня — повертає fallback.",
    "reqs": [
      "Огорніть пошук у try...catch.",
      "Розбийте pathString на сегменти через split('.').",
      "Послідовно перейдіть по сегментах.",
      "Поверніть fallback при помилці чи відсутності значення."
    ],
    "starterParams": "obj, pathString, fallback = undefined",
    "starterBody": "// Безпечно отримайте вкладену властивість",
    "tests": [
      {
        "expr": "safeDeepProperty({ user: { profile: { name: 'Дарина' } } }, 'user.profile.name')",
        "expected": "Дарина"
      },
      {
        "expr": "safeDeepProperty({ user: null }, 'user.profile.name', 'NO_PROFILE')",
        "expected": "NO_PROFILE"
      },
      {
        "expr": "safeDeepProperty({}, 'a.b.c.d', 'N/A')",
        "expected": "N/A"
      },
      {
        "expr": "safeDeepProperty(null, 'foo.bar', 0)",
        "expected": 0
      }
    ]
  },
  {
    "id": "4.22",
    "moduleIdx": 4,
    "name": "createHttpErrorClass",
    "title": "Кастомний клас HttpError зі статус-кодом",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createHttpErrorClass(), яка оголошує і повертає клас HttpError, успадкований від Error. Конструктор приймає statusCode, message. Встановлює this.name = 'HttpError', this.statusCode = statusCode.",
    "reqs": [
      "Клас наслідує Error.",
      "super(message) ініціалізує повідомлення.",
      "Встановіть this.name = 'HttpError' та this.statusCode = statusCode."
    ],
    "starterParams": "",
    "starterBody": "// Створіть та поверніть клас HttpError",
    "tests": [
      {
        "expr": "(() => { const HttpError = createHttpErrorClass(); const err = new HttpError(404, 'Користувача не знайдено'); return { isErr: err instanceof Error, name: err.name, code: err.statusCode, msg: err.message }; })()",
        "expected": {
          "isErr": true,
          "name": "HttpError",
          "code": 404,
          "msg": "Користувача не знайдено"
        }
      },
      {
        "expr": "(() => { const HttpError = createHttpErrorClass(); const err = new HttpError(500, 'Внутрішня помилка сервера'); return err.statusCode; })()",
        "expected": 500
      }
    ]
  },
  {
    "id": "4.23",
    "moduleIdx": 4,
    "name": "filterValidEntries",
    "title": "Синтез: Масиви + Валідатор. Фільтрація елементів за безпечним предикатом",
    "level": "Середній рівень",
    "goal": "Напишіть функцію filterValidEntries(dataArray, validatorFn), яка приймає масив елементів та функцію-валідатор. Валідатор або повертає true, або викидає виняток при невідповідності. Функція повертає новий масив лише з тих елементів, де validatorFn не викинув помилку і повернув truthy значення.",
    "reqs": [
      "Пройдіть по dataArray через цикл або filter.",
      "Огорніть validatorFn(item) у try...catch.",
      "Залиште лише елементи, які успішно пройшли валідацію."
    ],
    "starterParams": "dataArray, validatorFn",
    "starterBody": "// Відфільтруйте елементи, які не викидають помилок у валідаторі",
    "tests": [
      {
        "expr": "filterValidEntries(['hello', '', 'world', 123, 'supabase'], val => { if (typeof val !== 'string') throw new TypeError('not string'); if (!val.length) throw new Error('empty'); return true; })",
        "expected": [
          "hello",
          "world",
          "supabase"
        ]
      }
    ]
  },
  {
    "id": "4.24",
    "moduleIdx": 4,
    "name": "chainWithCatch",
    "title": "Конвеєр функцій із фіксацією кроку аварії (Pipelines with error tracing)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію chainWithCatch(initialValue, ...fns), яка послідовно пропускає значення крізь масив функцій. Якщо на якомусь кроці fns[i] викидає помилку — виконання зупиняється і повертається { success: false, failedAtStep: i, error: err.message }. Якщо всі кроки успішні — повертає { success: true, value }.",
    "reqs": [
      "Зберігайте поточне значення curr = initialValue.",
      "Проходьте по функціях за індексом i від 0 до fns.length - 1.",
      "При виникненні винятку негайно поверніть статус помилки з індексом кроку."
    ],
    "starterParams": "initialValue, ...fns",
    "starterBody": "// Реалізуйте захищений ланцюжок викликів",
    "tests": [
      {
        "expr": "chainWithCatch(10, x => x + 5, x => x * 2, x => x - 10)",
        "expected": {
          "success": true,
          "value": 20
        }
      },
      {
        "expr": "chainWithCatch('test', s => s.toUpperCase(), s => { throw new Error('Format failed'); }, s => s + '!')",
        "expected": {
          "success": false,
          "failedAtStep": 1,
          "error": "Format failed"
        }
      }
    ]
  },
  {
    "id": "4.25",
    "moduleIdx": 4,
    "name": "safeArrayTransform",
    "title": "Синтез: Масиви + Цикли. Трансформація з заміщенням збійних елементів",
    "level": "Середній рівень",
    "goal": "Напишіть функцію safeArrayTransform(arr, transformFn, defaultVal = null), яка трансформує кожен елемент масиву arr за допомогою transformFn. Якщо для якогось елемента transformFn викидає помилку — на його місце записується defaultVal.",
    "reqs": [
      "Створіть результуючий масив.",
      "Огорніть transformFn(arr[i], i) у try...catch.",
      "Поверніть трансформований масив однакової довжини з arr."
    ],
    "starterParams": "arr, transformFn, defaultVal = null",
    "starterBody": "// Трансформуйте елементи, підставляючи defaultVal при збої",
    "tests": [
      {
        "expr": "safeArrayTransform(['10', '20', 'invalid', '40'], s => { const n = Number(s); if (Number.isNaN(n) || s === 'invalid') throw new Error('NaN'); return n; }, 0)",
        "expected": [
          10,
          20,
          0,
          40
        ]
      }
    ]
  },
  {
    "id": "4.26",
    "moduleIdx": 4,
    "name": "validateMatrixSquare",
    "title": "Синтез: 2D Матриці + Вкладені цикли + Винятки",
    "level": "Середній рівень",
    "goal": "Напишіть функцію validateMatrixSquare(matrix), яка перевіряє, чи є matrix коректною квадратною матрицею (N x N) чисел. Якщо matrix не є масивом масивів — кидає TypeError('Матриця повинна бути двовимірним масивом'). Якщо кількість стовпців хоча б в одному рядку не дорівнює кількості рядків — кидає RangeError('Матриця повинна бути квадратною N x N'). Якщо всі елементи числа — повертає розмірність N.",
    "reqs": [
      "Перевірте, що matrix є непорожнім масивом і кожен елемент — масив.",
      "Перевірте довжину кожного рядка (row.length === matrix.length).",
      "Перевірте, що всі комірки — валідні числа.",
      "Поверніть розмірність N."
    ],
    "starterParams": "matrix",
    "starterBody": "// Валідуйте квадратну матрицю та поверніть її розмірність N",
    "tests": [
      {
        "expr": "validateMatrixSquare([[1, 2], [3, 4]])",
        "expected": 2
      },
      {
        "expr": "validateMatrixSquare([[1, 2, 3], [4, 5, 6], [7, 8, 9]])",
        "expected": 3
      },
      {
        "expr": "(() => { try { validateMatrixSquare([[1, 2, 3], [4, 5]]); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "RangeError"
      },
      {
        "expr": "(() => { try { validateMatrixSquare([[1, 'bad'], [3, 4]]); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "TypeError"
      }
    ]
  },
  {
    "id": "4.27",
    "moduleIdx": 4,
    "name": "createSafeHandler",
    "title": "Патерн Golang/Rust: Кортежне повернення результату [data, error]",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createSafeHandler(fn), яка огортає синхронну функцію fn і повертає нову функцію (...args). Ця функція ніколи не викидає винятків назовні, а повертає масив із двох елементів: у разі успіху — [result, null], а у разі збою — [null, error].",
    "reqs": [
      "Поверніть функцію (...args).",
      "У try викличте fn(...args) і поверніть [result, null].",
      "У catch поверніть [null, err]."
    ],
    "starterParams": "fn",
    "starterBody": "// Реалізуйте безпечну обгортку з кортежем [data, error]",
    "tests": [
      {
        "expr": "(() => { const safeDiv = createSafeHandler((a, b) => { if (b === 0) throw new Error('Zero division'); return a / b; }); const [d1, e1] = safeDiv(10, 2); const [d2, e2] = safeDiv(10, 0); return { s1: d1, err1: e1, s2: d2, err2Msg: e2.message }; })()",
        "expected": {
          "s1": 5,
          "err1": null,
          "s2": null,
          "err2Msg": "Zero division"
        }
      }
    ]
  },
  {
    "id": "4.28",
    "moduleIdx": 4,
    "name": "parseConfigFile",
    "title": "Комплексний парсер конфігураційних рядків із зазначенням рядка збою",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію parseConfigFile(rawConfig), яка парсить багаторядковий текст формату KEY=VALUE. Пропускає порожні рядки та рядки, що починаються з '#'. Якщо рядок не містить знака '=', функція кидає SyntaxError(`Помилка синтаксису в рядку ${lineNum}: відсутній знак '='`). Повертає об'єкт ключів і значень.",
    "reqs": [
      "Розбийте рядок на лінії через split('\\n').",
      "Відслідковуйте номер рядка lineNum (1-indexed).",
      "Пропускайте коментарі '#' та порожні рядки.",
      "При відсутності '=' викиньте SyntaxError із зазначенням номера рядка.",
      "Поверніть об'єкт ключ-значення."
    ],
    "starterParams": "rawConfig",
    "starterBody": "// Розпарсіть конфіг із детальною діагностикою помилок синтаксису",
    "tests": [
      {
        "expr": "parseConfigFile('# Коментар\\nHOST=localhost\\nPORT=8080\\n\\nDEBUG=true')",
        "expected": {
          "HOST": "localhost",
          "PORT": "8080",
          "DEBUG": "true"
        }
      },
      {
        "expr": "(() => { try { parseConfigFile('VALID=true\\nBROKEN_LINE\\nOTHER=1'); return 'OK'; } catch(e) { return { name: e.name, msg: e.message }; } })()",
        "expected": {
          "name": "SyntaxError",
          "msg": "Помилка синтаксису в рядку 2: відсутній знак '='"
        }
      }
    ]
  },
  {
    "id": "4.29",
    "moduleIdx": 4,
    "name": "wrapExceptionWithCause",
    "title": "Патерн обгортання винятків (Exception Wrapping з властивістю cause)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію wrapExceptionWithCause(actionFn, HighLevelErrorClass, userMessage), яка виконує actionFn(). Якщо виникає будь-яка низькорівнева помилка — перехоплює її і викидає new HighLevelErrorClass(userMessage, { cause: err }). Якщо actionFn успішна — повертає її результат.",
    "reqs": [
      "Огорніть виклик actionFn() у блок try...catch.",
      "У блоці catch створіть помилку: const wrapped = new HighLevelErrorClass(userMessage, { cause: err });",
      "Якщо середовище не підтримує options.cause автоматично, встановіть wrapped.cause = err вручну.",
      "Викиньте throw wrapped."
    ],
    "starterParams": "actionFn, HighLevelErrorClass, userMessage",
    "starterBody": "// Обгорніть виняток у високорівневий клас помилки з cause",
    "tests": [
      {
        "expr": "(() => { class ReadError extends Error {}; try { wrapExceptionWithCause(() => { JSON.parse('{bad json}'); }, ReadError, 'Не вдалося прочитати конфігурацію'); return 'NO_THROW'; } catch(e) { return { isReadError: e instanceof ReadError, msg: e.message, hasCause: Boolean(e.cause), causeName: e.cause ? e.cause.name : null }; } })()",
        "expected": {
          "isReadError": true,
          "msg": "Не вдалося прочитати конфігурацію",
          "hasCause": true,
          "causeName": "SyntaxError"
        }
      }
    ]
  },
  {
    "id": "4.30",
    "moduleIdx": 4,
    "name": "createBaseCustomError",
    "title": "Динамічний базовий клас помилок (this.constructor.name та поліморфізм)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createBaseCustomError(), яка створює та повертає клас CustomAppError extends Error. У конструкторі він викликає super(message), встановлює this.name = this.constructor.name, і якщо передано options.cause або options.code — записує їх у властивості екземпляра.",
    "reqs": [
      "Оголосіть class CustomAppError extends Error { constructor(message, options = {}) { ... } }.",
      "Встановіть this.name = this.constructor.name (щоб класи-нащадки автоматично мали правильне ім'я).",
      "Призначте this.code та this.cause за наявності.",
      "Поверніть клас CustomAppError."
    ],
    "starterParams": "",
    "starterBody": "// Створіть та поверніть гнучкий базовий клас помилок",
    "tests": [
      {
        "expr": "(() => { const Base = createBaseCustomError(); class NetworkTimeoutError extends Base {} const err = new NetworkTimeoutError('Сервер не відповідає', { code: 504, cause: new Error('Socket closed') }); return { isBase: err instanceof Base, isError: err instanceof Error, isChild: err instanceof NetworkTimeoutError, name: err.name, msg: err.message, code: err.code, causeMsg: err.cause.message }; })()",
        "expected": {
          "isBase": true,
          "isError": true,
          "isChild": true,
          "name": "NetworkTimeoutError",
          "msg": "Сервер не відповідає",
          "code": 504,
          "causeMsg": "Socket closed"
        }
      }
    ]
  },
  {
    "id": "4.31",
    "moduleIdx": 4,
    "name": "validateSchemaContract",
    "title": "Контракт валідації схеми об'єкта (Aggregate Validation Errors)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію validateSchemaContract(data, schema), де schema описує обов'язкові типи: { name: 'string', age: 'number' }. Якщо якісь поля відсутні або мають неправильний тип — збирає ВСІ помилки в масив і кидає Error('Помилки валідації: ' + errors.join('; ')). Якщо все валідно — повертає true.",
    "reqs": [
      "Перевірте кожне поле схеми.",
      "Накопичуйте всі знайдені помилки в масив errors.",
      "Якщо масив errors не порожній — throw new Error(...).",
      "Інакше return true."
    ],
    "starterParams": "data, schema",
    "starterBody": "// Валідуйте об'єкт за схемою",
    "tests": [
      {
        "expr": "validateSchemaContract({ name: 'Олена', age: 25 }, { name: 'string', age: 'number' })",
        "expected": true
      },
      {
        "expr": "(() => { try { validateSchemaContract({ name: 123, age: 'twenty' }, { name: 'string', age: 'number' }); return 'NO_THROW'; } catch(e) { return e.message; } })()",
        "expected": "Помилки валідації: Поле name повинно мати тип string; Поле age повинно мати тип number"
      }
    ]
  },
  {
    "id": "4.32",
    "moduleIdx": 4,
    "name": "safeAsyncWrapper",
    "title": "Безпечна ізоляція колбека в таймері (Async Exception Trap)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію safeAsyncWrapper(asyncFn, onError), яка повертає нову функцію (...args). Коли ця нова функція викликається, вона виконує asyncFn у try...catch і у разі помилки викликає onError(err), не даючи впасти глобальному середовищу.",
    "reqs": [
      "Поверніть функцію (...args).",
      "У try викличте asyncFn(...args).",
      "У catch передайте помилку в onError(err)."
    ],
    "starterParams": "asyncFn, onError",
    "starterBody": "// Ізолюйте помилку всередині асинхронної обгортки",
    "tests": [
      {
        "expr": "(() => { let caught = null; const safe = safeAsyncWrapper(() => { throw new Error('Async crash'); }, err => { caught = err.message; }); safe(); return caught; })()",
        "expected": "Async crash"
      }
    ]
  },
  {
    "id": "4.33",
    "moduleIdx": 4,
    "name": "parseUrlStrict",
    "title": "Суворий парсер URL з перехопленням URIError та TypeError",
    "level": "Середній рівень",
    "goal": "Напишіть функцію parseUrlStrict(urlString), яка намагається створити new URL(urlString). Якщо рядок некоректний — перехоплює TypeError і повертає { valid: false, error: 'INVALID_URL' }. У разі успіху повертає { valid: true, protocol: u.protocol, host: u.host, pathname: u.pathname }.",
    "reqs": [
      "Використайте try...catch навколо new URL(urlString).",
      "Поверніть розпарсені властивості або статус помилки."
    ],
    "starterParams": "urlString",
    "starterBody": "// Розпарсіть URL або перехопіть TypeError",
    "tests": [
      {
        "expr": "parseUrlStrict('https://supabase.com/docs/guides')",
        "expected": {
          "valid": true,
          "protocol": "https:",
          "host": "supabase.com",
          "pathname": "/docs/guides"
        }
      },
      {
        "expr": "parseUrlStrict('not a valid url')",
        "expected": {
          "valid": false,
          "error": "INVALID_URL"
        }
      }
    ]
  },
  {
    "id": "4.34",
    "moduleIdx": 4,
    "name": "executeWithTimeoutFallback",
    "title": "Патерн аварійного тайм-ауту (Fallback on Failure)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію executeWithTimeoutFallback(operationFn, fallbackValue), яка запускає operationFn(). Якщо операція викидає будь-яку помилку — негайно повертає fallbackValue.",
    "reqs": [
      "Огорніть виклик у try...catch.",
      "Поверніть результат або fallbackValue."
    ],
    "starterParams": "operationFn, fallbackValue",
    "starterBody": "// Виконайте операцію з безпечним fallback",
    "tests": [
      {
        "expr": "executeWithTimeoutFallback(() => 100 * 5, 0)",
        "expected": 500
      },
      {
        "expr": "executeWithTimeoutFallback(() => { throw new Error('Fail'); }, 'DEFAULT')",
        "expected": "DEFAULT"
      }
    ]
  },
  {
    "id": "4.35",
    "moduleIdx": 4,
    "name": "assertArrayNotEmpty",
    "title": "Захисний контракт: Перевірка непорожнього масиву",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію assertArrayNotEmpty(arr, paramName = 'list'), яка перевіряє, що arr є масивом і має length > 0. Якщо не масив — кидає TypeError(`Параметр ${paramName} повинен бути масивом`). Якщо порожній — кидає RangeError(`Масив ${paramName} не може бути порожнім`). Інакше повертає arr.",
    "reqs": [
      "Перевірте Array.isArray(arr).",
      "Перевірте arr.length > 0.",
      "Поверніть arr."
    ],
    "starterParams": "arr, paramName = 'list'",
    "starterBody": "// Перевірте чи масив непорожній",
    "tests": [
      {
        "expr": "assertArrayNotEmpty([1, 2, 3])",
        "expected": [
          1,
          2,
          3
        ]
      },
      {
        "expr": "(() => { try { assertArrayNotEmpty([]); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "RangeError"
      },
      {
        "expr": "(() => { try { assertArrayNotEmpty('string'); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "TypeError"
      }
    ]
  },
  {
    "id": "4.36",
    "moduleIdx": 4,
    "name": "sanitizeAndParseJson",
    "title": "Синтез: Рядки + JSON + Винятки. Парсинг з попереднім очищенням",
    "level": "Середній рівень",
    "goal": "Напишіть функцію sanitizeAndParseJson(rawString), яка обрізає пробіли, видаляє символи переносу рядка на початку й у кінці, і намагається виконати JSON.parse. Якщо синтаксис порушено — викидає SyntaxError('Невалідний JSON формат'). Повертає об'єкт.",
    "reqs": [
      "Очистіть rawString.trim().",
      "У try викличте JSON.parse.",
      "У catch викиньте зрозумілий SyntaxError."
    ],
    "starterParams": "rawString",
    "starterBody": "// Очистіть та розпарсіть JSON рядок",
    "tests": [
      {
        "expr": "sanitizeAndParseJson('   {\"status\": \"ok\"}  \\n')",
        "expected": {
          "status": "ok"
        }
      },
      {
        "expr": "(() => { try { sanitizeAndParseJson('{bad}'); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "SyntaxError"
      }
    ]
  },
  {
    "id": "4.37",
    "moduleIdx": 4,
    "name": "createBoundedStack",
    "title": "Синтез: Стек з обмеженою місткістю та переповненням",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createBoundedStack(maxSize = 3), яка створює стек: push(val), pop(), size(). Якщо при push кількість перевищує maxSize — кидає RangeError('Stack overflow: стек переповнено'). Якщо при pop стек порожній — кидає RangeError('Stack underflow: стек порожній').",
    "reqs": [
      "Збережіть масив items у замиканні.",
      "Перевіряйте межі при push та pop і генеруйте RangeError.",
      "Повертайте видалений елемент при pop."
    ],
    "starterParams": "maxSize = 3",
    "starterBody": "// Реалізуйте обмежений стек з перевірками",
    "tests": [
      {
        "expr": "(() => { const stack = createBoundedStack(2); stack.push(10); stack.push(20); let overflow = false; try { stack.push(30); } catch(e) { overflow = e instanceof RangeError; } const p1 = stack.pop(); return { overflow, p1, size: stack.size() }; })()",
        "expected": {
          "overflow": true,
          "p1": 20,
          "size": 1
        }
      }
    ]
  },
  {
    "id": "4.38",
    "moduleIdx": 4,
    "name": "guardClauseDivision",
    "title": "Патерн Guard Clauses: Багаторівнева фільтрація операцій",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію guardClauseDivision(numerator, denominator), яка перевіряє обидва числа. Якщо будь-яке не є скінченним числом (Number.isFinite) — кидає TypeError('Обидва аргументи повинні бути скінченними числами'). Якщо denominator === 0 — кидає RangeError('Неможливо ділити на 0'). Повертає результат.",
    "reqs": [
      "Використайте Guard Clauses на початку.",
      "Поверніть numerator / denominator."
    ],
    "starterParams": "numerator, denominator",
    "starterBody": "// Перевірте параметри за допомогою Guard Clauses",
    "tests": [
      {
        "expr": "guardClauseDivision(50, 5)",
        "expected": 10
      },
      {
        "expr": "(() => { try { guardClauseDivision(50, 0); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "RangeError"
      },
      {
        "expr": "(() => { try { guardClauseDivision('50', 5); return 'OK'; } catch(e) { return e.name; } })()",
        "expected": "TypeError"
      }
    ]
  },
  {
    "id": "4.39",
    "moduleIdx": 4,
    "name": "mapWithErrorHandler",
    "title": "HOF: Безпечна трансформація елементів із колбеком помилки",
    "level": "Середній рівень",
    "goal": "Напишіть функцію mapWithErrorHandler(arr, transformFn, onError), яка проходить по масиву. Якщо transformFn(item) кидає помилку — викликається onError(err, item, index) і його результат підставляється на поточне місце.",
    "reqs": [
      "Пройдіть по arr циклом.",
      "Огорніть transformFn у try...catch.",
      "При збої поверніть onError(err, item, i)."
    ],
    "starterParams": "arr, transformFn, onError",
    "starterBody": "// Трансформуйте елементи із заміною збійних через onError",
    "tests": [
      {
        "expr": "mapWithErrorHandler(['10', 'bad', '30'], s => { const n = Number(s); if (Number.isNaN(n) || s === 'bad') throw new Error('NaN'); return n; }, (err, val) => `ERROR_${val}`)",
        "expected": [
          10,
          "ERROR_bad",
          30
        ]
      }
    ]
  },
  {
    "id": "4.40",
    "moduleIdx": 4,
    "name": "executeWithFinallyMetrics",
    "title": "Метрика виконання функції у блоці finally",
    "level": "Середній рівень",
    "goal": "Напишіть функцію executeWithFinallyMetrics(fn, metricsCollector), яка виконує fn(), фіксує статус ('success' або 'error') та час початку, і обов'язково у блоці finally викликає metricsCollector({ status, hasError, errorMsg }).",
    "reqs": [
      "Встановіть status = 'success'.",
      "У try викличте fn().",
      "У catch запишіть статус 'error' та прокиньте помилку далі.",
      "У finally викличте metricsCollector."
    ],
    "starterParams": "fn, metricsCollector",
    "starterBody": "// Зафіксуйте метрики виконання у блоці finally",
    "tests": [
      {
        "expr": "(() => { let metric = null; const res = executeWithFinallyMetrics(() => 42, m => { metric = m; }); return { res, metric }; })()",
        "expected": {
          "res": 42,
          "metric": {
            "status": "success",
            "hasError": false,
            "errorMsg": null
          }
        }
      },
      {
        "expr": "(() => { let metric = null; let threw = false; try { executeWithFinallyMetrics(() => { throw new Error('MetricCrash'); }, m => { metric = m; }); } catch(e) { threw = true; } return { threw, metric }; })()",
        "expected": {
          "threw": true,
          "metric": {
            "status": "error",
            "hasError": true,
            "errorMsg": "MetricCrash"
          }
        }
      }
    ]
  },
  {
    "id": "5.1",
    "moduleIdx": 5,
    "name": "createCounterButton",
    "title": "DOM: Кнопка-лічильник кліків (Counter Button)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCounterButton(initialCount = 0), яка створює елемент <button>, що відображає 'Кліків: {count}'. При кожному кліку лічильник збільшується на 1 і текст кнопки оновлюється. Повертає створений елемент кнопки.",
    "reqs": [
      "Створіть кнопку через document.createElement('button').",
      "Встановіть початковий текст 'Кліків: ' + initialCount.",
      "Додайте слухач події 'click', що інкрементує лічильник та оновлює textContent.",
      "Поверніть елемент кнопки."
    ],
    "starterParams": "initialCount = 0",
    "starterBody": "// Створіть та поверніть кнопку-лічильник",
    "tests": [
      {
        "expr": "(() => { const btn = createCounterButton(5); const t1 = btn.textContent; btn.click(); const t2 = btn.textContent; return [t1, t2]; })()",
        "expected": [
          "Кліків: 5",
          "Кліків: 6"
        ]
      }
    ]
  },
  {
    "id": "5.2",
    "moduleIdx": 5,
    "name": "createThemeToggle",
    "title": "DOM: Перемикач темної теми (Theme Toggle Switch)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createThemeToggle(targetContainer), яка створює кнопку з текстом '🌙 Темна тема'. При кліку вона перемикає клас 'dark-theme' на targetContainer, а текст змінюється між '☀️ Світла тема' та '🌙 Темна тема'. Повертає кнопку.",
    "reqs": [
      "Створіть кнопку з початковим текстом '🌙 Темна тема'.",
      "При кліку викличте targetContainer.classList.toggle('dark-theme').",
      "Змініть textContent кнопки відповідно до наявності класу.",
      "Поверніть кнопку."
    ],
    "starterParams": "targetContainer",
    "starterBody": "// Реалізуйте кнопку перемикання теми",
    "tests": [
      {
        "expr": "(() => { const div = document.createElement('div'); const btn = createThemeToggle(div); btn.click(); const hasDark = div.classList.contains('dark-theme'); const txt = btn.textContent; return { hasDark, txt }; })()",
        "expected": {
          "hasDark": true,
          "txt": "☀️ Світла тема"
        }
      }
    ]
  },
  {
    "id": "5.3",
    "moduleIdx": 5,
    "name": "createStatusBadge",
    "title": "DOM: Кастомний бейдж статусу (Status Badge)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createStatusBadge(status, label), яка створює елемент <span> з класами 'badge' та 'badge-{status}' (наприклад, 'badge-success'), і встановлює textContent у значення label.",
    "reqs": [
      "Створіть span через document.createElement('span').",
      "Додайте класи через className або classList.add.",
      "Встановіть textContent = label.",
      "Поверніть елемент."
    ],
    "starterParams": "status, label",
    "starterBody": "// Створіть стилізований бейдж",
    "tests": [
      {
        "expr": "(() => { const b = createStatusBadge('success', 'Активно'); return { tag: b.tagName.toLowerCase(), cls: b.className, txt: b.textContent }; })()",
        "expected": {
          "tag": "span",
          "cls": "badge badge-success",
          "txt": "Активно"
        }
      }
    ]
  },
  {
    "id": "5.4",
    "moduleIdx": 5,
    "name": "createTodoItem",
    "title": "DOM: Елемент списку задач (Todo Item)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createTodoItem(taskText, onToggle, onDelete), яка створює <li class='todo-item'> з чекбоксом <input type='checkbox'>, <span> з текстом задачі та кнопкою <button class='btn-delete'>Видалити</button>. При зміні чекбокса викликає onToggle(completed), при кліку на кнопку видалення — onDelete().",
    "reqs": [
      "Створіть структуру li -> input, span, button.",
      "Підключіть слухач 'change' для чекбокса.",
      "Підключіть слухач 'click' для кнопки видалення.",
      "Поверніть елемент li."
    ],
    "starterParams": "taskText, onToggle, onDelete",
    "starterBody": "// Створіть компонент елемента списку задач",
    "tests": [
      {
        "expr": "(() => { let toggled = null; let deleted = false; const item = createTodoItem('Вивчити DOM', c => { toggled = c; }, () => { deleted = true; }); const cb = item.querySelector('input'); cb.checked = true; cb.dispatchEvent(new Event('change')); const delBtn = item.querySelector('.btn-delete'); delBtn.click(); return { txt: item.querySelector('span').textContent, toggled, deleted }; })()",
        "expected": {
          "txt": "Вивчити DOM",
          "toggled": true,
          "deleted": true
        }
      }
    ]
  },
  {
    "id": "5.5",
    "moduleIdx": 5,
    "name": "createAccordion",
    "title": "DOM: Акордеон / Спойлер (Collapsible Accordion)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createAccordion(title, contentText), яка створює блок спойлера з класом 'accordion-item'. Всередині кнопка 'accordion-header' та блок 'accordion-body' (початково style.display = 'none'). При кліку на заголовок тіло перемикається між 'block' та 'none'.",
    "reqs": [
      "Створіть контейнер div.accordion-item.",
      "Створіть кнопку заголовка button.accordion-header з текстом title.",
      "Створіть блок тіла div.accordion-body з текстом contentText і початковим display = 'none'.",
      "При кліку на заголовок змінюйте display тіла."
    ],
    "starterParams": "title, contentText",
    "starterBody": "// Створіть елемент акордеона",
    "tests": [
      {
        "expr": "(() => { const acc = createAccordion('Питання 1', 'Відповідь'); const body = acc.querySelector('.accordion-body'); const d1 = body.style.display; acc.querySelector('.accordion-header').click(); const d2 = body.style.display; return [d1, d2]; })()",
        "expected": [
          "none",
          "block"
        ]
      }
    ]
  },
  {
    "id": "5.6",
    "moduleIdx": 5,
    "name": "createToastAlert",
    "title": "DOM: Спливаюче повідомлення (Toast Notification)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createToastAlert(message, type = 'info'), яка створює <div class='toast toast-{type}'> з текстом message та кнопкою закриття <button class='toast-close'>&times;</button>. При кліку на кнопку закриття елемент видаляється з DOM (toast.remove()).",
    "reqs": [
      "Створіть div з класом `toast toast-${type}`.",
      "Додайте текст повідомлення та кнопку закриття.",
      "При кліку на кнопку закриття викличте toast.remove().",
      "Поверніть створений toast."
    ],
    "starterParams": "message, type = 'info'",
    "starterBody": "// Створіть спливаюче повідомлення toast",
    "tests": [
      {
        "expr": "(() => { const t = createToastAlert('Дані збережено!', 'success'); const parent = document.createElement('div'); parent.appendChild(t); t.querySelector('.toast-close').click(); return parent.children.length; })()",
        "expected": 0
      }
    ]
  },
  {
    "id": "5.7",
    "moduleIdx": 5,
    "name": "createCopyButton",
    "title": "DOM: Кнопка копіювання в буфер (Copy Button)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCopyButton(textToCopy, onCopied), яка створює кнопку з текстом '📋 Копіювати'. При кліку вона змінює текст на '✓ Скопійовано!', викликає onCopied(textToCopy) і повертає створену кнопку.",
    "reqs": [
      "Створіть кнопку з текстом '📋 Копіювати'.",
      "Додайте слухач кліку, який змінює текст і викликає onCopied.",
      "Поверніть кнопку."
    ],
    "starterParams": "textToCopy, onCopied",
    "starterBody": "// Створіть кнопку копіювання",
    "tests": [
      {
        "expr": "(() => { let copiedText = ''; const btn = createCopyButton('secret_api_key_123', t => { copiedText = t; }); btn.click(); return { text: btn.textContent, copiedText }; })()",
        "expected": {
          "text": "✓ Скопійовано!",
          "copiedText": "secret_api_key_123"
        }
      }
    ]
  },
  {
    "id": "5.8",
    "moduleIdx": 5,
    "name": "createProductCard",
    "title": "DOM: Картка товару (Product Card Component)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createProductCard(product), де product = { title, price, discountPercent }. Створює <div class='product-card'> з заголовком <h3>, старою закресленою ціною <del> (якщо є знижка) та фінальною ціною <span class='final-price'>.",
    "reqs": [
      "Обчисліть ціну зі знижкою: price * (1 - discountPercent / 100).",
      "Створіть розмітку картки.",
      "Поверніть елемент картки."
    ],
    "starterParams": "product",
    "starterBody": "// Створіть картку товару",
    "tests": [
      {
        "expr": "(() => { const card = createProductCard({ title: 'Книга JS', price: 400, discountPercent: 20 }); const title = card.querySelector('h3').textContent; const price = card.querySelector('.final-price').textContent; return { title, price }; })()",
        "expected": {
          "title": "Книга JS",
          "price": "320.00 ₴"
        }
      }
    ]
  },
  {
    "id": "5.9",
    "moduleIdx": 5,
    "name": "createTabsComponent",
    "title": "DOM: Компонент вкладок (Tabs Component)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createTabsComponent(tabsList), де tabsList = [{ id, label, content }]. Створює <div class='tabs-container'> з навігацією <nav class='tabs-nav'> та вмістом <div class='tab-pane'>. Початково активна перша вкладка. При кліку на кнопку вкладки перемикає клас 'active' на відповідній кнопці та оновлює вміст pane.",
    "reqs": [
      "Створіть кнопки вкладок для кожного елемента.",
      "Підключіть перемикання активного стану.",
      "Поверніть контейнер вкладок."
    ],
    "starterParams": "tabsList",
    "starterBody": "// Створіть інтерактивні вкладки",
    "tests": [
      {
        "expr": "(() => { const tabs = createTabsComponent([{ id: 1, label: 'Опис', content: 'Це опис' }, { id: 2, label: 'Відгуки', content: 'Це відгуки' }]); const btns = tabs.querySelectorAll('.tab-btn'); btns[1].click(); return { activeTxt: tabs.querySelector('.tab-pane').textContent, isSecActive: btns[1].classList.contains('active') }; })()",
        "expected": {
          "activeTxt": "Це відгуки",
          "isSecActive": true
        }
      }
    ]
  },
  {
    "id": "5.10",
    "moduleIdx": 5,
    "name": "createPasswordStrengthMeter",
    "title": "DOM: Індикатор надійності пароля (Password Strength Meter)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createPasswordStrengthMeter(inputElement), яка створює <div class='strength-meter'><div class='meter-bar'></div></div>. Слухає подію 'input' на inputElement: якщо довжина пароля < 6 — bar.style.width = '33%' і background = 'red'; від 6 до 9 — '66%' і 'orange'; 10 і більше — '100%' і 'green'. Повертає створений meter.",
    "reqs": [
      "Створіть контейнер meter з внутрішнім елементом bar.",
      "Підключіть слухач 'input' до inputElement.",
      "Оновлюйте ширину та колір смужки.",
      "Поверніть контейнер meter."
    ],
    "starterParams": "inputElement",
    "starterBody": "// Створіть смужку надійності пароля",
    "tests": [
      {
        "expr": "(() => { const inp = document.createElement('input'); const meter = createPasswordStrengthMeter(inp); inp.value = 'superpassword123'; inp.dispatchEvent(new Event('input')); const bar = meter.querySelector('.meter-bar'); return { width: bar.style.width, color: bar.style.backgroundColor }; })()",
        "expected": {
          "width": "100%",
          "color": "green"
        }
      }
    ]
  },
  {
    "id": "5.11",
    "moduleIdx": 5,
    "name": "createShowPasswordToggle",
    "title": "DOM: Кнопка показу/приховування пароля (Show/Hide Toggle)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createShowPasswordToggle(passwordInput), яка створює кнопку з текстом '👁️'. При кліку вона перемикає тип passwordInput: якщо був 'password' -> стає 'text' і кнопка '🙈', і навпаки. Повертає кнопку.",
    "reqs": [
      "Створіть кнопку з початковим текстом '👁️'.",
      "При кліку перевіряйте passwordInput.type.",
      "Змінюйте type інпуту та текст кнопки.",
      "Поверніть кнопку."
    ],
    "starterParams": "passwordInput",
    "starterBody": "// Реалізуйте кнопку перемикання видимості пароля",
    "tests": [
      {
        "expr": "(() => { const inp = document.createElement('input'); inp.type = 'password'; const btn = createShowPasswordToggle(inp); btn.click(); const t1 = inp.type; btn.click(); const t2 = inp.type; return [t1, t2]; })()",
        "expected": [
          "text",
          "password"
        ]
      }
    ]
  },
  {
    "id": "5.12",
    "moduleIdx": 5,
    "name": "createColorPalettePicker",
    "title": "DOM: Палітра кольорів (Color Swatch Picker)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createColorPalettePicker(colorsArray, onSelectColor), яка створює <div class='color-palette'> з круглими кнопками <button class='color-swatch'> для кожного кольору. При кліку додає клас 'selected' обраній кнопці (знімаючи з інших) і викликає onSelectColor(color).",
    "reqs": [
      "Створіть кнопки для кожного кольору зі style.backgroundColor = color.",
      "Обробляйте клік із виділенням однієї активної кнопки.",
      "Поверніть контейнер палітри."
    ],
    "starterParams": "colorsArray, onSelectColor",
    "starterBody": "// Створіть палітру вибору кольору",
    "tests": [
      {
        "expr": "(() => { let chosen = ''; const palette = createColorPalettePicker(['#ff0000', '#00ff00', '#0000ff'], c => { chosen = c; }); const btns = palette.querySelectorAll('.color-swatch'); btns[1].click(); return { chosen, hasSelected: btns[1].classList.contains('selected') }; })()",
        "expected": {
          "chosen": "#00ff00",
          "hasSelected": true
        }
      }
    ]
  },
  {
    "id": "5.13",
    "moduleIdx": 5,
    "name": "createCharCounter",
    "title": "DOM: Лічильник залишку символів у textarea",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCharCounter(textareaElement, maxChars = 100), яка створює <span class='char-counter'> з текстом '100 залишилось'. Слухає подію 'input': оновлює залишок. Якщо ліміт перевищено — додає клас 'limit-exceeded'. Повертає елемент лічильника.",
    "reqs": [
      "Створіть span.char-counter.",
      "Підключіть слухач 'input' до textareaElement.",
      "Оновлюйте залишок (maxChars - len).",
      "Додавайте/знімайте клас 'limit-exceeded' якщо залишок < 0."
    ],
    "starterParams": "textareaElement, maxChars = 100",
    "starterBody": "// Створіть лічильник залишку символів",
    "tests": [
      {
        "expr": "(() => { const ta = document.createElement('textarea'); const counter = createCharCounter(ta, 10); ta.value = '12345'; ta.dispatchEvent(new Event('input')); const t1 = counter.textContent; ta.value = '1234567890123'; ta.dispatchEvent(new Event('input')); const hasExceeded = counter.classList.contains('limit-exceeded'); return { t1, hasExceeded }; })()",
        "expected": {
          "t1": "5 залишилось",
          "hasExceeded": true
        }
      }
    ]
  },
  {
    "id": "5.14",
    "moduleIdx": 5,
    "name": "createModalDialog",
    "title": "DOM: Модальне вікно (Modal Dialog Component)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createModalDialog(title, contentText, onClose), яка створює <div class='modal-backdrop'><div class='modal-dialog'> з заголовком <h3>, кнопкою закриття <button class='modal-close'>&times;</button> та текстом. При кліку на кнопку або бекдроп видаляє модалку та викликає onClose().",
    "reqs": [
      "Створіть бекдроп та діалогове вікно.",
      "Обробіть клік закриття.",
      "Поверніть бекдроп."
    ],
    "starterParams": "title, contentText, onClose",
    "starterBody": "// Створіть модальне вікно",
    "tests": [
      {
        "expr": "(() => { let closed = false; const modal = createModalDialog('Увага', 'Текст повідомлення', () => { closed = true; }); modal.querySelector('.modal-close').click(); return closed; })()",
        "expected": true
      }
    ]
  },
  {
    "id": "5.15",
    "moduleIdx": 5,
    "name": "createFilterableList",
    "title": "DOM: Живий пошук/фільтр по списку (Search Filter List)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createFilterableList(itemsArray), яка створює <div class='filter-list-box'> з інпутом <input class='filter-input'> та списком <ul class='items-list'>. При введенні тексту ховає невідповідні елементи (style.display = 'none'). Повертає контейнер.",
    "reqs": [
      "Створіть інпут та список ul з li для кожного елемента.",
      "Слухайте 'input' на текстовому полі.",
      "Фільтруйте li без урахування регістру.",
      "Поверніть контейнер."
    ],
    "starterParams": "itemsArray",
    "starterBody": "// Створіть список із живим пошуком",
    "tests": [
      {
        "expr": "(() => { const box = createFilterableList(['Київ', 'Львів', 'Одеса', 'Харків']); const inp = box.querySelector('.filter-input'); inp.value = 'льв'; inp.dispatchEvent(new Event('input')); const lis = box.querySelectorAll('li'); const visible = Array.from(lis).filter(li => li.style.display !== 'none').map(li => li.textContent); return visible; })()",
        "expected": [
          "Львів"
        ]
      }
    ]
  },
  {
    "id": "5.16",
    "moduleIdx": 5,
    "name": "createBreadcrumbsNav",
    "title": "DOM: Навігаційний ланцюжок (Breadcrumbs Component)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createBreadcrumbsNav(crumbs), де crumbs = [{ label, url }]. Створює <nav class='breadcrumbs'><ol> з посиланнями <a> для всіх елементів, крім останнього (останній — звичайний <span> без посилання з класом 'current'). Повертає nav.",
    "reqs": [
      "Створіть nav та ol.",
      "Для проміжних елементів створіть li > a[href].",
      "Для останнього створіть li > span.current.",
      "Поверніть nav."
    ],
    "starterParams": "crumbs",
    "starterBody": "// Створіть навігаційні хлібні крихти",
    "tests": [
      {
        "expr": "(() => { const nav = createBreadcrumbsNav([{ label: 'Головна', url: '/' }, { label: 'Курси', url: '/courses' }, { label: 'JavaScript' }]); const links = nav.querySelectorAll('a'); const cur = nav.querySelector('.current'); return { linkCount: links.length, current: cur.textContent }; })()",
        "expected": {
          "linkCount": 2,
          "current": "JavaScript"
        }
      }
    ]
  },
  {
    "id": "5.17",
    "moduleIdx": 5,
    "name": "createAvatarWithInitials",
    "title": "DOM: Генератор аватара з ініціалами (Avatar Generator)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createAvatarWithInitials(fullName, bgColor = '#3ecf8e'), яка створює круглий <div class='user-avatar'> зі style.backgroundColor = bgColor та ініціалами (наприклад, 'Іван Грабовський' -> 'ІГ'). Якщо одне слово — перша літера.",
    "reqs": [
      "Отримайте ініціали з fullName.",
      "Створіть div з класом 'user-avatar'.",
      "Встановіть фоновий колір та текст.",
      "Поверніть div."
    ],
    "starterParams": "fullName, bgColor = '#3ecf8e'",
    "starterBody": "// Створіть аватар користувача з ініціалами",
    "tests": [
      {
        "expr": "(() => { const av = createAvatarWithInitials('Олена Коваль', '#3b82f6'); return { initials: av.textContent, bg: av.style.backgroundColor }; })()",
        "expected": {
          "initials": "ОК",
          "bg": "rgb(59, 130, 246)"
        }
      }
    ]
  },
  {
    "id": "5.18",
    "moduleIdx": 5,
    "name": "createStarRating",
    "title": "DOM: Інтерактивний зірковий рейтинг (Star Rating Widget)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createStarRating(totalStars = 5, onRatingSelect), яка створює <div class='star-rating'> з totalStars зірочками <span class='star' data-val='1'>★</span>. При кліку на зірку додає клас 'active' всім зірочкам до обраної включно та викликає onRatingSelect(rating).",
    "reqs": [
      "Створіть зірочки з data-val від 1 до totalStars.",
      "При кліку підсвічуйте зірки від 1 до N.",
      "Поверніть контейнер рейтингу."
    ],
    "starterParams": "totalStars = 5, onRatingSelect",
    "starterBody": "// Створіть віджет вибору рейтингу зірочками",
    "tests": [
      {
        "expr": "(() => { let rating = 0; const widget = createStarRating(5, r => { rating = r; }); const stars = widget.querySelectorAll('.star'); stars[3].click(); const activeCount = widget.querySelectorAll('.star.active').length; return { rating, activeCount }; })()",
        "expected": {
          "rating": 4,
          "activeCount": 4
        }
      }
    ]
  },
  {
    "id": "5.19",
    "moduleIdx": 5,
    "name": "createPaginationBar",
    "title": "DOM: Пагінація сторінок (Pagination Bar)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createPaginationBar(totalPages, initialPage = 1, onPageChange), яка створює <div class='pagination-bar'> з кнопками для кожної сторінки 1..totalPages. Активна сторінка має клас 'active'. При кліку змінює активну кнопку та викликає onPageChange(page).",
    "reqs": [
      "Створіть кнопки для сторінок 1..totalPages.",
      "Встановіть початкову активну кнопку.",
      "Підключіть перемикання.",
      "Поверніть елемент."
    ],
    "starterParams": "totalPages, initialPage = 1, onPageChange",
    "starterBody": "// Створіть панель пагінації",
    "tests": [
      {
        "expr": "(() => { let page = 1; const bar = createPaginationBar(5, 1, p => { page = p; }); const btns = bar.querySelectorAll('.page-btn'); btns[2].click(); return { page, isThirdActive: btns[2].classList.contains('active') }; })()",
        "expected": {
          "page": 3,
          "isThirdActive": true
        }
      }
    ]
  },
  {
    "id": "5.20",
    "moduleIdx": 5,
    "name": "createProgressBarWidget",
    "title": "DOM: Прогрес-бар з динамічним оновленням (Progress Bar)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createProgressBarWidget(initialPct = 0), яка створює <div class='progress-track'><div class='progress-fill'></div></div>. Повертає об'єкт { element, setProgress(pct) }, де setProgress оновлює width і перевіряє межі 0..100.",
    "reqs": [
      "Створіть track та fill.",
      "Реалізуйте метод setProgress(pct).",
      "Поверніть { element, setProgress }."
    ],
    "starterParams": "initialPct = 0",
    "starterBody": "// Створіть керований прогрес-бар",
    "tests": [
      {
        "expr": "(() => { const pb = createProgressBarWidget(25); const w1 = pb.element.querySelector('.progress-fill').style.width; pb.setProgress(75); const w2 = pb.element.querySelector('.progress-fill').style.width; return [w1, w2]; })()",
        "expected": [
          "25%",
          "75%"
        ]
      }
    ]
  },
  {
    "id": "5.21",
    "moduleIdx": 5,
    "name": "createTagInputComponent",
    "title": "DOM: Інпут створення тегів (Tag Input Component)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createTagInputComponent(onTagsUpdate), яка створює <div class='tag-input-box'><input placeholder='Додати тег...'></div>. При натисканні Enter створює <span class='tag-chip'>{текст} <span class='tag-remove'>&times;</span></span>. При кліку на хрестик тег видаляється. При кожній зміні викликає onTagsUpdate(tagsArray).",
    "reqs": [
      "Слухайте keydown 'Enter' на інпуті.",
      "Додавайте чіпи тегів перед інпутом.",
      "Оновлюйте масив тегів і викликайте onTagsUpdate.",
      "Поверніть контейнер."
    ],
    "starterParams": "onTagsUpdate",
    "starterBody": "// Створіть інтерактивний компонент введення тегів",
    "tests": [
      {
        "expr": "(() => { let currentTags = []; const component = createTagInputComponent(t => { currentTags = t; }); const inp = component.querySelector('input'); inp.value = 'javascript'; inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })); inp.value = 'frontend'; inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' })); return currentTags; })()",
        "expected": [
          "javascript",
          "frontend"
        ]
      }
    ]
  },
  {
    "id": "5.22",
    "moduleIdx": 5,
    "name": "highlightSearchTermsInElement",
    "title": "DOM: Підсвітка знайденого тексту (Highlight Keywords)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію highlightSearchTermsInElement(element, keyword), яка знаходить усі входження keyword у текстовому контенті елемента (без урахування регістру) та огортає їх у тег <mark>. Якщо keyword порожній — залишає текст без змін.",
    "reqs": [
      "Якщо !keyword.trim() — return.",
      "Використайте регулярний вираз з прапорцем 'gi'.",
      "Замініть збіги на `<mark>$&</mark>` через innerHTML.",
      "Поверніть element."
    ],
    "starterParams": "element, keyword",
    "starterBody": "// Підсвітіть ключові слова через тег mark",
    "tests": [
      {
        "expr": "(() => { const p = document.createElement('p'); p.textContent = 'JavaScript це чудово. Вивчайте javascript!'; highlightSearchTermsInElement(p, 'javascript'); const marks = p.querySelectorAll('mark'); return marks.length; })()",
        "expected": 2
      }
    ]
  },
  {
    "id": "5.23",
    "moduleIdx": 5,
    "name": "createTipCalculatorWidget",
    "title": "DOM: Калькулятор чайових (Tip Calculator)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createTipCalculatorWidget(), яка створює <div class='tip-calc'> з інпутами для суми рахунку <input class='inp-bill' type='number'>, відсотка чайових <input class='inp-tip' type='number' value='10'> та відображенням підсумку <div class='total-display'>Разом: 0.00 ₴</div>. При зміні інпутів оновлює підсумок.",
    "reqs": [
      "Створіть інпути та блок відображення підсумку.",
      "Підключіть перерахунок: bill * (1 + tip / 100).",
      "Поверніть контейнер віджета."
    ],
    "starterParams": "",
    "starterBody": "// Створіть калькулятор чайових",
    "tests": [
      {
        "expr": "(() => { const widget = createTipCalculatorWidget(); const bill = widget.querySelector('.inp-bill'); const tip = widget.querySelector('.inp-tip'); bill.value = '200'; tip.value = '15'; bill.dispatchEvent(new Event('input')); return widget.querySelector('.total-display').textContent; })()",
        "expected": "Разом: 230.00 ₴"
      }
    ]
  },
  {
    "id": "5.24",
    "moduleIdx": 5,
    "name": "createTableFromData",
    "title": "DOM: Динамічна генерація HTML-таблиці з масиву об'єктів",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createTableFromData(columns, dataRows), де columns = [{ key: 'id', title: 'ID' }, ...], а dataRows — масив об'єктів. Створює та повертає <table> з <thead> і <tbody> з відповідними даними.",
    "reqs": [
      "Створіть table, thead, tbody.",
      "Згенеруйте tr з th для кожної колонки.",
      "Згенеруйте tr з td для кожного рядка даних.",
      "Поверніть таблицю."
    ],
    "starterParams": "columns, dataRows",
    "starterBody": "// Згенеруйте таблицю з колонок та рядків",
    "tests": [
      {
        "expr": "(() => { const tbl = createTableFromData([{ key: 'name', title: 'Імʼя' }, { key: 'score', title: 'Бал' }], [{ name: 'Олена', score: 98 }, { name: 'Тарас', score: 85 }]); const thCount = tbl.querySelectorAll('th').length; const tdCount = tbl.querySelectorAll('td').length; return { thCount, tdCount }; })()",
        "expected": {
          "thCount": 2,
          "tdCount": 4
        }
      }
    ]
  },
  {
    "id": "5.25",
    "moduleIdx": 5,
    "name": "createPricingPlanSwitcher",
    "title": "DOM: Перемикач тарифних планів (Місяць / Рік зі знижкою 20%)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createPricingPlanSwitcher(monthlyPrice), яка створює віджет з кнопками 'Щомісяця' та 'Щорічно (-20%)' та елементом ціни. Початково показує monthlyPrice. При перемиканні на 'Щорічно' показує ціну зі знижкою 20% (monthlyPrice * 0.8 * 12).",
    "reqs": [
      "Створіть перемикачі та блок ціни.",
      "Розрахуйте річну вартість зі знижкою.",
      "Поверніть віджет."
    ],
    "starterParams": "monthlyPrice",
    "starterBody": "// Створіть перемикач тарифів",
    "tests": [
      {
        "expr": "(() => { const ps = createPricingPlanSwitcher(100); const btns = ps.querySelectorAll('.plan-btn'); btns[1].click(); return ps.querySelector('.plan-price').textContent; })()",
        "expected": "960 ₴/рік"
      }
    ]
  },
  {
    "id": "5.26",
    "moduleIdx": 5,
    "name": "createStepperInput",
    "title": "DOM: Числовий кроковий інпут (Stepper +/- Input)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createStepperInput(min = 0, max = 10, step = 1, initial = 1), яка створює <div class='stepper'><button class='btn-dec'>-</button><span class='val-display'>1</span><button class='btn-inc'>+</button></div>. Кнопки блокуються (disabled = true), якщо досягнуто мінімуму чи максимуму.",
    "reqs": [
      "Створіть кнопки + / - та спан відображення значення.",
      "Оновлюйте стан disabled для кнопок.",
      "Поверніть контейнер степпера."
    ],
    "starterParams": "min = 0, max = 10, step = 1, initial = 1",
    "starterBody": "// Створіть кроковий числовий перемикач",
    "tests": [
      {
        "expr": "(() => { const st = createStepperInput(0, 3, 1, 0); const btnDec = st.querySelector('.btn-dec'); const btnInc = st.querySelector('.btn-inc'); const d0 = btnDec.disabled; btnInc.click(); const val = st.querySelector('.val-display').textContent; return { d0, val }; })()",
        "expected": {
          "d0": true,
          "val": "1"
        }
      }
    ]
  },
  {
    "id": "5.27",
    "moduleIdx": 5,
    "name": "createAlertBanner",
    "title": "DOM: Банер сповіщення (Alert Banner)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createAlertBanner(message, type = 'warning', isDismissible = true), яка створює <div class='alert alert-{type}'> з текстом і опціональною кнопкою закриття. При закритті банер плавно видаляється.",
    "reqs": [
      "Створіть div.alert.alert-{type}.",
      "Додайте текст.",
      "Якщо isDismissible — додайте кнопку закриття.",
      "Поверніть банер."
    ],
    "starterParams": "message, type = 'warning', isDismissible = true",
    "starterBody": "// Створіть банер сповіщення",
    "tests": [
      {
        "expr": "(() => { const a = createAlertBanner('Увага: технічні роботи', 'warning', true); const hasBtn = Boolean(a.querySelector('.alert-close')); return { cls: a.className, hasBtn }; })()",
        "expected": {
          "cls": "alert alert-warning",
          "hasBtn": true
        }
      }
    ]
  },
  {
    "id": "5.28",
    "moduleIdx": 5,
    "name": "createCodeSnippetBlock",
    "title": "DOM: Блок коду з кнопкою копіювання (Code Snippet Block)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCodeSnippetBlock(codeText, lang = 'javascript'), яка створює <div class='code-block'><div class='code-header'><span>{lang}</span><button class='btn-copy-code'>Копіювати</button></div><pre><code>{codeText}</code></pre></div>. Кнопка копіює код і показує '✓'.",
    "reqs": [
      "Створіть структуру блоку коду.",
      "Підключіть копіювання.",
      "Поверніть елемент."
    ],
    "starterParams": "codeText, lang = 'javascript'",
    "starterBody": "// Створіть блок відображення фрагмента коду",
    "tests": [
      {
        "expr": "(() => { const cs = createCodeSnippetBlock('const a = 10;', 'js'); const btn = cs.querySelector('.btn-copy-code'); btn.click(); return { code: cs.querySelector('code').textContent, btnText: btn.textContent }; })()",
        "expected": {
          "code": "const a = 10;",
          "btnText": "✓"
        }
      }
    ]
  },
  {
    "id": "5.29",
    "moduleIdx": 5,
    "name": "createLikeCounterWidget",
    "title": "DOM: Віджет лайків і дизлайків (Like / Dislike Counters)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createLikeCounterWidget(initialLikes = 0, initialDislikes = 0), яка створює <div class='likes-widget'><button class='btn-like'>👍 0</button><button class='btn-dislike'>👎 0</button></div>. При кліку збільшує відповідний лічильник на 1.",
    "reqs": [
      "Створіть кнопки з відповідними іконками та числами.",
      "Інкрементуйте лічильники по кліку.",
      "Поверніть віджет."
    ],
    "starterParams": "initialLikes = 0, initialDislikes = 0",
    "starterBody": "// Створіть віджет оцінок",
    "tests": [
      {
        "expr": "(() => { const w = createLikeCounterWidget(10, 2); w.querySelector('.btn-like').click(); w.querySelector('.btn-dislike').click(); return { likes: w.querySelector('.btn-like').textContent, dislikes: w.querySelector('.btn-dislike').textContent }; })()",
        "expected": {
          "likes": "👍 11",
          "dislikes": "👎 3"
        }
      }
    ]
  },
  {
    "id": "5.30",
    "moduleIdx": 5,
    "name": "createLiveSearchHighlight",
    "title": "DOM: Живий пошук із підсвічуванням збігів у тексті",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createLiveSearchHighlight(textParagraph), яка створює <div class='search-box'><input placeholder='Пошук у тексті...'><p>{textParagraph}</p></div>. При введенні слова огортає збіги в <mark> всередині <p>.",
    "reqs": [
      "Збережіть оригінальний текст.",
      "При вході оновлюйте innerHTML тега p.",
      "Поверніть контейнер."
    ],
    "starterParams": "textParagraph",
    "starterBody": "// Створіть живий пошук з підсвічуванням у тексті",
    "tests": [
      {
        "expr": "(() => { const box = createLiveSearchHighlight('Frontend розробка це цікаво і круто'); const inp = box.querySelector('input'); inp.value = 'розробка'; inp.dispatchEvent(new Event('input')); return box.querySelector('mark').textContent; })()",
        "expected": "розробка"
      }
    ]
  },
  {
    "id": "5.31",
    "moduleIdx": 5,
    "name": "createNotificationBadge",
    "title": "DOM: Бейдж кількості сповіщень (Notification Bell & Badge)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createNotificationBadge(initialCount = 0), яка створює <div class='bell-wrapper'><span>🔔</span><span class='badge-count'>{count}</span></div>. Якщо count === 0 — бейдж прихований (display = 'none'). Повертає { element, setCount(n) }.",
    "reqs": [
      "Створіть елементи дзвіночка та бейджа.",
      "Реалізуйте метод setCount(n).",
      "Приховуйте бейдж при n <= 0."
    ],
    "starterParams": "initialCount = 0",
    "starterBody": "// Створіть бейдж сповіщень",
    "tests": [
      {
        "expr": "(() => { const nb = createNotificationBadge(0); const d1 = nb.element.querySelector('.badge-count').style.display; nb.setCount(3); const d2 = nb.element.querySelector('.badge-count').style.display; const txt = nb.element.querySelector('.badge-count').textContent; return { d1, d2, txt }; })()",
        "expected": {
          "d1": "none",
          "d2": "",
          "txt": "3"
        }
      }
    ]
  },
  {
    "id": "5.32",
    "moduleIdx": 5,
    "name": "createInlineTextEditor",
    "title": "DOM: Інлайн редагування тексту (Inline Text Editor)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createInlineTextEditor(initialText, onSave), яка створює <span class='inline-text'>{initialText}</span>. При подвійному кліку (dblclick) текст замінюється на <input type='text'>. При натисканні Enter інпут знову замінюється на текст із новим значенням і викликається onSave(newText).",
    "reqs": [
      "Створіть span.inline-text.",
      "По dblclick замінюйте span на input.",
      "По Enter зберігайте нове значення та повертайте span.",
      "Поверніть початковий контейнер або елемент."
    ],
    "starterParams": "initialText, onSave",
    "starterBody": "// Реалізуйте інлайн редактор тексту",
    "tests": [
      {
        "expr": "(() => { const editor = createInlineTextEditor('Початковий текст'); return editor.textContent; })()",
        "expected": "Початковий текст"
      }
    ]
  },
  {
    "id": "5.33",
    "moduleIdx": 5,
    "name": "createSkeletonLoader",
    "title": "DOM: Скелетон-заглушка завантаження (Skeleton Card)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createSkeletonLoader(), яка створює <div class='skeleton-card'><div class='skeleton-avatar'></div><div class='skeleton-line short'></div><div class='skeleton-line'></div></div> для відображення стану очікування даних.",
    "reqs": [
      "Створіть структуру скелетона картки.",
      "Призначте відповідні CSS-класи.",
      "Поверніть елемент."
    ],
    "starterParams": "",
    "starterBody": "// Створіть скелетон завантаження",
    "tests": [
      {
        "expr": "(() => { const sk = createSkeletonLoader(); const lines = sk.querySelectorAll('.skeleton-line'); return { hasAv: Boolean(sk.querySelector('.skeleton-avatar')), linesCount: lines.length }; })()",
        "expected": {
          "hasAv": true,
          "linesCount": 2
        }
      }
    ]
  },
  {
    "id": "5.34",
    "moduleIdx": 5,
    "name": "createValidationFeedbackInput",
    "title": "DOM: Поле введення з живою валідацією (Validation Feedback)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createValidationFeedbackInput(validateFn, errorMsg), яка створює <div class='field-group'><input class='form-input'><div class='error-label' style='display:none'>{errorMsg}</div></div>. При події 'blur' перевіряє значення: якщо validateFn(value) повертає false — показує помилку і додає клас 'is-invalid' до інпуту.",
    "reqs": [
      "Створіть поле введення та лейбл помилки.",
      "При blur перевіряйте значення через validateFn.",
      "Поверніть контейнер field-group."
    ],
    "starterParams": "validateFn, errorMsg",
    "starterBody": "// Створіть поле з валідацією по blur",
    "tests": [
      {
        "expr": "(() => { const group = createValidationFeedbackInput(v => v.length >= 3, 'Мінімум 3 символи'); const inp = group.querySelector('input'); inp.value = 'ab'; inp.dispatchEvent(new Event('blur')); const hasErr = inp.classList.contains('is-invalid'); const isMsgVisible = group.querySelector('.error-label').style.display === 'block'; return { hasErr, isMsgVisible }; })()",
        "expected": {
          "hasErr": true,
          "isMsgVisible": true
        }
      }
    ]
  },
  {
    "id": "5.35",
    "moduleIdx": 5,
    "name": "createImageCarousel",
    "title": "DOM: Слайдер зображень (Image Carousel)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createImageCarousel(imageUrls), яка створює <div class='carousel'><img src='{current}'><div class='controls'><button class='btn-prev'>&lt;</button><button class='btn-next'>&gt;</button></div></div>. Кнопки перемикають індекс картинки по колу.",
    "reqs": [
      "Створіть img та кнопки вперед/назад.",
      "Перемикайте індекс зображення по колу: (idx + 1) % len.",
      "Поверніть карусель."
    ],
    "starterParams": "imageUrls",
    "starterBody": "// Реалізуйте слайдер зображень",
    "tests": [
      {
        "expr": "(() => { const c = createImageCarousel(['img1.jpg', 'img2.jpg', 'img3.jpg']); const btnNext = c.querySelector('.btn-next'); btnNext.click(); const s1 = c.querySelector('img').getAttribute('src'); btnNext.click(); const s2 = c.querySelector('img').getAttribute('src'); return [s1, s2]; })()",
        "expected": [
          "img2.jpg",
          "img3.jpg"
        ]
      }
    ]
  },
  {
    "id": "5.36",
    "moduleIdx": 5,
    "name": "createCollapsiblePanel",
    "title": "DOM: Панель з можливістю згортання (Collapsible Panel)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCollapsiblePanel(titleText, bodyHtml), яка створює <div class='panel'><div class='panel-header'><span>{title}</span><button class='toggle-btn'>-</button></div><div class='panel-body'>{bodyHtml}</div></div>. Кнопка перемикає видимість тіла та змінює свій текст між '-' та '+'.",
    "reqs": [
      "Створіть панель із шапкою та тілом.",
      "Перемикайте style.display тіла та текст кнопки.",
      "Поверніть панель."
    ],
    "starterParams": "titleText, bodyHtml",
    "starterBody": "// Створіть панель зі згортанням",
    "tests": [
      {
        "expr": "(() => { const p = createCollapsiblePanel('Налаштування', '<p>Контент</p>'); const btn = p.querySelector('.toggle-btn'); btn.click(); const isHidden = p.querySelector('.panel-body').style.display === 'none'; const btnTxt = btn.textContent; return { isHidden, btnTxt }; })()",
        "expected": {
          "isHidden": true,
          "btnTxt": "+"
        }
      }
    ]
  },
  {
    "id": "5.37",
    "moduleIdx": 5,
    "name": "createSearchableDropdown",
    "title": "DOM: Кастомний селект з пошуком (Searchable Dropdown)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createSearchableDropdown(optionsArray, onSelect), яка створює <div class='dropdown'><button class='dropdown-trigger'>Оберіть...</button><div class='dropdown-menu' style='display:none'><input class='dropdown-search' placeholder='Пошук...'><ul class='dropdown-options'></ul></div></div>. Клік на кнопку відкриває меню, ввід у пошук фільтрує варіанти, клік на варіант обирає його і закриває меню.",
    "reqs": [
      "Створіть розмітку випадаючого списку.",
      "Фільтруйте варіанти в ul.",
      "Оновлюйте текст кнопки при виборі.",
      "Поверніть контейнер."
    ],
    "starterParams": "optionsArray, onSelect",
    "starterBody": "// Реалізуйте селект з фільтрацією опцій",
    "tests": [
      {
        "expr": "(() => { let chosen = ''; const dd = createSearchableDropdown(['JavaScript', 'Python', 'Rust'], v => { chosen = v; }); const trigger = dd.querySelector('.dropdown-trigger'); trigger.click(); const opt = dd.querySelectorAll('li')[0]; opt.click(); return { triggerTxt: trigger.textContent, chosen }; })()",
        "expected": {
          "triggerTxt": "JavaScript",
          "chosen": "JavaScript"
        }
      }
    ]
  },
  {
    "id": "5.38",
    "moduleIdx": 5,
    "name": "createScrollToTopButton",
    "title": "DOM: Кнопка швидкого повернення вгору (Scroll to Top)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createScrollToTopButton(targetContainer), яка створює <button class='btn-scroll-top' style='display:none'>⬆</button>. Слухає подію 'scroll' на targetContainer: якщо scrollTop > 200 — показує кнопку (display = 'block'), інакше ховає. При кліку викликає targetContainer.scrollTo({ top: 0, behavior: 'smooth' }).",
    "reqs": [
      "Створіть кнопку ⬆.",
      "Слухайте подію scroll.",
      "Клікайте для прокрутки наверх.",
      "Поверніть кнопку."
    ],
    "starterParams": "targetContainer",
    "starterBody": "// Створіть кнопку повернення на початок сторінки",
    "tests": [
      {
        "expr": "(() => { const div = document.createElement('div'); const btn = createScrollToTopButton(div); div.scrollTop = 250; div.dispatchEvent(new Event('scroll')); return btn.style.display; })()",
        "expected": "block"
      }
    ]
  },
  {
    "id": "5.39",
    "moduleIdx": 5,
    "name": "createCountdownTimerWidget",
    "title": "DOM: Віджет зворотного відліку з контролерами (Countdown Timer)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createCountdownTimerWidget(initialSeconds, onComplete), яка створює <div class='timer-widget'><div class='timer-time'>00:00</div><button class='btn-start'>Старт</button><button class='btn-stop'>Стоп</button></div>. Повертає елемент віджета.",
    "reqs": [
      "Форматуйте секунди у MM:SS.",
      "Реалізуйте кнопки старт та стоп.",
      "Поверніть віджет."
    ],
    "starterParams": "initialSeconds, onComplete",
    "starterBody": "// Створіть віджет таймера",
    "tests": [
      {
        "expr": "(() => { const w = createCountdownTimerWidget(120); return w.querySelector('.timer-time').textContent; })()",
        "expected": "02:00"
      }
    ]
  },
  {
    "id": "5.40",
    "moduleIdx": 5,
    "name": "createMiniFormValidator",
    "title": "DOM: Комплексна валідація форми (Form Validation Summary)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createMiniFormValidator(formElement, onSubmitSuccess), яка перехоплює подію 'submit' на formElement (preventDefault). Перевіряє всі інпути з атрибутом 'required'. Якщо є порожні — додає їм клас 'field-error'. Якщо всі заповнені — збирає об'єкт { [name]: value } і викликає onSubmitSuccess(data).",
    "reqs": [
      "Перехопіть подію 'submit' через e.preventDefault().",
      "Знайдіть усі input[required].",
      "Призначте клас 'field-error' для порожніх полів.",
      "Якщо помилок немає — зберіть дані форми та викличте onSubmitSuccess."
    ],
    "starterParams": "formElement, onSubmitSuccess",
    "starterBody": "// Реалізуйте валідацію форми перед відправкою",
    "tests": [
      {
        "expr": "(() => { const form = document.createElement('form'); const inp = document.createElement('input'); inp.name = 'user'; inp.required = true; inp.value = ''; form.appendChild(inp); createMiniFormValidator(form, () => {}); form.dispatchEvent(new Event('submit')); return inp.classList.contains('field-error'); })()",
        "expected": true
      }
    ]
  }
];

export const ENCRYPTED_SOLUTIONS = {
  "1.1": "8f37e9957e46c7cf15db6a81:53bc2782380baa66dcde33f122850968:6c7dbac3b170cc9d87b8090d97fd2ac1821bc029bae0b785e2d1cf8c00a2cd2a67124976ef3fe8ef50d839d71078443cce4a014db83a3f2c568b743dc2e2e2b23596449c7cb1c1202cb0dbc8ce129b0a14f8463dd4bda8f9215152df3c5eed33cae40fcde385dddd1bcd67adf1da592e3f9104a901e9c7c7c842754826e2d259ac71bb599a",
  "1.2": "2e91fd7ca656d85f5889855a:12d4b9f82aab2f5d534b6cfadbb6bf5a:a8458a3e0e32d083ca5a5fc4aebd2f3db68c73aec390375cafdf0c4ed085dc2186ad96216b32ef75d3430bd9912a608d2e887460da135797430f4ef4bd9ee03f4ba0b27a88d17e52e137706ffed6e5583f86f325c5d3536109bb817cf2ba9b7ba32d33a69c0165101461f08267040016f6f1f6047296c2827e0510809219a39aca9ea961f1bd242e1efc77695f8adea06010d215bb9477fc30d0eec531335b38dc06017c1ab8498d16d949",
  "1.3": "c86ddbb7a9f6f2b9da96d801:486919eca72e5e1b5c8a50ff70be6ff1:fb1354b170793064e0f10ebf87",
  "1.4": "01d58dab915410539b1b6b68:d8779caefffb98774e1f3813cf213c25:0cab8334e240dadae44d2a57c7",
  "1.5": "30a94ad8c95965afab67a92e:99c914d5a947d2b6064c07b63b85894f:cc9f47bba009ba5f378bde1d5993dcf70ba74accafbe05ce195b1d422525855a72c7577305c6b44c5f6b321768e8cdefebb956bf5fa29a7fd785f33a7c6ac778925d3cee80aba58b601a78f67203a0e79b89ea63fea2111038b536f1b5c3d9242468241560c38c21a441107e35df1cb4a6e09463e89336",
  "1.6": "9daf059e2c3e598d7f67fcec:60f15fd4a0312408f583897225f88d48:817c41d9db0c9c9fd6802f792f3a920802082a47be825a24330a6004b9a9c33ec88e44ec641ac9a5fb2d216a26510fc87583da60ad77ea826aecbb9c5ba19728be0c5388f583ed9cb2e489225f302e2a4e9736c661488460b31890ea7912f0f84de57941e9fc9205f6755c8fc608672104a2b515907e18b2af5694022f13b3675088758ef34ae986c9353294473d295e02a28684cb7dd244448f2475ec1ae4c8d6b09ff1f71a3df9f85fa30df03a8d68ade3ab289616e7e5326d4217e64830b03355ccff4a5c0b6ca892161e7cd71f164e6428e6c9e1fa3490b3e566c19e67ee14635997",
  "1.7": "39f0a927f89fcde02077eb9d:02313212c7b9be25e0658b1960a461e1:4b7ede3b7ce94315f0e11ba2a0f500d40675dcff7825faece20e7b45ca41d3a7ec507f86e788ef2880abb0dbc0b350e05f8e02f281889f038a6e44aa12d77bc835c72b30be42279b85222ecf7d460d72a3dca45c782df9fdb5b600cc8bc78d89a2bb139fee228e4b082ec128fdc3c7ff208a7ea6587a195e16bd3813f319",
  "1.8": "d441dbe62f4d90e631ab25ce:ca48f4837a791ef8d346b18bc92db6b7:dd9f61f25a3e85965b5af629e030505523199f13bd74db9fca3c87f421a0beb1810f13389809f0309a3a0d9453dac94ee331f8671fab8139560a4756624d159fa05f38f69cf85301cc910b8e761623b6799ffe6ae5fabc25604d60d74bf4d876e04b",
  "1.9": "b6da47823e5d3d731ca07ec1:b9503ff185a4f0258c9413b39a7787bc:94e62a51c8aaafe32ee3653db748f8e0358ea45d307c72d80657f3de01acf45c2cf81e311da7066f2826d79adeb247ff559c19cc520d23904143ced23b32da433a50cdf638bfa8f88031a8e29169f3524ee1a69876c97e6fb8ae8310af640ee32d8f8db8d8c9c3b1c9df81ba8aea8cc8f0ba2ec4b98dd78e3d0c4ab83ee3a03c8595fcdddb499ce17e53542ac042c9931fddb7ca75e358b0850208f803b2c8623d7f0c24c1bbc43202729e60368cd3ee44f2ec413f32ba",
  "1.10": "348a2303e0a1c99b4d78450a:e23093564b11775ad63220f90758995a:1bc01b6c66a66eeb6975759bb51d8b2fd2dacd8d9f2bd88bb1b6eaa41e40d63b46f8da3806168cf43ff1ea",
  "1.11": "ec3189d08c06bd7adcbc3f4f:2cf6c6f53bddea2faf19b52953a48e52:a1c54f783125a7ea276550003906445f73bdb6a59f768f97ee3d73cd45d2e74dda279d071a9e5bc99d09f892b6229e486e780c1a11eb3c8bdf5a895f3de0df16e90bd407e6ff01546677bef01cd5ce5ae0b3aa7d5821661d9634bae514ff02555c408caa5f505a174f7088439004738e79ec42b8064e91e80043e9b848eb865ec0cc44fdd566d8412883a35208e2bc6c3c93ba",
  "1.12": "d79350b0a56210c154f81b7a:a60eaf0bbb356a0dc02c2972c4b5f80b:18db78786f34a176daa8943bd9680e9d8d9bf5757548cd4847b110aa9193b7ad907b689ca786840bd87c7d82b381a495b7d03cebf110e638a100638eaa0846f345479e074c9e72f65aa679747461d2b1aa3b679e90dfbaaef1526a27ff15c40b63f4c571c4d5ab733a1cceb63da01a17f4de6e048e659e774df3bde5c6418371cdfa6266f9dc17905d2ca398484ec57ed6091bf98ee35ad13b058438c6d9c178bcb241dd1b02c9d55804bd9641aa463a94773672fe0dc76d8ed5730a3639786badcf4eef49e5721a048984c9b70564b2f9971bb8d3a03c1615afaa89f431f69bf241079b1e8645acb4422f1ef702893e49",
  "1.13": "c860a390d1f9c841add16349:23c59feeeedec62e9d46772de4e35377:88c5bc691dec9fa22bc2c9d52ed929f01fdeab0d17d2e945a012fea9266f6b3028ae4067b7a21d30302a599f371768300d9f459395b77f158b4b90766f8bf523fe56faa042ae3f1cf41436b3ef888bd95d9fb94d82834f40beefaf4a21e087c347b1d83b51cc8b8c2c892ed34c1d49f0911bb5fa0d9e12da80340bc7e9bf808d4741f8c058330ce89628b9d4469ceee1abf3c9cec83a46fe7aee47606e",
  "1.14": "78b4a0722661b1a1dd361adc:e2edde293ba127a89dfa1548d06ca1fe:7c50e8c414be4a58ffc9a93b672b09e834dc01b6e6a4da8bb9d13298cccecfb8d8f1f5c85b9e190e1759d5e5a6662ba74e4e134ac332553444fb1194c9edd528160ecd4430a65ee671f65a22d379cd3133c2cdfd654719a086b7339511227663e0c7a7e289a3727a5eb3cb118a63b7c067e00e16b2f03862e9ac5f299be13574d29fc4a1e276fc7aa519b2986ec8931a00b42ad63f9cf38de25220c90abd0d9b114e6d7ddcf2de5d",
  "1.15": "8a4847738c6e748db1ff9b3c:8bf7a99e06fcd0ceabd55c835b56014e:32ab2266abb46009a7c05a7f008eee88075591770e7ce4a6e06e0aadd13ea48fa8",
  "1.16": "c0c9ef3c033cff3182abee2b:28263bbf0ba5e173fa199f5937855a5e:ca3a2e4e473fad504eb0893745bda26777a6328fde92169f2f5772042591c11a7dee88accf853b62aae8050f33c2cfeecbc31e6516d72d3ee1ee8de7eb31f6d6",
  "1.17": "8302d17cf071a7e08561a4f2:0c6fe00fceb489375c208bb804f0ec8c:c0d248771dc7ad8ef28ca5e5e21fa18a17b54394b02d737f26586d3c852c83be64a097303d2b2a0ddc7e77f1fab267fec80eb4d8d1e1f8d08939062a1af108b02f3930f50098b456303a78313f5bf8ba243c1dd34b582147014c78ab7083f443c0946e2221f82e7e58f969a2bc5684d1b7e2f7d99169a425137ec9f62ef78b9caa8805711806fd64d25b52e3ccd7f772871ec7c49e54cf1ea58892f3597c5b898c49c3bd2bde8f6eb7d5e4786becd2cb650213f0b34d8e53d497f2caeed4d7cc9acb27132a02bd7ca977909fce6d9d0a59eec01636d86c239c6d495a7f83a790332b62764c6bc5fedb165db58537cc",
  "1.18": "124823e5dbd3fba92d39289b:01d27e7077123b6939d6f026b181e9c2:98f5216c8648c3be6b7c6b4f2e2e9490a9ee6b17c887d3a520168fe6db6e272f48a54c7344714a11cdf522b6e5915f2883681db7e9552365dcb6eae52f3638ee50cfa2681cd6150d4b43a25be859aaab271b6e9dc2b88181a267bfd72769010bcb2c4efe4d73742ecea4ea8260d41cc79dcc149a6e4c077dbeaf50487181db0675ddd58a8345ae162c3bb2917c2270b17ccb373ac9985765646ac869644735aefbe0abb9d154cf69324d84485f9ceea7239a4274b35ee847bd47cc1b3c70b3589f74180f1807de59f1d5b16f8bfb337301418e9dbdafa4fdf3260cd167fb087c351493d72963755be4280bce255bbff0bdf8d1bbc6b91418e3e20af85fb0770c32c29bf702239d444a83c5e25dcd56806df24c834d57b78b2648fff810b8bdafe5c7425b126fff9c3b61b70b4c74550979783d3dac897dda1a417c168431b1fba8b10cd5219ee70c6203de5a515a2f9e1e7a1b8c07ba9fdbcf6cae911367f1f75f625eaa3f044151565b7edb1ce0e06da5900e4b8ea495e8698bf0582ecaf780a5ac09bc9abb699989d6d595703b",
  "1.19": "815a1a42abb458b0ab59efe5:c21e0fa4117195296be536711a166d65:a05916f2646b8306ac5f76c80babdac5ef425caf050d8be6987579028eaaf29050",
  "1.20": "b619ca85cc8bbfd0f6c8af64:e85c4e07a989154ac26a1a6b042ec03e:19fd9153dbcb54d4eaf6457be1c790a2e74e2a8cc2eae6f3a5be",
  "1.21": "7732d8547b7a6f7f21f66e74:eb6138ce94736f8337ea47263698d1af:f4fa221004d9ef9455e19ff45424f22bd821440cc1681c50f50e2c89758ba8a1b3d822980def4cfd8584fbe0c03946a01287f4cc0a725183d8358b1bdcdf99c7661706241337c0cec5b10350252dc50f3a9b215fd4923e13d73ab7c530d96b80613098a0fcd2a92f290777daf57f83d4f6a459094552",
  "1.22": "fa194752c14d81f3f599e015:f51ab482d72909777e0f99f148234151:093d9ef38a75032b39cdd7cefd9e31d55510272a76e94393007733ad6d4ceb9b033630ad75e6127ee0bc5970a6a47c553eb895ef6e1b557f05d0fb39bb46c446c4897f1be4923cc9fd79e6985ddb0a95ef503c56fcda69393920ceea29334e74ea10caad43477e990c6ecc7de25a75c11d71d8d3aead71c237d3890ce4ea3c60e12a1c75f98ead971c4f54b19d07e73fc938dcacb3a7e19ef18c2c5c680480cf39fd32b407f7607829b7384bd2be40c132d8dd99969d349f67aa1687e2fc3349ec97ebdbc979399dc1c7",
  "1.23": "27f905b340e6d6192853e47d:b80e1e75b73da08502df3a8d03cbdba2:7d119d9e354dc067712c975d3a8e63a206b654f9a737b51049cf6b2ea2f1c873fd6e507fb92da5a83e7ff2228a9094d3ac4db6c15c0c306b613c9319fe9fcee02a440b9bd91b9f4ca9681087f525ac1fcd05e7e1e9e6f3fdbdc69d3fff6a4a5afbb51ee3b3321841db717370a748ed92d4014d5855f7d37d0c365c8dd18789b149784cc0c0",
  "1.24": "f025226052cf578eb62e1628:869fffb74f9f21c2a90bf961b11f4140:72f43d9a020909db7ce8f3305247371e79b2e70c46f729b9f34d6e0e9a9f570d0f72e63c49a774705d178c208ebb706fe0bba33f096e49b0a31afd2d9edb0856fff94bf1342abd49c413aab43cd565a2a8e7b3ae21c875c5c1b1f8431c18b8b2397fb455dd3efb26f83a21e9e94eb07d256a22d48b8dbbb3539db178b5aa11e91a6dae4b9203e1d696bec4814ef689d0aa6d8b",
  "1.25": "976be8c18ed2459fede7acc0:36cfd8915a80040b239c936f83999d7e:91c484bcb309fc561cca2ec62d2a13e234adb4b8cc8446c2f8958a8cc943e7e5cdf75ae4633e6ca48723c6ac14fea0db58157d516417dcd60a44cf528ec7cfe1986b4a2b75fe3d35cf0626fa35fc433db50bd6beb754a3892939ebc4ddd03cb5db95ecb0c3cb1ec613c48c51f6eb7ace14f1bdbbf80e917be576ce91b73f4ba08f37a4c11031af66219424204d1c211ad9a4c2f3136d64c283f442314f24283395608f6412cd938288712c10e58d2399e18560ec46c5dd617c8c6f59d93101680c7dca50d58a36dbeb7ec45bad60a22ce4c8f43a9ebd8b4f9885",
  "1.26": "bacbdfb474bf724a38808125:1140a75120352e3ba56a934840c17b6d:67c0db0e9aeeda0df382a60890ccba8b9a81a2c0cbd8a09225bdb6d11d2bc88832cb87238e82822452c7518a9ced8427c6876d3fd8470df2f8dc3fb2867b54d9d4b5756d44798e9035369ac04312c100a7a7144a4995aff223d67247c83f662606c6985e8b9d7423c824bcbb574f6062e37b65de8d2ba2943b9bc09dbd2148c58450a4b4246e4a98de3a39",
  "1.27": "abbf3028856855fca24659b5:d839be90669ab345522d6a5933e28905:0b29f619f48ff557996b07dc52379e3cef6ccfed0e38456116d99fd0c5143fe9f4625174198f9e97fa616c1077cfbeef76cd909f040d2a77713dbffb9b78f1147f4b1598ab079b3834e52a0081466dece444c19faa7334fd2ae990ad5532c9ae605a65cab572f4ab355bd123fd6b35524c28ce189c36482d05b5ed347ef5fe0737a832b228c88e219b5e5bca6359a924b72f3567db88d81ebd5e5f59e06c3bc24782ebfbead70170eef6e4e5589bcdcdb29bcbe80467fa1f81a0708b0d3a245af1fe96c7",
  "1.28": "f0815be3b5e6afacf38649e8:a373a12b10cd6d17f5d256af77f0ac0f:fdb25585698080a596baed3aa5d19115008c9b2f9f24940641eae69b378d04457d0d1a33ee376713fe2253a561c08e5248d6b6fa07568a92dec26e212ea0c3a8c2a7a19473bfad09934493678ce01553c119793a90eb1d493ff3619ca95cd102b550e1d613dd4d30827fae5d7227ef3c903ea2d871b23f84e549c973fef6d50e5737eccdf3f802379ff3e63f2ed8e2af6238e973e0b4f84c1659c961f56c0b9e1c158ba3ef69c99efef4d05830b08d06c76eed5f2f485757fe908ec209d666035714bb19f83b20cc7a146b3fb70734ed48c14984b04888355bda83d6e684154496b4",
  "1.29": "2c92a24fb1c8c84fdc4423d5:a7a00970038e73d7e53a84ddf2000767:666d7952d3f7b594e8c71dce5ac8ead42537e4c9518a5a0fec2504c5a3892bf2a8310a17e8ed68ef146663fd4365a1db9c1ced6fcd8065dea66177df19ad098ca4a771ad39dae7b99e6311643a4c50b889439590c3c27dd4aa000431205cec76c1af3eb1cdfa8f59828b887e2d911516a7ea1d7d4022d01139d1cc3c3a110239fd5c1098f1da51af24b5e3f9d0a79e8b9b89382e00f6bfa8145ad11ccc4f6407527e4a696792a5e0ba7246948329f44b4743d134eb3cdf3fccf6add2afbb87557b54",
  "1.30": "b751ad1b351d50ac25cdb334:15478eb6d08a81d67edfa1781eb62713:44cfb5de723194272d27050eae197aa2c43ae531f3f7771e3232e4aff76c787a413cfe463c9a13bececbdfadf58dbb2a9bb5becfb4f6a4ac8f0ab7e857a1ac9eb232a3b01649cecc0f65f8e29a073d24c62b37721ad7338f5494562132026632146c1dac873f80ec2b618b3467cd0b34f1ce8848b396bb92a552543f0481697f54c7c37b0650c59ca9c8522f557bf669672f12bce3eddf0cdba57654c172699170be0da3b875d181222df65752e9294de5f7c659dc47371ac1fd1c2ff654e64015aa8e38571258979b7f1a653f613a5a0f0f08d866207b954091fdcb86cf4eb541fd82cc7436e8bf720dd63d20ba2f9b58da2573d1896bbbe471490e4074fb66c761238f5deebd8ab5ae9ac49711a88ffeea28c453e9f8d3b78c04",
  "1.31": "d46c52b91ee7348ffb3d1986:712a00c7ce1a3fd19d0d6a61238a6b5a:b89f736ffd1479049792e5da72f6374f70625bba3e9edb8b615252f988ee51ca87c535524c1f652f3b46fa9a26c5cd20a24c137501568c16737c479a929509bf1468f5ea625c880a20bb107edf3124b0e62ccb34255f0feaa6e8c120c62805b75381b5d97918dcaedb8fac66b340ae58747ff3e91979a35eeeeaf12298ffc03175607c7587aba1b276c285b7516a9ecd26a554fb94a391669ca48b1b172887afeb5356ded0d21c178379d589a65d6d50bec57fe607f454490a3326cf560621917f9bfbe1d04edf27aaa3e6f144da3834c3d5b4e0196733e88e864e5d9258e545bc2fe61742cfa6cde8ec8030c5456dc7c172f9929974",
  "1.32": "bfb1139ff9c8412889837376:51ec08b199e2afeb17182f7edcde2126:e90f51b069ec9b150a706f894c63369001bc33fd9ad427d494863ac91b29bfed20240dd5b866c6ee34c47a2bfd30e491a5932adbf24a246076ca4e814af2b907ecdfcf50c1dd5ac097296c3584bb8b307952afbe3f09db1ad98cc89b6eb2e0cbfe511acd5d8051de029cc91f566bc38b53902ca67bb15f57c6d8d62b6a6a43a8eb6fec0bd467e31a3f6f5d43c0651e70c05b4055263aa9b2db124fe1b0c8cba975ce4e20a5d4d6d6579e86ddf91605781da46d295ce128d951c370674274020e79",
  "1.33": "708f21391cf367efa6bf3f60:3fb2a6811acb4ba1522bbec419dab93e:76bf2c6a8d4855172f664474a3ffff8db67bf6e77c57a0ecf0afc1102b98d951caf4348078f114f2d75ba825b4755474e7f7d26bb34f488d63caed9ed0232dff9857135d3e31469f172d88764e5adf67a1b1eb32936b9d655f9b2dcc799d6bdd670930b25200bff4c63528f742f0d87890521240f361d0c49d51f9e03bc6c291fcd3ecbd82956432153fd8151e73f427378d947658a4f1a07c4423b8ce985e70c02776f5bd415aadae3fc84d5dd0ba14375fdd31bd31f2204fbd643ead693b100e674598cfacfe819181d60c79834934f20708e73c410403f0778edcb20c33f873e0ea14f86af2a746fb40e20882d6ac98fc9586e70220739958c97564edaf3dbc5e6ad3fae4a5a0045d83d34459ad8af359ed289f6df4cd23a459f9982261980a1c05ee2e416d4cc9fb960cefc13a6eec02ffdad266fa63",
  "1.34": "2415e9d7874282f197721dd1:e87c7a63a905418944042663d5947196:22a97beff01aa330fa8db390d3bc11e7877b1ab6af4ac406b78828bd2290f378be45eb60a19ea32a91fe7e087b6e5e7fc5d8cb055e270c67eadf8c498d3b3b72cec360d147d8fdc21e99101da8fb2542f84488ee4d4b62430eda090e9c36acc82c678311ff256b40628e9e011273bbcc4d7df3a84eb1992f2fcf3e7dd952fc101b54042774c7255582f9f465ab2a159ae5a5f023034d458faba5e80243ba43e6a5133e2715ab6752142412de92dbd7da0a35d796ba934bbc55df2b3dfb989d113c25f7aa971d4bf0a113553eba86",
  "1.35": "31c3993665035ef4b8ae1407:dc5e330a4bc8d69fd9d640d5dd28bd5b:84b1214df306862009facacf97291f8bdbda11383b8120c56c1c51fc0b96d6267b72852a934d1d7ad43cc27324c9a1b6025d4958a06ca1c5629eabd0a7082ff31eae200b2f06971b8a6e33f42da3e3cb40392959f5f1fb81979365a2950dfe60d82d1fb81a773fc274fbac4684852ab78311c784ef758d7925834eaec75a16a146fec1b06f889337f92dd6de906ae2f39ca0fec2de357a587e0bbd771cfae52b1196b24867d4b0bc339e90b64274167b554a96d11e244cf4fb88518651092f170da1050f0ada0c3bcb055f4d53085cecdc77cd59172492672ac4674f77d422b348f429004a14d6cc5e4ca56314d521b126314c98edccbe5fcf7c480c4f43726bb2a65ceea65e0e83de6d9b31aafb40ad9484b5b61e24ffe8de20180f1ba84c8c3daf6aa4bfe4ffc233c965c1da35d4b991bd7f89dd7d0d2f43f05b455f12553c374b505b23",
  "1.36": "75abe825201994c494bd6490:98dc3c96ef8dc8a2acaf6fd34d674ca9:ffc4ebbe5ba36915f21a5c831ea9c9ca28021fee13f91fd79c925951c1f25b70e4fcef59eaa91f7a60271bcb19144083db95b0ceea056093d67061bdf816f175d3aff23e10e53c1588fb4deac630477784ef52b3e0f2e6deb385aee5cd2f9f09ac2fe14bf58d574b26deaa2169a0e85b683491698957fe8ed9ad68c98439714461f606cc11b1a91d205de845fa93b32cc9db1f1823f6935401c29fd219fd540e9aba466be23c322009a9db1b7c620ceae12cff1aae3b494185e46fb2ef8e4fd2930ad089875c63199709d40b041a88dbd7db160d6759356aaf13d0d686e8952e7d3c1960c404e76f9eccee299816",
  "1.37": "aae5eb85ffeac88407ffa675:7e73dc4d0852d66d00392df1b1e78990:c1274125bda32e6c5e6f5a4ff8d18b7c4c44533e2cd099ebb19eeb3c37681d2407c4e39210a48ce409",
  "1.38": "67e97542b53e67a32d681833:232dad70cda2290f1f984a390883a060:d55e9752e3ec6010dc86e0057da8ac4036bac9955948c51aab2f3c0f811adb9b3f60931d498bfba704514f81d4ef271c92747cf39f788c23795490b0d645462afcfe79810ae8286418015ae75e282627f235d02032a3cdd58145bd5d336167f513815b8437e9d8f787cc802284417a531b624d145d448b46f662c037cd1953c433f8e79bb2f43d1a044bd2496c6001b6e2cf911bda6b774c8ee22d34c70c1a7cf8acf423e893be209780205d0de87a9c67f2280ae58d6d9bc0d3ee06ae194dc594f3a913eb074fd56dd91ada8ac1063d22b6d0df85b24873393ded9e7468801add87e5a867819793186038f48b432d014824",
  "1.39": "e32c5ca02d1418479af014c0:fe5081d282481aac977819d362146668:65c35c9bfc657ecdf565e90caf62ea522d5373790ef87b257a634ef1201f87424d36bbfbace0286f6d3e1b411ee7fa72b9f1a84a59fb4e258ebe68090a8a9e0c7a0b2ae3043acede2ffe0136c02a7a42cb40223dcf4b92a8b8a06ba187a03bbeff4d695c90d4ae72427e7fb195e4d33a91890efbad57ecea860748e813afaa66dafb37a6d75438ded320fd5a56a51c1406cea5f36658da882329770d8646952ec1dced5cfc939f3c0a784c3ba3f20ad9dcca5246775a8f7ac3acbd5f44e64acfddc400aaf63f9bda262d07",
  "1.40": "bb0c4c0bd01bf6b335960f6e:15e9732ce2858f2773bd286ca9ee3d9e:3cbcea50c7026b42bfa21796e0b1820c0e687aac75b7fb124cdd1033556d41a02d7d79a6f9f186b4cd2982c132a4e574859b94555c3e7b9fdd6b464c5c8606cc903c4a7cab95dbf7c7833fe5492cff5d9d58f4efbc295ef72e0ac4a5d4e080150649630c309c071395605f684b74e99deba84cace431e98f7eab4f0670d72a45162fb749d4e7aa4a1317dad4c16b5a1f2051dc17d93b704c862e596dd673e7fdbddc7ff79b771fef284d8f6847a5ba63c7dd0b14e3553aac980ffd6323e57bd0f777e8a75c81da7a1013ba7fb3d6a30f1fd7fb5c2d32413078ec805827c360e5852ecf51011f8355fe5434d8c51ca4f0772473aa53135474418dbe1b5f5e7effdd083ba5f685c20da67bacc6b0ce47ff01b8e0ac5f0d1263820da61777e4a0c4c09d1b835a90055dca30cd3d23f311fcaa5f38f267fd66db3f20ba3900668f5dd36f60979f5266b2ec2017cf0db2f318f57c62c1c8a0687484398f694e38ccfc6d1f30dcea2972c50ff76e4636451e3875f45ef3c251ff023630",
  "2.1": "a83446446c357ca3d00a3ccf:2a9bdb5e6c1ae59a3fd6e95c37986a7a:3f419eae7fc2760e0e24e5c193570ca96fef5ce2aa092f6e47f7c170bb33e4959e40405debb3f80d9602ef7da76e296ddf7da662a607d2f52cd6fecf06805d29de42cbcad0ac262aee",
  "2.2": "1725efe07aa197fe47ca782e:bb778f6bdf1dfcf2e949c091b875f117:96968abc707c07ac42bfa7eb0f9c63a863fa8db7f76a8bbea2d0a17ca862efaa36fdf02e1bf1facffa0d0a7ba11d88e38ebed5dea595bb17e365d898afe6dfa79e32db73cfd155072991effad27674fdac87840ac6e1cde1500c02da94c60a31080fa96cb1d56fdb31aa9306ad1a8849bbe8a5df2aafeff7001fd0e49fdedc20dae0aaf7cef8c8fba69e4fac3f52a098c730eec146b4c556de78a0f533cb505d71b74d8da60018e8d9599929179617823f39e20c3d54667bc6b55314d1a3f80ea7b4ccf3dbdea7504b344c2af9f99ba026ebb908498d5a77dc3831e0b0215a37f15499b3771171b8320ed0fdd807ffdeaafe1348b332d6e57510141248ef2a05167fa21d08fa15c5efded616776ce1eec005e415ebcb1bcc1cb95fcf92abbd70d09500c27799023739b8b4ae8bbaf0315d9eb077acdb89fe8e087d535ea8feb3bac8159782630cbbe9a6c3729d7cfb21b90d2f1692fed8402c9fde9855557e8b75dd1e83cf43f711764e2b053cdb94fd181c01e2de58de99ca7bbe542f285e7ac482b899643c973affba04",
  "2.3": "503bd5a4142df52f5e2dab36:0f1d3728070546fdafbcd122499f2659:21a2827297ab53def6beb668923d8ba5c60a2476df193aae546ce9afd9ba3a0811ee15947895a6a5878eeec9fdce5226",
  "2.4": "9617e4a9bc7e97eb04a3f537:e797dafab56f2c5b7e54ff3047d6bd10:406038e7c3d38e6b94c3ea6139ff36eb38d4dfc89af7010b0298e596e22ac6c404fa46c84ef9aa5ab12047dbf077d606eb0e28e226c5e00bc685b9721b16e92a2fc5f0bbe74e6f3972be4a9653d82666e71f1e7cb2b5f5f28e63fb59b5447a5a904004501ac366ff8ed760dc0c07152513235a1a288958ea058f72577caf051680cbdcd54ca339863dc29ffefd1d308cf02c3f449841278856ca2734e6000ba682cfdb8ab7e6e9e1fe48d1a2ec1b7f55a39357cfacb0df5ec32cef9640beaf97e282e65ac03dec787ec1b6867105517db7229721234538867a5d6b8e1fb1c8f67237b45b5551d20e15d358da757c8fc6fc58d5c8955f9367eef0f036046025f15872e8c7c31f8523d419ffd88b9b615c0aa3988ce63e843fa38488ed282406f8839aea3b951556f45161d7a2ba2245c8a9d94986bdc7062f73506f1974e9699d2dcfeca9b29775ef4e495c1456b71a9047b98d06f37658aac463e89d5ae9d2",
  "2.5": "0289a5cbbcc81b47c452fd5d:03e1bddd109655146a80fb3d350160c2:e6843f9b239dbcc2e09e1ee3cbc393edf5d8e040392674c338c1fb8ae6b38834f79dab67a80467580e2eecd3573f76b7a668a60921c617f15921f839d9a1ecefc7aebf09fd21c19ca1a50a1e5a04b5d166e677",
  "2.6": "9f486d604451850f401b4c4e:809f09f1998b293949691bae6ebd1eb9:e56a30ec13351444fd2c92470312859efb110e18529bf6f612906c36c19b9454799af766ba2a1b43fb35d5aa8c613f91518d61eebb1ff3b9549d1abf7ca809eca76f0159144ded94ba13a7e09522a834762c789e6ae349bbe0b18cbf6be8",
  "2.7": "4d26e43586cba941b00c0105:e5a65ce8fb755f1bf6e4c17768d9c571:644837800c8325f4ff9cc081ff94e1a0df55d47000bbd9f9cb3cf673dcbaf2fb42df11a92011caa861e248f903e0e597be0e1661108c603765591235f9d88cd4a2e9833a4fb808fd7646839148a3afd3b41bae28cd1700f63c259852ffd775bba1d3a513a3344e1a9f94b6c57e34dd55639dff42900bdd46987bd3ad1d07624a6dabc357d4556854",
  "2.8": "f52b1a0d64d3a8acb2e25a6e:715ad40eabce4885fecb7617d06e50ed:fc819a065cf67f899378d42e4e37326a8b046656bed1ac20d215713c20a8b17032b7dc743b7d14af45d23524e906004260d8667f5527425adb27880fa4f18a5d740000ce45f9117b136ea54163ae30266f97e9f0904f018b77ce6e5c9371b09694d02f6261bbde09bcc9a0c2c813d8914554be44366216c0f1013e3aa94704b59b2f6c5702b61ba99bb58501b844a540445ed9744ef326bc06b81a1234cb03610d0b9bc06d164f94b149c923068a9de1b18f9ba7a30bad35e0e110932ba82c9242ab0bd4bd57e1b3fff9f03f407493d2a18fc944771b8e3203c2912dd88f80a2f6de25d1c48c98719dcb07096f",
  "2.9": "fe36480f3935e26e55030007:193c387c71d5bbf298f3f43f0a579066:522d66c9016e075549a7d7f87d81d2e49b73c864d0062b71fd1abf624e5b80737707714e113d18fd69867163be12f0467ccb5e425c3c47fea2d62d499b5b167e2adc86144b4457de8f441e6309e433249af3d8f016ffe3069aecfc151074ede32f0c7adc60a1933227603cc3b72c02f1bc246d17a75334fcf8730095c61ad976d5590624e6a54d4fa6faa08293dc42fbd9d8103deb698f90ccd27d1fd4a18dc976fade034fce0403ed5a3544cd",
  "2.10": "d95642d1c87f8d76789f8854:99ea26b976702bfe02579908cdcfb7e2:48b49dc52019eb0b438caf16b7d897a68ea1561272b3938240b14840a533d0676116d3362354fcbcb20043f1f1d26b4624f7cde743cacc6749f75a837a8ed51b6acdbc5fb5685d4409b3eaecf422dde9adb4d497c2b68ab48798f9c30fc8dcdef92189e6aadb61fdbcea60ae10582c95acc2fd59ad74c0026aac549df1942217a982fa3be0dfe94cd2209dee2d821c84db12a77c454744ab879442240b63db9b9f62e2e4d05ce2730cfee30cb0250803b3de80f808ec7c91a942aba68cd63beac32f3b9177460e03bfc1d66180b3",
  "2.11": "5f7d63aa36f8826b01fcdadd:70ab5f5fa8dbaafe7b98c12f877ebbd2:0639bf239e0cc46e25063806231083a784cec0b25872845a0336d58f50bf96a47eeec76a0b966b45b26a9d31fdf46bc684ecfbd6770adbedfba27a2984f2fee9d06292de248e30d6114175bb0ca04fa83302a91dd8fe8a245d91b1a40e54386f48d9d431f4264d5aaa70c8d3caf7178a2511d0c90673422847226490b197bee4f61ff9f98d62f3d0b6ccb934ef180b35781b18516eae706904db4c26489e4e223ceebefc669c28762a8c283f1e748fa20386a891fae3a552220aec0a760f1c2c82d0fe1f9b5a1266",
  "2.12": "c5a850ccf903b4d3f7b66f2b:4c87827c923978473605f4c9e5d27ba4:a3e916efa37d4a39ba7c1665b00222cd24a08e14130ada90ae8b26133fbf27a51b719ae82fde15a72720f53c8dabe7bd203f0c6822cc63709d562376fe54449fe64278c65f6f4a97be51ddec3876dfa2e8948ea9badfa00b62dabe265466a3174305527396e2b04e9138dda2167d7e25923c7409",
  "2.13": "58e4e36e3132bcb214b37f36:a33294f1d2c4093e2688964f202f012b:50073deedce132c3ff4072961b9459c6ef861dbf59c2a5912a1fb7d028a333ca0ad24d2922cdf302309e9cde5d4134c92f7e340278558d1457e46e744224d3be4d6f81ba3e04e2f0c336fd2a8f596d8e2af2879103e07daa9058ca0b6459c3aa34112a8710bde90ebf06b42070904ecb4f26c870f1ce79298ea04cb33ab550bbdc9fd2dd5fdecb23661cba536d580439a9e2595d51d92bd0d46592c0a743e15e089da5ac352afd958e52f0b1709eee5840bd553002acf91945e3a9395899a3",
  "2.14": "ee13a274e129c45fe67a23cc:ee778c170b23a6b8f4b33715f58441fc:6758f95f97d3a26bc788b264522d18f0778c137e9b0a3f405b70cfc1d4be4ac460e582b564b3f31ab9a0fd1ad22a15f7b6cb787b556dda9407dbc6e746054325e892d2c8a83446e328e526e0d569fc0d82259d210d3f1a164d6f69dcd3a7627943680a19f4f7df193ea50f351f48b1be9b40e6d1b6ef60bad183fe80351118134e2f18c369159b3a963048db61cc96b239964d7deb93002285fa2bf8312005579292517d75ec7923888ae03f4137e029ea494bae3d88a1828de39693bc88cfd454a46529d3293ec8907b1cc6d7d59c6d961f9ce36026ba3421360bfa45d6d0cbe03127664dafd9b92802357251590349ad975f4272c7b5fcc237d31d8a11539428b5e5ab1564906921267d4b6d18d5b52aee4040773fda51c06e87161aad4fa29f82b9b870c89b11b87d7c6cfa47c0cab1fac947830c614c592a87c602a24e78a4d26494bfa0c10b9c9f9419920b805b19dab9bc0a19ec74b2a0b5cf28f9ff11ef02c5f1d9b7",
  "2.15": "d49c61541b45349a8de41640:b13be3b8cc70bc858ec6bdd073bd1a93:90c9919b714d31798ba4383878230c68793ba781b20b44155f3246a632042491cc573b2b3ece59df2a13e772852a4c4d1c7ab5b957e1c368d31427d39847b65a86ed318b2d2ef790bfa64461edd0c1613ae20f3199fd5843c26a3680c4e72922bec60ad4dab761b9a94eb38369b1816673f933683260bfe4c8be9002ddde99782e241e9956551a3c67ea912efe6b72e6abab53457bc7818612d791b22527c0c1583bb60889354ada55b14a48bcf059e8e549748f0c62712c3110e252d10f67015575ca57f26bb494da48f96884e5116b6907824885672ab4d0f5475e4d968d0b53f03de06db1a0af36d77c9fa4b3a5b39d0ec12976c80af0b0a1967e3311437f93ad4f0724ce531cdfd67682f7b600680fe14c2c102443982dd29681de3e5b742b72849add0ea99efd1b7d568180355479dd63b37611ba79543e90dd7cb36cdffa194ba3445b6e1f4d396b9b36ac785bfe19e66fdb3928d40d74e139b43edc0153377ca723c38dd4",
  "2.16": "a2494f79ab9a471e376c654a:4a82e843e1f6a44290ff52cce6040341:ba3282b890f6b9972f8c50f562f7d4cd205164d2abc2e3910c33837218bb40125fadfccae94d4c09cd36d4abc0669deba7ea650fab2a03cf882fc996c85674c712b680b34c55400dae17499785fef3654d141afe95a04c6a25e14177b875c2cce583a039b947e4a0486bc41f84c757d7b5f3cfecd8cc06b2ff44069b3dacb96d033d4d690cc17a0b30fb6426677fa2da0d789be6b6ba1f8f306c4b703ac46b0c330fd4263ef09910ac85040c6d02ac15d6fbd4b637f162a175e8f8e756652dc231eecccdbda0eea1d4a1fafc7b4681e9aef7be1e9a87f735da6ed89c8d1e3940d7d9f568b9be71a2f4f27e134f6f1c8f18a249cbc47c1165dc085c3445a11c71fce4df7368acf3df8bcfed3408c03b50f15c0b2c225d5ee7dc2c1eb97ccf3974f8616a9556ff57a487db174aeb725b03c11aba68ae06bc69110d6931d180c10a4b6e153b595cf7915aa7ec5b0f7eec0e7a6859e1ff269ca086a8ea2ba9f66ba20b4355fd3b12da696c0cfa48208e7d67d102f5c471f63a00006f3542126e054602c8fefc1a190a4e4eec18f963d5ad280655c01018d019896223b9f70f",
  "2.17": "856834deeaba565bd0013cba:fcb55269e2e2ca98119d491e2c42f016:48919b64c16ec78470eb497465efc490f21b155a95789b29ec65525a78735890a119e5723be371aacfee3fd21007c2e1b3b4e63baa6bd1c25264a948ebb4053defe0ce9a4574e3d38b4e2840190ba50d31245cd771ee6b4323fae08d6e418b3ae5a0a32d743c16d61dd31e414e4b1534f9982b17c08ad81f2f760f2b730ddb4655407d2c36f3607f9ec2d78e196f385c48484d17a5aa32f1bcb546945239b344fe6321f948ae867da4e8b7f092a02b43a4f05e950ad1fd420c938b6ad74fe33639a80b1522b2e52d78697b370bb3f298c0c430f9c5cebcf182ffbc7154f7c783900824de1108b62b4dc30b72954f1c95f69a1d320e2aff7e623c5b3a1cd51f57cc7e27a8deaf7d9e787adf20a136e251c7c4a1c0b0816e23b80291cd20981ae4543518c7d1b600ced1f9b9acd6d976b0207bcf5ce745a11e743c9c3f",
  "2.18": "e2402e084ae799772142acfa:84e15565fead5fb9ee78f280771c0a16:5aa14b5e415f8c15135d769b291f54375209de07b7c070e5b48600bda5c6aa009fc1756d08323c339465047ffde4a9307c1b589e0fb5546f7f5424c17b0cf072593cdb60ca4098fba6b6fa9a35a6ffdda4aa4f1815066f700796873e243b5da831ea8d9051827ff589243a62ed20f049d7ff5e4483605a0e81e8d75f709bfcfcc61982b3b518ead7e87a5138458a60b936b3edbbe437907f565c063c79df2f81307e52b104b49a6bf665f2a1f38b01b3f37a0c447511c6cd4eded24b6035ac08403fac984e9137d594b577d3cf7810f868de12aab3910d",
  "2.19": "95059e7dc845ff9a9de046cb:77804f379d60ed810b8f9d7ee02f91f8:f59331531783a02680a5987a682c2141a1371155f227b669116ebe0054437536a277dfc687c3684f4939ba6986e78ee1bfedf453c4f46a6718b0d100d3fa1f92b139f43909c96fbfce675904957a56b5db017daeb8d20fda2d045ec392c1ec12ded6bb79d625f1e28616eef37e775a152453524d394baa29ff90e9469d8ae33ba072e333fb37b3baaaafb1b80673f417a1c41f1d8786a01ed1814b121f9c9a466c304c639ecb4bed9cfe49778cb84a37c3b7",
  "2.20": "9e7bc92adc702a5b9fd25590:38bb8384ca96766ee3ffe5b0556555de:3812e7d04c8c15f120e8752e054ceebf4150211cc685102e9c4b70fa33e1fe2ab1346d72c8a5c5a6460741ce671dc8a259719b28be084991c3b5f3b630d3cdbaf00fa135ec0374efaea6807ee7317e906ede0d08dbf34614cb378bf6c935e8c188a2cb8b0f34ae2ef223f70f82ba5b1b1fc22ef249816f6431a3149c3ef6811962d859df314a013564f76b65830bd83fd7e8a82debf1e898ea8374109751c0533fd92d6ced2b7ebb46720b1edfecbb06a80456bc470e1609dee89f",
  "2.21": "686fac341fb9402bc76d3905:4c963e2093c2715803ce44a7b9d89b75:5b5286958978bf37414bdfeb904c6077150d19e0a09c97c53fd3faa257834797215833b6c67354aa77f0a3df9001809106b7a221742185318c6b5b5f438c886f2530eb30b954fea33dfd075310ca1da4767c199566949b2fbb7688ce4773f5608f426cfca85e4758f2f490224669235844dfdc72cfba1ddcb81b821115dc448da6fb1376cb0fee466bde7debf6f037bc8b0a8b751044822e3e009d3f4e08a1e93cea7d9c7feaa2af4dd3ea61b3320ad08f43f682bdb5e415fd5e2d678409f936bde8a8d4126142b9d141255937c400d86d9be421811e6e4572bf62",
  "2.22": "ef7473e6327f38d3ab5ab7af:066311308a0699664bb5d9e3c368e875:ff6ff689f6d18c8bd520311ef8a6cab23fd4cd768fc55d9545dc1b280787e6a1de0558a10244d7e061b3dc46e452ea9db19c4a128e4af9e4df56c6ebc4bc3b3bc40b5262b8c3fd3ab09e8773a83590272a6159988290c4c5843980135ca620c3d6434d347b2fde2f35f827c0f8c0088f92b2cd9fcbc5ddd4448d39a3b526b4437a6edc51ee7c66290cc18172031f29d67d642a939d195e07b930829ea90c4b785a0cebf56f522753b095e5278ec714dbbbc8526edd05194e434e9b2b13902f0b53b52b0c67d60b3ee5e2d51aec83a2e77a2f57b4d725f978",
  "2.23": "983b79f1196f30da5cbc2e47:92c33447cd1a5403865637fe4c0e5291:5a2e7ffb85164eed18c7b8a14e38591d23cdb34154e8927497aaeb4d5de8c18a77b0c944ef129ffb6d4df80d525b947a59bc43471ced95b055f3fbaf384703fdac9ba511bdda8eafc2c00c0165c18022766427fc1fceff7df9590ecf30b29d6fa05c113dfc182815ada14295fc149eaf24dc8214bdf477dcddcad020d76d268e3b21e1ddac85975e03f96cc621351bdecf95896ee47f2a809ad4086259ac5a0388e2da2f55885484f4abe0934990053cf6537ce7980c5655b749fb4c996cee732edf5ce644c50d9dd80a5f749f73a44d0e3fdb5b103cc425d091f077f024080aa9dfacd92d1e8c447f97dc6e9f2103ddc742dc68ae1531a856c4dd9d2104a1bf41fe7ec577",
  "2.24": "a663689ca59a898732819243:f22dcf2497419fcaa600726c0368e06c:84347aed404b0f6ab8c54f744f4f67d4bec7ed0251d2f9876281afe52260650cdc91b0a92c2378e3701844fbde5d65b79e90409d49b00d9a2a3a7019f070a9afe53c1735466156ec89cc0c312708afcc9202421a9496870d942cf599b4c260e2d7582bdf506637d1faa330f31d06390c6e228fe77fd39c49a4f0e472b215eac25d46d803a556e53b6eccd183746ca9ba04d63b0e4d2924fffe28c967b811af8c923e92a428d9e3408a2a6f38afff1f67991ea5182a63ef9ab3d766725552018a901b1e8f1d10409f412b5682d094722fd16da304f837408df6ca79306e4c9453b314a824cbcf4368ad02e82dedb1014ce3029fd68d4d2773eee909b8982bf42fbd5ea31e7def26d1faff63526f41704c9e85fa77aa2232f31fbd15c707f9bd26b28e5c31507d70c259481c04ad51492df59dae96cb4e524f18eb837dda4929e9820d699e8589237f80520a4ad823f2bc2ff846fc02aa9a15dc1393bcdadad5e9987deece6617d6773c8092a8901cf765ac9cfa6b5367fffe2a7b2fe69977f0eb641ad15dee7ab08b02d11803c479b98acd9ec22759374b85349b7ea232452ac12f7b975387dc565f7adb9e8b3039fd9d8d31f69104d20edc816d88db56cc94f0f505b8b1d2f6220d0294ff776093dd405746f5a3cccbf89b13a6f8fab73d45a1051dc98fba0144467af3d9289e6e9e6746db8d0911049b2bd968a6208b60c8caf59e9e5107b02c37beace18ee568d558e1c7a6e9",
  "2.25": "e4c2da038d1910f6f4835097:c246429ac106080dd2b3d73cfe2c4e2a:4bb37344c32e374d05296db24c58fc02c4e05d7b7ad81fcd0c466360c1f7e116102c2198ae0c73a4e88db962f830ea323c843c3b59b039c6fd7b421f574bcffed62651618e775b22fc21ded4e82e420f364ee941ab064bee20f092e638a5443d3ff4a110e4c35a2c387f6158d861cfe4f5247d25d486219ff69ea545eecd175268362f906fc47aed660ce2e4409f5589778b93ba4a5454fc8a249c56604e237e22e15a23b4e22eab456b60c8f29791ffd947e4f05c65f046d9add576e7d8633a648918b686ccc0dfdbdf9afccd2362eb96bb9d43c8a296337d682d6a124db9105d2a762883c1a2f96f288d9cec711a50c265c37ad55b634442434ee3d25cdbbda1feb01bd1fc3a8d20441b020c1f5b8892410ef69ea0ca",
  "2.26": "cb5959da3113f8fa683a47a9:7377a6489bdc44c4b23dda9044292f3e:ef638824a84c661b2144ada5ac00dfb8c860f1269adebe6d3e50f657c263101e00ee1e991e678192ab937a4ea4a6d5cf36b8336e9483aeb3c097837ef838ef488ee72aa74428bd75e904e440ec37482d7ecff62292d3bedd52c19a8d538b1de9b61bd9a6ce0063edc6044d33903b06e955a1cab4ca4991717b5a697030c951c92f01ec9ad81a315d274ef516bcd1392cd4119197d4e3f87c5bfabaa41b904029796f548792159109e024365ab5f7a8bc51ab7e93612327aa1f86882f0bae71d87c9de7afff81581275a03de7caa66ab3dabcda7ffb86b1abc5be313e18e65980d2ef28a8faf67e1225689eb61ec5fc69854ac78e19821ff65bebbc23735ae42d35daac1ae1cb06ee451ccbed053027d9541f7c9d8d8e1d8c",
  "2.27": "de03bee642ea43022d2bafd6:40b660647b38b27a14bb1062b4f04a57:8a7ca56c1080465b11a6a3650bbfa0d0283e7939c759458e3867964dadd36914516def5b44d33be1950fbf44375df3d9ad0f751d764059dc3df5f64e25b00cc89709e4aac8ba7c537363b2a520deff20e3db59685bdd69804b0a947be5be",
  "2.28": "1a03e77bf548eec9d8674459:38160030a4fd0caf43989804615c76c0:c1f0706acdad9fdb54a179578d0a333111ede450548f14ce2a0a9dcf03a30acf79c69acaaff7e04f56c8f4552d09828a3f9d43aff32d10318d2dfe5a5a73a64df172352628f6cd9d5c5779b20892a4670d387236f7018bbf55a0d73229995b07d12a45de0a367eee80dffcbfa47a6045acd3f485aae7f706c9efb01ddd0e914b1c757c834618cc1677c57f83196c51f6c9458d3c0ca94f6984dc6bc0b8167065174b6bb201c1b30f7ad6f3a6692085b1867c315886878a4050b70537d5862af2613b46f832d178c048cad2430069766558c76c9da75bea531cf46781c8398fbf3f841d776f741de01a7a8fbc0f9fd65980cee4bb212c165775a544c10eef7ebf68cf2fab026cbff68b849801c2f7c7e7b76c09d82e1763014a0dbfd0c474d59953e39ad4a9400039ae4444ae23ec680fec8563f959dfb3bbd0e438e5cd8b3979734e1cb13e",
  "2.29": "a0f066b69ca1be9597b30624:d96695360c6e6d1569d017bb80d48af8:3fa4e06b74291eaafa488fce532d1a80fbdc4d234a590694e6551c47a1dfd400da984294e648aa301ee6121ff99ab4f21a7c26afab6e7dd791bead3904f57b2c96ba233ac7d133d8e80683cbd2abd89781740806b309dfc024b9f4e5d86ab8ab9225f18ccc84a6674e9c9bbae2dfaf50ee8244c9a7795f5ac665eb94cf1cd3115489",
  "2.30": "7f6e15396be880c7e45a608f:f7357c140cf41eb809d927714cee58bd:085fc7a4d073ba7fd5c4eb2bf554143079dfa02373608cf3876bd933742d7ab09a80217482b30ce2e755ffa146a7f028d225cc6484d9ff38fc979f68dfcc0a650f53d1eb3bdf787ce60a73075e9980d6a019fd3994e2eb1a9565cca9043e074eae11644c6666ee921db8f8a706c158c90c3594b7c9d16d36888d77193b178dfb2fcca45bd4ab13cdf6a4e21c66fa044b80aa25bea2c9b1d84203f8b018f4be3a90ef97d383fa5293055d2ee552b0f222e9129daf5c3a587c14e382d065433ca36a09a2129e7e446d0d2a061be68627a8524ccbf3bf41ac629b519f",
  "2.31": "54ed8726c1a884506397e9ee:89da5c72ec5146e76116a6cf4aa34937:bf220f6ee2a8deb51d239a61dc79898108ba5323e3bbdd2cbcd64844e8d9319a60a949e5290c943454354fcbf2b29d9c5c3a0629ed",
  "2.32": "b229e6f157f66a275855449d:efac3e3a70e661ac4a31b4c968e87358:2843e40ade949627d661d8c1469c24d515f21f99029c4d9e7ccb2ff5bc5b1b16609b060140daf0cfb30786d4000b76d1928ea6a4aeb6767470bec54d9ddbcf0837de8444d46ab68dfa331ea802c424ae71dc9be8ca04dd08d70a27bc8683f74bc8154665221e13ad00",
  "2.33": "5b80a9cea1e6e82e1722e3ea:0a244a8ffc33215c99c0fd0a2085f18c:e8656c9eeab82c90bdda24079d53623a5cb9b771c6d3514dc4df00e1b21a89b045ab3f4c65551afb3c9d6bc49ec497cd685e78de71617f281f9908d210118dfd8299288fd81b4ee2d9c0c1d263f2865fe7f5fc6eec31bb592dd6555f7bc6b74ca0b2c3746e3815fc14dc14b85c60533b73ad110cf97da4358341fef10409febfef8fd92c898c29e2c789a9f078da461a67f24032244b7c48d5726702239efe09c6c4f54bef2495f322b48209d797a416f004f138e7f03b45155ed3905ec6891d30075b46f93b21ec2b4c0ed1d8a7d670d1123e4788d87ba9d3e5e91b060fc9a80897fd890425d81bb20cca5e37055630ff3cedd4901e9c054d5518c9d57c08eed1494e0b45029598269b1829b75a32a5d908ff7741b2b33495e535cebdc22aade037f0718283757d005c4402dd39346fe66cd3834766da3fdd10c314c0ba6536a78c0760a8ba2b543147e6b7da57fb6ce0c24090a46029005d4ca551035602e5621f",
  "2.34": "99039187b6540b345986ee8d:49f8df0c0211c451c61663a44f0908c7:65faf3feb013aa7b279b9edd5dde5c4c25d377b77780fc81ef2eb74fadf5188c15ec859f3ab8df3ced6ee30a07433237b6862f583729d79c5b9ffc9a8447c8a807abc9f1997e9600f300f102ea2102fd6b32e5361f2935b0ba88f2ced7d99d97851da9d3d7ec8c018e005fbae69d32947d21e5439fcaf246e7408978c36d56792d36a82398e1e4439f4257d7edec7025f6d6cb8ccfb93b7b1432405c7bd31af2a0987bb33e638797d034488ae4b169794ea46576e164369afc02eff0feee2c0422963006d1b3ffd43b64ee434d74546945de91317f5272f68ad03c431346f5b33f662d7feccf37a9ee2c46b89c248fc0bba355820e88fb82c8e4ef96abf93eaa847238f764b82e51",
  "2.35": "eef6ed7f034d11f63d19c9a3:4eda84f5714e4263676c087f889ad786:098b3533d4bc8bcc9cdd585f25d80b2c1a2c43f58def54a4e793e6df3609d167a5bee5d7648641de3e56fa7002f1fedd4a82e2fea64e6def9ab8b542b38b3c4ffbc1b5efe68842af9d25e0c36da06052c347b4b9602f6d3b77c70eab327b036ff2b51c329a5d12dcb3fb3f6720d51e6ef5caa672f92b2f3564db6b87b9924cfb3fab4e8d08437b3445723e60f8dd89b58aeab971563ea248a83c0d1035d9e0d92b841c764becc2ff14e28abbbab85dc342588c3356f8f8ba8040034126862e735a6ef36d8cfc833670f7439735b7c78855eecc4cbc5059ef44171e0a72873bcfe8b412b832365cd7cafc4c4f9a6d2c16306f3f20ea6bd1eed3377009232500e7ea2c79548895ed7148f6c654b9ccc54e7dace74729fd40c44a2a2f8195bcfa64571626b23c4bc76f3f3178cd00c1219a8bfb268b73d1a28e5eab42a18360540c8d6dffbd1242f956270e7d5e1a81cbe34de5d750c0a021bf2d863b689f7d0ebf5ee1cbbf5c7d7690837470d0e56a80c0f7d469e4038972d3a329243af1310600960560a97381e6673c6bc018ffc3fddf527f8059318ad9bcaf1118aa8a0f0549178c774f54a3a713a6fe23d9de98d257b9ef5b3bfaac0be12c6167aa11e02a012e2181e461a35c73c0619a32e21c7b7a1eb5004b0da57bdb24cd4f1241994d3de591c231e4411b42abd6d05232a767d72136c54e3c91",
  "2.36": "a1f16b52523529a4913f52ee:cfbe2422e3ed2051cb52ffef3aa8dedb:deddd5ad6ead22df55c03a523b710f7ea5d8404449efe5d320dae8272400473252bdc445d96939d05fe37ee00a11cb437add7b16c0c0121b766d07aa4b49014bf19e84e4c02f620ef5290fa289e90914794eb350af8833ee8a1c8ccf5e32cd243248c5603fcc83df2cb82ee0f2a275432885021126fc764a8a363aa3ef6da8f1712f91adeee6b8e42a3158880f8d38a861e13989e432f434ce89a306c1ab0a5e89654669df73a256ca1510d0943431c7f51fe69f9b43fbfedfbd1bb8a4e24d1daa0a34b8adfadba7bdf7ba8182a3cd3451c49374e3f10fff78e8e7eeae60e12495b7f334b65a28406cca080b9c704738dbfe6c470150eea9f31edb3f6536aad9f67c4d5f937519ea0c4771c1763816637b96a298e2882e8c7dd80f1916d97c83b5aca7a851ade6ab3c6e0bfa16a7ecc3b2827868deb5e2ae367c6fa1fa62d6208acbc292eeaaa0891640758991abcfba666c8bcfcd358fa295d8faa3629dffcb752fdb34d654b522392bd4b096d59c81694e1f4a24de870271b723e09c51c41d92273022c179535d79a1ee561fef09289dfe8fb0bd4bd11693ee1d8a6f40a82074b606a1e5adc044d192dbdd050ced35e6e823dc3a2da8546c1dfdc73a3eeb2c347ced48a4ee3761ac3cfd8f161b8b4f0635b5d05ecf33f44f484b947375a9cdecc4371be1ee4c5e5645f4426a8ee6ff07334d012299d0a36c66d4503af627ed00158146bcf051dd1d2c726cbfeb781319e6211fc13577f0deb3d1e8354e1e08458ffdfeb5449a428f2c015fcd0b5cfa7857ce75f3cfabc2ae7d2655c909721aaf44974571201fd266ba981cecd8a5dec5cdfa157b16e2f7cfd8ee6dc7eb29b1271462eb7ff0a01a2e2de81578113d37d6db77f8126bdc9effc8c9470fa5c50040675fad1a672ec5a0",
  "2.37": "a15e89fd591af01a932d1e09:8eb50799764c7b98bae13299b339c223:5d840b0c1425f4ab517ec138d66f8c30c9c0a9005ef168728a3d8b628f11eb40ab28e70345733becb150d5fae6d04d1de99e4e141f6346e17d5eb2a20365ef9611a8cb8d43ade94937745146b719db422b899d1be244334765f65876db1e60793aeff8fba0bc9fbe877aac6cb7419dfbd92219ba99aa44318460d44b294b867d0ff5e84a9af8635d848b8d6747f76ee840731ef956a180c0a89c2da1e3912f4e21039a8d941c4ba370325dc9f73424d846132e6edcad695fad2d8450e260cad203a3a9d19917d3d5c04481a56c6421b48fe6617af03cbd3e85cab8de03fa57667c4677b3f033eeff1efbce9fbce493c395d42071058ecefef21b491568ff6538dc89b3fb250cd9823937d2b821941ebff39b0735ef0fd1ed7b829aeec55833c56755351c5eb8b45f00cd44fe1852f9fff906da7caffe8fa8af93f210172727dd5cd977ec21d09c6b604aaafc39cb428fe08f3ee21ab979840661182ea56e567d5e80eb08f20eae50f9f81032c5c35a7e4f0856071ec28ad6462e67c3f96e747f0cc29d1e098c7b1cda07ffcc1198cb",
  "2.38": "6f2ec98ae097ce72224c26b0:719c15c2163c2f8e8b1f61b7a15eb59c:1f660c8057d2d75c2ac56fb1d8969922486c166a900ee102459732d973f1e0b8dab7c9e4aa80275a36c9d2fdb490151f24682959e5b897f97d9743cd1e1833aae3c520b182a56867b2df0f5446f5652068db658ee7a60705436f8dd7be26e6c988a83ad5e535815ee0c3b781a96503332936da55c4e8f1c902c41e934c117e944d943301ad33d7c8bd0ef79b40ff01ddd92c6adff53de458a35502c7aabe84d0690599de1def91625aa8fd529caa5c46e5",
  "2.39": "2bf633ca874682994419978c:b962f8dfd06dd54dba0e6891340ac4ed:db895abf3b865a9a37395d56d8a9eb58a36c795165c751b1d13c1b3bcbb583b86e02259977d28bd6cf9455f535596ecec17a8405cc469493a64aeb7b4ad38ff149652096d7aa61681b3a0edaa99369bf151b0509ec3e66458e150fafec9a3b9f09ddd1c8dce089a0f820e406492dd54096d8e67163d123cf45dd80df59648e9ca70c6cd047127231ac179858e4d1f340e7351818ffeef3c87a94e99ca2a108db35961bee82d606e94353bdd0b1443e0841c0eb4b4eae6be3ef205f0b6af2988bdb37bac085d06dffeb480c8d088797139e93de39b13ca5cfe4df85065e04102895d32b84df9d5d70ce2dc17039ebc797c70ac4ed7eb9f09bd60b4a0bf8e1faf3b15f1cd9539a361537e37a2385fddcff0db7254b4b91dabdf065360301e1079fd1f44ed6b90b15a038209fbacf6073a9cb338431f9f96660063ab8dcebc88adddaa94fa4",
  "2.40": "cb9c3dfc09d805de1904c9a6:6b1661162028be3be6a89a9fe16e8aeb:e7f17058beb5cc55fb96dca95b5e75489e42854db3abb2c3881263d01a9f16bf4e92e8139cc977ef8d3ceb0492a3e6b677884ead9a3fcb43afa71c789fde84870e9aeacc21c4e64c2ed7ba572b35f4be9dd03f487bac4765699ebb37accb7b69b4893e2c07bb4febff01b4b910e91df145472d5bf236dfa544d4e494e361996f1dab1c2baf5fb5ed925c84ded4c73c0f8c9171bb72787545e46d47289e87e1815c7e2b08f2cfee7afb6abdf1f9f8d84bc5f1bd359f5becb1ff6d8a67e0203ec16ac7e6a2467142528d71f35bfe93f663a505b3b84a772328e752f23ba6b90ee9c74560725773673564ade88e83754fe7501655a8d0ce5fcde326b526be78183b1e7eea7d473a7b68127948301420bc5e6a17d02e631a1f13be87e67a8f47e7dd5181c1181354a83b61596f1aa25d927b36376d5bb12420bb854791187786e313a5a0f6cece64cd87a71ac3fd7c4b70b6f3feafbbe4da93f86d5f5c19fff5e79f2ce2253ca09574f4417d97b14602e4bc21232b2b1a07cdd9193443685cd877c8b3ffb24e0ba3cd3dfe33ce7f334eca9f847c2aa18703fa1d2cb19a97536d08c75a68e321fa2655bf7fd719a0cc64f4",
  "3.1": "3b7c2d47c020e0177ca35a6f:c6e43bc47402def3c3b384f6daa9e218:99ed25f2439324318aaa9c9d11fb808b7b827ceb032501d54321d9ab8de987e21cd763f60ad6de18221f6b07484222a4ba390ad3153cd90fca20455bc029bea06bb99f0c88c6687c014b759a55ff3c53daac58fba3e6f44c201ea273ecd52317940da47af4966ea7e0ea672c5121deb7d838a0815185b11764b878cbee341a827c41cff67e403161007e2510a828ef9621ce481724a026521fe5552d4ddc0f59ecb1f928eacf0592784d00dfd91cb8af68c99bd9be7f88f8781d7e7ede3b0d24c68471",
  "3.2": "795ebf873ba71b30f6c891d4:3f25706584af26b5ff97947e8ba1dcc8:35f7cc3a261d858b6cbb201321878f401f073a7a2263cc9bb6834e17ca07bebb8e6727e730eba3da069dc18e2201b910e3b0676dadbf07882e39e8ba94dcdefa57be6327a36bbdb3ae9c73670cecfdfafdd7fb65d17303b2d32b745c878d816a7c0045912d233db3852fccd6c02a226c2ed3615d19ba07a27a3e170e7b3df2ab9a3dfd7ee68a995b9dc343451037bf0fc25fe42550f9ce15f65db5e9b19ebacd3bbff1281e4fb3ca921a6551eb30402f96c2cad503dba04327304dcf91095f4d8d3103190d7ebd3219126209b299cf4bc4176c66127b150b5a0bc910248e86",
  "3.3": "88abbf0d5a3ec7a5cb9a6e2d:5c1b7f339a8d4db1bfe04f1f7ed81e75:5376ac509d35c64d3ca47e195e30e1377e44caa370a270ab18f33d2dd03047f0291965581cde31a788007206a3e73319a3cb81c7a4244a6c82763863ad68031d4bc1092959d14c8518bdf57f31df8b027b4bfe7d69c569a24b6f2b1bf6d9d3f858676e41889b4b09f44e3e3795b5193f941bb7e191339285bd23c41a13eb211cc2da0a3eb6360d6549514eb2e04c55dc65d4fed9504504d9b52db2b37159f58599cb354ce4db9efcca8a56f6091116be585bdd89f7c75921e7646cd8ba5e253c5cc33097799cfe9993e6eaa341129a0c74cbf82697dafb3332af035d95734c75698c5b3e6e412cc02f26786795b6a673d6898cf2496e078357349a83a9c9238f45ef150cf2dbe2a02beadcab254c55da11500a70f3733b80192e60c6bcf5140389f3ea9df4a5e12a1c48205c3a3fa111a5dcf349dc281d99ef70e26f6e83afd9ca1701a17f",
  "3.4": "6027c19cef89d85c398c8ba9:f8a3a83874500fe8641834b471ece4a4:3d3c67a06101621e567caed18edcd40d369c7cfa4ac8ff4a7fecf2e5599430147a88f7dee821e2936b5ca7c49f4773c0bde6e98a85249bbb7c7ead34ac36829b120dd020daece256c1f5d2da",
  "3.5": "94bc570a27a067431f5ad8a3:77ab307f4daedb110b047c864a778013:0709a478ac54c2c795659045db2d9bb45590cbb1671f84fe0215d19158b4366b4331b714824f03d1d542b89f5b42df0c144faa8ac3f778c1d40dcf5b08666306c29d1831d624b8a01497a47a3b35f17c87",
  "3.6": "a3b749214e2c231b1f21bc6c:08f5fa271a03d3973d907d6b5e992993:f7d04a6e18a670eec869c5c0b1dad27d1c765eb55bd6852614e4",
  "3.7": "0493e602fab897fb9d6aa06e:bdb195497b6727acebf72c187c6fe3fa:00be2dad0d7063f226abce45be87c97b22dff1175f0c5890c183b3b0322708136adb3d7423c36e15fe05fb16feb9954d3bc8da9efef46afcb04dae569209412ecc20c8217b36dd9b821fd734d13e12fab24b3bb5da5dffd3571e25871f3d936073f4f5d55bba8c6eaaac34e188ad39011266e9e213574b7686e0031c60cf2c0ee776308af3ed831023c6038284caa11f44bf377cb4b004bb4294388c476f271049382bc9cf7f34fa03",
  "3.8": "77815e99287f04748128045a:752f0138c456c8ddd1b911e060bf909f:a0c89f69db6067d95b779e75906a32e09d0dd7f5a9cf5807b6f0aaff19352930135d2c6f7b8e62a79dfce5d7f9aa3083086daf02451284dcb4627afd0d7484aea2709194cdf2e0564467f6171ef3334e028f232f75d2305e717e9af7e9cd47d2de07e1b8aae95f351a43e5538541c80bf86a41cbeb9ea8ea24db3a0109d7134291df6404cedf599cff05caabbba0b3d8b1a5ee9918d29abd02418af4a8e4",
  "3.9": "e36e8f5d8d617eb37af511e3:5e959339846e7eb2f1a12d7249ce6202:0541fea90f8ab33e0147ffab9fa4f7202ecb12d932ec81406a0a2f57f0dfe02f1fca78b048cb3047e90053d812c20a9e03bcac65a7b43452830b59bf839c1f4c3639cf3c4b86dfaf12b964197c5009cd22348491a485dba3f7c11cd75719b35d40ece48335f0217442e340aed6a24f4bbb1ba28d961af20e3ef8b34282665cc6045a0318399d144d2689ab722b79be764a4eee2854d91cf519d85291b64879d88827521a",
  "3.10": "91fee30c26c5db7e8a34329b:5eac8dcea44e22cad4fd2321f2ee0795:68dfd789bcd593d0ca5415826e887e742feccd210afedcadcd8d3598ac34de16b50183a055d564e5bd7a9a5dcc97b65d895bde9341d0176a181d8cd181582cab1e2fa5a69253e9ebe21c19389690ca6131c818ec676a7acaf90178a2ed51236077de340e1b1b6eefd6f0b9062b9501720f3c53499678e08ae20ec1d11d89fd3dbd8564f75e00ae53c54cc4fc1dcd63664c28844620a6142459a98c7fe2ac27e52d93c97ebfef9e7cd5201cfd68bd52a7bb84e41dd0c441c920f078543a6ce3802b45044756b1107126163c2ebdc8f6b48847bec2db378a1ee6464f35faa07e4284d053a3afba591dc11c113b2a3563af9fbbc456951fe333a185d7",
  "3.11": "b275eb9cfa69074d1d17d6ea:b7b4e4e28e7e850e33f3807fd8c2f90f:bbda6d6f260dc9ccb8e10db49698336de98cfdb2c21df138db81657394df223d180295cdf78e4c8a2693353c399b89a770417083540db2cc2e7bd76c33a89214d15ee92ba6a7ebccf8083d0ab426d096a3fab5fc20f3253535534ca8e0a6a6578b3654e0b912ef8a7bc871cc377595a05594f0429b04acdd96e5d081706d9051d014293f9935171176eb9d2547118ad4e1c317faba6779258fe6ebb9e9398b7044acb27326ae344f2db8dcbff5565ab760bae925cac29c1466b0ec7fa261e7f1117091001fb06266c0187776fab849f8219498d96cf9ad857309e48f50b95cc81899a67fdcd34a18124a02419f1c30c9da1f69136ac8cd654b29",
  "3.12": "f6e54878984578feaeac2699:fef5fa1f469a7dd56329c44ab5a5b235:c810858ddb8a4f876704587e4db9e8da7ab4fefb453af53626110edb7566af67a32c5e58de5480b27bd9842f04788b2fb19b1522707b1f5b63b3504842c80e5f32380bdd2250f8e01ce6e743d153a55e00d9f58354716979966a21b58a6d1fde4f010c8c4298004ec83fddca10f40076d94c9f8a75b3b0e8dbb149805fcceac62cded2c970256f669fefbd4bd5aec76a60cffaba7ad9c40dd239594c6653619f30ef99e84d8085ba1556cd8658cc9a01d5c67418271bc87bb6d395beafddc38126b742de611e49d6a63e7c5d9cd6a5bca5d963fa79d7c83651e49fc3395618d0fec168eb2d2f585b60d15eaa051f641646055535d2136aa90ce7c10fd0104a1a3a75331067dff23e8a2ba5f3700f8e9040613bc2d7865eee07e725de089a5f871532adc0fea0d6280206e52fa29ca946611e3943419a8b85e9d7cea2242ca6aa3831e7a1bffe024f5f969e676df8a579e2f83d25b03ebcc1297bd482ad5d6522",
  "3.13": "b058aa34f05638ea457ce520:2e8785ed31b0173ace4de154ed987fd8:b59caa1125a809e8dd122023824a6f93ec974d89005e2fb80c1d8709a3dfd68cff5cefb22908cb5201d3a5d02b5f3d89e496508708198ac2a079d4214ed5cf130d55d1bd5747fe0e5688e857393ced697d1d679511bb18b8e3dcaaff62f8f898e34f5a6b7d203d4507800b3bc9dde23154fe9dc8eeeca53e9a64cfa9cdd1ffed866f4d940dc0fb5e8392c36f65ae7cdb337a6b1712922a184eeadd1bc029dd92743ce6052ee2cc44e157199a99303f72831246a69aa7bbf20f66baf67dbfd16575870a7e35a5e13aa42411e15604596f6ecdeb2d734ec27086499eee374233ac0ef82feb15b87bb85ccdc55da6295427a7855b92f7",
  "3.14": "85a0dd40f5a1b4e6c4e197bc:6c0dec1478e5a6b68971ade8d35f3db7:44292fab2d515b7aa102dc383dbed066962a758af42bfce512e058d33ed2e3b52fe993052f88fe648e7846af8fc75f5ccbabb1435707eba1f671e714ee3dd36406b6affc953edc54f8be6785ef83f15aa6b945d0bbb18949f3510190b85e4f8d199eaa242b03eac7d29eef6bba7cdc5be71ef4a836cdf27859081f308c05b5508ea37d36c4cae0b8fb83626e3668ff014e5addca14a01d1cb61feb58ae3bc9e4ac34a3877efc44ea229f35a77da6659ee54aab3208eacbefa2d8c6f870f53710054254b632976d406615",
  "3.15": "5270bf95a34bd16f7ecd9664:06277341f9fbd46b1255a81a66161661:1d3dfe0a5e6fbcfc704e7a432d07d4d89b1dce006d32b8cac56a516c9e6b9bfdb096a9e5333b58f95e37848a00195eb984733f42b82c4bee55d50045492a283dc82db2eb208e040164aa6373548e9c96197841844d44acca1a1b2e2eb99ebdd717a86395b639546ceaaa2cda29349aefcf0604c9c55110d570a9c4d2a4f9b3acc0bad2667ce35ebd1befdccf6947b8fd9006f4087baadf843d2ac653aa1d923115eeca7a9830bb9835a7d87ad08d9ae4",
  "3.16": "6abb9aa6c7cf9800611cc86a:a9ee4cbf450e4d2f4d60f12c27fa5cb1:038525fa24ac09a71be96fef343ad5162d5ab108dc157bdc0082dc4c6d13ca95609ed3e3ad131048a32808e8a30fc1ad8f347d9e477b1ccf3799e3d5853e7507eb80ae155220fccae184968d2175695996fa38aaea9397a16ac147f57060065b822714db470635715a4015e1afe37f9b68fe778a6b69a9fedc8ea56394513a449696d74decc4fc20b735d588a5c9f0bd1d00437eb306dda700107b4f3e8b896a68",
  "3.17": "fdc60936c3f90e3ab7c3ee2c:b174cb1645007273766d423939e227af:04d2170c12b79ae40bb6ae3b9c7753243d1bfeec85856535e419139cf0dea4d0c3e4e1e93f9b43b321577149b2d42e67b5d5f0441089b0c3a3481460e31fdd3130789fb7175702e9a5705c4e3e2fddde17e5acf8af201f1ff3aa86edd11d3881639fdf04752b39e85660258b15a6604e7ddd726a43275cd299ef15cfcd3e294053d9fd5930ed1f43073dfc0a877e2edefa55d7d04904a1eb97b8184060d1ee04a3863573df8934d9e6e1d3b0012489e05b7b4f00a596edea6a09b2a697",
  "3.18": "f7bb8c224a0435b2afab25a5:c53381c0328f71859f917e0317d4226f:0695a3882c0de93e53b4d061ad93dd397bcb628549fef212bbc55c451aa0e0a9d4fc7c98976f3c380fe5fa98e78e04145c6f7291f00fd9af5882491c73f7eb9a",
  "3.19": "13c46d2f6a0e05e146af2b72:200b664480d8e6b51e3fa8b98eb6115b:cee2dc20fa22069c42e38d9418c39ca48f4854e7cd20c1654b240ba0020e0d90cce8c6fde81a34f8d1626ebc1a285c2b5465c55d2d7a52d59f6efa1e324d5c0741f1c4856a3ae2f0955c0cebf08adf31aa1a870a0d0f7c752c7a143c46ec11017b2c312c159b76e841e8bd8981df8cf2578bbb4275b996f0066fcc74aa53157c4a78b73b8dcee35e3701c493c7710cfe99bfd839b132bb119a0eb9ba3af1bc4c4f189e8b12a5bc6bf07214bf3d9d744530aeffbdcb5a31ccdb0138d55e72c4c2b3fa77f98805ba15090332ecec9ff288ed7c6d90caebf9c81d3ca70eb9eee687e8f9a79bcae065db1adc92d58a0fa002acfef78d764001a3d977a7ab12871ac67feeeda854",
  "3.20": "1f1e677031719efcaa5e5327:3bc33ca1d681ac48d1d8f5691e519301:a4238d91a162381750d6e14852da763cc66061008300cd00267ef005dda04f3a70edb490e4a548ade9593425e601e56e6e701ceb0a423f68459df7d4ae266b5d1291441444df9f31da0aebe50f033a51524f1bc3915883986fbe82810c0e6fe75d4363107a6e5ca913d637d23ec79447d93774474c32c34b581eafad077eb0f90ad9f9066104f854ab6899d3b6928dc03a630ad5b6ce6dcc53c2be4946ab165e48bcf614c6b2f09735ed19a458d74707d1890c27a3c336517e3e754aa9a483e2028b6c631382414cbc204872de74d60a90cf5d9ed754af0d264b1d7a657e03b47d00475473250c5e9e4c9f1aa0aaa3d4fe53b05e488b611f035bce6afa",
  "3.21": "d9fb40dc8005fc9ef6eae723:7b0562992898152f63acd4f5dea7cf09:d1a5c16f21a9d1b271b0cea238f4f2ea00e046d9689cad36c650b75995f3d5ee882ddeb2ab0eb661fa472741f607145747f40f43e95090bb8c522a2fada4ac5900f7b1e45df9bb8838e217088a75ca06103958c8d700411b9c13e6c34164887ed3a4f98dffc166f3b39b9ff4828e364bb28a8242951d1f526a1ba9d08ef297cf993784418d48f9e4ff48eeba566f9e9e314a3cb929ba47a8da7590aa28c9cbc42476b820b51702a74076232c134b60c482bbb8c82ae66bf2f3dddb5a1ff75d8ce4f050a956c6c5bcd5d807dd8ea047d4dc90bd318e5b679ad56f87bc65af3a899015b9c6c2dd6ad45a3b386b33a9dfc57241caea46ee7dccb9bdd0852a71fd2573a138e9b0c41d45358c05c3dbbe63210e48b5843b5e4f870b9c8b71fa744f6058995fa2fb13dcc01c36",
  "3.22": "addb9230ef94fd082c532e8c:5a804d29437c45640062f53b9a91801d:b2775c7646b7a19de0a36a5b5ed9d43c7c7c8ada36be2402b88f9247d90e4e17344793e3a6770f3281bfbb3402fca8e37ab0370d0a885827c5a95e52ab97a067378d524bc61420607e11104ebf9f8b002a0595166a22d9464954d17b7d1a49ef3e970d0568704b30c0f7bc1d8ba1da008035cc76635c797d695bc0006e9a33d1f7692a91aebbda96ef75d559e11212151eb11e9f40beb092798d2f9c5e16d333041a4f84a87e4964fa026171d569b7e1ce8e3ff7d51e5df2fc07fd3e22eff620e07e61121b2019737f63f75ac20855b50fc77dde8e5134e9010fc46d049f5f015bbc642f1149d5d304ceed9da5ded40fbb50954fefb00033f5d78139c2b89d9a9e42d5f73620e33adbd042919050e2d16e66f5ccc376fed3239c7eadc23851489fa45bad08454796df1dcd25b4a15cd4d7a0bdb4db7131553408cdcd09936a9612e1a69a030946c7dd407d3b2d7560d1bad5419ca5a409d0f9093c703e4789368d511be2e7e8500915114b1a750b6c8770b826b4b1c5eed1fcb7d56f633a96c39d2feed1630f273e790f2ae79391c102df7bb9c7fd90af825cd3f7fb9f72f0e8d1d97d97c24f9ad360b5ea84488b0eea9cbaf190a1e85f9b77de04840cc3103f27eed91efd99cd18722f8a17a2135f8eaa634054f3d83cf76e86eda97098364043f7be9f5c6be52c2f93f9befa9f3bd3870aab5f77132ea298a4f4f16dce00a603af69f59d2ac7c9d688d9b554e18fbd2847f6d36c95a35d93a9181a25739011451d394ae6f84e263a7e5c7f27651a7b94cd8cbbb9a0c5da1768813e0d23b603d0cff902b221e45227bb245e252593778aaddb518b78ac62789c081a46b61b3b48ec6e50b393847d6ee0f308fc7b94a4695355ad7ce9ba63a453615e51c51e5a50126cba3e5b4754b8253d938e5365894eaeab882104242b2b58f8c9497db49e00945b3439d6a4a0d088ed37c12cacf0d16d8e2c58b95661d977e3bb1c9e9a007234ba70ce69167347f00115dbd8",
  "3.23": "c215955ebf8b08fd7722d549:1d95d2abdf2ff73cfc11db46f425962a:7dd9fc97fe1944913e500cb3be2f1c38db5cb3de111de1defb945e02169c0f0905e9586fed522d852d7f79b440d014694928519e57b36687232f401cd3b22168d0f042290bc37ded61082202308b1f5a6cd187f7eab933fa6e2f1ec7b32528ccddff47537923fb3429ab3c45a9182804447ce3355e1b8372dad854816b21a1c71f234b617e3399831e947c610cb049e6c58e2e27ae15ddccaaa59895c83bd9154032737e21d94cadf00152a96e16d1213eee55fbba9685e4b174011cb504df545b30a267eb04469027367fa97ccc90f27f0792d95285813ef4762206e162dcb3823c5338dc7c1ce3affa021967989a7b1b8d2122c61b482f50f9806160ce6535678cb8210bb96e2959d8875fb1fb2e28ae1347ae6d7d17202513f4af067a839a29a9bb14",
  "3.24": "a238e0d694250989b93b3592:2249fc585685a7e6c746eaa32c3e1468:3bd310abac9d461511c64e456b8c6bd2ee8ed9c50a9ce965fa38882285dbbb787e4050f21bd1bb70742fe5e2f9b800bb4f4bf250d202d72dfeffd5d7c0764d2b025d3fcb6097891f99d15f535dba1e139b2d679ec4a6799e87b2951e5d5d1cb71ee81259eb12427a5ba998c99765d2771c5eec979d6158bbcdd32275904c5a3d417792d74bc6a5ad584e78d1a2615c",
  "3.25": "34425662deebb12b13f1a5dd:807033c4ef2d1d9a9ba0118cee764449:365e3d8fff34360e288d6805f629f31a447106552a24ecf926e0e47be011bc34970429df1e1bce682d16c5103e711c480373bb5e02874adf05a716e21b414975e62e9737cfaf43b8ab9c8f00313650074d657aed41ef2533b7f94d3558f320ed563e5b555fe44326b5baf83eea8c0b318809102a92a80253412fc3fb22516d73024d8e9b4f920632b19a5f80f5ba326382a8380b4c9a3dd4e164f0f0cb2c2d756100094edaece00417002b71a3008dbf6bae72213e077836fe8e45ef06a510c0aecad3513752cbe89fa025992ed7bfd8a78680e94e0621059a0800fc6986b992d8d14cc6ae3d6404caa55d64aa2e714d97a9cf7c50aff86102a649082c519a0ef0f24ac3772e843a5a0cfa237c837e0e623b8d045c83163ee37a2ff7d0070a9a505e04bdae7bce71d957b611ddcf527c",
  "3.26": "eff327665bc1f2d15a2690d6:6a164705a7f4e2fd794eb0cef22563cb:8cff0bff25a95ee9d5fd933fa72ade3ed23641d6c8f6aeae12f996d11d294c0f3d99e35101498866d238a480d8f482b571a3420dc8c626f652fc845526471b7068da2b5efb310fefc9b3bbcda7e39081347c342f0e1e3a90798076952f14d38736b6a49526d17fd30069f23937f9413c1519549895b4e37bd65862d26d68a8624a3086af963845eebdadcf3b272031c6bb9f872129a5cb8bbcbe",
  "3.27": "09346efba5a6a0cb34294b41:ed225c5c1b7f591792558f9b9fba5d25:99f1a0a79a486088b12851f769ad189e468264c8c90ca8aaed00e2cbd6670768ecccffd4ff6a23d375845a140ea9b1ca0c98918082e5d3ef551007f8ba2c23c9f3fe057688bbcd53af9e3784be08a6627bfa915866979437e09b8c12306cf5bf419d25f46d3f12cf26e535eb5c40e0570b41acda6cf3f741b3c2e4d394d66ff1eed172d28785512659c5d70b31c9c9740f1d79d6b66f4d06ec641b55341e3ec658ea22974fdbfa6a8ad14979c4735083f92af98d5bacf7189e31e318708af193ddad49d8a4e27a0968462f3efb4d8caa37a55f8216cba0abbe90c49687c7e5d4aa849bc7b8edbad0cc8df863832e32ad20188ece96339891757d1ad9017dfb3a5bdde4b9b2acd6815bb46fc3c9201a71b1097268d481fdac9892",
  "3.28": "1053cd93f030a0766279877f:6e749fca758dd25595c4a7605001d27d:5304ac023a35fe11ef15e83763668f522bee70aa71665c3a98e0c5b2221fcac3041d9ff91406207317c8c9e2f31c512988021aefbc641ef51bfea84916cb0cead2e82db7c8965fc5e581f48ebd4b8f9f9a3490bce93896cb7a4d7ee5fae334a3e75308c857ce9ca37bb3282538ccceb9e1f9",
  "3.29": "74bb4f030a4a3d330aed3461:de10a77111a2ef2bd5f342c4808cbd13:5a3d143943b7090206d9ea3f4b43878693c8393cdddbbe23f32f2f5a5e27f8eef869a2a96c83f3c14ad20805a08d4f4816d6a1f7f65c83a696e7bd1bfce5b08ef228d7097d05409ea6f9ef78c2f59e015a0027fda1f105f3970a7ee6768e8171e6846c045440046f2330e692d3de773506523d3d67c4722b3a4271b6dfb47432c788feea77f322e1740da7d6fabe717a6bf54a494d349c016cf8c611fdfc234fadb944ddd10f6160e3e4e42c8cd769a0c9cf016c3086cd738716fb877243564566db0e3a03e0d521905f457a3946924e19251d627c3c59423a10b4384d",
  "3.30": "a312edf823492d7b5269e618:436be3e433db366f80458dd0253121ef:fd5a3c00899f6bbcf467fc000f8840a969f1389ab04be3bd9a51972f62690fe5f8b994f296a7f4128519f30a9f616305528908e2f59cf48a3d2375d1ff22f5a35a6786d2c00ecf32422669752d173b4b7f9dca549c5d7f5a7b3172928baa4a7618c01b6bf5f717f59593fbabf46d2d42041b19b30baf16aa1e091a45fc8c2b8f0bfa949325425edb5f757f94199ad87f8f03c3dc6e",
  "3.31": "c57041eff270e70003a19783:b43d60f5396f88d3ff62fd4ccc0d6c97:c7c2c18b530ddb0c2f9275529ecce59fb2ff039b7500b6bd120589142053140a28c4321957a5a4e8c45017fe40fcc5d517718c16de57e11c2c3f57b0b4e049ae6beeda028ad01fc22a866704c456fcb15cfb667c3e26d9d2ce94738858da35396a964de263e66fedd682ca84436647a0d6f27b5c5c32289c4c6e0e3c2370fd00ba8e66653af6b68af074f3af2d1f5a376b5f13771022ce1fa3df3f2ef054a9e7b6d2175c9dd2404aea0fadfdc63f5ff8f62bed4b18f581aa36d708d618cf6617dbdeea97e10fceea4bc857e63d5b9e1663a216986a6fd8777d1f2673947e7172bff56780d5810a03d0d9afa41d9bd4f6444f6db4707d0f108b7c585a0ca3dd4d0e17f66ef87f59f5ebf6935b4a91d9b25f466865d3c12e16fb2e6190eaa7ac49e99823746c25b64010e6ec36d0d47c250bc182c19e9e719dca2453f116ff4bfea54b320e2bdab666f8d98035de7b0417b3",
  "3.32": "707a8128def58c96eff652d5:1df86a9b85f87c1c3708db43378367ac:bdd3affb35d4f662feacbbae582dfbe4edd2494b25bd57a7d20155eda7e7b539fc6a010a2c7d048ce479699a38cc7e3e292fa021ca36e12ca332f08fadf6390ae07a95b1989f7e41e3a8080bd3fab3ae11d5fb04b084d5acea60c0e821f3cb3b52e484e099e75390bb6f6a7e6f0da07aa7e9ecfdfcd4b22414ca4262f6a7840c3fc70ab1b5cade41e588557819e11d1b7c01d2a305e22fe28960ba94fc7e0deb57198ef17afa33c6c58e0b4adbd27b2a38a976617cf52581eb3d51db7e3da47d422c0cc290b00e47e4a3cd664fe331c1c922f2a035b24db5563402b05fe30846ae3b82c77c902aa734ce84c255d0c10aa38b2327a80b9d6d11d505f6353e8b1fcc00c7b5fcb7a5fbab6bcde70fb9c3ce10724ce8ceaa67b1bfe7145760fc9fc36b39f801f82a4d8b0bff7ad9cb84f41a320b44e4f0688f6f4c17c9f4f76dc2ffacff7475b846233709b147c078173ae4439436e8655ff091d7d99ba38ff674a5056e2dfa537803c8ea5baf714f47e0accff81a1cdc712012e20ba38c76dddfba8dcc0d5f372ee9db5bc4e053087ed77e6d084d5cc6b43ff78c098b3a5f3cecda9148dc56d3ac284c9c96ba5bd953978aee6edad9600b025f35f27193fd6ab0155a257284b50635848f581342acdc0420e742ecb6d63deb228304c81cd0feadc983806b39699eff93da47e26eea8a14a759903b1a39c225522feb2fee902e14fbc8ea8bd46ad055e54255b4962b7925b9896a4323097b47152096f6",
  "3.33": "349873cf8f1963700236acaa:641c89e39efb97987808930861996b86:be2788bf3152886ae6bb447f8052010c51085cce3068519ff60cec2be72c93999f492c4ac621befc89ed38af178e54c43d9dda7a533fe2c872e6bb2d29d39d2d1840a7d800afe01afef43f4fcea9990f475551f13127c616b1f1118e5e0729e7971fb60835c202f6f0f59b29f70fa746a58beccc2bc13ec69ed280f92e659dcc70dddf676c366a7ffb8f5af4ce7fd6c550ac406758",
  "3.34": "d40b09142c08a63565f7bb60:16076224fc7f61e6fc49d67dd4a29ca3:a30d219a344ab1c75a65968b55c02c92523f1ea6e44d65e967baf4420eed0b25e302c81790755736fd946dcb1d4a568499904f6e7b68faa85932eda7d5a3b8652ed273108a717dcf76f03de6dc59f71d28f4082ed9bd139e560abaa81898457926ad65e30484d9923994feee2f068c10260d45166101d26add7295727d2e0d86b1a6ba7d0a6a3ab78467c49217711aa07c04acad726b24d742b2ac2156ef7a23c15142bf4b8da3e5",
  "3.35": "f477ba94aa99728259156ea0:fc986be703c277f81f48d19add0e4e4e:75845e1c377b433e5572794b5f3949eb9a50f24b56b416612656cf2491e97e76ccb63155fc7aee3b3820c81426a193fd6f797266bfb94199ea339f7dd0caf00c22c7b35bc40cb9dfbab68e1da6119784828a6c6f30e25bd2141ed5b685ccac32cc0061096b6f9e85c3f051d562d82b6230ee246c76fd948f9792e4ac1b7786e44ddd7490255a8c5469d9a0a36906a72bb6b007b4d512efe834a42398e5a76d60ad66aa20af45db8efa33e5d1b3d493ee2a5abdd32da5168b298deba739a4c6267129748e6c9a9bd60e2335f98611fd3bf6f2c9accf08f9ce31fbae62372a2c324dc3a60bda015506658b4a0e9f2ba6de7dd6d832befc49dc",
  "3.36": "d9f6683f67e82a2fbf8cc675:ea1594f160e86284e1c7b223fb86f564:260a7da81d07a81819528cfb92416d4a8a9396181d61d057c1d3c309a216628656cabe953f11cc3618cd6d4b4b0eaa5363fe539acab410006160ef686a3eda72161e99506a406bbf697da539882f0d4898b69e8128dd0b02e3d036b87020b57e336086709f0c9ee0de0b01436feb6f204948769a59e6bccaccc394f203a4c6d0bd06ec9757148eda05fa632dd4f68ddeceebe4d65dc47c936eaee6e05b4161e5365c3a55aaef33057efad65a4e06eedc5e9940752714e66ab947888acfc2d7b2225a621d714832d0be396e07561b1db119a32d50b0e256da0fad66765fdd6365508aca25c82fc9170ba153121141dc82f0931bf445debb13b5584192fe10f01d220a1596f7f812ccae0fd778d398a3f2e49e1f2260a326234a64b6d9abac40c91f219c81a28527b4a4f79a186ce5b1fae8c7af5671c69c7fe48269b9f93bf73262660a9deba6156dd7a41ebeab52957898af893a7f2b4ecc8c76329869ade97aae99e401bdacfe4840427a7015541b4c38b9129d24e076b3cacfc431f442b8eabe794e4de8bd3a617eb12379ac7d5777509bc06bba700a3e4087f9093a5b4013319dd07f8bfe10e0b7f51cd08ef8",
  "3.37": "20bb38186737957042219efe:fa71acf959eecc4f6d2af275cb09dbab:bbe3f857e77d04f4833938d519fda7639e28737aa1941e2d2fea373aa8357674f7af1e9bc2214db6ecbf704f056ef9101ad17d8d245c233b12fb5dcb279a0b9a626432a4639a53a61ce6041c7e57d2b483eba1c4b14f806a816e059bc29e143dd55feb4d481d353f60efb6ec8646d4fc8f61b298da37f2e0a4d845be4f2564e5f6693ed5ff7bf1c6df298339f30c936fe8e70a953f87ab7bf95789bdf3f786e7",
  "3.38": "acf05af2ebca9ab6c47b6357:1ad93a0d50d72b53f87a436131a83ed2:c39bfe3ba8ecc46d5e576026e62df05ab19fb61703dc150271b20c79ca48b96686823da846903a8b9628c93d15b5e5bec768b2294e5e8d71d47763983dd352fd0418e291612f078a4ce856107cc142576b7152d0d92df89d4e71483f5fc8e51143f474f58bd88d7ad1af7d77ae2afccda7664be1cc91a3227d2227c679f0da591af4bb5b3eced6efe165a699085dd315d573f5396d8bd852ea8d44a08c6c4eb8c37ddfbc923fbfd4a404b374a5745863bf9a44d34f26335ad12c6121c869eb18c32bfdf7fca4669b923daaac048c20af0f1e47b5d7aace054c24b1cec10629b6ff3d56006ab8b18b85fa743b058db3e8a3504ac4dd9d26f7faaf461efa5d229fb1a118ab0eeb0080f630ec9f2e2257cee048b95e3227c712dde16f4579359447919c1be293ba50db81e8aaff219297a4fe243860b7b3b24a5dc415c66a4ff1e8b3c9d23922d46285ecf1",
  "3.39": "8ff9f933fb9b479a27ffca36:2fdfada75c0944241b49efe1e8e5aac9:2a74a9ee1da096f1a664b5b390f89bae8f0bd4c3eecf29a535417a9500560f4d630bc10fac72bf1cd908d9c50ac2a5df3912cab6271f649e4fd8cee5d41e71446e891a376ec9163d92b494af9de124c47621558e6f5d3a7b0cfe7df9b022a442d074c7033a30653fc82291cae049f91ef10744fc8e35f4fe36aa6a5ee1afb4fd18ead86a4fa69d8718ee58b1fb84a894246fd31c50a8e6860f1c9ffbaa4f517c2a208c037750dd34b4805e8a06dde2fd70d7230e35280d39bbd320088c161acf20ce50cb3285b96dada6798e1357283bd24487f24e79fb845682330df4b4efb448b76ca9edd0019dedad90a839c5f85a3416c6f8d24499bd257e86f20656b405d7c92bf12f9b41365035adbaba561094a135afebeb3a99de88e169a5bb1d4f7e2c012e084a8420e65069249e979fd8e83a6df2c0d3b323f7ddd882b32667cfe17f30a2e98b2ad0de77347c1a372b708c01973f7c385ff7b04de8973b3a7f9b4f0c235d14fa310d686b7a90701b7e4c196115eeb180096444a4395613409c2b83978eb4c3a3d0d50d112a54539a5ea66f0cc2c9460d074f8f6afd26d2ff624e825ced5b685ed5c0b90f0431431f555ef1c99a2ac2c203b5c2ed5dd0442d6316ee8ceafc4f4643a8e2fb25e133a897a5d0441ca71569ed0d684970bc0b8273dd3f33d71f77511f6eabbde73358cd6fca1670a639f6e58f3f245ff75fba44672de967c2afb5c820dcab745db2ada84038051dd7b9a67ccef3c61c4113553c70e8877693b2abdc9dafc68040fb6c5fc0024694c13da5881beb388be13642b86923e861ad9469b887077ce38f9ca9e04f02630bec28a5d85fb466488d4aa8afbeb08f5537d6b705d6f0bd6ef6035f1d",
  "3.40": "8ae99b9a0a8c0ee09adfb07e:84fbd4d2fd4e86271669d7a191008664:09cf9805bf796284a40b1aad91b022dc188a9aaeddadf7f3ee8a741a74a9129ad62389abd12066fa03ae3d4585ca679631b202a14328839f654eb787f6ab778971fea8fd69c02fa6971d759da5f2eb7e90d253864a0dc1683dce941bb63b5d1ce7fcaa694683304a2edf9b28517715d844185a2cd74a91a55b689294992ade301b0b38b6d93d702a9abb9c84a1c5bc92dab27c921c247e0dedb7b9613db0a11b8dd82fed1834e6174a",
  "3.41": "ce51766ab543af239b47bc48:6d3a7bc4d7bedcd6877ab9a8ffbe060d:04dbb4371fc30cb3b4d4f860043f47addbe236b3d3a5d7fcdf863585202485fcfa7eb3fe60bbb52e05df48769c81518e778be03bf47c4a961ff9fc",
  "3.42": "1e35b3a84577c735eb2487fb:860588a217be0d0f611f54a6a5c5fda6:00b76ee4064002e016d68f57f0de04be9eed8354cceaeb6ea305bd09f7c49d457d96305adf186183972dec894cd4bda496297d27275d3802db5159a0131b1fa3257313857963141902126fbdedee8bc77f91065c4013bd450c4d24489e2ad38c4e22e413c1fa30527238327125ac05eef2be630f3a1c467c434887953258eff27a7ea56972b02309715fdeb3da11ce2f524c87b0fc756791d40b483a28a1b94f2316d8eac16887e5b222af02f0a14f9203daf82e15c42c2521e4d64beeb8cfdf0c26a7b9029dcb2e8f55f95e5884c1a9e302800dbfb31448f10f351650d7ae549a77589de4",
  "4.1": "f167dea6410b9d81ecfabfe6:2bdd0f4319bdd37f3f4e28bc760f313a:ad376307b2eff1856fa5c4a1952ccc3094d1a55859c03accc64e8325170e724e6bce37e2fac8e56902e1f7f9dee94d85dc1b879a81494942cbcbcf63a5add2d1ea4fa8ba9c7bde68d76dab217332c329056044",
  "4.2": "9feacb0e16f9896abeddbde2:01c6a88e8dad9b998f8aba3aacb035ec:e73d1a24d46c257eb4a4b12135aa3d99e01f01f94027e94af1e411ecfdeb38a2941e60217b9019d30ab8caf9fb55be04162f06b6bef748596d11c91f64ffda394f75d6d8f63247e7ee3f9d9133651ab1b518229946d5424fd98eb5bcfa0f2d39f79c89ef752bdb74d7be3b07559a54c7ddb636e7f60b9ef2d90d195b2bf63ee1e3d77becc08995c046a1eda819aa23e105e661a4bb952a870ddb0d64a9054775446770bb7c807193fcc57460",
  "4.3": "84c769389d8752b9ebb56462:22000ea11f3dd857559619af090beaf9:a1b49b2484a47fbd07e633c47b88e50847b18ac70a3430734e9c32682779cf39011e8275dcd7df5ac6cc220179efb1e6bd50855ba916b6695e6d466821ca3229ed0e82804b674e5fd5b68f3d030a93532b3cd0be6ab68e0b5f8629b0e8fd5218a5d732a02505fd753cc0ed184d85f840486051b7d80f0d41bc0c1b8cd6a30c71a2b1bd59841e26535f8c54d1bf169b38d5c7d51e3014896035c23df999046d7dd1e2dc3d77afb5378ee80ae1e798e66b668e18df63f14101dbdd65ce6ad893284d51a1d99b5feaea3d43f3498d184d4194f782360f658196be3dacfd8e9cfc0e52620210752669908977c7218ef85bd0e36da7a9593ea1213d0422e38c32534c2c330b9f66b14b70af0fc005ca77c0ac79a6a17ba5d88825f679259c3b39e5b42a0b6787baa268e76e9137f3c3a79afb",
  "4.4": "9c1a0cf77ad63f163b7c94e7:be6876fbb81dfd372e1b4fc660400079:d3dcc0cb8754833607f1274dd2e4546abbe7a2c757cdaf297abf0ad2cac386a5e544f4f9fcab8104520862ba216ce00f81b0c1765b2408b5b6ed9a5859775f695f89c9d1efd20fb15f939573fdc8e53ec8859c2045217e9d75f1bc51b7fd11dbf02bf7530c6a4015f6bd9a4ee30399071e23c75e707669450cf0ee1faf140ceb86bb36a5d8d7ae9da98e2744f52eddac42fab3a5f28ba23c0e986a8e56c12897dd6d21cad179930c700c39bbfd1f31c7e5eb40e439c44da5501b8ead996dbcdf0995c3f2d97e42ff4dfac4474b45cf53612d471386978ef43e79d422056b03b00eed0ffcd7ab7a71b3c440b4fb8f7059bb4c764aa496d72cdf8de157ebf37d6d110ee44377f2b559faf06367a04fbac9bed95d1e11424690c028da8a0c087f",
  "4.5": "d9ee47c9f6a04d000b5ba836:8dadd43a7212a94101f94cf3c6d45cd4:e74550a89aa58a8e0da7784724234cb8b2b89430c0d58d791dd7cfb62f0529367707ba046abc655951ce94b5229cd7f63580098bc7256fdd8ada058d92647244ffe60c4a3699628d854e3796972031044572c78c10b8efbadf13340c71b0a4a00b811a4a0363403ab46318048fa402358967b6c723fe4f286d35ba9689508a9f452c87e22c7ad956b673485dc882fbd2b538f0afb0af4efb4477c2a5dc234756f460e35f6eeb3bc9da915c8fe1729e0b834d231f78e4895a52d11274922d9468cea4da4857c9f7a752cd5a874ba9a4bd0e23395f1eec980b2fc1d8e3526854c681924330c4bab6768a0a3b5f10cfda20f29e3645bfc210bbef5f3b4fdfd604d50a1dc8c619b4bad7fa88b9d78a1619bc1cfb9d57e5a0deecd29c1764bdb93bedf2a19d",
  "4.6": "bfce61c5028ce1a34ed185f1:5d352e9bd6b3248887df0ef2333f45a7:dd961455f93a2f261c51c4a1eef925df5f34e2f445a741b2d7b1a645aee6b6d948e8fb3ef41c82556165e4db77dea69a27b0419f54f288228e584cd11ced86996d7f0241c00f34193c468e57b5db74e52f9718b327b1cdbd39bdbcda21b7d396",
  "4.7": "b1d50b2df82e285781a170c8:58cfcef9ae06209669caaf25974d940a:d09642e120e5f6d1349ff65c4fce8b570882b758739a0be2634587a8d868ec7ac0623a8b8b91429eeef2c7a964f3f65eae3aeb4ddae4df8fa218bbc5f89ef15a97955628d728e2870d539645f2b95aea3c8b0d9fef0a965276179f6f3eb6e6f8a30bda49",
  "4.8": "4bac9333381988bb84fe1538:a1c2fd94ac3c5184212334c4c193d018:f08087947ec8ccb5d397bf74403e527c06f8ab8145943abacd498587bd3833bb21d1ae6bdbd945fd14475f008b9bef462b74dd71bbdd5c9c1720e00dc9d50ed1bbe0cad22fac6c18f5c591aa488fd98b071d84b22fbfcba49c5bb05d2d7a42cf60621af47dffdb5f03600e10d7e9f10f31c2c9136000f50a63a42b2242c9d4ddaa4a5d022cdc8b616fda9d5b16f1946e951df68df6abcb860a49e1d065e2cbdd1e88d1eba2ac5349deeb5cd4faa4ee297fa6d2812ece7eec92f995c6b62734cae35d8d467e57a1a26b93ed5d0af1fccb59503c90f60f9180f6a404e16e85bb67ccc17902d07a766f9794af93244fb8a438f3075324fc289c4fe6f993aa45dda03a7cde20e9925254bd5cca825842ce7063f442d979a8e285e1a974db9c86839779638b6c3494334702e9b3c966d1d1259a93f2f730e26be35a991ca12eb22f6b728ac72c9393a65555ef0701d1a7c215720ce5daa70df81f7c613c82de0beadd42afcbb4f202b1a0ca02d3cf250aac0082f2f05a481f554cee4a2d32feead78f06138c03aad240d91eebbcc696aa86b2c5c295464bbd6e672951912ca730ec76887e53ca98dda5e03d796132ad43a9829005672fb5a0ef3fea6551d70cd17c2303897216133cd800d9f02a3cf8c6a47cac88",
  "4.9": "d683a04c92235be7e56c5369:536301c4e43d912a9ff9e6fe9b6c6326:1d5fd4cf63038aa3a30621c5755f728c0b92f56595c5acf3682287b5b53a8ea8dca03a0a2dc1cbcd586740400d201eaa5950e91ef8086382c1d1cbde057622e67206c0d2538edc85242385473109585fe53edb",
  "4.10": "3e18272096fe5bad12b3150f:58f5e2a60d152eb12cb86404f04a5880:683f3a8a15f5e49da1571637cdae02ef408ae5bb50b58dc5e99d3e7ead5dc1ed927970e929d43d2c3105e2a78ecff9e4902ac36918a1e6258173ca755ee270dbd94160e30f4ef0cb290675237c938fbd38f4f70b796be8255ed85456f81bfd2e8e87ee590393a7976b26c35e1c13d21242a1afcb9382b5f3df939616f2442bab4f2c22aadf1cf7cc04e23b330fa58c0826775a7a1b4e0e61274f5cfa3cddaf0f21ff0e2bc6d05e55fb66dfd23cb174f87eb4381aa373d4f3b74d5f2066377991075aa2ff309279",
  "4.11": "244fdd01aadb101f55b68943:7ca18664645e5bfe16d964b88d65b04c:93b4f31fb4a854408f709dd0a1d55182fd3a636f21761bd9eac62353f5b8ecb00eb72cd3d1515ea66bd1c7ff7a705991b369a38a7f0547192ae9721ff5eb27ffe820ffe1780bd4e8b706b3cd6137c4c0a7a8639f4999d77e4a33867f01fe043b95180df4f773c87ce25f9e1aa6d9a58448ad7ce5856e8afde97c64dc190828f3350d4ea3df5a6bc63de2ed8559669decec300e4bb5d89ab50252f98c01654d3288657bf43070500053c5a83096d397eab4d48a4be63581f7bf4983655af105ed962ea6138f8e0b149650af5107ce4e2e981be9402b064aedc54c98701c5e856bde627a4afd7c259a5e1ee494f9b09ec32c9887680c6746f9ab41d1501abd731f606cb50835d262ec2afe80d1c78a633e67612be37033503a009de26940fc4e3030a6e0b2fb41111383f565a8263bb09ac9d3fb820a2d62787c329ecda3202805b9adb2c91f1d05264cc9c01759cce2245efe8d51b02efc8ee9c2c68f5a2f6af5b8ba23b5e42abbb36a4de6c82a5542ca7eb1ebd0a92ab2adb1c4ae81df079a34a007500d2543d605eab1213470fee204b1a6a203966d5e06eb1e013b2d0e10124fae8ba774f440ae7bf45c6ad0068b95f79e0f0467850f00b5201500eaea6a47b8906ceafad6adb48eb346d2f24c945b4ac40f01d75b8aeed16c9b21dbec3f1deaeaa6945717e4a8a7d8a41b7d9206bc33f93972df26c59030b4f32e1eb77ae43ae286c2bfd21ddb785bd68ee0d1ba01a74d0cae777f302cb25531ace6c2741e45",
  "4.12": "35e53f81cce61e42f6f6dedb:e017758eea67ab8764a984cfbed07698:e63130b3290ff2238a4ac5760821308ffd15d8e19add7b8c1d7e54c74b74acb164d9b2b743175470ab122a2f8850c437b9504cd3efce69768c7999c44fb4a5fa60316f37ca24385c1e18ef99ac9c97b2409188fb3062751f6a5a1b63e7246e37cba59c675d7482209b9d9e2fcfaf38897f6e2d89ccab5ffd9a68d0b65de6e264496a23bb40d7dbb6c1e3141c873fba0f1fe7408d10101c51dc81a965e365c42b72526773f2c38506677b5a8d04cf5960d53d451e20cecdc95d42fdd043499f3bac5a166e6151644ec881e9b311fcab189c4ebd51f410a17d37f1e5c6343a055e6f152e3c963a1bd6d22945587123c3b102df8b7a9930d8faebcc53e9dbc9a660dee17091fc",
  "4.13": "12f22e395a09fd222e0b6319:347c29c7f0ccdc3055b50c5abc2d8c1e:729b257959aeb5b5cabd2056815bfe2c586b7446227ae12c331f3cd6066f9c79aec860e664057329a3e8b5d65ac69266c03e76f20b313e27ef56352a026b648b2f7024989d18e4e786f79e1a9aa3c489d5a3ac9467d7349bc02cf9714a8f755ba8419ddd377c3edfecd505b35bc480b9c380666cddedc2c6984d24c3be1bfb8c466c0dc17a18e4f626e56f1acdc5c4b148bf7d904f03be9b",
  "4.14": "d5aa2396481077a54a25a692:540ef7eedce352db26bd6aa2bf425945:4c119037c930fd7e8e87b23f3cd265d2ba7c73c2a7f6d8c9d4bfd83c613bcb9c63d80b7fbcb84ae9a2ac09f25907aea7c12cd2e2fb7bac3d00210d9e865ceba3996811af1f8be5865ca16898e4c3873ec80ec356f654be7bcb320b2025492b6c068d718a898228481c47dd937926deb358514d8d5f97d3d1e50129e3cef17479a9599898b0fde32aa64feaec0beb1d3cf6844d3d88e47b5c1e5b6229863e5fb57131f3061cdebf6f2813880f18bcbb9978db626920959a8a52e26ce7183a8ed9a18b36e7fad00745f569cb0df4b315824a697dc42fe4501ee608f83aca10d6d466dc7043a614a8396f142cd314de7eeafa2e9cfdfcdcef82786aa10b3abba8e58ff49daa9e307fd057a6638c2b76b692f80585100b3e1fb314e743a2851bb48c1b1b",
  "4.15": "17b70a6fec61742b90075833:e4107791a844d698678e85c215860d49:afe347ea73b4c36c4e4f44b702e351b3b17e3cb4a83b2b457b6d03f5ec261473ffaba7cb6e2f42fc52f735c524d64a43614b67c83d5fe945fb409ce8a7666f81f56591ea824d60eb28dfd0ae2b6883e86a3ef44a502d5e8fe063306035d7fa4ad5bdaed4648366d5fd94951bfe48d3b3d2279b4d69f8fbb0f993ca58c8bf269f66d81a44a7f36517e16a7fae9c36a9f8c7bcfc7b31555d90739b70ee778d6e91196bfebc98386d2184ddd06fb04620534744a6aeb53513663ddb3e3cc0a2b401f89d935dc8cc6fc27be017054b5e94d074a3881edd878d15b8ad98bb5b6d1305ac12efad4d91933dfe4d048778fc67a4254f399ce214e0d9044a59564f80bd87cb198e3dd88900003f4941c10422ba20786e00034fcd313c04969b3c7d85457812a4ab76c7e9abd64cfa684d4bfd5975dca3f4e4498c57f0140b0b9568af493ab1a850d91f6cd7a0c0c840cefd2f6c3271ffaeb49117f783292e544bad34213a61c3311f6f7866da2d9c3ee98ee57e64bdf170a3902e886f75306ef9c8e22a750396aa899111db4f9eb89c3d37648ca57e8e31b2642a2fdbff4e490e37338e4f13f006cd29ec5c4e7109a9f40af5bb3dabdf5dc06435b7b2575eaf015922ca4fc82dd1e7aeb1050420178d24de8fe27144efac56a2594e587b7323d9683902a8a63916167ccbf20afc21da16c44c920a0e0e01bf281dfbad2334d5038958dcc1ae4e861fd02e8338227f519052abd0fe1c10b338a3ac1c67a18f1776ba9278d73781490e6593ccf0d4f04419cd4f3cd455104522285ad9957a80293c1b8224b1ea2bc1a8b6def44a4a74ec2928a7da1ec0c3e7b2b793b741b8e52f23d131c27d931fdb4fe342d0ebc251eb9cef4953b04ba0e5c20861e314be0540850269e1a910da72f41c07d362e3f2285ab4f1a90d10ba67e900058cc0cd37af09043d92516319ab00d68c8f3620ace78218c72b94",
  "4.16": "bd88fe154ab2538e1e15eea8:2254c7de9f7fb0fceae56a060ad24ec9:a85020ca7aa792a8c0f1cfca4ba648e78147bbce907ac2de9ba838d3e1a91cbc9ba3c126f8188d9733ab6a7c36f7cfad4fd210e9238ede05cff4012aeb8a51c86d38986585378b8b29a0c105718b12fcd0d75d0c0096e55cbdfbc3b42327ef1dfef110da1d0bc67015",
  "4.17": "e1813079244882e351378697:2dec62d08dd0af496e83f25349a4ee6f:779fd3d823b9849b758726d0dbdce1597d98b005c6e38010eb1524d57d57999769a36e84421579e4722ce986adff581e7dbb8091e8b982de428f550a77b031a3110688b26145ed4d811fa0cb5464e936ce1a64f6fbd35c90e8d30158bdcdfe725474c46829ce1e731f03803bb0b18f7adba5afc301cb4b8165f7100c43b724ac9f5dd4bb10b8e4f35bfece399e409879645febc767d0ef9072dd1179f2c81996baa9f21f58d249a1f77473419566d74f",
  "4.18": "4c719a3ad3376093ac3c09b9:30b676e6b0de54a9ca01bb2e321ccb51:43dbbe6e9e098cc425bc9a00b916092cc5054f295e09c1edfdde2b9e2be617922ba22e0d7106cb9e53f4620dc45bdc483b81dfaca0c1ee28c87263b373d461dde87f664fbc87c4df653526b27a5f485ddc8a1add3b0acb2e41f3efc8872cb190a5bcb82f269a7e3a4be7199a936d307ccb3e610c967fb13d71748db36944951cafe06e0b8a600795ae298bb6e0b8326e32f9c737e9705e6f39986fe548eec125863eca7aff4cb931b69a761fbce5387d49820f5020fb05d0ca98bb5455ca776b1c9043eb52ab96667ceb2bc8261769f7baf616c983811c10e9dd93c04e1feb74a0e9de2dab85b96cecea775d4b0f1d9a2280faad038749302efaec3b53af2f5c878a9fb3d194ff3d57ed34b05c4247e147d70cf56f0a85cbb0088364c23324c92e45a1b4e5c6fdb1b0ad664107240b03546e02988fedaaf7f942de67520ac1a5d0d026d9e3cdff55d650832d1b0e4c8a45294ca345d586ec2008e5",
  "4.19": "53994f437e87d65f6caf6f12:595a9b7a7b04ed590b6de9d4d1078756:9156f304322be7043e4725fb428c6f858ce50c1b3de169795625d01e8d7f489dde38c260dd40afd0062837b4e40267e84d8b55bf6775d87b6f34e7530b6da8833a8d3d9efb3e573b4d81c6e486",
  "4.20": "0c2629824d55b17e87f00978:1a6a064c241af1dcbee533899106cc06:86ae0f76fefc7ec41c6b3e0760038813351234024d403e859bc3b5b8f86781eccb5cdf437a44fdd3a6e1f66f04c2da6cfbdbcbc1a72d697861acbc26ffbaa796972b971227053b8880dcf6ca63917ed403e7948cd68e82a2985e9a2291990ea947cadf22ddb02fd584c39ed1375a1c00ba6afbb7cc4a81a1dca110ddaac243cb507e0d62a968f6eb4d16ad4f22188310f5c6585adc422b63909ad49de3b959f474a66a6a167ebd72ed9f2540a8710490ce0b4c0a576cb11f3a813c14",
  "4.21": "a5ea7def51f9b5d45dafcbcb:2a5e9e784d21c6c0ff0ff394bf386c7a:da9ec888228d3d064c7b989e3c0d5fba831489c5cebf6614c6773813823cada0ed2fae5ee3c311a13dd697e714cebb63fc4fe20dd4bab3ac15e6355786aad77482a365f5fd0a8f4ba9956408244f48baeb3fea4692236f2f5621679943d0b06df79ee03335f36a78a97ad6b9e88bf05d2703cdbf947a70f5094e2cff18dec69cb8e79b73c9e5056bc3b7b3726d21fcf398630250f793b8330339ebc8220d0f4b15a33c45960bccdd815bbdc0e32efbf2a0650b4107dc6c789260651d745c75c80cf3c637ae6df83fc7d14b853488d5b4badca3624a4e8f4c0728a646e306bc49a6b679ffb7cf0e6618d9152c1f755da91bba3ea86cfbd80a8d1eaadc649983f0bc233ed6ab77a46052047c9ca7d350e3df37300aa9b8d27552875ef2e8c131ed3288b605b26d318a3c5c0bbd018bc4a922908fddaa2c35297f7201d8d8369193939db440aaf3a9e64006",
  "4.22": "4d2cef32ae5d71331be7ce82:d66b92dc82b9b2292ebc69eb78dfb9d3:b9134f76cbc207bb0815d4a0dccffe2aa1e2c16277037cbb8e9966c8a9cf783402feba37185a098b8299bacd33565045daf17d957174b3333d9b2f421b3c3edc17ad28cb3f6f7d7cb950ffaff2f59f4a182a3df736b35f588507072c91e01c13b4e72b9309993db0b3d0f8d2798199e090e98253113dd96884c8065996be4437b94c01a14cca09e60c3fee4b39253487aeaf8e56ccf78aea702d1714b63a559db46f0a2d8a73a24e28037bce0adcc288792bfacd618fcd0d696dc4cb4c",
  "4.23": "7a3aade76d94ccd8bcfcddc6:78bce72019f398f2b60f70da7558ed39:3b884c36f7cb1f2f0e78807959caf8d1ccfbf529b20b67cf83e989f59df82796fbaf6fa117d875f8a7e9cef2d94f2daf40c050b1d23941e92362614a57f4588589a6d828cdd609887f4b436d36dcf73780c7c7f808fd6856f855f6eba043e033e0c9c4b4eaeda456b1a21ae884a15906adbe7617245e5f2b825e1c5a1764f0f5532363f34057545185f051c7114dffae997f169785c136af35c6daa063523439286a0cbe4f5818c36b21c5ddcc41d0691a2a0fe541b2e22a14ef9ad2162a95c62e7d83b4f43be1592f76811da57e5bfb9d24a4cb17dc31f3cdff1581bac58eef708fa5326015bb2a1ea67c755d9130b1f2a6a1798443bd",
  "4.24": "d04daf283708572458707468:a5f705115a33c9a50dd54d3ce23f7ec1:172172d80750c24e4f43b2f2fdd2be716723a122fe4746a823037bf6eebd770a10cf921c20a327e9eded725f5f582cd39eb03f9819cd0f7030ca3f16b9c7bd1b4e91948557b25c380a42dbeb805af782d92a4f538580dd81a6c9eb5bbc8e22595d58f0dc7c2380d722ecc579347f545492123832e1967b6d63b66d17f91555fe006f44d62f53446f70becebdd3b940b6de4ffe2fcefa57c6c2eecff7511986b3c5f306da9329b05bbf7126a667a2d1103352d644e02ee7739075a6f7ecce92d27e8caeb14e129233c830e9048e19545d527cf9687c42dd7a865afd674ae027cd750a486229b5c2a8c9ac4961d41f398dbac9d82b15f61dcc25d2027185aecd1d5f716ffb953c9fbc0fecd4709d0ea84a4f8465b01190b7222f1eac080cf01114653ccdbab4008e9521044f8f9479b39507161780",
  "4.25": "734775f9d80086184ceef599:04b57af710d280e81076c00f9fd43485:8d1575d2ade8c3bf05d784f4540b0923af3bce37f18bc3c379e202c398310774f2fefa82a7cc05f231547c37b673864b0d9cfdedca53d77f1fc15eb5583bb0b04cbc3825179629f73bbfb20226df11e19db59f46aa1c2324e6828c1fae8104848f5f88578c736179c5179b8b0e4e411ef94e952c221bcc8ff90d001aa1fccb5505d1541d1469f1e177a97c390994d260f97675aaa37244e7f6f2f6a262ec62bb51a094341b877c0e7afcc93e99f6dcd6c25d01c33cf90b727a7bb97470a3",
  "4.26": "3feaf4087ca0768ff79ba438:38e87e5ebf367bfa9fbc524ed9660896:dff4fe9def9ecba0bbf1f4871dac999b9d0b4ff25b7fd951be4ec3c7e6258958a24c6875611a8e4c21a555d95c54d91e229e4705df94477450f0ad4e6ef2bd368bdc57780fdf77fb74cfbe481d5b991cfc6ae9720c5b80481ff408bedbaf3ef428bbb29a1a17f3dea94e125e0ff9ac76a0402d34ece4348d52a024072244b4560d13dd2f151ddf0882ad87d457d676d8ffd12761e7f336690b77be1f84c8b12314f616b07fc1c4d2a1f6157d8251b67e0f5472186125341b8842d1ac74b3c191c21b13dbde63aff990c272ab6cd33a6330ae3e2233c12a8b8f6d8c9aadd22c0f0baa0d3e059ae8a01958d288adcb9e69a8b7089fc6567d3d53b0701eca1508f843df487bea54ce9b90dbace2e03d9bd0f32c7882541cac5b3aeb8d554e08ff1b852b81eea5e306704375cac67aed7f1fc5c6cfbe04fbc8d3ceababbf984458873d9696b78181d437ffe7a4594debc37f6b0e68e67191cb23e91a53dd702cdf0bd08faa2b36ddc5743714c7074ad0381206027c64e0b7ffebf4db02609f2dfa7fc3e1604c7f735776525ffdcf69081c01db621aa9e205f698f0aea42a24d0198dac2aeff6507e9df60da462bb1e957b0b430765ab5b415ada97c6cd5a5eeb49c72c9f1e1e870a320c81c3086bfcfb6474ad40bc895e5bcec6de64050c3589c34fa2d7208c2e5f066fc87210d31281bb42542a375c43b30ea72856e6b9342eebd2f7706e5fb3e388a73bb55c0305c31754254073457e3900e1116e5bf6b45c788f6f8d4e88d96016e5fae5e9e029c2a6ee12a53393cdacbc15233330a72a84f57683c8382ee50e3315a005461294c0998350d6ff3663feb99293c65d1606dc3ba64960477043f631e0e95a3def130d74e45e7e589a2f53f0adca00d50b11dfcf",
  "4.27": "3ab499a37d8dc08364f304f8:04b824735505d41b23466fc4166f673c:1fd4bda11c79eafedf5033822e2d91644d243df4ffef230d47d23da24bda1ca178d2150a01721ab538f9bec1955cf3b5dccddd806117026f798ae59b577a227a16f66a235410ec4b630b41274742c2e39184576eb1e4e9185fd6f73f52b487a01db7345ce6a7579ba7caa8f08f86a349d624caaf4f9c531b33767bd8cebbee7cd6fc8ba8e4e0604eede382a57da0bc68b9eb62d393d783",
  "4.28": "4a2ad672b080858738ecde30:66374c939f3c3ebe994583e3595c5785:b1963a1c349476d88bae61b6ce14a70fa6abd405f39ff2c5d674db83b96c8183411386a84b281426d1ed4165dfbf2b3bec3ee0dc782ec1bcaba89b6bc86d871c7b61cc4fa55427cff28c9663c5a3b537cb6f6a381a9a77646fd6d1058e5cb47c0da1637d99b4843a92f9fc4c3dd3cb3a8469e1cb22fb897d1c93893489c215821b642d1283419cdbc9801cf4858e412ff565d35c1d18ec54033ad2ca91256dd7766c03d66ac7c2de775df244be02e849224a8f7a160fdc273b7bc4cad22038231966fbc5cae775e01e362107fc41d352fd322f0ba27fd4c744b00a742cfa9751cf26bde66109e30007ec790d3768f5e51ca4538f234caf89e1e0d931daa7c73730009e8e99ce86cf6537591551024254b71aa267e7f04ab0e0bc26b6b79833eebfc3d52b131d3d23b8d7fbc68fd3f88e256f898dbd985360b62bdce14dd2e5b520c7c669aa292502689aaee8b1a26ad50aa88875c2dcdbdd3bc5374109d5e6ca1a30f776ceb3115baf49c070d23e62f7d3616a46b09f79df6971b3a6e8ca466a82a48fe33ab12faa0b1a5d0a67488b916d3357dca6ad90b6f49bde8e9b9cdaf0ba160cd785b37622f2b3fa3244f6ad213cfbd3d788f84ed841fea662ef6a7013a0e9d89814a317cb6b0782d02d1aa9345666d1747661bd1f82f003c7eb2ab5f0523dc3b50f15418c6f955e62c6bd622ed74483bb0cb009329a2979b7473b05a9801d6d1612194dbb848ce2baf3fda89f26eadbf192b01b2e1a2095e977b84840696ed966158458fabfc7c79d5ee148a8311f5e290b3718d4f53482f512c7b6ffe1daaaff13caad85558a371398093aaa6394e58f09d86e1fe67cedc9b8743639031af8748581d7ebdf6e1cd6c15bf2b7107a24458e5934896c0ebcd22d6d26679c90412841f8abcbed4e30178641e250a3b86341d61d850ff4d24b002a4b7ff6bc7eff2fbd92e8cb96773c650f8d21754c7c041a45adbf8adb6159c6ef34d5c6fca392eecf47cac651d48c525c0c4c9721eee6faee99911619a7117f8dea20188f14b71b4543329c8934c96c2ebcac8dbfea4a74810c652433916512966239571416fedd0facdb21dc20854a9881a5f81bc1fe",
  "4.29": "8510754412234ad79b83e78d:bfbfd9ca26e8ab6d11150048aeb870fe:7328746b728396b1d719761308c0c3746314346978a924a01550a302ad2776461b035febc7688800939c30f1419ec0523acf346679fb83130a817a94e0959c7b52228dcf4a3589860ea62e61845f50a8e11371269fa12ae7a196eb57d03dba63dbde1d79524a8e46722aae8845d09bee65546c86d83683aa1f406a2ae6358541e28595e352053933237b4e02c9c9faa5672f6be361b140d3eb2e3058caa219210f529a8a0c5b4b1c788d72a79e90ab0300f01e3df06e702217cd9d32",
  "4.30": "1a2fe5687aa878b44456fd20:610fb923b74878396ef5247fa096d8f0:f8730c3081a18da475e3a81c954b811afbc1f405ccc7bfa3f8ba3d739029da09025bcd3e634d97890dece4f2e6a15467fc13dfec798f709e785b1de1487fbf56f83bd089fb72e8cac30043b717e27dde452d7af8431136e756f29e9a3d7717ff8537a6ca3cd37bb967a03f306e8206fc6b54d9fbafe6226b32831622fa4c20b2fc731763d8bf31f405d87a61b80869d2d5a83bdc19879089c711cfce3e91d636b70a1236d87e461c3759872949414714c0863eabe7f25f8517637b1c9b2751853b1f681eb91aa6f60d6dc75ddc4a6f496ab93e9ebaab63e04f5abf060e53d32fb0378a300d480fb1fa778d4828765bb11f71b30f87737742d7482d55244d67a5ce64b735ea1072c1626d799de4b6c6dc60d47e26c3119faa0a44b60d00543f1bfac126727604e34c23a74748bf7365fab58c88605ad934d4bd418aae76eeb99a752b49904fa780e7b664",
  "4.31": "05ae8fd2ffbc7460d099f8b4:164370ee484778e0898033ec6f438d8d:2689d8517f46e20ac409030c9ca4f41afb152c8ca33bfdf06809f33d0742b0e15bcebc6ef14b42d19a45e232446a0d56cf77d66c642ab1c276174187cac3085f503cf12c5cbb14efbb90b989903f3efdcb5df4d4efbb01e44056c2be3544d7c065e60e29464efd8f6d12ec4ff313460642011067b67e5946cecf8830da6b7257b8cd142acc40a3897db46286a6a3913e75c84ab836c5a369af9abfcdc36dde28c3582234527f7c11e3b46852a2d9d9140f55b6dec12d97df787cc948e1ec553aee6cb64c89766bf1dae5f394be6c413a9c5f460e5aa5d5194bd7537ec87f5790700698ebbd3006b414b60d5f811b42c51770a72a26555794059e0109bc05eca3213957786527e1f21f5d08e88d92ff4fb6cd9c8dc6648f83b8a2bd08bf39b17f436a75bea6f5129d3b7bc831b6f970ff3d49972bdad288aa59c7b20632bd789f3a4bf07d87ef98e7ae60fbefc34722c1bf82fe1c9203057f4e6a894f1112c00772063483e5c84930e4b4813463c4e08399406638890af453485b7d99c87cd94557484a5fd7941808184eb00f60a82623ac0d8f682e9ca481947ba73ad928516fe2d460298d5b71db2d9d2627b460321fb754fec8778ab081ddd309dedb4330478032b74417bccb6350",
  "4.32": "c70ccc99c43dde2f59402bd2:aa24a9c1d36ec574fcc87ae03eca992e:61cc6f2be43e212290a6eb53365de651f4220673e5452dc17f4daa23fa50ed1bdf97eda24f6d5b4619c8b4973fcd0d4ac96cbdd6cb478d414c55376b004a389323fdcc074d7db64b6fa76b8b70578e25837aa00e3d80b102f285c4a599c43573bf04ce51fcf57b3adf6a7a11af7b67b7ab0884fca21d38f474b2b33b71cf9da17ac109a8901d104c841985a2dad9d637f0c3a369",
  "4.33": "a12d8f726f13b1c2934faee9:6b539b9d426ef9b22fb43dee16a087d4:5cb2e49135c61f1728eea09cf3e507f3ccd357d84d8269a07c1d98243c1d6a5e9e1d2c81dee99956f868b227f089b552b1dc6ad8f9419ddf1a2ee3ed603f77b6bb244a475d94b63a3fb5b2a0d7b54ae783966f44eef3ec4662b618cc534d2df24e0e78e4414976bf85812fbfe6c5d0cf30d214ec951429b76e04f6abf14335005f153cde6c8df762e2a0118aaa51c535a8cbb37e5b4b53f13b4a1c4234f3b97b4ca09e7ac628c369c292135d7d7a26193f60caab067273c06ffd7ea63543e86cd090ccd50e6d",
  "4.34": "3e60487b6205b6dd720bdc21:36b3f58aed9baf78f5f2188c6b771196:2515dec72403463d759d5b042e3cb210482f6a15049b7ceff2b40b443cc50537a71f2764ed9aa4bf7f7360a594b1363e93dca6d4119283db8142f296121420a51b2fdaef312c449f3d42fa7dc047af",
  "4.35": "369b48bd788a0e5e051a1b52:03058b53e0de94398821db45548da60b:bc0f953ae21cba86e3e39b69b16137bc3c8a36e94f66bf275fe4e0ddf0b3ceef6124e6c813477ec3898e9946567ab708a9695836d5106b8bac28ce771679d3a57caaf93cb9cc0bd670e5ac5b56292f0e532c8bc96663dcca85f50a88a706f1a71677ab5e4449582b68301ac3794f3e18cdb48c2c23081ac78095dbfc8a7d560252cf3c0636572df76213034a0ef872ee5e280c862639118c694b64ddb3f621e1a1f094355a368b07f191e5e2f866be04edbf398e6c4183c9f03baa8688059053c6a9ab4ff31620b87a9ab2a340e3db719eb635c6cfa6bdcb87e1f1c8f3e59bfa6e6a29d2186534285e585eeb8f09b184b8baf9d685b5760e786f93e10367f1de96cf635d02b78888",
  "4.36": "2385172b62e055b813b8a107:3ec3b7df3fb9eba56c04138bbc3ad03d:2f9714e63fab1abeef20def2a1c8616c60a64b4aa579285b0b712928d7dd3825c8c9df5070bbc155046d6c1121ba91e8e47050f947f3a302556730074fef935d33e2c0f6dc2cbc56fb3c41b82f96315ae8658902f17624d6abca27f10cd58fade08fc5d5721ce63b1a70a6f68d43a14f2f25414f791dbdf155f36ac5d4ac2476e0a65bcfc1a589938aa30e35816c0c9bb8a3f4baf3445e95d95cc1935710563faabe71b3ff6f73efbb9a1655f1249ecf5884ef72881df00089f98ed2b2af118f3080609397340244687df764f07166044100544fd9b040d3192d771eccab761a9fc9b71aec67b55b624238787295ae",
  "4.37": "ba266a5645e160de1ede6a9b:b912ebc411c0ae184c83b252b015d0ea:c6eab206f44cf4bfab75e8e5571681f4ea5b64d3078529e7aebda7acb5a24d4ec0992d718f0b9899f55b1db68959bc6d1bf4436b8c2998a2d5d3f14b3efcfa8458964ac002acb01cb0880271c9436861c8a517313c5d80475a1fcb862d540e1c4a0eb181fcfc43d41b1ac82421b10206d3a255d76ce0f6ed5ba2da88a0900ba4f3486b211e20774b2cf6044aee3f02189e6c67bb0f3e9e1da7c351c2bb5d824964ea918c505bb14807da2001a0f5daa2ab2ae832ca329e3c73b2bc49383254fa3efbb94a5710f8f0c00c8a73891b0811ca20d2668ef4277c38dd9d6661919ca1dd162d976f2f995ff73fb57f8ab4c3848294d7271438f360317d95138fe739cd95cf5b4e0f6d37c88d66310a69a5cfa3a7436c5f76cc450342564a9707ce8dbb6b43522a9ab7e2ce5a87f51d09c56618ea3f30ea34c981ed356d5b835a41d4d0ec34fb0f56a5b86d7d0d8f5939dc69a4621a38bd1adf0d0dda461f4f52df8dd4c677c7fa0e809a4bbc6dc20aaca954",
  "4.38": "155545b316e120ea2bdcdc29:7801bd6490fa38992414d7b6060146ce:10e507fa6f7e59cd29763d5ecda69b67d2bb4ce5d91a0063db623f1da50e4486242b047a63f6be8b93e11e45a18c698e54aebfd9db50f7d467cc8ccbd0f3da08bb4b1f8ca869b95dd8d7e8e102d3d5ccfd924a9dffc50a730ebc8b4a49043e162861ac1e9dfad00b869a307fefec48399fec91dfb7e149b177702fd8abf79921a391412795224866409255ea2a6267691b4de01a0feb9c35a0be24e66cacf780e53c9475b56cde5184d54ca3018f4acd7ce303ccbf0bc656683310f0ee0581dfcc5aaa286291a497c291fef9e0d3c0d68e069a09d7517262a8637a133e8e31ba34e9b35a1bb8c6672888f48396836c59b27136a1dda78ee5e3e2f9e182a2bea4c29606a535a9f0d790c289536885a768f91cacd22deb957cf6e2485810af5ca6a4eb19e02d2156b4155f966afd148d4bb37fc05db90fc562554963e14f96245ebcd67ba0224a",
  "4.39": "d5c47fe8412f09cb634b9eb9:cb0560038f36d0227adb32408d3aa489:8845747eef48e723584b0e51dbb655291fe628521482a245aeb95bd098f4b859fa6f7cab5a199905eea48bd5ebacea369edb0f0351bdd7fadcac1a940444d47ee9f751db39df25baaa3677d0616032aabbbe2c264fafd5091c856930601e7aa182b38d882e0d5747ff719d044afb6eea473e79084aaf17f120396d9a6c8ae9f22cff1cecd2e642a12e3972454ffff2c02bd4c954db79ecf122bf87ac3237bda3c30382589a5fed80a8d1efaaf20bca7d0ce8a5b85919ebff59c74b8cd123134a62fd1247060ecd4912836eedfb83812d8e521c7ed38a6dfc7dad9d6ddcf40fd0f9b6d9bd85de3eeaf25427e490362799cc7a",
  "4.40": "b7588a915aea7c88e91e636f:3bddb1ebe36492a83c957ec932342236:954d53f33f999b3162ad1ba448afc7947e81e2a03563275af2269914a68f148b4428c5ecc7a8671a5d248d90fa122f6c95860903b101140b31802fc8580d3f0a22359bd1623a376a9f79437065313116aa544f2677f018d92d905735ec5c7bb1cf7f46b74c912d86539daf208266c6067c303ab00b12eebe6381904a41f154fb202ad842611032df5983633e3d0feb91263104e9a9cc3cbc70ebb408f7279d0c908677e7835e0bc6e389b1f0819767f045f2666fabf8c5c48ffd29d5ed8c872abdfe3b986a6a3cb928f8b5ed9374566716c6d5afe5841b10f58ca707b9c9915641f6adcb9059530c44886c936c1f232922cf9287a6a5110a6f2f164e3257949f5509859fdfdc9ee844b6d9406c04c985ff8c67981b82cc4ae92213901093ea6bb107d12e609770684e712d58339c5f2db0cab5a4e4bc715c0fc8b593f21d88b796f2ed520e9dea7e663c8e46b72baa28c0f3ca",
  "5.1": "b2345e0eea26a73fa2fcd737:b6d69c2bd128851c18b83620e7201274:a77df2f099b770af993e2dc48cb9e0ac44dd2ec09ab6cefb87c3104311cbff287330f0a14f4d5e0f3ba8ecc685b576e35de5ffc07cf43eaf2601c22784771ca739e4022ea44f5ba0a4bfb4a3f043b4e51fc265a1052e52c245c4ca101bb5cebbf9e7fdd86876fb990a681a2bc0a80f2b1684144c07c0d57efee9d023ed0d8717b5bded7cffa585e6c7cdd4e67ccc8bba260fcbc78422b2e38bd92f9e21777d57ebf4db0f69d015bc3bc15291a9fad5206b16be2ee911d8a8446ab737d4e6578b75a5273aa857fbdfcaa607bbaf578daa954fc785005a94e8d05a4f0b02c939f11a37574156c8eb78bd40211e8bd79a98",
  "5.2": "a34c8e16adb0387edf83329f:e24244bd69184cf87922f41fe39c155e:776bd8650d433d32bfc73d06b1ef142937d5443f881527a0c7a125ef5c752fe6853f0802db2fe8f9f681ea121a8594705bd665a236441d00b8c492f914561a4bcd6ebc6a3db036bf6a9ab868f63ef53a20a12b578d38b33f0aefc700de5deb1115fa4e0e9e45fb9e4c7481327eaa1e99afd9a07b5a1a872969c609c51c28a93acf2e65d30cb97ffa6b1259f39576f8e30ed103b93374b1859481599f4972bf72cf4777cc7ef88b030a97013b69df4344611ceb7e5de4ac5dc3ec1e01fad16991b54a31d5d7f02af631ea6d39645272258064f6a58bd2aa335f5b8e3ee48777509913c98408b3426b0f700ebe7c657bcf0c544b373cb9d82686c926582878a18a1580d3af05fc0a870fd5449ced9c159b0ded4b0a4f793bbfb5ed60c7fade01ff9db2f9fea9e4a89ee42432d93df1a479cf84cf5b55330da2",
  "5.3": "3ed7f62cbb356ae323624288:53016978085725b9a1596926cbaf79b8:364635b5025a404a908cb071179dbaab802dfc18f69916f3eb018da42138d3a81cc79bb038d771a74688ef2a07f7655f8c64c048d356fded929648213a588211a545545ed2a7d9854e13fada29ecde052673eb091bd297189abed5fde3bdce3336ab5dff9efce0e8031670bf5cc769b73b80795d452accafb7f282f6d959e7d5187aeace21605e",
  "5.4": "9c892318704081bf1998da7b:8daeec2c945246d3d121422db2c6cac3:492881c62045065b238aa06b65e6504ac7dac77320850790b8e083884de6d5ec05d17c6a9281fa83421c5483f63a720966f9a1dd8cb9c85a8d6c28ba49e0d0487327c8130629f09f26dd93d20154ad23b90ee52777a828230f999b528d0f17adf9814b4bf5033b03a34a9ceb48aeec573f461e93a19f3173c76d5914b0c05b0816c93ef6e05caaa5391ae1ca3217fa9d57478aac64fc12edc880ec5cd83eb6ccb0c237c7ae7b34319908b520174640cf9a9f2e16dfbaca88993bcf14ad33bea32b0a0b777eb6d1e9949703b3488ddd9a0f26dfb02a8d8dc20ec46aca52ccf304f069ad1347aa8f529f3caf8c4b59ed97074cb797a108684c3f716b5235c83b6e8ddb07de42503d91a3fe3a6bd290f2324c854f243af33ca921630911a490eecbd4aa8ec770abdf3dcd2fb66c8e02927b5368f63b376c64a6b5734f54c45e93ed7ad326e90b15d6c41633e20251cd2de745d116ce32248e3348dce21179f682c39a862553c85fd481b8dccdc1e7137455e4f0b51579d17c5c1ddc43980c6e8d1c70065a4bfe94452cd358128f97707dfd3ff9e0120c215807cf7294ff6778cd07ca18eb1354c0968f53acf3611342d209c16a0825772f812f900a91cdfa15fc4d60a995406edb2342185bc35cec66e813e766dd00188804f019e9dbd82dd50bc3c8d539febb3522845e1421b96d9ba72faa5c5fca8eb7e9437a05acb3eb36f6f5a9e99c7f4f9773c0fd7d4290d6c9665ab5f82eaecd0a5ff992faa1a151ff0fb87b20fe7b26ac05243113c336c19de51b3f21ba93dbd3dcd24f85664f2fdd64309b4a0e78ac33609bafd959e8c9915a4c3db2886f6f050e849ad18189707626083875a3fe4fe353e257a367e08aeed9c883b4c0f7081bea72c1d758a6319709aa7072850d08d69e95079bc9ea3194b76c",
  "5.5": "1a55da3c5526bcec36b66220:fbc5cd3cea1b15db5924cf83d99ccee9:f6846acc811341327ea5815fb674fa59cbfbe192eb1e91633ecdeb95e349dae4cd4caa7e231feb4863cc8c496c512fb8ea7595c777e2673c9464fc703dbad898b74a971fcba6ad4d3e455d7fb35caf0c1628976c3f99c0d9d5721c5ead4fa284f10b66846517765774d9deb89e7eba7b80afbc03ec869a8143f9d993eb7bb17c70638ad55a0edddcc635c7392f26467e3d0a87b3efeeb80628595a2b795ab479473688f12790cd77729ca22d5a9145263fc1a5ebd712932e50fa102ad9c336714c68c068842675b3791fac5a49769dd0fcb1cb5bab04d1373ad518e105aca59469c3f49df41c60d4a090f39a23b252016bedf2636a5c838e039aa8189f6b2f9ba2579aa978b4a68fa2577e2469e60978bcbe5925fa0a93e73a1d181cb1b0ddad32f57e238187cf81253bb7dc103ca78d97edc654aa1118a074870d74eb0fe49db15f1ff438d261ffb98fe26a9f5d9a29619b8e9c6f8d3c1d52f3ca9d8b639198843c7a9d81157b5c8764ee970835fe22f598f2054c8fcbf78cf5c91122ac8cd7d2ae4868bebe415647ee3f5570b58f68c8fa8ad0063664573c73066dca8f713acd78d341a0fa0083716996f89003c1fb679f0dae1b0d8927248edda5c4f82230c86d689b20fa1f58f1b1ce9f4eae45fdd20abf1b84f54b761b2d85dadc76b34176779bd49207bb09b4de2353e88e27dc302700bd0ce084e6e89ebf0229ed431bb91c5bfb07e86470deddf61e5f48bd7ee955aebd8214dfcd632cdb1552c138",
  "5.6": "0fe2107edf0c999eaceda8d7:e91e72ffc65b2f4b4b2e882b943ba1d8:b438c82d3e43d6ba8525964dc4b90e5ae1c8e51ec159e14b1f13df504724440ada025453301b8e2a0cd18aaa1033148fbfde6b6e701dc58c8c61f309d56e7140c31b7a90983cae6da79234dd1febd6372a96e0ae953c57ebdd8c95f139a3ec6b42ce1d804be2407aea389758b180ad5a62a73fbb4aa157525cfd80952031e33ebf3b6cae6e3b2a808b4291b7d013868142b2e23aa04caf26f76dcffb3fbc34374bb29ad69b5807b1f8135078b723abfa8c496beb3cf72ec00ca4b8b577b00c5089bd8599fc4c2842f6fe7b7e3c3291cd86170c04091ad2c26ac1f3d500c15e5395cf41d1abf8a1c393ac9f2dceb97266fe0cc80f7c0c7d6be260097d4a71415de12adb36a983e41e154b729e4c9fd21f6370fe57051749de2469e82cff26c08acbf7d7aad85828e928831c7870c6baa34cdf14e13f5bb41b82d696420f10e5bf9187ac7b655013521259f14df7f94247ef5f0ab3d48eb2265148461a06033584708a57bfd51638031d04f1a30fe29615622208e0b8ff80ab760b61b84147d6518a6305e2eb033335759494f1e77c",
  "5.7": "cd4319baeaa665060ed7f087:52eda2c6e2f3121f62267166dba2f18a:a27c70839dd31967c9cc2255574a42bc56299b2559e444fb39192f8fffea6717691d6ab29302d89e83a23cec4c509e78142b6682fcfead5ece5c76e49396dd83c4d8839cee3edd1a4bdfa73911cc806ec43b3345853b4ce44563081388cf4d6d22aefff9227b5db5b2494602017713eac42dae99a230254652cc966834eb2426e0211d302c244aaf0df188540a3eb17dfa3e162b2479df61675180a72d9a031e8042b857e232039ebc2181011f5135f01ecd35a8aed95955894a72d1fc040629fd4466bd5e4944420a20ad5fa373a324d84b818c98903474154958cd443b4879d45c26ce2665c961a5ffc4fbd5591c3d289c422b688f161d4b3468aa6eee0b8f781901583f7023d0bb8df9285504f05a17de893ebb0d44ff0956f43f540d6a7a66b1c4522dc3894d84",
  "5.8": "b20f6e56d405c853c06eea74:6bd2c29181d2a91d28e4fbe3a4f7cab3:c7bd6aff9df82a76a91b336a53550e9a7b4a77aed713e7d75134eb3ca8f56ef00d2508a744d8c61b7a105aecbf3af6f1f41a1e6c9db21a554dc88ec6a6f72744daf598abcd1269eb78f987d2c993c4a63df21241bcebc8fd927013b11d75c8aa7da39ecdfcdbbc30b1e741750cb3cfd2724faea4df75c8237b8d6214e9f397054f85174ffd47fba39e293b89c3f02e504f5aafd2fb8ce7d653f12e91c7f0911dbefec230e82ab797f2672044c982ac7ca867e60c157a8a7b8b18be99685d88d5b2b619df242b8ce3b7e918fbfe3203d6488454a2a35722515af87a6cdd0d12501d944a93aa127d4bf4908a1cdf40753d16818cd4483ee1436c72918bde1375b1aeeee1f1238c94c449a85dcc317ae2b446710fe1d90b390adb24bbd5d8d0322ea78aac8b34316562dea27d15803e000c2eec3d8600020ebc04048ba0b5a231388c4deddce77f728468ca72410a793ac6b8668bf51b493fa55041ef711e8c70c4840acae4f2ad77622ff86be49af32e13a201c6b30959fb283ef5330feb86531a142f4ba2eb537a25d5e0cccadf34d19422e06fe6a45386693d87508e846f0c50adaa1b15255c53f42f8403d006eaf1fae3a5285d19a7864fd48b2d1d685772e3022b960dad0cd50e1e1ee15fefa72940035b42f0cff6e6e11d0af434d6feb24f93a372fd43150f0129a6d9a0dd3fb363edd8e5926bbd28c80f480907a399d8a9e10a905d98df69be81ca28a0f0a0ef6dfba2304e72f5401d568481500ef62d083130322bf88a0abf2b7bcbc3e4d1116da01c4ea25c2046f4a5a8c980d5ea4c4e6c14590f812580776701412a1c34a8972ecb59bf65af82542d49837f3b1fd9c416f24bee5cdcdc64eec20629db55790dffae7b1c243bc2919b5cca671f12bf6f9c774e624898319b",
  "5.9": "fc484895fa1fa91ea876ab86:83f5e7605a77d5eb9acad6d892a96169:0c0941baf78f4270ef598cd0a9115de4ae2d630a558eebc361a0cc9639347e48a9c0a9544378ab2d53a572fcd677b1823542696e81e1b772d2520e453051e88fce56b15e70c76ad0f97758f24522ea0c9abab9b21ea123e471348703e56d87d802675e477d4c09a5b5145b695d8475dbfe9e94393cd51d53af44a3e600535a55770cef4624c399cdd794c6da8cacf2fc86e60da23fa26fba5acd7b4f7f8e7ae08a53ee7c65401ed1d479e2e18a902fdf854976b3768d4e14b9fec56d64c4bd6808d455611017e5489a0432c123c6e7cec374740680453bbabe2b7621d2f120ce8f78bd580dc1540a89792437e8bfb15a3674b7608b9c3848fb98af2d78bb9894461fa383d775ab8020effb18c5d922f93395a7374c9b4e3296b26274bb73403c38d6e1294fdb7802e970cd0d2b6b6ff4dbde71baa77d848db3d58d24b4056a27a0914535a180d276b61b89aace2bca98157b6a34fb5e20eb695a7bfafb10cbcead08412fa3515d199fb0602d078ae25b6eac8841654de5759f6a9660f5a042d493516a76e612fbbc83553d289cec1c51c83dd5bbee1c2bb77dc8d3df9e6de62de375e0de085383fa23c8ad55bcbfffa520b159286aa95daf2f9fea20d6f85d5b851962e136a49a13d1c918aa21345f53f3e4f762f6eb264a7484f8c335798bbf6bd384993cb05f2641e04f9829b566fcebd5a397e5aaa2f05e74323fce4604fb5739486125809797cc06d03d4692af12f2d4f112bdec2814e2f897dc79616a724ed19041269adc75c194b944605cff9ee3be5dd5da7f274a3ad13996b15b8ade04556ce7a653f31fa928308d855f7c037133012db770b628074fa24e3cdcb4f7dad52016098f521dae47f692204588d117eaf5711ead3cc4d04da13e7b64929e687c1b6508f03ba0d740e59108f9918b81b20a6633f1930139958d5cbcd604ec92428c7a52e56e1e8ee12379708dfb098e5028630dc32ba329c8912c6f31bc2d4131c1acf28012f1a891f16562e7cb9ad22dc06341e4b26bf0b1400c9515bf27bad63981154cf332968617c5e387c173c75c31562619488033a7b823ebd469557c44e14128bf1cc10b45bfb772109efeac50ec13182ef4d568c5c6224bb240199517b81dbab9c5ad5c3efc5b3488ba767c6db9",
  "5.10": "64d0e0951bbb6e542af3de3f:85b46db31c3dae0f3dc8073f8413ef3c:e89aa0847c81e4c76f34593362ecef42e0ae067213327be61f29448edc7d472bcbdbf6811b718d6dc7bd32b7203b2e1a4fc4c2884179b69cf09949a88c9fd9a97598c0012f0eee1ae238d52be2a34e59bd3b84e58cdb317955a1c21eed3774b263778b50f7a405698bb9a448a98e46b1a340f430b1564f23b1a4220102080ddb17186075058796312f64ae0e0ea08f765ff6d148d6535c2c580792907613abb898babe5526f0298bd74b4f0803c4b79857328bfa4c9ea93aa3b4a0aa8b2d3d6fd37b226d60b870faece5d55a9da96924c0903258ce4a0709dfe441cd9f901806683ca0eb2dae1eea01e1e9e99773ce74dd0ceb3707fd373e5cd31fc189609a6b06ad4fb3d71d1dc23ccb8bbe73c6e7528e283bf295866aee9103317f57adfa4a14f5fe411d1aeac1afdcfa381d652fcbfba3ae5a0dc2ec5a74111ce2181a04a5a482081b5a8dc140987066990375617eb72166c7dd4904cd5c538fd7d9067b00da49506909e94d1bf97f359e7f57abb287f7cb192b0f644baade0e5382930951a88a772af43ccd45d0fc0ddebae9497b8c1ae4555c4de289e696ea3fcd6c3c0f977b4bac0d9531afeaa28be8da9b93a4a411c63dbfd9cfc79f0eb8abd17d900689da6e2594268b621a9b94763ecd7d2a6269a5b63b7e73328debd95bd93becdbeb82168fa6be4e4bf077037c7a2bb11ef9345890332e18bbf958a5c536b18a17ba4d53b072fa5bfa949c90137175d2f1a15772f737b590fe366f2d870c6ba4c2428bd66ea2d401b32f79b0454a600062556e5b9b115c8659c54b03e148922c670f0070f49715623d6feb9c03b3acc9ebed7ef5df5a33ef37593f97aed5def7ab11dbba7525bd5c486a67ef982b1d88edc40673c7e443e305d464209e368997f3ffa98c94e06b963aad9f2cdb530ca8ac25b419f758079e110edb12e23e",
  "5.11": "79ead65811820e6e3f9557d4:f4d03c087efa9a36652ab74b64a7ba71:6b6d9f0d8b5d2ccb981bd220321419d1296c795f70d89b1ad99cdd1a5c909487f55f2cc366ba550b30b9d6199cb21bbad4a74dc66603eed7d820e6e3056092e3fd44d47db39ed2f50844dc391d8861b3abf58f9577b89430c2d8368194fd4a8ab430ad57e93f19cc9e5da0b03b7b78b3b4c8abe63be11bad4243a14729590a856793f7e31fd0fff84e5f5e74542170039e07902abe8e1a7270dd988da673552a83fcfeba75938f20c7fc0fa3773cda25e20d52a5f87defa294dd81cae98aefec1487977b49d5db6c75119d9811de3ef97e583f73ef9738a858872a192a5dc9845f67602dd437ca050f3517673684a0aca69e77711516215ba71d1f6064f0baa3c3b90ff3dbcfcd70ec963b0fc88c8d7d513582bafb2082389e8fc495ce8a96e96c6f97b20813ac4f0da20cbdf8207dc7a750d67f601c51f36995a0270a51e99a1bb1477413596a6f0745f603e779100bb3b1f962386bd4860cfdd84f45ca5f1f48081fb3fdbd3b04a0420c3271568e8fd60a06127ce2f1c02ad23051a7dcb0b27d4a01fb10ed70f632ee46adabbc143b",
  "5.12": "ede36013f5d2cb9de7bd8850:3d48180a79a6e19899b359d40bb8a676:b915a3dff379c3da9145198deb373ac4412f1e7427c45d06795b2e4c02f4446fe0e95d8feddc0f07348cb5786e6b0ed4c096d2a5dcbed4395015cfd9602603974d5b1530a77b8a86b8f7f4bfb7ac3ae267cb807a7113a1f215662161e633a13a2c2cc9c9839b224be616fccb36f9e3eb9ebe6b929cb9fc0487b675985244d6f06e4f35bb551a34b353379ceefd519ed7fe06310deb5ca442b8898541e35783af3d5b36c7a1538c687d7b57ff0f72ec81a28a5992e2582d51edc09be3f059e0b2de9fb712eb28cd93c8282bd89e2dbbeb24ae21fde523ff5bc719aed5f84af096c52d2ec4db62b6d65e80e915cde744adbb6656945de22f4c1d0044740d00242ff5108c2a2ca97b91bb598d1aa58e2f5162261ba1cd867038dfaad0e44d6850040b8c36a062b5e7956a9ec880087226cedf18be816a61cf287a639526ded122829987416e052fac4473f1e85292fc473bb135c55424fa8e09c54ac548be6cb6186c4ca895b47d68aaf9a673c14f9d7d8bdd0521e44eeaa25b96e44339840d0d58267133c33e2aa212348bf6e770386b2c00592a25ce897f31ca02230ea40cfcac09c9c3032854e8a829a0dfc2ead1292a7b7e2574525842c82e4a55e7442fdd957155b9245954833fa4adce2b0531c53c02dcead5e2b260b0e609a436e90522011d3a34e2bff6ba9e01599df24faef65f0f2bc223ef8b77155b93567625fd839ea0344c622caeaa1ace15e1a5235143b7a5a372e215c1065be44904d0decf680cf54efe71a14739da9cda763b0467899604f66e97862a0063de25ccb2082ecb3797ad17c73e1face8324bdaebdebc5357f4c8d273c535",
  "5.13": "739505d9f345ea749a7dee66:9967935b873dfa250a72b561523772ea:23c5935f9c1d6b3046b5c78b0c154a989ea9276b30a0d590180aeb349b3552c0820910e6d02e7d0ab9c09c4de994a5845eb9c175072ef2e51cd08e0678e10529586ed46d52b4c2d160fbc13f9c6ca082017b0638ee01bfb4b2de97998c993ae254ea8a6ce269066d533543d22500ed6a9fe4fb93266af9a2ccb23c4df270b92c5f9851397de711915acf00df9ccb0cea48502a49076431af9d0d6a7f5143b64165d2381fe2594c910d298bd8ac130c62e5946ab3d87e3bc0916b1b9f4b2041055d36922da7e6ef971a57e64dc782d9e6e0a330e39768fb3bd7adf558ed6d7c441aad3cbb0afe349d47d6f5cd8ad24a525d6a61d0bb07f488106e5b25778dd3571c444c29e31012fcea38ee2049dee6d83fb13f0677ab393d333ea824ed7b3621cbc12e2103222d87481535525e385dea2008ebf0d4420b1660589c64603acbd270382bd9f808980befc7c396c2109515f6dc3b07fdde6639d9e6b9f20b9b543ebbc36c2f0f2c1ced66aea88310c3a0f23caf47125ffcb2295c872bbab5a1f377fe74036579a8afd0b270b4f2fcfd4091515890616cda6062cd9d37ad01171e9f4f9a21a87ea6da5aae9bae4a5fa1d046addb9ea088dddebbe70e23283463bdc9e3513bf9ff926a41fc8d2d8816e5e3a8ea0446789e351f351931b83c677c5dd5a3d609581a3670dc",
  "5.14": "7086c75f8ff353aec91c22fe:b8de6ae8eee745ef0653033af6407912:392b20a5b89b02af75d061218b34f1c8a99df0fe74fcdfee0cbba7843b503346a6eac3cd6026bd2e001d9c2d8abbd8cac1799907e429e2f0ed85247f7f19d931acd493b29b10c4db69f1b3e81e02130b41437f7cb8b3f618d48e836228328bdcfedf177471c0e99b93fc1d17cfc730865223536cbbaae97c0fd4002bf364fa7aae06c115cc72f932e8eee3021d01a13058366e7d23f6223dab51a397c6361f71bfedca1e42c30492a3214f4d7d466e5920ded1bd71ad015c50dc396387a97725c07ba6aa9de5bca02a44771b8f6dbbdd65c5c392da68696376ca2f7c23d9f0a50e680a84a81effc4116cc6de901028fd2f758061597a6d0e976a34def702e7bcbfc4d4e03bcda9e9a44e259f5aebd0292d14c6c869a620c69f0b40b85070b911bd9f4a2c85f2a73162ef926b5a0b87e2e635ca6984b9f794cfcb12b3ee97293259b62f8bfe044d16064d5103ad09d3d52656b5d137168d50302e519da39f53cce76cebfc1b426549779c9a334775e446bbfd9c9b4bfe41116cf57eb4123356b644b1d73a44870d8ea6ffeec6f0798afbd04405599f02fd181d15923ca06bd6afb138d6f0ba2bccb9e5453680479a73df8ae8ad2206f44e19f529003fd27154bf9a925cf3141897d48fda184cdcec77a8d182e5329456f142fb8723ae920b3f502f27e8859578552840fe9b004fb445044134e05ba7e6d3022973173f04e3eebbedbfd1205a049d0324b7f10a0601ae7d1188f3aa949eed14702e37682edd3b7edca2e5e8603db70ce61242012597f3fefbece23f786c0d424b107e80af427bc2ee710f7997dae59c126f5dc6b27465158a8d025240247a4014e187bc3318b88058f172efc2e4f4a031b97e2ec6cbe6e9b0b3337ebb64b34945780c6a289785f03ea32502c75e34cf6c7ed8ff0727b208fb13a59c750dc2bf7df5f99a6513887c0b1c696b879ca9644b27615c79addb3fe8ae7a30bcf428c4aae64fa6fc49f62f711c1e1f80b6bd1eeefa36680388d4391529ca87b053f4e07dc371810d49ab757455426adc377a2411ea6b6d5be7f17f53007602d6f37ad36ab59116a6dd84e2b518e9f78994408411a98dcab155cfbf8a2696bb54dd3c778a7a1ec4ae937f5f6d76e57fa67b7a61392794d148f59e17f7e023ad908fd65b5a216d1c967d25968a5d73a03acfb84ae9fa095d72c6e4b7c22f1978faa6feede4c85a2f6ffed4db46db6206a5bbcc15634c454221047e1fb1d4c72c0027288332442c425d07cdff017fb7cd0a4b96db6f56a322bc0d8345d861ded9821e040c57432380abaca8f8203e2d9fd8b678e80056d7f6318a0e0b76b615d601317a15cdcac375786582b0a09d0d7f93",
  "5.15": "6d1d6b81561f6ccb5eaafe7a:b99e2ce5b8276e73820aa7ea0417f9fa:55c31384676d841cfd870f63a5ff472f4b4579972414673a6cc0545c48785e29ce46cb8e65a8ebf283a4463846211c6821f87a63f6436ef60f39a65a7e7b58767798779a410fd19aab619bbf1ab76b4d7245414fadc10f045e74775f734dc67e0cfbdbb9e307f527b3f008a5c1a5f2f99adcdd7dc5ea2e240d68d71071f1c050abf25ecda133005bdd264bcce176a6f9b9f5769f2f9809d9e4bbc0fc95c077e1e71242de2ee5cfd3096389740bb333c0db0cbcca5456d765143ecfb5f25c1e38dcd679ae1e8b88c27aaf3219aac373542cf05bd2d38292e0055062aba0ee5299c80932424b51c62934e770781b593f0e77015c062a3c7e9169e835e6cde954263b57ebf6c300c4354ee2c7bdcdca28e52634dbd9953486228df2dd7b55e685a14e84df52a048cf0eecf4dada4edc7402dc1a128f8684093b6cdd92144e66a3b804d315afe8b40b1becda664dd6e2c521feaf9ea756d886443cdea43d30ac10b1deba2107940a392dcc19155bee5677e58548ce62cea2cd32c4e7f2e9ae12f8ee6140c235b607d00a9f9c68260b930278d29d557d0c7c1dad571bf68933aaadd272b16f969b0bee1ecac3a83e3887c360c7af4afa67a656182f8aee90ba20fe4c91831d5059325531ba747f323818e731ce2c31788154389176a125ee287cb274ab89b8d3e5db7028f42ed0ecfc10d6f098288b806083377955da355aa8399dd4094e557103f2323a7fe64415d5b8b396fcfee4dd14f515d8a5aa942b6eefd573a9a0e55fa79e1449681ef7a5d0caecaee4d69938123c13898e8563d1dad428a7d383f0a2c1f524f9c70d28979e53fd82532b346e113cb73b38dcfc9eb2f507508ca65b3b53546346048303221f8c09cc07da67278c470337a3ab15c11ae7045ced85f12e7bdcac1fdefa0da2ebb99fb36b5ddf7dc00f0bccec743b9c48cac0fa08ef9dd3afc5464ada397c378941492116df76d26b8ba3b1d12e146fbcd120173530249845ce",
  "5.16": "99a5788bd267c9c21081d167:a2e9bdb3e6ba483a5e435d6290cefc1b:86a59232bc3c88e6accc60a30eaabd3cdc0ea3685c3360b4e1118dadcfe43122d92eb800510bc6324c06caec0b47b3eba74f2814a71e10c16eae2e99677dc64137463c0171dbbf12b96cf9e25fe959cbc3e465d415627ddd17bc250e4de609313632a9f7e122e357a3b96d1f88a37f466836ddf6aa22a38b1584efa7a29b38c0a4a77fce20abda47b796f897aa0c1335d8f9f54e583464501c28f63b923d53d57e2ed6d3c9fb40fa40412098db6b7475c31b71e02c0832a7ebd960edccff5019039b1378f614d267fa19cdf7bb5b35ee92f43d3dceeb7d18122d881977d72df47cf4dcd2546df2d70ea49b8f88b70dbdcee00fae66461ebd1e1e5d21c6579eddfd2506ba2e57f841cc572749860da2055f19f6f171cbc436e08f19bf9fdee35729d83ec56f3dc991afed4fcac9a830b68e41559b12c7b46c023c0b6b814dcb88f20582c5c01975124aca7198c0486e56db7409a015942cd0489a1d41d460df99c5a21531d0a97a80a119742f53ed024141de7360784768f4be24e02a64c0f85a127a570301b8e8ced719dbdc23bfaff2ad6262009e4eca670a0817474f2c1bdbbadf96da0a46db4ce6e78c2f972909afbd9faa16d2d6390b6e9abd5732e3590091e566586862fa195a5baa0d49345eb9f844d043867efa4c7ca8671b24b8886cb3e5665c7f641e181f643d19ff2c4d5fd70d48f2bd7d3dc458b628df9cc966626f862641a31abc087d454c0d144e273afc9eda00de59134296acb4968077713014997d69139d260b02c043980d23045fa48a55a21af125f20bcc4545b05d487650e2c9aaac98004eb3f1c3",
  "5.17": "9d6caff630604cb6123c9f1a:16efb1015c5268c2e91d6eb997772c7c:447c2e2ffdd238980c560a96997fd3b51d1ee7f468dc472d695df131610ee05b9bc0998a10b74f7654124b0f7a414678d343f9ed326c7b6574b4dfc4c548cf6d905cd25f7b5697c4b8dd47e83e3050b2d75de01c5716a768ed23a9edddc682d6d82c926c548253f18484475f1e43da30985dfef86b8a018740ade510563f892785e6f19386991fa341a4a9aa2b7a12db7e4e34718260b6b6a70ca6e0b4cd5ec35844fe784d5675dab4fd2e7ef61b74d839d94b8fe22fe7ce37ef4f11e98e1f3445f7d1b9851c79a758bd3126856090ebbc272c80bdc4bc776f6e97ccced8bcbede12b98e9f053b7cdd0125d36408c4228a72ff5222e936ca3fbd50559ceef6c5fe988be82eb356c99176016703cf58c91f860b465ce1db65eb0d914755a81ec9404fd5825d0e8b5c589a9fbf7cd02fdb07c2318f8f8a6ed036aa50b33cd8e74149a04c6de49430f2eedcc2e108b690befb2dfd51d403af34a63b6c7792db1fd2231976698528c0130265739f",
  "5.18": "26fa905365dfc102796b1309:2f7b12ea23292e0b8cdbc2c0ac589634:63f1c9699dd457cf5390ac91feff91ac72913672cce28e44c6043a854cbec2510302b2eb4f31be547d932915b81f5d704a3e02c3703e1fefd378035e5934a027b1c9b0bdcdb5bbc2d366f0530915065a3018ec8c7524c3735c994fe99240398de2b6f02ae856e1a456d349ad800146fc33d8f5ab178b027990f47542072b1c98b9bcdbddba7134f60a2722c4c1c832c7358e425e4b5548f5c3fd656649455548e58529bdd7e20516b80c16bf2902cc06d52ad221c85fdd11bb6d8cd9104086a00a97d0883be498a9cb3da4e947861f2899a9d9d3b31b506590fc0f7d11a21ec2db5a5ee72192bb02d97dacddaccb444c837fc36d9f8af762a260b4e2b3bc11cdc19c76bbb5ad2a59714513aa6f53e7cb363734993c88641143a4e6d8f6436e8afcecdc17e695c589d11451697d93b3fa81160043e2240a9177ead524efc2963057e1a7ef6294c95e3e4f403ef3d6f1ada1cb7f68892a0909fad5904abbc6b5d9ddabb61db7121940ef758dd3ae9fd71051f8daab3dd6b64aa93a3333fa399daf1b39f5211a9ec0c90fce023d119f3b9d750c75c57344f7eb05210eb5976e1bc33a9fd6e92d8c1d85ebb6677849871684c140e80e88c4bb3a92b477991b1754b1ab27d5480a7eaf19c3ada149e829cf93f2238044d61f39f9cb66c3e8b49de6f2285d37b374bb9e5db70fe934497c3c5624c7baa6d50b1511850af609556f22cc898f516cc130b7fd7756708d768d4f3c4aed421839d31cffbf38dab7dec2cbf95810e959bc127d3b16d22669243125d0f6bb67c6e53815ec09acd33a82749e1a0251b792da65612375f483f5e68b511c041f10998af29a029fcbd5",
  "5.19": "12fe9c684afed0021dcff74c:837e51cf58ccf94e21cb31bcb3a4e85d:f706708dd46fc331079e78bc33e565ba987578290ff8e6819392d6e491e1b3d38dabb3c091e9011eedf5f59c03c6259ada21698c13a227a2424706c9dc791a0257a8a09571a6144acb55c3ec76b98ece045554195333eecc826049c6b13187c9eca9398f6146d9dd8873ac1457deb0303d6cb145514153b16ea8a1c94294b487f11b10fb225e3fbdb9bfbe3b62104faaad95e33994b83f9a2bd85f23606839924d3b8df25b3019e89ae6a3c6f0378b08679d3407e9239527197e71ea13be9c60609c67d1a1331efce2d3b146741ec53205d8867a97fe41fd0ea4ea445f7474b02178f8496f2379be47d6bf10795278c10cc4d7204b0493a877307c62d5be161743fb1f3dc2ad85d8f218544ff04263569f6eb9908933d3d9c9133c7ebbb6dfd197c773180aa46f0db23e2834b20cc4be508603a5b9d777aa8bd2a9fb69fc5e337f9d98884b73ba492cc6b713eb4165eed831cd49591bb34a7e55ec932ca7822467524f2efea93e59f12b0fe2829f1c001899f35db6ad1b37683800a6a96d00fbd1c673dbff82f2d6e77e6d3c97a53614e823c0464eb9bdc3ae525407d95e1f89e4f3b9ef87ee9255adee342fe466f27807d7e56758ae6a7fd3dfa858ed08176e2329d0f63b4abc26b4eae1758a927ce519381d64fff9392b07f847b936f7849e5ec28a63ce8b5a1fcabcab5b3c7a1d253483dc491de6ccca7cbddccd9937b0c946c6bd8f2a85e0b18ee45c3558b651e9d5b4bfed29dc917e2683805ecb41940dd683e9535b038c8f",
  "5.20": "71fe0b0a354e93deeee9a0ad:4c45c0507136b354969521c4ef92922c:03ed896c39adbb9c0d988c4661e42c54ac014538e3724f417fbb355bc9eb831ea084af026d9b80db7deda3a93820dccecb879f90b812e6fadeb03345f3b597e77deac1648ad665d9bbf5f3112e567a0a0771a23eb9c7e5c9e09defbce9823f228cb8dd55a2048ad7d05beeb057328175a8cbb64c6b195ee1ad9b34044705188505237ef3c8493e0e9de751fb09d1741aa2d238931c38ad8c29092890f890dc5cc4eb3cf72f749cfdfe9f951f9eaa20543c7ba6be48903fd50fc1ce93618f6cc4587ca4946ba8c440bbf00fa588b6d14f3c4d628ab55c0bbf682a969c80d061992f84ae6896b932a08104f23f628b02e2dce89783996b1a851347e17b6b69e86756fecb725d0e1151b4d9cb372b7904258218c13231553e10a4e69a9e776e887c5789131fea28d67dff008967e343a77e84045430b6682a1af01cee39438525fdc862efac85299268fc6316a7dd4b3b4241cde4d2b872b0dd34a50209149672689e3eda958a779f9d3640e52c2f6c32c3bc4c1c262c97b6b53db60e37beb3977fd5f421",
  "5.21": "5e9720539b63e7fb9c3f4568:f47a0deb01c5b351c0deb689733c8c8a:fa9e284bd4636ce266040a195d0ae5fe36382b37c60c47b3d223dccc7594d84e8dc4bbc1df5b4b770aadb9d828528b25e79e13e8133c73e0dd80f153daf304cc8858cf191b494a237abcd66f3f444f89f4ec8bae56a22e4a033beacc7ae1b0228c564868ff2ef57ea8b235bbebf65eb2a2f96d1fa1ac8f03228751bd276a715846708e98fd88675360c7d936e9af7c220ba846a93863b77a2e0b78c2af756ddf8c6576cdd80810a2efecad86954bf87a2804c0ad827d80c532c904b4aea5b6402f2924b149b9f35c3dfded55129006bf9de0c6f8dbe4be9f0ec1f3ccc68d9b881617c54af9d9690675e6546abde32b0978eeb841c5ba12ba2042b22d5f445623117d958d04720c96dfac70303044090bf8aff73b4d2df231867cd3a7f9d54503958937b00a8a58d5ba3b236340ad2c1729429dbeab00683b54e964d3d6f8d9ca58922450e6bf5103fbd8cc25d2d38ccc733e54d59d5282bbbb9ab3c0987445721a46ea5a1de995e520d57ed5020895171b541f94867be11e2410e681faff9bc72c2b39e8a3af04a7d18a98a20abbc21ad0f5ac0c46fd42fe56049e1866404e8192f860ac03518bd8ddc6e44ed237b24e599c8611b97cc2f6bad0ae227995eba668adb7e16b05d55d0236e55a48cac56ec5e3132b3d8b0a679285320765eebf07ae378a8b664068337a4a4901296008742f75e061d5ecb69a9c1e276c5f351cbe7fe925c28e3bc99918af3835abde358cce4113b012b46499a05b3820762b8c40d49a958378f57f18593ee9fc08a0a3fbcd1cbaaf790178fb12f18b768e5d370365354d7e2896fbbd389026c6b9f4a2a84abcd688a38df75e9a06b92aa5ae888c265ce104fdba43ff1bc3c4d42c71b382f83ef185eae07e7beebbefbd660d63ea2e6ee0fff61059a552c437f6c66055d57d727c92d2e76c260f9edc51b673e3ed1b4f795f814c4feaeca3f6a1c12f913213544985fa24eac5baa87cc00c023f9de1b40ff7954f6aebf8e1fb58403a2855dc199dd87b7d375a3d25ec22dfa8fe143c127bd501cc0a5ec72c9bc2723620a34a7628aa0e1db5f06baf0d59477e411b915d19cbf797dd54504fa8bfc262894ccee9d26bc52551cb18bf9f99cfe5b86562275dda39953316cdd55394e9e547db2da3a487e6d48ab6f66114b8c004f281d7bcbe633dc8a3f568ffa0e55c7acf6edb09d8b45f2252590fc97790c22addd3f58aec5232ff1a6b6626d05aa7a1baf95a97801297722b82be97a6cb946a1f239bb1b59571fa4716dc411c8a034d0909637ed95605eaa7f603b8b98a3319bd95daa20e521c671ec26b1272bef4ad070865377668908c58627bf8ce21ba5f2979adb2be4203dbc773e92cfe086f3aa0b96c5a57594b700764d0190327a28c92c2f99ab2a9e17edd868a11ae769124e339ec3e29fc35871bbfa8eca249817220a2d5b4fd36563b75b80756d7bcac72e2e5261b78c6a811895ae180cbff829ef5df5c53b91d2f3e4144724ef9354a6017af89b6444c21be1b",
  "5.22": "99d9ee246db1b340ef87fbbb:97bf1232c65b56cf7fb3de63ea0514f1:e971a7b793fa8733111975dd75f65f4002c01eb669264ef812b9b15bdd59a6b285d47e27989c8df7eb4954564583fb452ecf36cfb2ce7dd51cd1f3ec2cdf8f905dfc0df9ea80a43d6809da7482120bd0db19e30e6aa857212113344806bed192e18a84dcd51451b3020866a22d094a84d348521ed29a2d2955d8bd35e557e089058bdd8af2afc51ef64169381a85d5256a4689f7f4b8ee51e486f34d26442f9cbf489c00d59fb96f9995c809897cc35b6f6651c7afb286472a302607e921e428285ccf746b0d1b7b",
  "5.23": "021ab8303b525b47c5ec5b5f:dfd66cc8af8518ec88585d541bbf3f4f:4b024425346af8c1ce7388e07e4bc73cb2f7dfe8593868b07c5402018f5edbe2388744122d288a61765a830912f582a61d21c5de25ab0b363cf2914b3ef98f4c2e7701774a0f0d33766f8ad7add9507c4c41451df5c411f1d01045feafab922d9303c11d1a8f074d796a6d2ed35e55d3da102f734b7e6749082a25b74b6cce0ad0e9f3b62d8e561c21fa4a071589de9cab2e80c784217c16b1f1661da73ff77ca36033e7a748bf3dca5017b4b2e8d89f977598e70f340db21236bb3e766e2e3f8487964c52db2350d3c639a43e356945448b686ab92c3fa5646422f83509128bfd5b7a21af4d468406624a12dd8bae17ccb4e22a056f7e8300324849823e2752f3d127330d8f2197539e30ce1be704f7b3ce7289302f0440d6cdf82fa586759871ab8fad51a6682c6a295c0fd0dd0d3e052acafcf25ca9180f918825049440544379acf1db682be2d0805691f097ea76d56a3305f895145d407ec564977da5d2f76ed04bdd0e8fdc5293afc2d9fdf14c9c7cb17fb60ed4609a87cbcb6ae92438c1a04aee226f28c1d643a164dc79bf796ebd93ab9534b886ce1398072235144b1b950c3cc6b0bf3f16096b3060c8a74e6aecda1b67d6b461c5d53f22d61e19c7570f93aadd55f4672d14236eba8ef0bc59eb4d37e65fa5ec7186df0efd46de8fd6ef308f78a441e8212ff1952feff919b9bbbc19a76e1ffa799d16eeb44fcc7c44814a85411e43412af482077210e1dcee00d909b530c765039b7f73e60427c3440b5604a8444bdbbea2fbee5548a1d4daf790ebcda235c509d99718ea0a40fc7dd0fcea41893b12efd71aa580d46e0ce48635e8f7b5f7d0e3a4c275c1549e68b3eda74dcdc83f056ac9fbf52a3a09b7f020dba0bb550e29c9f1d425d3bf8ebf3b02bfab91595545e54d99399290ad857de42d00bd9261dbe6e8e77e0efa5ac9ea7e637431b18c4f26e3df873645f66671db653c8ea278c5f2e666a8e3d0e6b16f3eeca62ca37f60d0d3120a951222e374fc0cfaff27668190ac0926393dc9396d7265892a6668c34862a09791b0221319d92a571e54764a5109a82c9d4dc56f7d1774e9866772d7e691fbbc7e3609d695c3db8e4dc627bd848a22c6253950f264",
  "5.24": "36d91b9883cc040be132cd13:06c2695d22b40eb3f790ccd8dea29a3b:16e4ab011dd17be622c22c5d05fba75a0efee334a648f6d4bba5081c622a6dc1bd9552f5c76070aee55963071e5286d534bdaa19aa69da284cff3b07f01239af4f1ba74ff0c0ab5edc66ee7f7416be9b7b1fd959b6201bb0331f3d3dc3b2728c90b208e2b24ccddcf58df4a6135bc4520510d13e423bd7e3aaae7165842c612c5e61d68fbac4ab542f6cecc6deb042b9410019e0e3f4a8dabfc3bf4fd253906ae76e136172eacf143ce68807516c4c7a1c1af8df41d7d87cf8e3e4443333389e3376ba2c0dc564baeb9e0a4a3eb1b2f0c19ecbe806d4ce52693a1a5d528fecfd523998fac5b0cac7a2f650d32d3a2261d82435a3027b9d55b26beac68f5921dd6d2053c4823d736c7930be4c0468491e3dc9de3f9ac84fd9b352a3d9f427bc110943bff7d46b1e06d1c63bc3071f587727cf980b0961c03f21639b33603ffe19295f3b97b7ca585c28d891b9dec9d2640c815c22b5066d2bbcefe76555ed18bc77a92f3f9af272678726f1e003f284ee93ca167f068c06146da2c255288f9f275f7e7522c0cb035af8798ed9473b94f8e7db496b0baacce5c5ee38d4400672c069f15a21c578a32b6739983c797fb99a10d64c92413e4cf35141e7202be9f4e090036ee13cbe1216a9f7f0e94c8b806888938d727c2e46e9d6bc99c46d73b0b7cf5c9eddfc957d6c37d8facef9d167266e38f9e2715fbee6d6e56382a194242d27e3111d2559440008cdb247dd4ea7d58cf1dc8ba7e4a118e1c48e4eca45e48c05c6a9aacde5102673530358ac0a24375812e3e7cf9d72fe3773c2de74baf207f607eb9f9179bb2200789e6274a0a654c3fb037c34cc14c12b119c72d327dc753bc222e7444d6fed98d86b44d165cb49154e41e02cf0e0b38a8c8a71342d5f4f084b3d007f7ee29a79f05183bb421a4117f6e977bbf57ec6250d31be00abbdd438a1c3b5407233f582c037e654b0db4a654b6f84c5f98ece9384d9eaddd4dffb6e4ecef13fb91f618cc66b7ff2",
  "5.25": "62faf2ee0ffe60e9b12f6eaa:176766edc7b5b5b4b98a38300ac664fb:509b2fa26d5bdd46b9d47360d1ad5041c231858dcf792c5fba0680638d99dbe72e5803b6856087c5742b8972da262902d10a62a45e0fccacc3288f4a7bbc4fca947580a9408773d6e9b94e90ddf40d8bd9ac09ce8cf1acb99f409ac980cf29c433101029490ab5f5f6f4b19cea7b5ab06c44ef918181830e638601e2a300667f7c26f19c33b8adc2eb7e9cb416693ce681f83dcf0a3feb70ed72285b955c3f894acbe979f298673d21be921c669db510dd046265c951ae2e64e52ee07b34233c240904455756f4b29b1bbc5e9613496e9e6dc2642f3e0605179898ddfdfd43dc5248878fd4e65bcfc57702e0114d91de7108f94988e5ee71c59f1af38ba4f6ef0e3edce5b99734d5dfe6830f38a8cd2ce927dec711a3e8098495f2316bfaf9a720dc1efd00789e94a8f447aee299c338106499a2b3b8870e10aca1f6e0c7b6fba524ca6b074095eec1204d53230178cb8b90e4ea6921276fd867bdb645f8ba809c5d1db6763c7a25a61e2211598a5d0addd6ccf8e5b3cabfb26c1e2438ccdd4bb6893ab4e1fcb85b9a2c1ebf3bc77e6c9fc185a64b497e1824401fa889d267c11b82c9e6eb290fd4b11977617e0c53eac25f42a87d85070a333677e0b650991a9f16b22335fc6f0ce452708eb0f8e81966c9bcc934269f1863690fe00dd4405b0030a8256b18ffa11cfac347128ba1ab64832e0aa65669e2bf7193149d3c0149a2390ccad28124df7c8845864ebd27e5379cb7473fb683d18c754611cb3adb0d7286169ac230d9c7c061f33707711768e590ce96852472d40ee7bd9b9eb738b3eb383756d8565d544815ae4b1ae5bd55a96ad1d7a4a67c8f6391cc3efdc71d36c4e9049064c0f07e981d9e2659a0bfc8841d9538bc72624b3715c5a83785076d2fdebc3d4a92247ad482c2385e9abe9a1ce3cb5e547fb1d1512bf7581118a9c8ae6e4c8a339966c70ef76850c34a57fe07d89f5221144cedef401c634d763a6a6dd0ec306482d84814d4f49f38b6c29416920613a7595956cbb8340844faaf0e2fd695508d445a8979f32d69c0e30756e3b7801db859aa295690f89562e1b0c365dbe51ff8c17760057ba2c4219f575a7ee05f5c25e97b5e0f8a0f9926d86de07f55a9376db6ac4328bbed0a61ad71118c9f7683b0316c99d101b258ad9e77868d868fc33f9125600efc3ff0fe86826e88c0b7bf8d7dcf5e1cf5446c6c64c9d8f4cec9e516daadc393d7f68f3fe3c8ff19da64ba7223cf0003b944863f0e60b8b995061e8afb855602d79b75cd841bcaffd00a44cb06d18e3497e0695bc01082ed0e23631bda96fac3fc0dad36be5e185123dfc427b09bae5dfaccc65b5c15b635503c04cda67a809f38d201a2efc7bef0fed87fe4cf23592290070e8b36f5ec8eba8be2524ad8f384486d4283ca04b21b3ee1cdc306714e439a2f218406e7e308f2e52beffb6ef19b6860db4f8ba1b4881ee288",
  "5.26": "de99de23ee7d1001bd49473c:9e62cbff8352e718810ddda042ce7917:ae3cd2ac6668161811419a1063fa919b47bca9c37bdd3f92e70ff23083d558eb893ed3147b3646ff798e43d2ab00ddf9e4a54e9028fb9ab6eecec584a5c7b33986d968952e91b2e0220ce94e735df9c1a322bd4e76ed6895b9d343e9f0dd326c44c4576ef1d6264b022c1a51f4b2ce1b3d20c35ec840385685bea24a69a33538c11bd135c6399f43188838611f166a689825d576ed8189641b3c340e0fe9b7e90a711aa904061abd38954377f699f1e420610376f95c3917f952c96138330926bd1d29147b332b43e1d71c3c6d9115bc558957d0c3c5966788ceb65585333222561eb2930b8b748ef140a6de7bd51f0c698d8ce0d18ff430cefcfa85b44e74cd43cd5dcf7589603c12f2f20daf7066b4a2dc31ca87d5c8db6db96769724e6669e18a1e14dd8e629fbce6ca941794f7aac462ad6f6624899ffbf76880b955fa66320aa80f4f4d981f1a81334869dc2199bd1c6a2fd897e1d44da52943b8b53d4a8172268610d36ef59138cc6b6d556d0a5c16b1a24e46423a6dea1957c7b335cde56073d8c0fef1aabe3dcbf5cccf2e887fa33115dc070dc7f682f7aa9962dddc7aa8818a4700bce75b4301f05b482e6a4eec3d2b1fc93644ad94dbc851948bac6f428ceb3ba0d80b7efa0355c859693857d24b5bc69b95b6d47f50552590b144fc9bf0942f67b0085b155964d390f835fa92207bda63f7fb61155586d0248db4eed79d3e97c2ed2b933da0bfd7d67b5ffcda8002f0d17bd2303ac7b79df5cc56adeaf8e750e8311262883e3739e91e2b8047b97136089449560b6095cbacc4f69e524823eb0399f5f4cac21a97ae6e21b90bad208d23686fc79804064c184626dc7c0b7de2d7f06d83b067a439ea80304b86c6a5a87200f51e85d5b37138c088d2480a72e87309824162396ce2e17f506776dcbb261cc28a285a03a19a5261c3e70affa95a5586f60658343fc6cb294be1c4dcc3968d73f56d2633e6d52688e12b57f24f442da20f5c2e9910908065f4f436b72bbe60664a3c0012ba08c673e0dacbb009f3148a3a7dbc8592db763a413670613a8feee6124d6e71ce522a6d3c81757be6062318607e2f67000bd7b2fda7e9915568d821a5496fb525c509f82699f2393060f550405c95e14af12882e2faa0d173d819414cfd9516f004edeb4b21e4fca01fa960dfb5fb4b4071dd2b2f556fa709a94923c94be7e9d65ab63fc1f8",
  "5.27": "f9162290f8ca4d647f2c1aa5:a77b9736fe5dd7a7e8e7e0316768666a:9cfafdfecbcf8e8a763853ae37948f8e0a8b5d1a8d1cb24eb479edb00d94ce03273f1b3d938f27df2a25cb096490e44bb12d958d55a1d6cee38da0fe0007f00390f8c98b32b6fbdbaa25e6eceb597796ad13883fa091375a9dec5c065a3eb3fd60e404d73285d8614ef3f6a2b74408d090ba1d4603ddcb4acf72213f104e6d731688fb40332a324a65197e1d574210c2a6b91c67b3d4cd226ab87ffaea4abf743c953484f7a848f50221a1056ef459860dc01d0b5019e82f64d543682738fc741311215a34cfe73f645328f2b953977b33a7b4a61029fac4a8ede25024c461b39a6df3ea7156132254878595a28cc2fc778224132c682f278a2bb895987c24b1dcd0bad3b8d04fe24868103c99f228893388856583284429447875fc450860fccb0c29ffb11b04378c359cd3ebf60e198477f9cda68312ea098073b979e1ed9f78e2a72dbfc18744ad88e614e877c013dce9af9833c0b10cd947336d0319dab9c57d0cde65e640441cd6094d18604d9f171fc061deb5d982e787c9cf9f15c6a605d326a5026180657810738b37a4ce59be54538d245ef21c66886845c2d254244c57c269f20534015bf5c23f2d2048c7412730",
  "5.28": "cce52601564157b1beac0e11:59a62ca2c4bedb207d337d9f3b8a9574:41cb271092a9eed785879a6f754559489940ba4d2c7ec46fa88f13159e4b2fc8898744b65a64f1cd28bc405b9215329462714c86669f2cd236e203109c4ff8cf0c89685aa8404c2803c9376b4268496bb5ec8218d7d60a04008a3669d235801a6960e8a09c192afb583f49bc4b6cd093d0d8f68a486b837495047b0373d14fdf12ae745ac199965adf075afd619f40af054ccce437d51f36dbb6c874a5c4b1f79e4f3104efcd4b5c26fdd35eedc5b8f46c19dcf2b9a6f42364bf79facfc86e54b38ef515a93c4e1b41c3bcf8b000b603ed6975ae24b1053386d4bda55b697e094aa3eb0bdefba9f38d63a96503b41e52c10e0e861d235710caab152ad3aff83ea959fbf59c9dba30633b5ee18dc95901754ff0023df0e6cc94aa3840f9708a7ae9c94ad0621e1b9eebc0bb6af187102003236159451382cf29a932c1c61581c5f777d14ea27ae85d2e13e0e9b6cb7a5193759eda494427dcc27d591ee6286da5bc8c70d79aace9f609d981fa677ec64a8a222f814c31badb05ba4f4f9c53a0e009efc834cb01e7bfb1e5e7211d29e17e09d7d2f3730df9c51b6bea8188dca611c4ea6862bfea99c491a18a67d62269638a66d2a7d4c077fd56d29680c81ec0f6f61e8208980ef9aba4ec76b0bae0783ad2ef45a4eb0d2109c8e1130c8bd25b0d30d6f1354037b2b1730d13cc0071229531492005a244505b089423da3dca3d9f31d988d16cba16d5b9df269e3ff1a15d4598d26e22e1369dc8147a7a7801c857100fbc14f0a8d623d1596e22a46e5bee0d96b7923235026904565008b84e43d2495292ae35101ada7d92225fda07a4ec97baf84fc92e5c04e23eee997bab4b0468aa3ae9b9f4a67123ceca4ed01d8cf55a11918a85f389ec9c06df4ee4f36847091a7cf1575b4d85647789433b116f660ea921905f161f344a8ae03d0fa7fa5c92f41e6eee0a6255f132f87a615644a1f1e4fcfc30dc51a9c34d61abf489044663444956d2fb009e34afc4da863faac11ae51e7193b6af2b428778de27eab43c2b4aba86f642e99930b1",
  "5.29": "e736fc0cda14dd02217f224d:c61e3844f0210224551772cf431f1948:35740bd5f0238cf7453b3870ee11791a8ba08161a2961197f4ed58e5b5b5996ffa37057656d1b0ac1067b4884c93de7aadeaac132c1be02ab543b72a015a74642036d8790f7a4866f579c68af94aafc9a62cf7d9029f63f6e8bd02d75cb86081084377d916b59056c0ee37933cf49019f6d0842ce46f3cba724f27f063b130f0ae301801111b5b343dfc963c6ccfc3ff6adf409947d66231b8f3fdd75c399d4c68da87ea7155633d717d85cfe6dc37baf5abcda80893cbb7b03ca992422d0bce0bf139b0438f71d2e6a8dbd6b849f297730de5cc7d4ecb0d7376540273f51508f539d29af400458c4d5474026f73843ac42446ef5ea8682850658848b396985b0d46cc4759ea3caf95b92028aad69ccd8cbc1cc3ba4c73138dedaefc872ba427aa308ddfe9f2ed59cf0337e6518ce754f455a56c2f68f12f0443c300e24e546cc7ea6945875d91ea503a470e1eccd4ab533dbccd4b512647a381cb88671614f5e0fc6a9761d6c21892f5c53e6b2291a6baf392e527311e5dc794915bc445480521f7a9a1de62299fc2ebb04d510e139c0383d7beccdda5e092b7c0d50da718f989aeb9d6536092a5930787b1825925bff318217584b6c405f197e179bde711a88347489faf25f62712f43051cc9f62db91ac74dcde9a8f7879da78080a988597ac0b983f794990525f8aa16637c294e8192331cf4407a822ef4a26a309932f86c75e84b917517249aeeb04b2e5cfef9a32d24010b3c4b02f6d813e91a15a9ff6be1e8838f951f9ba1f8026f69c5105b93bc049e1f0dc63489159362e1d4e816e3dab4ecfabb028f521f3cb6f5e1e855e81985d38e232fe96ea5d9b9b56300400672d8079595c4817e1e1a897fd",
  "5.30": "e51c4af6c417639f8151a71b:fa1ae4fd13998d51863276c54d085340:f9be343221ad80ef0ce3dc68fc0d7586bc863eb697221945c04dc16580a9252a70e042158699c312a93cea7dfa93c97da8c794cf8f3a8d306866613c494c0b33d7292f3d65f0a5adf361c85bf4c863c145865bcec624c75f0e06bbd2daa61c38d98ea8380243c245a9bb123bd862dfabcfe67ed35a91658c401cc4d8cac44bb19e69a243b3237870ebce484a615ea33e5a8f6ea90adcbd3bacb0e12e4d616339a494716355e79f84df4315f66a43b0c9904111726c7801a4f9e8ff44d78d1244730e3b8070516fc6d454a47208488e5837f2b461a040d4fa45ad8dde25cb45390b134fcb7755841ff38541d041ae4ea828c811485af4a3275ca31467aa99dc2d82878463927e9c1bbbe304a66be7e63fc84d9500c0afc29a0bf22a5946029e2833a8a80be820b09f1901fdca2cacb8b9ec686a72749cc63444c1781257452d6d7e78ff8d706406806f969977152c86d57ca3ceb4e3bcceb64dcfca0492e3ebf8c0131bb6531ee31a52458819bb098ffb8e6af1367ae34825622cdc7ff1021d4f7c99906b1b015851a56002493123dc3f107058b8f532f6dc1759055a06f49c1880b93260acfae3fe0d70978aa82179bd9b6f0e29a31b9a6b49f70662052c2b8a29306e843c4471d9b076948769d932f8721529c6d43d8e75d4e39295e43d213eaf36024c494b1523048fdae85c3d772c00c68bee3a9f86ad4513a0ce2b9283de0f276f666243c6572e29efa1931401aabe83799957277d59cb07a3c7d645b6fe5943a2c72a220168edec50121438e69a13bf4a275c4059953a2d953d794f5b024e18fefa72a508",
  "5.31": "32adbcf0567c434288ef7b4e:494b875feaea7715b60967e5f548410e:2157dd2a5fe91cb52e0096a60e0352f474f017980b2fe6374e3354675f36dd1f8b98b6804e8b934fe226141f7d1e28d07d99d8b1d430a9c7e19e3bd1e7b8ad1372c2a3806b6ca826c0db0c01291e050aac3b4fb83c66245ee78d490608fc6495958cc2c79cdc5ca87e6ff4ebf7fe03f8a46266f9a2f8be93f683b66618898f355108e74ebfee26b92043da1f5b269c10d0627c7b18c13775c1f2d084125b432b00246654bb9643a0d3c056772a06aedda92dc46ede8f79602ae63609812e0ac6d24cf15c747b00a8f0fb39725d2b831c898580ad9c097e0275638ee14b38d0d2e67ec09bba63ef6b377f4c28b2a2ea4c1122eaafc1052763eb928a7a1685e4de3aafdceefb553e00005cffdb0770e7b1560a62378a300047ddc366e0e7b0a779beb560298d2cfc975bd1ecf7ed802c479327e766a623dc3417e92bd51fb9e3ee4249d52e556c6425ac3796a350b282495485e802d4b3569f0ac043ade7a6824d81001f8677936f5c3a26374fc691fa84e9b694b182205a3076b872b81475d77eed98aa4a644da23f8e09fb9a0be6c8ede221344a2367bd9ac5e2528017a8cb81abb249ecb593fa090db53333a42d33ebfe28fc16ef3b3242af2cba068cdda36951687107a34b1b23651361",
  "5.32": "6f751161a6381d0e59f10130:0a8dce73fbb3b7d5fa1bca37f52b9c5c:6cf823c18f9406e52c9325862fe030a04b23597a177e116652d72ea489bfdfad1443556a7f0abf07d07a0e615c532ff2a186d0197d249b673d0242ba0c0f4e0b5152a3f017aa48aa85ed62575d2df1ae7415ae03557d225656ec04816a1680b338402e5350ef9f167f02ae93f85e7e981eb47c06fb0da6a4da59beaf42792bba4fe164e72e8fefdda8d2a96702f1fa11358c0e8162389b79a380cf4d4b0717668d9edce27b0917bc616ec2c62831ed5a13918ea07bb0c6a57f358f19656af0ddaa29b1ad8e3ebc48663befde1b42b2a86050792c57d411f413bf66b120ec54791870088f6a8c33b7b0f2b002a6677260d2a2412659f49a7ab2ddeca14b445658097e333679e93d426be8b69b8c47a89924bda9894afef4c66a27adbcd680f492651650186bc2d1bbde58341660560f3d0c7b85b3b7cc9ac7724c544bf8ccac733ead96db19f66e6bde28dd3be87cbb9f3659947fd6517fe825396578ac814105b4edea4990e7b6418095bfaffe0ed4a612f675bb67e1d3562c95a8197302118407e3fe574a6275868800a892c9ebc025a21f5e1092afeebfb8cb214e4a46c17bcc85ec5a872cbdbbee2b2826681053fcf91d3193457adef84cfedb2570e68d3819a384f5e32e53b77034516c49d3ac71e5d0585e0d8e9cd93eff88a62c2c982a1c9c0d3cb50022479c8cd47d2853e43a5fe15752628b72a7baf2d438d4161b93dc1cf3db40f9103767272b468d835229e4940abce5dacdbc72e452723dd320824c29d6a85ddeac85feb24a20976281241cccfcaf24771a5eff0f8a016d47dec119a363074308205182b8d9809e22838fa9d6daa165117d7d4d",
  "5.33": "895cdf9251fc3d339cc61e76:2d57805b45f6d659aa9cf2d1bdeb750f:a24bc5d9fe81df4b0e02e9abc5fcf341e9d99b80718f48f9b81cf7b3e2a161499016dabaa3262ba89269c5b65e7fbb0d8354eb4ad3be7923f4acd46c9b51e4de8af768a80519e3c5dd879642abf96d155e29196ed436aa77216d4caf80f21a958b7e38f0a587305997140baaacfc9b46b86f82061bca61200d56a6bfc435ca98d8f03eb168f750d5f0082b6d053a7f659b9af92587d1257d7a4345e3010818541f26ed4365deb2eecef98926f18feaf98fc5a38ddcd7845a129a53b9546cdef00095de7f140388f4dd302fd56d6240bbb595643ea1cb813ad1665e9dd73bc9160f0fa2ea80d28aeab0e2526ccf796ff921a6aef89c5a626d9b6a2337ef86c892d10aeeb5d81703598ec8fe83c163c663ea46ae5c03c930a63c099e4531322da5beb6e4bf02fe361a24caf0e1737c5b77d5996fc8b3355289a62e3dc6335841c2fb0f8e2f9a6aa2bb6ba1dba3fe1655453c01c3bf4511b301c863a6e2b618c7fdc46c622b391d8cc1a65bd57e394ca307107409e3b563beb523761b445153fbe040976f4030c2d27bdf6bd55506dc0c52dc8b8956b2db8b3a",
  "5.34": "b78e70bdbf0c6f37d723b511:662a9825c9b780959af1ed961d043dac:1062cf1ca73b93cc9b760828be3935fbbb5bbebeb6f037ce29aac8b1fd127580e3ec5dfba2b8611f3eac9946096428d64847999419f3fc06bd483cdd68c787acc91513d821ef4a969c9d2b6204174d762f54403269011d59268f9121caac836953576ed2765658b47405e8f001459a23e7fabc196bf736e4194bbdc756d40c9bcd1db0e2ab22aebef31c2e65831ebfafe3ba09339cc945e51f1ad96fdb199f053729ae7392631516af3d11ed9db0264a1b67d70e3a19f0df639e12ad6aa020e805436e0ab985e99b18cb998a90e093e42e79f39b21da363056bb78d410a8f841a3cbd87141ef476ae2aa184815a5268c6cad92184f78ab08aa04b995cfddf41a3253d3b0405c74a9564e737c5f3e6bc80a96767fe4f44da4bd0b2929cea03395285c5bc0eab2a15bd21196b9b59bba3dcaac0b28c01da90c336c78c716ab58ce707cc3938832d941d8bdbd3fe152a56285a35a2687ccee1917504ebe892d2d046e758ae7cdc7b1b19282eb216cbe4b82d8cb44d70caa0b7959beee867abf196da60bfdf5d38e9e383914cf59d4bb7bc5b38756401b7addde50664dab7f55fccb4ae7249f3b9325350b840c0862217ea843e937d9ac34bfecf4daba9384a0874823ddf7e0690e900594455eea406c667d915662b8d189f68d22f87e8594c02dcd8d7a9c726f78dcc084b36cf4f3abb300f829a2b1a1faa624d976cc8b072e9fccc9df5dc3a71793052664bbb49ab2acf3bb1b3d4d799291341efbf5f4d768287cb31e0965181d19fc4e2d5c471f236bcee2d0a687a4b72873cbe6e7959c939abfb0a2d042eb10a91e0d980e3aaf9af098ad0ba7e1f0726d0e5444549f6fc4a72ade5c42e0f59171bb3bc44ff6c0b5e53eeef6c8485dda27c33aec23d8661e0f498c1145de651ea3e1bb343baa357f",
  "5.35": "5196803ba6853fd5da7269f9:87abb1b0ef6ca3a3bcb6f3d3fd2a1b54:0cf301f498a314283723f74fcf0b523d8d224e2842a7c1f7391e09a0c804c2e1ba8769ca8797d0da4db5dd6da547a739bd5f315d56760938bf099435ec7c06a16b25d67f188c526f7716516869be9487198c16eb7ea4e2f85fa61eb368980e495dba394b296309029ceaeeb440a5b989bfdbce8b4503885818a2f357a39371b8daa5ade1273c8003ea76e7f6bd29617863263dda7e53914dfd9a4aa5a749ccdb153173ed1bb0d5424c9b04d8e29be46e6857e4c435978d86c24d485e063bc4a61bdc42a1b5d20b5d8315876d4471414856563d911e758bcf583ffadcd7db2b195c64ade092858a33f3bf58297d44a454c5c69cd89bd2c80bd9ab99b90a7c2a8aaa2014df214a8b59cb8fb35d1b2d06ee354304c9a1b6ce9b147602bedeef6788668738dd227bc55f30fc3b3fefe33aa953930bb51f26f73cb288ac184a86d4a02db6b60ef4e7229f1754a188e730680e4d3ab1e735b2500f429748a4fc444c35b8bb8db04f69b2666a8cbb213ba6a9dc10291e48a7b94ebbe4d041a69d792895101448beb4e166e44dcce45ca8bb4ddc07d9ff39b6768a9ad9735908e560cd71993ff59114aa5e064e1244e6b97fbbbc8a787045b93e7ee42e61674c62369abdec598a6d072e58c44803a141e0b16d5510a75f5609c5ff9f1776b5e0b32f71ea4e094a0cbb76678e78894a2fe7d91ed3150993c6de13bb3b159fe6a2e08857e35bb8ad3eb0555b386ce9e72ee0a2f60336873210912b2d6bbc087f360816599ee9b40ba334e61268d0e7713397e3c637567ef22fdf78c6dab88d197dac4002190ec35f541bae08067b376bf40da6de58e4469dddb6db8502b75168106e3cb195a5e4186f525b87facb18eb31664b091c59882a1dc2b515444c552fea8eab25b511458c1adf896bae5f9a8d042cfcd7f435a46cf1ab0acf1956fc05d0fa428a671167689bd46ef01ab35a2ea3f96bde356b144edab18c0d6d7e1904783a444d3f78ef6d19806aecba5f8eb737ec9541518c998db66960e6869d08f072c6557f9017d8ce506c75f6fa8597c3bd3201574abfc12f4b5d3b996de77b7dc72a9c6c64cfda919b7bbd83021104d28ad16c4edab6b452c5bff99ead338ebbf10c4c92e402a75bf166bf9451133e9a67adfcbba223634c729be0c1622731f3ce300b302aeea0a15d77a06bc02352988a45d53063e3fa5995b422158937a30379cd9c6d11f18bf0c7ccb2ae185bde005943e8fea306d98d1ffa2aeee907da5969a71aeb1d",
  "5.36": "a44fa3ef39215df1a320b7ff:bba262d722543ce34b311c40af485a2d:d0cafa80e1d9cfd992e9d828e35b974ae99fdfd583fda94d626e0c53d5fe99574b5230aca26becb126c5dfa577b98916bba5a0f512c1af12302c05886c87208f206a0bafc671a30dc0f8f8a184b3a9f55cc72e5c031c6e7f88758eec575c92d7ed5f971d79a579fba3188310dd90fd4d5a9195c7915cbf5fcb4fc46a90b5693ed95a69648d6526915089f34192ac662803d0e9183cbe41132b86ee5b14900e9308c09f18f33358155631a08851163e0e78da8169b79f874018b4079285e1e53995a97ff9d89dd62ad74bca7457449e38b7369364ca68b51f9975d2bb812dbd79de1bfee5525dcb014efb11b0b990e385cab76b4970da08b4cea4b13a4a1ed4469a3a622f5ee6177c1aff910f88194107fea886172b19ef931fe5245ce0920a8c8c9a0e3a04ecf22a92a24e8b6d41eb814e71486d487c65ab9eb7c33f0e548690f189acba4f48cfe8f2941d3d63968778bbd8471ba6ae6187f17b0d6c092ce1314130cb650e34378521918466de5359dfbd28f31bf8c2e32bde527f65ee120f2246cbacdbd1cd3cddd62acb53b6821b4fb03d1a71750628184baee5fbdd5fb0e730f6da5c521e09dcde6e2af339b919014b206b4e7c745d67c7702f7808a66df32b9f18e035078c9d32f0aca443db5ef300e0d7b9580b6b9f17329b8eeb95302fbf4c6a2e0460603a868dad523ca5812fded1846227553fd6fe2f94a6debfde93f8e41268cfd76d3c741ca4da426662eb9575ab46aaf7852a64495ae7c4007d046c070fca2878ad97d00ad602262cb61490262c711f348c25e5b4b71790eb3cd9e8e8d5c7b724beeb725af3f9f1394475405f462e083f50882daef8a3707a3e08b88a1cc306c0e1a371327e78a29cc58bfd62a0de1d13e6b82a953aa3817d6f44ec784edcb111d687ab2c84f77407f131efd423d87c4a2fd1fba5e8dbc414fdc082050ffeb89232c0591368d822cef0de651d8565f75c8feacd699c5ea831b61bbf07bfe2b4a36fa7ffccb827e3f4da88a7059d62e9aa8c061c1d95fd580a1e9a6fb8b3ce15fcc98cf8d66de29065b3a0e4345fdb375b8c95bdecf8fbfb0246b02d8582",
  "5.37": "2d3f5f7330532ec67af854ad:614c60c6b49c9b374d82b2ced7efec73:d05c4121c78c7045ed6e69a1b290afd90cef08875ffdf461109adc229954f8ba72ecfe1ec198b74ef7e957ca0df91fe5873a58f19e35f9d58c374ba8a7cc0133b6d91aecc14513c2b6adbe6f5ec668f4f20b35aac231b3611ceb9f94462ad26a69d24c27a2d662c3be3f02f7eb429e794c9998acc492b2589db18a393c2ef79edbc4a08cb3eec87a9f1f774748cfe270f76c98102f341bb5ba5d553de622b49a219dc2989a59ca060c9dd4d30e128305958296170495d3a504d8d690831e5a515f30ab1362e7bb4b350703e4980a05d79379f6d92ff7350dafb281cba405acb893e3146371d670a67abe60e45e6ad614289d5a3ec6cf4bce14b54850741737e7160176fa009523defc141417de0d53bbab51d2ecf046e3a87c0535734c5c2a82c4591a6c27741846fe261bb522f8651b9e9dd5bb321c1a67dd2539abe90d7d6c9057374eb0603714b15e678c650fdd05e44aac99d194a425e565f865d39c81d18adf922f5fefee758fede8fb34fcc4c1d31a428a9b10886f4f829cbb551c9f8ba8f3ab667f56cab6eae607ac98666fd3fb78ff6267478ec34d333b3cc436dea28b5127c590dd60a1d9f652e5e5fceab258def2af39aec67d1a5f8825503164f978bc4902a1f877e7e88a898dc904698c86b53a6ae771ca6bf5f6c6a2c7524a0ce4b590989449daaba59344b6747520f1576c117e58369da6d8c6b5a225e9028dd915aeb034214dcf1a66fbba5c260f926112856379d664fb4ce8b945650777d66915547773b109fed5158665c24384e49fcc8588a813e212b371020f2468481a888e574c8841b19026e2dff7cfe5b2db37e5ca915bd6be7f74135fa0e1aefac83eaaa04caafe7a75608075d25f7f9a59b15030295fabc8fa8e89532f47e9f274532c171bdadff31620e399d096f3ddd0bc74a4d86c688dd251d2f938c8ee70112130285139c7d745974b0f70901044db4371f7bbef60d09d1c8125a4351dd0599323470e6beff29a7464da69c1927a22223b17aa37b2443f3d5c0347b12ef32a480945e201c43e35dbd5d00b3ce34e661e93a1e47e91e1798fad4cb6126f6d69298d7a92d80d94b149d95f255743f92fc8c760d46f8e82bb0cd1ff6057af87c09831f035fb93e99a8f0608ccea6cdeb16e21fb948d1a0099a38c952a9b6d445ba1489c83eaa8a68af659cf35fb79c280c9ce79b3a8d79656530366348b2c199068e0c77ce4fb5e8d8a5e90fd0fc8589ef0a61c5497710ac1cf4d0a695b789b7560703afed7eeb0ff8efca9ddfd6493fe1dd668046a98b9b297fb29ba5eae37358502177b769bfc45c0a712ad302b8246e79830d333b6718e79fc21a86fdc3547182ebcab4a1e7525af4c7fcec0986bfb46c41b3ae5bbd4318697f39d050b495adcbc2808250db3abfff611b27bf85e12c43c99fd6f9733756969dfdd423993922051b05eec3cda5a591fa2bfb7fcc2b4fe8c96cfd921bd6b05f14b34eddcff03d57cabc1e77ec7ea104ea0de18858f07b357cf0b42d4ea791da18abcb807071a4ab945885cbb38a2dd5891bf50e1c1bbbb75fc7daa96703b2a3cca6dc1bcf06b1ae74fae307d8f2faf1b221b4a2caf64711a5c3c6d4fa2706972ad86417aba8ac6d50bf1dc033e967dd1d2c54d30849db3e4acb039c85fd75dc234ac103dcaa464b8038efbb2b3b19337ad4a68b2d983db4df4701262a4161b18262a95d730a19a5f4916ae37bb75cc8fd08d2ab32cac3018f8ad274f36f9b4b2207c320ebf5afa75f785bf8fc7689a29281df139b2450de4fba5912ad8dbddd9cb6f670a119246de6ca56c89336927e530f115908b61beb3685bb4bb62e621aafb1b3a1e92",
  "5.38": "48554689c8b7d7ad267ac175:743b2ff60168e7a98ee1ba33bc5debab:7ca7f265f1aeae1f39c75b96f4d1cdca84a49eb4b3a751663f0dfc7a27a1d9fc04e4190484941ad00c4bb2a26e97dd1b3973c6ba87c2fce102f36a52fe3e0526a06a9810ca9bea769434787846b01b88b60418eb93325be88aa945fd7a6d3a6a633b67990fc46dec95adec945ee08b40138100f755f7179bc229a3d5f7ed8336e5554dbfc30f3b2200bc527401afa38bfbfe28d8d8ca19d29b42542a6f30143b3f3d4bdfed2a578b410761f15d82e8296d68345dbe6ffbe67cf73bef7778aa900c05e6b1133f260541dbff2d81cb72071d4bfee2b283ed0299ba22e7d58f9e2135b25613e743ce1efb372f50c7997ef01c4c96e18c96f42aaa094f2f358f890616410ada360ffdd621780dd0afee541db9b9f35bc8b4f141b0d653007aee5921aa85eb9dcd8be15edd577bed10951b85c45aab948e65a9a03b88fed2a34597812531e314febe449c9d7999d17b525e7ababa15d0c2cc131ad601107d8d439cc25de1f385e5e9c367392fc49ea5bb37e6dc665cbeec4c052ad50ab0893698851336cc73e31289e158f8becefdd5aeefc92fdcb6b8e924371ced633cd052f534490d219fd19fa90c5058c491babbe611be995f315addf30a749c23766ef1de7cf276eb09c4845dc5eca0902257039fcbd3b2a21e4d160fbdee459864f3fe03769983b47da13f5af0da8d34b06ab31e76e2b950bbf31f2e9226c020826db4e351",
  "5.39": "ab33fab7590c198b603df1bb:f0eaccdfb807a422c75d4d055c1e7110:f3a9f8bb9922a4510d1e51278f06bed8e54e5e33dab71cb37d3d6e247588d4cf1b5edb02a267c22c0fb530ad7f9c9259b13e2d4b98fe47a8ae1b774014ef711a2c82fa83a7a031ae58ad71114bc47d4db94d8fe971aa2bd5b97bad128e7a6ce81c98bbe8716ccd24f0e039bab6af20e613583a1ddb71ad3f5d445e99ef266e0d080b961c51588e117c5e25fe28ecdedb4bca0583fe5d672aa571b13f2ec8fb4b6314046c15b2904f331a9e43ae5f05048daccd09ad6d477ad388115094156b34d3fae062f3d0899e7327b1dfee6a15f0e5f2de8f42cc76ccc3fa177754663f10e345bfc9affcbc66d27bd4ee37f23703ee37c8922f336e0f943817682dcfcd76600d58bd02962c1583de8d964f9e4566701420a7310f8fb3154738bbf9ec45c91141c6f76983f3c0cd1655ce9c9534b4cd08974bc85640110757469935a81e1a6df76920bb61389b4c914ef2205ed2a887339cea925222937b846266e36d74a7a6d1d777da88c50026ebd467ba92618b6111e7dea790782376966c031860358c65fd479b72c1fadec1e4689a660d31ae5e96270d2c0ccacb66508813fed319bbe463175e1eac19a5c2aa5fe591e96cd41aee0dcdcd8b5c1a71b4c171d24a66e440ac8cb847d4d94ac4cf81ff0aefe674e4fe2d9f907c3da4e9c532ebf5a2a8c200c90fe0cf2ea8f1647d0c4ba2367c87b4590df69ca2b330fd8176d2a6f2a9e60340662dfa00173a8193c71b49b7c4eb2b5689c1279016d6d70a22f340f0bc9d2c4bda69120838b326722868cd3d840ca5faee99d655cfb9c7acb437002332ba0f938751cabc026dc1dda6023b69c585b6f644842e804f25be21901c38752d7cfb436cb1eaea593ea11c404c394f6e157fb5b71927991a61b3d5c3ee1bd8f646986f27c1c1c3686c9e4f480ef0ce9dde37d88546cc1fad1d7a09705cde22dca6b64c66cbd205f28e744b02e200eeca805ca1a8898ade5c7d770494519f6467a1e49d75cb1c2e01ec6bea646f1b4cfb246e125615dac55ab69243cefe5a14bd8af5cbe84f93ca0cdc3b1551b8375a96af1fc6cda695ea555f7827c541ba17579eb51489ee9c142cd5d6d8f0465fc68dcc027a651071a39bfc75da527d9858bbcbc870ad44dff3da8b202a9116411df465c7a15869c5f53e85082ae80bdcb0f3998d72a79f33f5207fbc2a5bae2551d60f7f1b385e7b489415555afe5d20d64cfd73c0951985809e770353c7f5864fc3574910a40644eb37e441dfb0ea5c86e2a58fdc82a9fa46b3d2947582923455d2b3f0d08aa22ef830e40c257147ee5928447f690d4f8cb9ff01a6f62c2b2b1b79f08108fb84521d5679132885126a64253b8c7838f2415ca78bb4f2b8154c330c010f9102ef7c9213a9d2c871d4ec67d1c2eee7d01d415ff3d5982c12d1006306434c63a44490f1a5a8f7bce15e4c2879bcdf32f4b2ffe997f03bb799a6b9a9f9c842e47217adc1b1d35a4a292e569f722d7f0842520b8c161650396b472d478d88c9095a41ab40c6ebb059464f8c055c63038348cc77e8973644f24b32393ef277b1948a43046a113104d2b17407d0b7601e205ac1199a87e4c117d31941df3d0e69483518010a43baa4baac06f9c77d6ae4efc3d703ff569616aae4f31c5af28cb71d4edaef6928b04c2fff3743350be9e849b7a068bfc298309f71e8ef4227be3083cdc60c4f75d5b0016d77d691dd",
  "5.40": "e338c868b6c69765f2047ee8:4f412e2fee2f16e1a9dff897996899b4:b1c6eb21f78a1eb4dcb3a13c2ee9a4d10e0b710c81c9308ee907e39199c0c27eff41046c3a7c9598aeb3a75fd85a0444f49e75dd00adfca7ce626bd314a3c74e669da33c42ed0e6e7a5f9d976aab16b248a787324e1e099c0b67ae934e7611d0f10ee19f05763fd524af221be91e841203ce02e1c28d6f159239c3b8bcd02e0573298a707ef9d027e9a0add20583ce182ec61b3684deecd74d6f8508135248dbffca6413fd989dd3b472ebffe1d970620a5bc4211bee0815cf7e45c14a3735fd853c18702e6fcd6ea19b04f29b160f396f0fd72c3567d1d4a9a2a3ab98cec3a9d556283ec087864c1e7fbd1f352050b18503513c32ad70bd8b05aeff438c01baf56777383f8a7b3c5421d622b720601ccef6cf3f099cf1484a5e15bbb7881d27558f4999bb229fcd3fc948a8e5b0ee821dded2ac7120baa82a59c367580ddb5dcc23657c81aa056d67b2c849f205da62a6a25ebee71942f87c224d5df1e8a97b8954ff06183c04f444ab83fc6337702bb1e58f5cad44a2893129aa42739c8b918302e27e62362cc52285d4371c62bd37da663ad61e8f06cff29bffd5ac13a8d14258c9565adb9bde72e7dd120c4e111da0d76e298e95f75fce0952c97b4a6423ecef83dddea89f22e9711a709d228f89038a8f73e79cbf4721cb4115ca74bb0b74b5bdb067cc9d3789f8f05ea51ff05c865e089828713607982c8dbc28fd6c82886bde6748245049a0a5308d7b720fe4a615274fcfa8b426ac752018836c05131b278a5bf5eb2a0f1c32a9ddd75e1a4f9b29ca69ae114ecac6f1172c9ed1cc8ba1773f296c5560cf85b563e553d2f3b7a847088d370833c8eb"
};

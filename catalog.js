// Task metadata is public; mentor solutions remain encrypted.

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
    "desc": "Scope (Global, Function, Block), Scope Chain, Hoisting var vs let/const, Closures (замикання), приватний стан, робота з 2D-матрицями, циклами й масивами."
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
    "desc": "Що таке виняток, типи стандартних помилок, try/catch/finally, оператор throw, кастомні помилки та defensive programming."
  },
  {
    "idx": 5,
    "id": "05-dom-mini-projects",
    "title": "Частина 5: DOM Міні-проекти (Інтерактивні компоненти та HTML/CSS)",
    "shortTitle": "5. DOM Міні-проекти",
    "desc": "Створення та маніпуляція DOM-елементами, робота з подіями, перемикання класів, таби, модалки, списки задач, форми та анімації."
  },
  {
    "idx": 6,
    "id": "06-integrated-objects-practice",
    "title": "Частина 6: Прикладні функції та робота з об’єктами",
    "shortTitle": "6. Функції, масиви й об’єкти",
    "desc": "Практика функцій із циклами, рядками, масивами та об’єктами: обробка записів, пошук, групування, підрахунки та формування коротких звітів."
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
    "name": "clampToRange",
    "title": "Обмеження числа в діапазоні (Clamp Helper)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію clampToRange(val, min, max), яка обмежує число val між мінімальним та максимальним значенням. Якщо val < min — повертає min, якщо val > max — повертає max, інакше val.",
    "reqs": [
      "Використайте Math.min та Math.max або умови if.",
      "Поверніть обмежене число."
    ],
    "starterParams": "val, min, max",
    "starterBody": "// Обмежте число діапазоном",
    "tests": [
      {
        "expr": "clampToRange(15, 0, 10)",
        "expected": 10
      },
      {
        "expr": "clampToRange(-5, 0, 10)",
        "expected": 0
      },
      {
        "expr": "clampToRange(7, 0, 10)",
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
  },
  {
    "id": "6.1",
    "moduleIdx": 6,
    "name": "getCompletedQuestTitles",
    "title": "Космічні квести: список виконаних місій",
    "level": "Базовий рівень",
    "goal": "Напишіть getCompletedQuestTitles(quests), яка повертає назви лише завершених квестів. Пропускайте записи без рядкової назви або з порожньою назвою.",
    "reqs": [
      "Переберіть масив циклом.",
      "Перевірте поле completed та рядок title.",
      "Приберіть зайві пробіли в назвах."
    ],
    "starterParams": "quests",
    "starterBody": "// Поверніть масив назв завершених квестів",
    "tests": [
      {
        "expr": "getCompletedQuestTitles([{ title: 'Місячна база', completed: true }, { title: 'Марс', completed: false }, { title: '  Орбіта  ', completed: true }])",
        "expected": [
          "Місячна база",
          "Орбіта"
        ]
      },
      {
        "expr": "getCompletedQuestTitles([{ title: ' ', completed: true }, { title: 'Сигнал', completed: 1 }])",
        "expected": []
      },
      {
        "expr": "getCompletedQuestTitles([])",
        "expected": []
      },
      {
        "expr": "getCompletedQuestTitles([{ title: 'Фінал', completed: true }, null, { title: 'Текст без статусу' }, { title: 'Текстовий статус', completed: 'true' }])",
        "expected": [
          "Фінал"
        ]
      },
      {
        "expr": "getCompletedQuestTitles('not an array')",
        "expected": []
      }
    ]
  },
  {
    "id": "6.2",
    "moduleIdx": 6,
    "name": "calculateInventoryValue",
    "title": "Інвентар геймера: загальна вартість",
    "level": "Базовий рівень",
    "goal": "Напишіть calculateInventoryValue(items), яка підсумовує price × quantity для коректних предметів інвентарю.",
    "reqs": [
      "Переберіть список предметів.",
      "Враховуйте лише числові невід’ємні price та quantity.",
      "Для некоректного списку поверніть 0."
    ],
    "starterParams": "items",
    "starterBody": "// Обчисліть загальну вартість інвентарю",
    "tests": [
      {
        "expr": "calculateInventoryValue([{ price: 20, quantity: 3 }, { price: 5, quantity: 2 }])",
        "expected": 70
      },
      {
        "expr": "calculateInventoryValue([{ price: 10, quantity: -1 }, { price: '5', quantity: 2 }, { price: 4, quantity: 1 }])",
        "expected": 4
      },
      {
        "expr": "calculateInventoryValue(null)",
        "expected": 0
      },
      {
        "expr": "calculateInventoryValue([{ price: 0, quantity: 8 }, { price: 3.5, quantity: 2 }])",
        "expected": 7
      },
      {
        "expr": "calculateInventoryValue([{ price: Infinity, quantity: 2 }, { price: 8, quantity: NaN }, null])",
        "expected": 0
      },
      {
        "expr": "calculateInventoryValue([])",
        "expected": 0
      }
    ]
  },
  {
    "id": "6.3",
    "moduleIdx": 6,
    "name": "createPlayerCard",
    "title": "Картка гравця: зібрати дані з об’єкта",
    "level": "Базовий рівень",
    "goal": "Напишіть createPlayerCard(player), яка повертає об’єкт { name, level, badgeCount, hasRareBadge }. Якщо даних немає, використайте ім’я 'Гість', рівень 1 і порожній список значків.",
    "reqs": [
      "Безпечно прочитайте властивості об’єкта.",
      "Порахуйте значки у масиві badges.",
      "hasRareBadge має бути true, якщо є значок зі значенням rare: true."
    ],
    "starterParams": "player",
    "starterBody": "// Поверніть коротку картку гравця",
    "tests": [
      {
        "expr": "createPlayerCard({ name: '  Луна ', level: 7, badges: [{ name: 'Зірка' }, { name: 'Комета', rare: true }] })",
        "expected": {
          "name": "Луна",
          "level": 7,
          "badgeCount": 2,
          "hasRareBadge": true
        }
      },
      {
        "expr": "createPlayerCard({ name: '', level: 0, badges: [] })",
        "expected": {
          "name": "Гість",
          "level": 1,
          "badgeCount": 0,
          "hasRareBadge": false
        }
      },
      {
        "expr": "createPlayerCard(null)",
        "expected": {
          "name": "Гість",
          "level": 1,
          "badgeCount": 0,
          "hasRareBadge": false
        }
      },
      {
        "expr": "createPlayerCard({ name: 'Іра', level: 2, badges: [{ rare: false }, null] })",
        "expected": {
          "name": "Іра",
          "level": 2,
          "badgeCount": 2,
          "hasRareBadge": false
        }
      },
      {
        "expr": "createPlayerCard({ name: 42, level: NaN, badges: 'one' })",
        "expected": {
          "name": "Гість",
          "level": 1,
          "badgeCount": 0,
          "hasRareBadge": false
        }
      },
      {
        "expr": "createPlayerCard(undefined)",
        "expected": {
          "name": "Гість",
          "level": 1,
          "badgeCount": 0,
          "hasRareBadge": false
        }
      }
    ]
  },
  {
    "id": "6.4",
    "moduleIdx": 6,
    "name": "groupTracksByMood",
    "title": "Музичний плейлист: згрупувати треки за настроєм",
    "level": "Середній рівень",
    "goal": "Напишіть groupTracksByMood(tracks), яка повертає об’єкт, де ключ — mood, а значення — масив назв треків цього настрою.",
    "reqs": [
      "Створіть порожній об’єкт для груп.",
      "Переберіть масив і перевірте title та mood.",
      "Не додавайте елементи з порожніми рядками."
    ],
    "starterParams": "tracks",
    "starterBody": "// Згрупуйте назви треків за настроєм",
    "tests": [
      {
        "expr": "groupTracksByMood([{ mood: 'focus', title: 'Orbit' }, { mood: 'chill', title: 'Blue' }, { mood: 'focus', title: 'Signal' }])",
        "expected": {
          "focus": [
            "Orbit",
            "Signal"
          ],
          "chill": [
            "Blue"
          ]
        }
      },
      {
        "expr": "groupTracksByMood([{ mood: ' ', title: 'Nope' }])",
        "expected": {}
      },
      {
        "expr": "groupTracksByMood([])",
        "expected": {}
      },
      {
        "expr": "groupTracksByMood([{ mood: 'focus', title: 'One' }, null, { mood: 'focus', title: '  ' }])",
        "expected": {
          "focus": [
            "One"
          ]
        }
      },
      {
        "expr": "groupTracksByMood('not an array')",
        "expected": {}
      },
      {
        "expr": "groupTracksByMood([{ mood: 'relax', title: 'Rain' }, { mood: 'relax', title: 'Waves' }])",
        "expected": {
          "relax": [
            "Rain",
            "Waves"
          ]
        }
      }
    ]
  },
  {
    "id": "6.5",
    "moduleIdx": 6,
    "name": "findMostPopularTag",
    "title": "Клуб мемів: найпопулярніший тег",
    "level": "Середній рівень",
    "goal": "Напишіть findMostPopularTag(posts), яка повертає тег, що трапляється найчастіше в масиві posts. Якщо тегів немає — поверніть порожній рядок. За однакової кількості залиште той, який зустрівся першим.",
    "reqs": [
      "У кожного допису може бути масив tags.",
      "Порахуйте кількість тегів у звичайному об’єкті.",
      "Знайдіть найбільшу кількість проходом по ключах."
    ],
    "starterParams": "posts",
    "starterBody": "// Порахуйте теги та знайдіть найчастіший",
    "tests": [
      {
        "expr": "findMostPopularTag([{ tags: ['games', 'music'] }, { tags: ['games'] }, { tags: [' art '] }])",
        "expected": "games"
      },
      {
        "expr": "findMostPopularTag([{ tags: ['Art'] }, { tags: ['art'] }])",
        "expected": "art"
      },
      {
        "expr": "findMostPopularTag([{ tags: [] }, {}])",
        "expected": ""
      },
      {
        "expr": "findMostPopularTag([{ tags: ['first', 'second'] }])",
        "expected": "first"
      },
      {
        "expr": "findMostPopularTag([{ tags: ['fun'] }, null, { tags: ['fun', 'fun'] }])",
        "expected": "fun"
      },
      {
        "expr": "findMostPopularTag('not an array')",
        "expected": ""
      }
    ]
  },
  {
    "id": "6.6",
    "moduleIdx": 6,
    "name": "searchMessages",
    "title": "Чат команди: знайти повідомлення за словом",
    "level": "Середній рівень",
    "goal": "Напишіть searchMessages(messages, query), яка повертає id повідомлень, у яких текст містить query без урахування регістру.",
    "reqs": [
      "Працюйте з масивом об’єктів { id, text }.",
      "Якщо query порожній або не рядок — поверніть порожній масив.",
      "Для порівняння використайте toLowerCase() та includes()."
    ],
    "starterParams": "messages, query",
    "starterBody": "// Знайдіть id повідомлень, що містять запит",
    "tests": [
      {
        "expr": "searchMessages([{ id: 1, text: 'New level unlocked' }, { id: 2, text: 'Find the hidden key' }, { id: 3, text: 'LEVEL UP' }], 'level')",
        "expected": [
          1,
          3
        ]
      },
      {
        "expr": "searchMessages([{ id: 'x', text: 'hello' }], '  ')",
        "expected": []
      },
      {
        "expr": "searchMessages([], 'key')",
        "expected": []
      },
      {
        "expr": "searchMessages([{ id: 8, text: 'quest complete' }, { id: 9, text: 'quest started' }], 'quest')",
        "expected": [
          8,
          9
        ]
      },
      {
        "expr": "searchMessages([{ id: 1, text: 'a long story' }, { id: 2, text: 'hi' }], 'long story')",
        "expected": [
          1
        ]
      },
      {
        "expr": "searchMessages(null, 'hello')",
        "expected": []
      }
    ]
  },
  {
    "id": "6.7",
    "moduleIdx": 6,
    "name": "countReactions",
    "title": "Реакції спільноти: підсумувати емодзі",
    "level": "Середній рівень",
    "goal": "Напишіть countReactions(posts), яка повертає об’єкт із кількістю кожної реакції з масивів reactions у дописах.",
    "reqs": [
      "Обробіть вкладені масиви.",
      "Пропускайте порожні або не рядкові реакції.",
      "Ключами об’єкта мають бути назви реакцій."
    ],
    "starterParams": "posts",
    "starterBody": "// Порахуйте всі реакції",
    "tests": [
      {
        "expr": "countReactions([{ reactions: ['🔥', '💡'] }, { reactions: ['🔥', '🔥'] }])",
        "expected": {
          "🔥": 3,
          "💡": 1
        }
      },
      {
        "expr": "countReactions([{ reactions: ['ok', '', null] }, {}])",
        "expected": {
          "ok": 1
        }
      },
      {
        "expr": "countReactions(null)",
        "expected": {}
      },
      {
        "expr": "countReactions([{ reactions: ['🎯'] }, { reactions: ['🎯'] }, { reactions: ['🎉'] }])",
        "expected": {
          "🎯": 2,
          "🎉": 1
        }
      },
      {
        "expr": "countReactions([{ reactions: [] }, null, { reactions: '🔥' }])",
        "expected": {}
      },
      {
        "expr": "countReactions([])",
        "expected": {}
      }
    ]
  },
  {
    "id": "6.8",
    "moduleIdx": 6,
    "name": "createTeamReport",
    "title": "Кіберспортивна команда: короткий звіт",
    "level": "Середній рівень",
    "goal": "Напишіть createTeamReport(players), яка повертає { playerCount, averageScore, names }. Некоректні записи без рядкового імені або числового score пропускайте.",
    "reqs": [
      "Використайте цикл для підрахунку.",
      "Округліть середній бал до цілого через Math.round().",
      "Якщо гравців немає, поверніть нульові значення та порожній масив."
    ],
    "starterParams": "players",
    "starterBody": "// Зберіть статистику команди",
    "tests": [
      {
        "expr": "createTeamReport([{ name: 'Mira', score: 80 }, { name: 'Oleh', score: 91 }, { name: '', score: 100 }])",
        "expected": {
          "playerCount": 2,
          "averageScore": 86,
          "names": [
            "Mira",
            "Oleh"
          ]
        }
      },
      {
        "expr": "createTeamReport([{ name: 'No score' }])",
        "expected": {
          "playerCount": 0,
          "averageScore": 0,
          "names": []
        }
      },
      {
        "expr": "createTeamReport([])",
        "expected": {
          "playerCount": 0,
          "averageScore": 0,
          "names": []
        }
      },
      {
        "expr": "createTeamReport([{ name: 'A', score: 1 }, { name: 'B', score: 2 }])",
        "expected": {
          "playerCount": 2,
          "averageScore": 2,
          "names": [
            "A",
            "B"
          ]
        }
      },
      {
        "expr": "createTeamReport([{ name: 'C', score: Infinity }, { name: 'D', score: NaN }])",
        "expected": {
          "playerCount": 0,
          "averageScore": 0,
          "names": []
        }
      },
      {
        "expr": "createTeamReport('not an array')",
        "expected": {
          "playerCount": 0,
          "averageScore": 0,
          "names": []
        }
      }
    ]
  },
  {
    "id": "6.9",
    "moduleIdx": 6,
    "name": "getQuestProgress",
    "title": "Прогрес пригоди: виконано та залишилось",
    "level": "Середній рівень",
    "goal": "Напишіть getQuestProgress(quests), яка повертає { total, completed, remaining, percent }. Відсоток — ціле число, для порожнього списку дорівнює 0.",
    "reqs": [
      "Порахуйте завершені квести completed === true.",
      "remaining дорівнює total мінус completed.",
      "Порахуйте відсоток через Math.round()."
    ],
    "starterParams": "quests",
    "starterBody": "// Обчисліть прогрес проходження",
    "tests": [
      {
        "expr": "getQuestProgress([{ completed: true }, { completed: false }, { completed: true }, {}])",
        "expected": {
          "total": 4,
          "completed": 2,
          "remaining": 2,
          "percent": 50
        }
      },
      {
        "expr": "getQuestProgress([{ completed: true }, { completed: true }])",
        "expected": {
          "total": 2,
          "completed": 2,
          "remaining": 0,
          "percent": 100
        }
      },
      {
        "expr": "getQuestProgress(null)",
        "expected": {
          "total": 0,
          "completed": 0,
          "remaining": 0,
          "percent": 0
        }
      },
      {
        "expr": "getQuestProgress([{ completed: true }, { completed: false }, { completed: false }])",
        "expected": {
          "total": 3,
          "completed": 1,
          "remaining": 2,
          "percent": 33
        }
      },
      {
        "expr": "getQuestProgress([{ completed: 1 }, null, { completed: true }])",
        "expected": {
          "total": 3,
          "completed": 1,
          "remaining": 2,
          "percent": 33
        }
      },
      {
        "expr": "getQuestProgress([])",
        "expected": {
          "total": 0,
          "completed": 0,
          "remaining": 0,
          "percent": 0
        }
      }
    ]
  },
  {
    "id": "6.10",
    "moduleIdx": 6,
    "name": "buildStoreReceipt",
    "title": "Магазин пригод: сформувати чек",
    "level": "Середній рівень",
    "goal": "Напишіть buildStoreReceipt(items), яка повертає { lines, total }. Кожен рядок має вигляд 'Назва × кількість — ціна грн'. У суму включайте лише коректні товари.",
    "reqs": [
      "Переберіть масив об’єктів { name, price, quantity }.",
      "Назву очистьте від крайніх пробілів.",
      "Для валідного товару додайте рядок у lines і price × quantity до total."
    ],
    "starterParams": "items",
    "starterBody": "// Сформуйте текстові рядки чека та загальну суму",
    "tests": [
      {
        "expr": "buildStoreReceipt([{ name: '  Плазмовий м’яч ', price: 12, quantity: 2 }, { name: 'Карта', price: 5, quantity: 1 }])",
        "expected": {
          "lines": [
            "Плазмовий м’яч × 2 — 24 грн",
            "Карта × 1 — 5 грн"
          ],
          "total": 29
        }
      },
      {
        "expr": "buildStoreReceipt([{ name: 'Зламаний предмет', price: -2, quantity: 1 }])",
        "expected": {
          "lines": [],
          "total": 0
        }
      },
      {
        "expr": "buildStoreReceipt([])",
        "expected": {
          "lines": [],
          "total": 0
        }
      },
      {
        "expr": "buildStoreReceipt([{ name: 'Нульовий бонус', price: 0, quantity: 3 }, { name: '   ', price: 3, quantity: 1 }])",
        "expected": {
          "lines": [
            "Нульовий бонус × 3 — 0 грн"
          ],
          "total": 0
        }
      },
      {
        "expr": "buildStoreReceipt([{ name: 'Безкінечний предмет', price: Infinity, quantity: 1 }, null])",
        "expected": {
          "lines": [],
          "total": 0
        }
      },
      {
        "expr": "buildStoreReceipt('not an array')",
        "expected": {
          "lines": [],
          "total": 0
        }
      }
    ]
  }
];

export const ENCRYPTED_SOLUTIONS = {
  "1.1": "43c05ca077db1e4b2415fb0e:e2470eed3c108d63922ffdfb5d21011b:3ca7df8264941070ab66219bccd00228a50798ee301784c55bd0e72f9d903c3c4d9fa34370f7d14621e73a6ef1cf4686c02d0a266846bde3d5caa253bb966dba243379dbb3dd33f62917f3a4b678da2d348b10aad08054d903b4304c5f7d94fde48a80c77b350a08f569e229141f506f2bd5cc78f39375fd201d59eeccdd81ade3f754f919",
  "1.2": "14ba7743521535e8ec29bbe9:a1e212202e1b3aa3863ec2c8f9576c1d:abfcb48ff254d34feedf42874d252ee9043ae01f7416a7070b65deddacce2b4de243f4e5e3d84ab10353060a1131b193db10b660b3d7f8acd51d9a95f70ed8447c1addce6e8ca3dee61274ac6826c9f0bdc45b1175c74040a1b2fb3dbb6a2489f012b2ea5d2860d189f2606de9ae4684e3720faaa2f6580f55f76553c89eeaa1e59cc8c0f56b25922e4620091523cfc124b7f2731aee080f22d849aa2925ec695567766a17c1acbbdc6a4f",
  "1.3": "d3a17bcd5ed554d4a262f43e:537642d154ca472eb5451ddd4219e620:586f6d17d554e4b054e91276a3",
  "1.4": "89f28fbcb6c67faca36be6d1:10deff7c430d4480f1db18dd66419bee:f03742c4b8f31cf53402532eef",
  "1.5": "1e7595e3e2539a8b426fbed8:3ae5f73adedd510733b09bc51d740533:20bc9aaffc849acf84247c0d728763a669f42fd4c785e5b1744892a15f402d8bf8f3665ba49319825c9f9a28808405d474a4bb9e0c806eaedc167c8361fa1d5cfe66cb909ed03ac6f4529f4311be0103560eb09669579977636c064dc678c393f4f4113e58ae27c8af679632dfcd0c5386301c7d9cdb3c",
  "1.6": "1a37aa8dc873be82747332e8:036fb4e954b3c7770fa3993ac11dc60c:4dda73ed481802be7cfe97ba922044146aa88900d7953ae85800aa64832a3e5f3bcbe0921abf69646432af1503234dd8064c7337475a0294f8afdba93d74e7bf176597a973bbebbe83d276920568dcbc613b3ad6b46a020826ab973675caf4a74671f0db067762983ddd501ef491527efe8234d28323616c3db554c544ac30ec65b80edad14bffa1ca8a90ecaa6941b9a7356289ff4109aea9fcd7f959ae2abf6a77027addce94ff305bee7efde3c9821307c2f43ddf1f83c81cc2e4a27016b8c0ec0a2980d06e695c84fa4ba673e6f1a401cba23aefd6b2a551d93dd99b1cab1622ca05",
  "1.7": "d3432321ca2d869781f1ac0f:ac9da6294fbd94be89703437af989630:ac3a679a745b08c2b0e2f16efdd4ce804d383b9e03f1e6fe31eee58a7a9f794ad0e8459f43ece5495ae125acfb7fb34d8bd7dfc5241e216110e5e526f97fa79e4b8b7bb8a041e772bd45eddd77b8cd07b7f8aed6ddbf401eddd450e2731523b4468e207233ccb55b855b1e97b5aead84e0a66b1314060d1d117c60cc67b8",
  "1.8": "8efc768c32192981c0ce8420:29a75a9599059992ffbc9b5be625c35f:8a5e2528141f8ca889d1d044b8aea49115841ef4d8c662fcb6d601aa329fc0d77716a6c1ea306f8e4e88aad0dab5d47c7cec29e91c4ad5f04a88ae0aca66a31befd72196cd7c1d9a26aa3fc8c51b28795254dc5b98aa507fda8fcd87fb2f76ab981c",
  "1.9": "b88cc4c4c6065908ea8a0f80:e7bae73b4a0002361bdc1057cbdaac59:6fb228518e3086089bd9816b3c7d39e39717baac453a06c0f700b75cc632813bb52a8e97a36e56e4aa88437f9b2f52e14c8514481f89eda14213bdacd3d725d90801c7cf4cba581b98cfd981c89c5b784b5d9ae9a2eb75a6a9489e51ff61b68e05808da61ae928033a6064674f01c285788938bb770c6bb95855da127c997d96cee9323561356421604a12186731d47ff459ef15757de9a7d17a68f4ecf5158f39bcf5256a74459ec4c8ca7beff4b73c1275c620cbfb5e",
  "1.10": "ce46baf65d2f84b3cb1452d5:7c6f8820d9a76fa91b5dc5856540633a:b9a1852b802033a57fa108d4461c344c80a9bc2aeb246d7c6bbb2abd86cd403ed4496c30c1fd83c4745f94",
  "1.11": "1e72d8c24f427fac9f10a441:6371bb3e7e3c583655dcef6eea861fff:e78b9ea16eda729b61afe58714706ce88cb013116d1495c1bede50f9b69925bb49faeeb38a6669f17a4c8128f2ad4ff475368de28c47f78e8eff117be95a04eea8ffc41f7f72bb8766fef4f9077c614e2d6e5772b1e117dce74232310ae2095421eecdb3ae8544424a12d2255be0e4cedcf342ebfed844134a1f17e623b7b373da7a0192849b1363afd96f870b29fc68480857",
  "1.12": "d4091401770447423abb7171:107d0d155add1bab5ddf1532ebf7737e:c2bf4f937cac40cb683a35e2794d6bb02eb195e3408e269ba595b337fa374f86502e60feb6a94b01cdade68a63043ba2372e03a46ca833d2fb5d823b939c0cd845d566ceb0487edf340c055d7c133eb4f3dd4554cb1326337ad08604a5f5c6d5d0ab0f7515db63db02603724d6689e2a4e693c6bbb0bfa1a1f5a8fc5a2d31d3675fc3c7bea39bca2968ad546758cf8f10b6696f3724f07973d73a00386bf061bc96bcfade20aa39a95fa32fa976fb0b4c63d19896a2f52cc94212bfcce2bd40a154d546511cf5e4a4ee57cef86755b16d3dfae8e6a0c3bfd439f5d2f48b61eb2470a02b4ab6c0701cdfc634d0db4ac0903",
  "1.13": "fd6b963ca159ad654d87af94:1c6933578f2c9bd1af828e50e549bf68:f5ad393b0b66052521c1a2c72d51284cd746cd4d836662dfc919c6ebd12597b2c9dfe0bfa6fdf2fa2a8faed0802368002cc423674495e9e2fc357c1da3e2cf009c957c0dd3cacdb414063d4dba3b2142fb167600ed7caa8bb879bc0e0d14b7de07527a57d7cada56f29b26f59737635b36e978e54d9e60447b6e66f86b3f1b475945e95b51d3c1d3f2af8b9b420230c8167970529d63fe426b9747c973",
  "1.14": "d19bda406a924af01ce4d227:562e0f4cdd4940e8be57ba896812cefe:c0fd2d28b6db2d317f5f471f7df60b0f2dbe17808d02485dc5475d0ac4aebf23735f0a4ab59fdf1863a89e99030eef8296cab1037cc176d320a6d1b4ad4dbf57313de861de292c55da4509271fc07556cbd962ecc32f91a8ef472256dda698af68b730de639086523a048ff11b0803dc7ca867ef0d0f2a7ff177b04c866decc98d132c59a786078a8437bae81b009cdad45ce1c5755bdb128abe26d00ccdbf57d0088b7267b1d5a5",
  "1.15": "841f1fff160b646458574fd3:9b97f2c11f75a7fa72010472b78ac4b9:d4ebc2264b725e109abb77c35fe266fe838db93a0ea5e7b3c956da9c031bbdd427",
  "1.16": "37adaa14f9889a04c95977d0:8dfddde28d69dbc293a304e85d2cdd31:be05e3c0ad611444fe5f0caf2609617f64a5ef48f2d0a70bc54a486eb5c0f8c3136cab70d03cadfbc8ba5b1630ccef1fcf3769de468a0bad4ad8a260aa36babc",
  "1.17": "528e97ecc563f0899c142fba:51042d680f0f90c952cb3a460efba620:8f348fce104c12d384b3b3a1bac71c9400df9da0dc27924c92b9ebc900e04b2c542da10631915954a1fee20c1abebe3ab08716c9a79ec0f4a6b9f3af4944383fac56d1f9e64fe346651bcd073470bd3ed2e18c96f3295846a0d9cde2cd56c7325bd25a98b7b054aa39c8150e90565847cbe84ed75a378e9066a45c252f915e3113ea368e20960f5df21d230a4afc167c43850aa679000614597c40f326384917a58cd59f3250ee361efe27eba1968e60f9f52aaabede4ef6a4b710b17705e39bb1bb30ff2eaff9eaeeabaddf595f3e27e381dcc1841b8581d19a7d7b6fda187a6ec4c13b39a5697d61bcb39089d45a",
  "1.18": "2bfc9b881bee78d52c1227a3:b94cf06a08012e7bb20f72195824cfaa:276c8253c8d955d9222544f357aa523eff7eb2ccad6fcb6cb1b4473b9bc140535a695fbfe583024c369b81a8e8ed32c5aac454d7f8a8632a3da6ceb8e5d68d7aab4ab6d12275bf9af0112bc801db8ee2a24a9417c93fcaf60eca947391f7289465f9304bb87d48ad72a531eebd8701bad54309bec74cfb145acefe0060bf13414f23ee061935456f64b9b5ed81606f1a626a98c5502c4fd3e819bd0c431631b56762514499275c5a3141bcbbe1cd7b047744e4e949fd4866a8886df52ec9532145d9dbc317282eed04388f8290a36c75652e6e0c89f0a1491d4fdbe786f00eccb6e66f990cb2c89829366a6d426757e499565d19f7e590e8d758ec1e4123b1324c7108d75777d745b728bdcb5339dc8ea40585ffd2137ea08322444069f687922815030bf5b2252a6c3e14ac77c75cc8186695b47a28184dc8f55c095a7c6ad84165c13a5b95647ac3191fc1260d4ea0141be6d5cbed8b5a74ae5307beba978b7df88cf83561234c4226ab73f156dba24c7dba3e9b0404e27657661b108bcfc22e560367813157ce8183822f57cb",
  "1.19": "f9473d64285d0fd72cf72a27:3ec360a431eccfd186149ae0f410821b:2238421c418718de8ac595184340f8dbd604fb9ae097e1f721fe17fe3d90b14551",
  "1.20": "93c4397a12539106d79450c3:ad3f2680948448834afd358520f30f45:3619d747d809a5fb66443ca6fc9e37a320acd15450882cac4c40",
  "1.21": "7d73f68b12c85294e1932469:0f129658887b713760e2e93fcfa9c4f8:bce00b936a3beda3e8fdaa3600b8a89bc510e953182e5d00f30f5da51c1f5781a557dbc0ae30fb4351a598d6649ac41e94ebb7d0c3c3e6ae40817e1dd0d1c768b19dd32d89e118731705810a34eb9654c4a230d2393108848e7253c892f7a692373a6148e7e98c75083a6e253a2f767b71d7d746d756",
  "1.22": "c0244b65a5f5b976c2b311a2:696f1c22d01afde6cf5bcfebe2c3f129:35a78031798f6229ad38b911d3fc21cac70c278464e4633058fb62f43ddc404f1affa67c597531e3342c6c144942ae84340d0a169a2f82297c0c4efb8fa7208a7dacad8a83c27209f904ae23b4c0897a2495acdfb91ce4f8678cb3ab9c626ba154940c394c73fab549191003dafb8faf80f6c74deb90124f0b39fc653f1270b354be029f4ee8e68c10e8bdff55ab762da248be8256e90badb3f523d5eb085fe67c3275f48985622e0467dc956812e0d517229039c8ce72bdd6d38072a5209ff61f53355bd3dfc382ecd0",
  "1.23": "3ee1b44314e9ce8d8aaeecfc:9a9d90f7f24afa04e426487f5bee8b50:7cec47ba8124369348093efa1866b4e12d0f3f6ceac471fb21463d30c0970fb8329d691fb1e51bfa13790ef9dadb55ba08edc13833e80c6ac7e7aa6b891632d570bb3f0ecb49c0f3bc5866217083f070f746ee7252d9e6c4d1809b2be84ea03c68cb4831f2c4df5084bfb48739a16597ebfcc1d5096b1f4d1ac1e3a6ab83c0d7d02a1ee8af",
  "1.24": "27705fdf41765aa5e7f25428:4309c517cb299b3d8e8dff67497a1365:d43c729243f70039a488bd68708318150a9bdcc7fbbf833a477d6cc5dc42e4d8b6667f8366d0769a6786f66c5866739fd38f51908670ab53c746e28f1f790efaffed817be75ee48cc8de7e42362c55761a04284edfa11951c4a94f000adc5d1a17927032a1ae6396fe4cef566acaa83fbb86c9520ff94a39b3dce9c372c913daf1cdb040d5acb5a3e874c00d8a50091d669a5e",
  "1.25": "144f0b84b4edbbc2545852d7:9936727a46fb233bf44816ac6055cd3a:ed05e0ac9a6d9da8b5e6644e2fd1adbd134a2d88589b6d014337a3c16e96fc2c2e9effee9960f01f85262635ef52c659b69481f01ef4e4b1d39f81cc8d9ba020aa48e1a0c763de6ef1d23b7ab65a20e013239840841efb98f624ef80ed5bd2bf0633d993b7802791beca8497c43486e3b63ef5fb56eb35559d00d5c7601b46dc3c2c97cc7bdb826a4856ba98be4c49c2579de2dc9b602a78360487875e690a975d5ed803372059f2360a62b376d1a16d194737e63ab560388b4e8ed2549e12caf7a6cd316433742f3855ab32fbcac7f325e875994cc388aaff39",
  "1.26": "a95243826ed3f2b9dc92e847:f15f26d8292a3a5f1463389754c52478:3a5684907f5041a1a4ab1d77d5a38a92cc44cc01d2103d71c39ca1023b0322be211525ec1d2e4f13f820830de3061543c8ec0398bdc8e5726d9526d6f6d9323ac12357b670353ff9f06ae3dceabb26af75316b0c41d774858cd5b96e3a98cb431b867e2b908a304ccbafe512d1aedda48788a330058a793750d1844958377969f0dada8017fa53720f560e",
  "1.27": "67717ae8befa50e169be53b0:ef922a55efa5d6f258c88523618b9506:6e34be875e05549f69f0616472dee236835e6ef26e067196106959c8221d46ba2299713afe4d20ab0ecfc8db5f7b2ef0990f41a34770ed00b68caeebcba9124922cf2939b45cb5916994bd1f4d8fae088da7a66cf1d2095dc0617805aff453ec505434b7dce7b31bee37854b59cb262a131cd0af5ccdbf0c6a947e1f46bcada1c66a55d8ae4bf04e4cce8c4672488671cf69f6feb2746e84f50aed4a74a25a9d8adcb260f85d708eab04407a15c6d6a14d0e16c38fe70a91ea934b8f86ccaf8396853b83",
  "1.28": "c43658d6b5e5403d2fae3e9e:aecfe5eb08fb4fe771fb2b31bc301831:079fafd5d02fb4f543651fd17ae2b35975db49b32d6de040d34d639d097b3def73b84026ce9bc30205949877ba84234cab1e232e8fcda93a1f369bc46ae71fed17fa648df7b9676bc55ccb237be5925a2f9648c29fa14922c6429a6c005502bb4df833efb3616e6251fed6feeccdebd4afa81a02f067c913e977a9c94ab0332b00593f9debc6629e49222696b4cddb74c6d7198cfa0448112c5a53bc03fabb7244ad06cd29b6835ae7587cb2471fde6c30e2c618ae35ab7152f41edb974ecb7bc394964ec65a6e092a8cedb6eb749287aa2919780619668a16ea80977623f2f6ae18",
  "1.29": "9fbddb231512b5f53b11f3b5:6d5e1e9abd72f02b73d4e4c6fdfd7f6a:fa0f1640c947e3065e45d45eed13a93ede72b03e67434d160b7a1a0513e2a72bb68c21f34ad28ad6ed32ea91b95fff5a2a434211296aaadddb3af41fca36394a72226ffa5ecae3826a1732f37ceb82ae26d69325653833f40f7daa3942087d5cbaea1668688fe4da80457c89bb944fc51825936a5195296f4ec2b325da11a0b064df32a16cc8cc716617cfa84e84f8f5e5de284ae97e3526fce4e1421618a966cff5acea876dda7d7c12e6c554a7409a0379911642166e77df9e1ef66231bfd7b4d0",
  "1.30": "0c8a0af941c9fecd197e8baa:c90ee2cc2190f7bb5d43821a0c599ef7:56552dd80eb7cb55081a05b994f1e3117593f0537880c0b9f12285669a27a72452d8ef9791b961d0985198f7b71ed506cfb95734137b0ab383a6706f7d42dccef4e52f1d11bff6a53f48c18a3bb8706c5b756737bcb7f8e079ea03b8d08456a73669b2a946a7d00c59c3c9dc603be55c501fa112cc0ac02e695b81e376b06ff9094e4c415c35f19fa0a720441001c6b1d3e183674499b395cd89f96b1fd971b57e31dd3657d991d64c6902886411d39dee740011337a84177473760650fe9db06fd259359b0ccd7401b933edb73f8af9f38d24d6ea4fd984cacc8a7021e4092a26c36480a0a13031aef5ca6c95e2b970af4abfeb9ed748284fa8f76b5f2810bf8b14098ceabce5a08099d87b942879038386b4c34bccc582640fc7",
  "1.31": "bd6e41025479c41303bd6127:75b64e7b4c8140fb45692f7c75a35706:4c48e5837a94878a69772ec3e4bd2285c1c0027a0d3051e055f1d9940c1b3db893eae50a5d001c329cb2e17d123a600f840774b65ae921006dadca4061c2c2fffbeb09cb7c0d79f30eda75fd3efa52c5938944406a0cc6c894de04f2c221b4312a166f4d488b2a076451c22a5282f72a6ef6452c2853460786745a0e79bd99c7c7e1f0edf6dd9400d16bf82802569f2f53620bd541d2d4773d8dc138bbfffb0d5415c26bc7b11c82675f8661adc29522db0cfaa5f5154d831056a093993a8f53a144a4402408a062a7cf90a9de6be62a2d319b08bb0f50a90fc5acf219dde9ef1f920394d31f71844927ed6b8f34d7764a1b339c71c9",
  "1.32": "1f2d97d52d121ec2dac55dd2:af0651e1ca1c6818630e7f7428c3070a:10c685f708852095099499841bafe02becf93e72aaf6c5f24cca0e3867d20ae36b41176220d6a55c07c181fb5b8653c4d8c803e01ef8fe2f067f43fc25fb47ab0d14b57849142b2129bb8692a6e10977721e95dbb175e71f928b3d977024f2013ab09d96a7aa19b2f33b0b05872ec4cba0856b938728c53173b7c3cf5c4601d9ce411efca45b6a61fdfa336177636948d9344917a66e7921b0f863d3903f6afce808c452ba52db1536d9b4858b2958ddf2191c8fb866967fe417c5be1c9a121ab6",
  "1.33": "63c4ea9e803efc94b0a6dc16:966b10b5931d13eb66901bfb18bd8131:96580cb427e224e6974ce642cef1cd74ca777ff26386e76f9eb99d54aa3f9e8a05b7093178ae1fd7b9233b9208d096adc7144b76d27936f94fe71c893c8e1f3126c78f2a85bf5ad62c1c913124a8f033e67c149259b5c09d3c5bee1cb24d8bb76cc744d126716606cc0100db05fd24fe21108e3f41db33a4a910948c00963e4d484405ab4048bc805d9937295e5388e60b20d75eebfa33c4711611c993d492cddfda261d08a81f85212b1a5ec24c0074f930addbd8fdc2f22ebbe286e4abac09447fc8cd5f066d1048a626b31ab16894f6c671b226682df32dfaee410af6ec45e71b6f394fbab7c45c9ba0e040af4afb3d251ed2d0cba9988ee24e8b96be366fc432d20d8b2ccc540f2a19b8fa335c54b4721ccabdf0fa7767c856010c69f285c0194be3fc520b5165bf38db8b3ec791167ed16c98db5ef1",
  "1.34": "e0d02d55c9b76f8d585ba68d:8a0d8d0fb27033cdd81b4fe8aab3be6e:76c07a18ec965daab72a047f70c76a921ddc438627fe5a6af7a04e0d0c654301ad29ad6900e7e07f2127a16bdf1e6056a53c2ec703d425f0671205faba9bbef39606ae24cc8ab7498217138ccaeea0cb93aaf046097d0ce7877ef84b4cf2256c3b35174afb273875b7dc2ab6287ec7942f6af4f31b8a3cce69a134068b3ab068667e145a35a71ceacf55f2cbc81ef1b27c2f096ebd0384af98ca050ee380131f6d99b9850d6d0016eda695cec47fc807b8ee4a5de2ca3f725576fe80fb99fee82d58d0bf734bcc298d1014d9e941",
  "1.35": "e80a8a2e13de612baf4c4b79:00dff3feec55c4416a71e14ced0519b1:a8c0fc52a8d741e28a5e67dbcda6ad0ebf48b19b7d453cb56148a54254582c22e64a88ce945cae10137955f30e8136ba1e303bf8941bc49f8b5d807010112ddba89480012760784bfd36a0edc6b9f08687b59884a277502919210449a8800d1fba6a1b61f357c43935ece3f924d1ec68c9c00afe505d563219b9109b27057b378b7a4c3ed8913d443a29c41ed78844c983071380b32e632a87b631dbb74838f2671fc69613911c36555226598ecaf15587957b23b05a82e95f0ee71ea9b5c4255777f67bd876e63e263e15cf3a9761e7650575da94473cbf57e77d7f9548a5df72472bab95dbc41bf1c4bbc74a8a1a3f203b2b6046f9e7b907246d57dfcee97b6c2ff3e077b240d8fc76e349be0e19882d0217a603e7b6fdc277e23cecf400b8da0e0587e0256fd978d7afe952d14e56fceb9a6de85c126b3d69c7e80524d921fbea624c91",
  "1.36": "752ac52095b50afafa48f2bf:568e8fc425379ba952e031f87d65decf:2f7a4529e198042bf3908def0203a18ad7139d560a4604ea17761b54fa218b3f819011d1c363a3929173b9900fdd23c8768a4874f43941176a34ab5dbe4e4d7a87db288db66156c78d00f183798736c18290bc4e2e56d3008f6357d842bf461ef0d23538308be2d943a23b3da6f071346be8584a548496810bc94dc8092ac8776d9f31435d0a5a20abb857fd634a4e0d88e5dbbdc9351ecca301c8c50c15250dbd90351849d01792a4d76a3e6e97da88da40c00ad488551fe85569d5d19860c9f8f2caeb79cd1a681be318434bdf4c9df74297386d2b5c644a7dc8c2d8d29c601773cab31997eb84d7b30521c42b",
  "1.37": "21caee49ab74b7010d2a7c4e:e6a7c9c990fb4368c7f8c1fc12325022:4b8ffe156b009ac344f1dadf2bced3d389833dd02a26e03b5251effe263772d0e9eae211b84acc38f0",
  "1.38": "08c26ba90fdd9804e8515d48:4b6882925574994048d7fd404d5596b4:5999c8a7a6f894c0432dae7d0a5998beb0b75cb1f2c3067a754f4133f74433aa4a587c5c30640f3de601ad21800072f34d2e2ec1a861ff4bd28f59bff78f9bb72560c375608d606193ed24037e3ee7a348300e85ea5f2e86c471b630892078de49610e694a7281d721733fa44235353e97bef3041825056f9e540a8626fd924d08ea71ef6c3f2fa45d26ff72bfd7766826f0c8fa7c562410faeb5e076fcf78929894e8567d117555a23095a28d0ff9d74f2eaf5164486c78f24f6ec88d271826184c68bdb617814a762ef3c18e1c1c14ac0cd01a011955356f10fc22cbda8518b2a490a14940a138238dadded63d95f21a32",
  "1.39": "fc8fa21fa73b8d52d996dbbe:c1a17fca61f755dc331f96f166675819:50352d2776de5858446d691d4316f3f6ffef515f16c3fe4d50bb717ef15e98d8325d21ef4339861215782802a4071f8b2def7e5d5c06598a8469f37b56ed4402a7f744650dbbd7b73760dda9caa5be5897328877bf718a850676b99c5b367a3e92f75f8b935437fea62a6de1c46aa867f9bc9d6f7a57fed4c3dcc668847136ab4f61892dc911f6be1f6598b668c3ebf87c7c1eed8d779fe3e461c7dfbcc5cf63fdd46e4d1bbf0360ab8fe9d65dd5fe92b029e8b25028cf8641c9a3aa5b037935439ca3088ba8908cc1dbe8",
  "1.40": "e15c05cb00e3fd587b839d5b:7f1d53b66dc3c418b07450989bf3801a:dc2a53cd4dd30c6cd7a72529d1683fb354e66568049fe046ce453d21bbf31ae4903bf59bf0453820759d4443d012d6d8766ba6f8f5bc5c67872b297dafb6061506f79f5c2c45800e722463f14b47d31a4a4a8f32f15b729a7b7b2ca760f7848e050729fc0e59316c8d1c1f375bb87766082ea8a19c5895baef3f8fb743baf18767f46da9380fea15575f434b0f9049cf8b8d409fdf14580deeb38c09c56d33734ee3cd5308918432d77b7debfec3fe3ebc43179a7709d509f3273f347900a403cc11acaedd1cf54d039f3ea37e1eec2fe44f724ce6bd5a35bd1df37bb186c0eeaa9fcca49c4ddc4294ad3be645fbbc28f4cf8f21512326a9c7fdd476050dce307392339082a7c8eed89ef51fd298f10c86648c25f5fa04d8f80323ef67201ebbffd4424e9503f26b7dafdf3ccb4911f2967a3ec9b8d1c4a881afa6e2fc812ea72d5c6a277ea231d3764bc2450678e855eca65ab210ce54ca28d51e1e2c601c156045590ad594e628f68b61d59368107f01a8c665ae37aa8d9b3f",
  "2.1": "b67fa33a6e683e652ce86fc3:33c5a4e907ba862a37122b64125208ff:d04ddb047161c6f41d216160445a1a80948bd60ab80e58d2aafc746520d6d1d18b4be0c4333f1e84ccbb41a150182fc0fdb1c66d9a14c66c0e0d2662de111292e356613f286848265f",
  "2.2": "7c16717ffc98574da38ac302:aeeb8a23a325f980250e84b9d6097297:53a262041a37445dc89f2c0363cc3ed05740165be57cec92ebdb3c5bff08a134990b32c602b4f0501a50c0d7c05a363210370d74725511fa4e231187edab67c90f3af7dcc1c8c2a422b035050cf448509d5e47626f9eba39b22d4dde660ea82d669a1a4d1229144b2b29d6c6ec832d7a27e6370f8d41719905146c825b0f21c7cd076e61f4c73648498ad279ca71fe0d3c79f5687ab78d398e8508149efabea0e5f1627f11dc3939b498ea25071464d77b66456f25bfc13a3355de25903162606730b9347a1d008af12637e6c7a4b2bc26718a413ded655319f9a61f8995f5f194c498b2491a893977fcfbf8bee19235b22cf6fa35a4fddbbd8a84f6862450359773929ba5037221ed469f662247ffca2fa8c791606c87b36bef602bc81b61652bb8bf2aa9043aa8baa5fc82e756b21a1ca21e0ac22048c2af8844c1df0b781eb548ed855f649a217b103451620191c1e3e45e7b95cde7cbf695a5d48078a243eeffe4564dbbd77bdd07bdd506f972887d074cc0ae9a96a1efb634ba4015ff75de71a57157a7f39d0f401d",
  "2.3": "ca78433c3f951f3bd26b26d9:167cf4a87cf6cbc0d0c42cc5961d0e98:fdca9b51df61a5cda48f92e4749eed0d0f1a95a6895500529e93ee0aafe441629ef403c518f5d2e78c96d564b2f756d8",
  "2.4": "9f6ad5b7efbf19618e38d859:9e9ae43df713ac397670fbfb9544947a:5c0336a8b8a3ef86798b0f66abd3785eef2bfd494306731f2f7d8a7008caa278f63ce17fe0f02524fa226930bb8e3424a37b6e92a88d1a4c7b22caaf68775d49f8056356ac8fc66b4158bb5b728d7c4dc8edc1c7cebe874d63085eaa91f26e92255bf6169d619bb08af8a23421fb0de962854e3f485e2d9bc8d1611e56982ee52640b916910c65d886472e288ee747b41e4513434253c119144026f40727340fe75b854b61a1acda84c555aed555f449c9395239b0a41c24fed1fce1cc7f6fad4fb360a581330461576163b51497f66877c6125c1c3d0e1c8af5fc521a540f98228cd14ee7bbdf880bf17f15e4d76f6546742423c63a296727853d55c2036c22ab28823807196e48b15470cd450a4fb53ab89edcf85aa82394cc13069d1139f588af0327d868f938049992ee3045fe19c69be27312146c8b306e530cd61fa622db3cc5c244f33c2f7c72017bff04a2ff029a0c34a8c720fdbef895f331e298",
  "2.5": "fcc5856965c9ab0ace51983b:0aea2aa7a944f9e865bb84eff32b5107:5a75fd839d520a8aec22a08f569c436ca9c6d88b1544bf08a3a8bd304950789628e65eb8edbd0912c8881b3ac29910ed0a26ec00e394e1adeccb4e9301e82c2809a2f471f53bc5dce0991f4488aae5959db273",
  "2.6": "872b935b5b0ee431fa0fb24d:37f1f22a214b77e44ca5bfce98fc0877:2e1456fa8d0336e6f83f3ea7289bbf3a42ccf692fd02e9fd7f36503fa69a6947b8cc61be9516619402070df84a726e10c3b8e9fb5342624b25f81cf5d3d152694658a11a85a2f7e47918fdb294bb4cff28ec5296256226ccb81de663119f",
  "2.7": "bbdbd4d1104b44ee6933d91b:39b4330f21c5a184daf8d74188895cd4:b99daaf6967a7849a3f6048ad6d8822abbc2abe26bc8466ace95415659543381702470a5108ff09d90bfb780f391b524007f9a7c63c66b01c5977ddfc71e64e7631bbe17b406574e0a3fe5a1e9ea4ed376d55a32e45277b4f4c168958e0a8b5fba499a3962f897545a956fc346dc73cbf0370dacaf27685ad60b9d91ad62e5071232992dcc7129ad",
  "2.8": "f95fb46c209f55306714c39a:c9182796b343be7f2c880274dba67d29:b6070460ef7de0824dcc497b1d458506f8cfd312fc18ba9c55c8f75859bb5a49ac751ad5dfbb760715df80dc1964850a723b5d4e0375fe6ca005373b18a59635ffa6d8cf650f3caf646e611d6e6a44268d3f8de3625e7f33ab54fdf6002bece674e8fdfb2b7f7167c2314ad405895a1465eb8b19fd16062bdc9c2493bcfe2013d5265a8794bf1eaf738adfa1640ca8264865323ffc42dddc3e72fa87308f161cffc1f8332d249b246740800beb5ae07d046c702bd1a6563aafa10d0b3ba7d37089ff6ef01481c52d6ed26ba0ba3d9deb33295454d05ada0ff9d2de7043a793671aca480f1af094ee1c350500f1",
  "2.9": "9739d74b00857112923fde88:3fc9a5df6613ff1bbd43cf28afaaf0cb:7781d84ea1463ebf108415ad82ecf40ac2be08b6661956e7ca2724661c85d527332faf253cc6c667314e73873d41f5426d4f9348779623ee8b82cc4ea61dd8f59496ef913e90052413a6ac0ab6949bbadfcb8ba550fe71bfa9ac4247651c6eb043ae13d9b5cc76e52bc4488bbc27856f05b89b953a87cf319a21831de7e1b21256a05610975db3bb7fa3c48bf115439c2cf013d52eee27227f5a5de3875d31b8180e960dfca78e8e69037af0bf",
  "2.10": "f3e4251f5c47673a27d9ec2d:a35df2795690c6343e09babc1ca29da0:5d0d790fbbd2b841578c207a551040f668d3d9957831493147caf947a6dd026590407158cd1f66f2624e1cc4e5b56674a18347ea4e94b4197157bb55d3d3fa2b651c6706c700ebaf77d656b7b5c668b5841e87c75a8ba2c083d3f6a0b37c0436a04444141a3faafd2c6e7e8b5d1195f7f03744824fa228b65c21c3266b67231aba4ca8936ddbe3392de7a6e47ec03e7cc5387db53f96e02dd4872c49975ca2f730ba0df12a8b5736b3c867b101db1592735123e02871a2525a18d642f8d9b23b5e2d892487781231abb911957c61",
  "2.11": "94c55ebe430097c0f72f4b0a:e42142f562f6b3dfb258ad7206be24d7:dfed56cbb95090226d6d6da0e46555d9bd95e4ff678f0b8a4685a9ab98f82cb57e71bf9f08861c6e5b57e18dd86acf8f13668d5394f1be1e2a826d7fb41b1fe647a667c3d534e66b2f2627b0df3f8cbf00b32e12ab825bc53168b44013824a80b61d96ec405fa960f8049e7aa60d6933452677ea64eb5c1355f5dff73649805398c521b293b7721a6f9c03bf11bb993a980daa3333abe32c17c0097b4dc47bbf144c08ca94a1922133ce021717c8eabf54965655930055861568065b095e21454ffcfc39c2667a7d",
  "2.12": "5153100ae0bd033250e2a76a:84f455d2167960adce03c16c69c5767f:661f6c53333e755659489f4c1bbc1fd2b3741705f1c85d47704e46c12029a68370efc114152887adff9936cf6a3f6f10941488a34d5146deb364e802b95b24b0f377a23db270a3fa50c17b81279e55c16f2bf883c97dd4e480c6bea02a28b16c23a44d1bb4883894bfa768e32de0fba31f62b30c",
  "2.13": "62e487448bbf99d3b9aaf8c5:9abf46df09fb0eb9835b04baa31ddbe1:83d5296fc514be1ab8a66ae04a735ef0adc417e0f3e4874563a31498405f20d8b7b9ea517a153871fe3461ee132ac08d8d99c3fa477f217922f07f5718982bcf1428e6684eafe82709342f0552dd43e519f6f2aa636e778db72c2bc93b4a222d3858b6226d536f7eb945838321de4444c1240a3e63eba49d0c1af7e517aacf65d37921ff2dd00be779e39ecf511cd290dbf998f580d4625b0e58a80d3c1be90426fea2b016fa57b4135e57539116ae4315c81457fd0b10abfd6bd22788ef8a",
  "2.14": "af815f02fb5701c7b3058d89:aeeddda02c4bb453d785c4c30406a0f2:792554c23402ef2923dfc97e4becded298209703bf858bd23649979f3ee67f72c23b212c9a08ea6ce3fbfecca3b950edf0894c0db835bbf70f7a75bc3730608d60ac4bc438ea58f2ee10c67a58513294a4f822151cfa222231ac01dae2844bf26207461ca6a260a96e6d42840f78a7c3ba62ce69c75918b8f818b3535bf878d8be6a0d7c943bb7a22c7af7dc1c5e800aa9b71d40df519e022c79d368429d7dafc6781beafd17dea2a0e25a8a6682ae1e357f330a032707e41f1077bd2ca7c409eb0d2d47907e098d57bfef6248948d39120a0997816a3271a5920a1f589e19f38d523a18c21a458af1242da529a295d8c9f8aea0cbe2033b510fddfd5e8f6f52901b1107b687a0f560dd20469307212677f176cb47c565062787386dbeb4afba231b29146c96b2b97d2e734b612e5f3fd0c0e21b91143d90ffa183ba3bd32615bf62a04e43890571c97c816062d9cd4ca6f898c75dba45c0164ebd5127d929311eb9a93be445",
  "2.15": "969d7a31caa9643f844a6481:4031fd6439d9f79a59b303bc59ddea19:3462d852f9cb22af68d62845844adb9d30fedd0c76d223ad81552f135e0a4dbd3b59eb5ce7b49c7fa2bcbf2ae0897956b10544115ca75184dbebb1346458990e005b3b0be3d692ef2e78b9d11141d3360509ac495cf3d3e51f646d3efedb4dfea062ab37f370936a61ac5361cf6577dedd5a6b7ef24535776982f1c795ddcecc7285206b752028caf8c96c43944c33065b325f1fd9f03df1ad85276bddad11cae9873b98a6663893515bc5be85c9d19baf56c6acc161606f9336caa808bcde2774698883c7664f68ebc323007c6129d28d14b49d28df003053f765ae4492ad03946db62e5784fe4e438b9a9c61b6ec46643d139a2cbf0bf740be9f8fe31e6a21c42626696910fcf17cbc7b512aff086f88a756d8403c453678ae158e564574e55b884edc864dc9a82edac1ab6fa5a71593ff980aa6936cc9ba87af15c1dd7db58c420d36dc0e702b68872bf5383da2897495e43666920ee611310c7bb740822cab8769f730856632",
  "2.16": "8e6e756af1f8a1720e2916a0:a733259ceddb44c1b14d3461799b6151:419ac6459a3fcbde0575dafe1ae043fa7034dedb5b36d8f0a3a3ac3097b6d5fd4c03857e78c5ba142a9fb3921303660b073f086bf688348ff5550ebf212a2f901c7aff5dc5740e7fa769a4a1500610cb89c53bd2460f8a4f4deb9679ab20b3c5d163fa1d908a3a69b508ccddf494148967da8693b4b1411ba3d7f7a3e5685a36c2cf1f3ad83cd75abb2a688a73d88d520d1bbe8baf7e28fe5ab46c47e75ca94e4aa80e395cd5627dcde85363092c79df7a8045e83cd7320a53eac1001a6becff6f988ead6f16d3a4959ec3e462d9e341d408a33d3c0decdac88de7ea6f99a09ee5f92384322620f451a66034e32bbf573bd68a10694540530a788110cfabd39f60e0f93f1377bec42bfe87dda60ba9ab45c2a2dc7fa18c2e9724a68d45e94d3d22269ea066d7802fa722887fba54d708fff0f3cb4d3a188dc0a985e27e49ef8729f79703468d3e3c7aa9396afd00be833746def8557f3944b72e0481ed5a8c585dfbce0189d12270a9e424fc5d5df721b779f7015d2b7d4ff24dbd9128ed000a876e9679d4f76e9b281424e0e035a5f0216f33c5d2db5d53ac4dc32181",
  "2.17": "9e951abbf9ae042716d4e475:3a2edaeb3eec9cb9df425a499ad72540:35eba17b67c5d455934d16d8b004b79884b15083f2659f0af390f24f64c7f9d155d4aa3054e9d49143af622dd4ebab11570f7c578cef0cab2bb151d7a31e3561d6cd3004b57db94ee4477918d2d9515ec08f8b7893a74ea71aee242424e94e2233fce78328b1b2d44d2a746b9928f212cf3acb6f571578e4fda89997852db2d3764b27bd57d0439e205dc91362283e33ced44e528be790e774438165fb6c1e9e12c4160059d290bd15e5bb92fddecebc1b90eb369248f16994c08394919d4decb9f58b4c1bc0c19c25b5e75983403e5e8fc627d43105a9f2a93bf9ae2670666f22e189dd601d997537fbf6695254bfb2dea15b4e6bfcaeeed26c93608121e5d78c8c4f4d4057a272557164e059a2dc932320ca38228578d75d02ed76d4c37f2cd5e2a11ceca25bd360d6287282b362fc2dc2c2a6816b5513e5dcc838",
  "2.18": "9013fde6a91fde888838c595:8ace3fd02ebae339af02e542f6a4f648:a58eaaf90646c327398dceda39074398f2f41464e1372c36f05bdf874cfc90d78e8f06f78898eb2119e14c214aa5080864032196c9ff31f2b155a6ec47fe5c704a7696bcda98fbc7863e0450a68e12be9841f8922d20c48e99fb4b2d493a80743bbc37661a85df729093bd50bbb2900cf4d9b6fb17d0d04b84b0053a30753be74c3ee41a5f28da02b441752ed87d4fda3947c9c34f8a9eb1839e5ee9d1d507548ba28fed7c9d6a36a2cf4523328e84079c9f1d1afda1a3a948d50e1cf2c3101495870b54371be5fb34f759f6a47d9c0ad475af06f35ca5",
  "2.19": "3641d0bb22848b8daa3982f3:ef624bf57bb74cbf2977a49e1d4717d7:364300d44ece57374fe45ac692843cc8e605eb1bd21a427dd15aef7710d1c7fcd654dd87a5889a320654a05f80493d277b06963c6cd0dc663909d713f542643e9e712f5f9c1dd8325796f4d8f55ebf6148cee45408594586a879c2603b063255fb59c0d1beb55d4b8f60b9927e6a1b77c243620bc7799bed9ec845b53d757c38a4866c3ee11af89e2348a8a1cb0923532751e7f4786919080f6328869695e47a6ed6ebb444d5c0df71dfe64b78fc9cdd11c8",
  "2.20": "ba3c8bc2da8bb98a18e10dc6:8f847a51086e8813e1c543eee84ff51e:1bcc9018dc8701bf1b3b25a286e2636249e14e9334c7a7808b002a5d207f1d94b0d4ccd3735a1b1a6fbe5c81c5565c748a5b97f4e66973199d40c398665dfdb627d26dff10059825d0afb50e6f174520283ab8082534bd40dd66034f013d24ced08b33cc84f7df212ccd42222d37d3fcb42ad6adab2023b8685a446a7e96206f04a1d47ff45f56dfb9520243521b4b07435b033c966dbf3623258648340b457f09fa204316dcf5340f2b265b77410f3e09aad08e630923b4c05dcc",
  "2.21": "96edc503451cffe72c1abf11:20a98a1aa54c8d74af081aca68aa4ba1:a7cbb17498cf25c57f08498aa47f07365fea21371c7729e811123f06fa4712554892f2f538584283961ab19e875bfc30c76236ea3b99fd6fda30ea53a6498ef39250b6abebb6ac696d1cec9349dd0b868adff4146fcc6c9522af7f223a9df34bcf251905a601e1be3cdaa27b56975c7d5cfc63af2a33d495eab717df0483131f465969a504ae4370685098b59a91244812b263d520caed71bd9403691d8dc983f9372818bc1a3b52e01517baa3441b1fec270b6d8f86d1ac67c4982bee90d1a80b51925a392eeecd506d41973fe1dd741df42bbe4a1667f43c9ba2",
  "2.22": "9de86692fdca6b9f04412e18:231735e754431f8edbc35e8f2ce2bc24:3747d72204b9b2cb510ebb88fa3e5cfe32984a04c0445e8a0c266770f0557a05b7493824a5f899ff33f4c37c03a90ea5675b008f602d1a0c9cd0bcdcfa3a931fd8b6236c2fe06c27b455f8fe79499a6212338e243cab7c241a47a3a58293f10b43f3bb13d63f385efb700d15100b5b3541dc9ab615fc60f30c08112767811f102d410faf79df1aed1399c4a0fbd4d1f066b1047a24b134e0695dd671d46b37524ca2e1010a929daae8a09f1205fb2832d6e034dccb99022b86d11709b1427b62d56b9b7f13b91b695e9fd899cf3971c88c11e2ce31eb35ae",
  "2.23": "a294b98f931f4448e6d2b579:9761edcbf46ad19410162352fb7dcb64:f8a66cfdf8139fbe98c0d47f296a81d5011e951a03adacd9835cdc602a2f950e7fe4f420dbb90fe3649cb8c18fb89cf2e8de106e20726f12de3d955700c1edacb76d5e6b6b721abe1728a15e86542e7b266496965bcf4f32e04dd9d616c317ba64c8105a6f19bf7ac4535ae794fbca942ed3553d4214eb84067cf1fd2cec6ee0892bb1a77e4ac50b303cffc22f2ac04347a989dda4e86e3304f18ab1c3dc0899e8b9a54d56be9026adbda99328f3293885d11327b461aace6ac7f35a7d3b5cda986fd7d35c254e04e8707ead32d5cd3932fad5d71c24c15f4c84445d32426244ba8c08e2d7d5560bbfbf3d1deb1927900f4df72d666315a32d4a830f80f41e8d2212407a6f",
  "2.24": "5b2584d39bc1bb01db9c9c17:c577f0addd1ae1570c70e0c6604847d3:956e56d60e6b0c3e8b247db57b0ab8bc3506e5dd11af12cc1df221233dc7887d20792705fee56474ea7d07d4479224cbbea6cfdc35f9ba89254919fc32241ead694484ae64fe676278ebe7ee967616bcae5d71c99fc795ffb290a52563545d9caeb66dbe88677e14528dfa9173c210d87245629208fb4ca18298254cd16aa838dcdd2912e52accdb15dcb25c7702c84b505a3a8026b2e0c3fca6450f2cfbb9857fcdf1e02630cbc9974f547af54de51946a4cc416c99fa067e5ee4f44cd732d555db987375262cfbd49cd09fa7bc82c4f858ac9cab36960a94a48c8e52b18fc977230724806817b23e2e37bb6273f1231977170ccb071b48d1f60839c787e79c666cf1caed7ccdbf3edb1f8f25d209d1742c757af8c0bbcdbeaac0706f544006dd57541eeba947d34d90e0751c6a697c4ade29844467b00759195be84cf06e1e3b5de9b9bd95d8a09017103e7ab2fae8b4606e934ad9c7d7f1843b8dd47009f113f1b34a6cd2102e9ed367b477c1187605715173bdf877b67eaa02516a7aa3b2fa2745b60130dc78ddf5bc847ab2071fefbd024569c7937735bcc334bf018feee162c580e5db2f94f002fbabfa0ab29484746013d00f8f98ea5b7a950f2df4afb5c3747a0fd11e825d1f150827ee41159fc00864d52f44749fa31e5b1e1f24d329bf0ceadc9b78f9facae69c8a06b99d50aec2ef416853d094db51391aad33028d1d5ceadbeabe3553025221d1341a469c4ce065",
  "2.25": "e230f9f9cc865b80d6dee9ae:45283b7b8162bf95431ac223c58415d7:8bc081e37932d62f46fc6ce388f4f0496d369b9550ffd3074ad14721000c11f8d3e1be14a0f78a9ad0822d5c1e72cbc6d34d5f04abac1ce52b1c268ae47c5016a33577fd1cf52ec78d8bb03fa33420826adc27f7f2e63bfd4e268ca34715b84d6fa90073b309c0fc41e349f99698f6b32adfc8e7401306e84f8d765f1b9ed51b069567496b32abd70f97f936d4e0e85c039216dc9d13e1226e5f7b6e164bc4500423106f1b5efb8ab8207d15cd057129f0d9a4b3216a66535050f746ece687cb74fc3c325d3f3365cb5d1891a6a4704303c8560942cae288f7885358ef57742e2b53240569eb837a9f68c488ce1025dfdfb2727808861cc8d2e23596590b1cb800a10dd3386a21e695adbf4bf675e8aa4b5c281d9a2c65",
  "2.26": "dd5923c6a8bd51f2fb9f25d4:6a6bbf6d1148b46310e92fbadc756076:70d30b49515a71733338157f1e154ebc8759c3d158967c07f3247d22dfeb531c76fe9976b2574d6b95f1f8e6875f22d3cbf6a3904228edef8c709c52329d4e9faadd1a603145d6ff76b68c3ee37eb1d00ea723008116512ecdd33e22491c1adb5fb83c90212315f6fb695079b32af69fbe9b52387fef843555f1f4ee779df72ad16383b30e194b6d2ddebdae9cf35d2a38e74abc5349fcd8513e665328adcaaebd8ba1d93a00ca00ef05417a77399511a76f4a976893711df225b557cf15c5d9f913a616fed77eaf7f53779613f2663f1b17852995479fbecae19a622684299b983e81f78da4be4a9c44d8f54bb881e9fd23d1962ef4832c7f37b21c98c4969fc754c66cab6b767357f03550b3d31397683715393bc60fae",
  "2.27": "5fcc9c3eb41000dfe2c5fc61:663d1a4c8f542faee7618e5bf672dacd:f2950b3c5e10c76895b2abf69ddcd3df0636b5a19937a8e294fff50f874c349a50326fdab21a68d30e46b18b2d5dfd42611f6bac2b7e824c6537d3ca80f58ddbc10f96563cc2c0742167cdc2d64dd14327b8fcf1c14665601cfc0af47420",
  "2.28": "b34e966b115067091c5c6595:63c08a7787a7b24fce726d74a0c44aa3:bfbd650fb0e3bd4cb37cde251d532c331387b1e434dcdd7efc66a43a1d104e59d18aa074141ea6048c704af0618858ab5d815a1c9c77b604ed91c6cb86f169107cf6524754c385f341cb34dc23cb6d6c6d3bf47a08cab45a05ea103339ed2b51ceef012c86f1eb848b1afd2a57a3e5a74d61f8e512c895b33c1d27301476e3e42ab0e300fa8a74fe92abc3972472220624a87b8170043b75a3731cc6209f7e265e102d06a73cb094c73d9bb2f30c5939a6bf153aa55cafafd719b88ee4a187100bae9f1026f542689541aa06b1f196b9de25ae3ab884079c70e7329cf23941dbde58daafb09caf43604bb84de875d077b5def23fab6b0247e9ad0098478eec6d0e930894be18902e4bb7069ae83f7fb9ac603b2072534b42ad9454112732b86db48cd02dbde7f6a1dcbf2ef655f126aa3e3009e45cae6246bdb8bcd8ab8b00529112e63fcf",
  "2.29": "e3f61ec0e31ea6678dfd9efe:abe5d0a67cb93c4e42b9a849899f4aee:2452c2b0a515a17259ef278abd2479facfa1cc81ab59370bebb12b5384726b4cf22c037f3bcbc942ffd9d8a5231d6be1958885c3c2d7b775858459c7b8ff01e35638f123afdb7b5da6a56152a9cb5871e1e50e830646ddd9a1c70ec1dedbc7935e68738f6b4478971b3c43ed5e00eb92e5466ae0149bde313d454132a414b35f30d9",
  "2.30": "c52cdf5f66b8e71f49b03c6d:22eecb6bb26b33014a2b90deb5796717:31dbe987028afffc6f1d3dda5c0e6a58a57295ae06d2b7c820e9a124ee9862f6267381e4caa2697b113b9613c313bce797013f681483c19bcc47e777f2d3e3fdb65a4b06489d0a5b7d95bf613c79aa0a89560fc96c16b70d4374670187cfc0b807600b9c0210a2bcaeff5a267453ef7800600524bdf259de6f63d63e21132a67d3b1d3725c9b96eb9230181519375af88c276b85f9eeb63c431fbdee430c991da48ec0326cef7da79f3c6c3993218f0b5c09c322b6b36b5162e340565968658c32e4cd9305fb43bcbb857963d144efeb29ade5120213f1a4541033",
  "2.31": "1567eaa19b6d6174fe98f742:85fcd9e932e86d10721bb8536ad5f6c7:7e0b3127e295712bbd6ebd75fdd21c0c65c2ebf3451d07bbe53808f70fc6881a6312ef991d3e887591eef2346aa70ede653794f8c0",
  "2.32": "7e4cfca1e91dd48becf7573f:3d86f2fd62ebb4993cd943bc9ee2859b:b92374baabf85b14527aaa0a1c560825d29c9d798b51093ff7b77f55a08f48bcdb8203a1a9f8ba7cc26058ba75b392b22a1b436c5fee2c180bd9ad93b960220fe68087e7097589ab66dee7b26428892541d8d28aae6bd3a900de5b87de521de4ad2f52921a1602e7f4",
  "2.33": "cf22d7edd0150c46b4b1195b:f1a810a8d811fa7cdd9d164e7c09b646:ac8f989913628ab6f94fd4be77209f09429e478884f32151c8baa969f1e74fb9b7b7dc0440d99e0c64b5b7c827be81264b22b7e13293ab5e9d93cb1e7ad9283bbd964f88478ae1c9da6801826a94ab26f17101d15898a0cbe26e99d063e372d63e3277d7459be6d207160a199b9ad1c6267ee383319042512c662de9f221aa2aebf0a62a9744f2f0bb6933ec723b08ba76666dd30a435621e3a71b438988c498dcd362253ea49a1bf24c07e2148d5d3b561ed7cbec52938c536e2a493a4b878ab2bd951946078258ac9e2aab44f109e37d2205c12f4f893ec38350f0b9531bdf15275c7ab73a20e46fa0be2c8aadfa1cf31bccb96dbd11bceace466d3d7c36d98038aa7e97a439d417be7ccafa1f9bc679b76d0da2e6aa363600dfc11a5bc346d6bdf096abc0b15ae4e10e0a246ef58ac45f200d53aa66b8d9393a342e77ac4e81e8db77c8c60f04e52cf62bb6d6318c45326707c8d950f975ea6a3b40f0cb2eca35",
  "2.34": "d986c3ae31667e05518aee74:fe93f743c217fe78b8370798b542740c:3dded9e3109c115f219cbc51f5fae94af2f380a29afd479aa2a592ac17814fb414ce7d0b471f3711caafaa3b2122eb0a71d6349786ec0084d964efd653833f0b1475dee9059f0ac708363cd4c998f5444d0f4dd3ab02393a0bfda6510a5d6fe9816d843104e82b1e8d5803f036a9e2daa7cad1e862345e538c6eddc3b6970a05659c67ab698a781dc1691eda6eb9e9b80c95099e25efaa4ad2f6ed7fbd422c02d60baa60def1f29ca4366125140407959af32319cd8a9594dedac8409231c088154959346bd1f7f3031c9da9011f0296f2f00b0ee2bf19d7ea30a928035feefc0515bb30bb0528065be36f4d746280ccce8082be3c53b010a8f1a991927be373d9b777e3035de7a1",
  "2.35": "efda0b384d1e62d36368d913:48a94ab6d588ca05a65814309f384708:361d06982e6644db64b61dee9e7f5c8964a871f2a2e27733f821dd77898dade277557e82b2db8d34299b0e0358426ca74eb87b3f3ab7e040435ccab6d0af5b7312a98f857b376b0124371d2c8b3ad0c26dac4249a881f7c97a206462257ff452b2060b07f16e7bca644ea33f96a92d3d8a013f44792c6f9a37a1acf6d8ee3c33ca9d1f4d8767e46e1fe8699c60c04cd960dbcce739ed6f22b5627f904f07e01add0d8436dc599e60aeb5b316f0d2451443be1cdd02808cfc3568ad9c8b119e69f19e661f1c82c821a4a16f2d6cb509c0542c20a9afc61b38530263ac7b2f5cb681cc1d5b802548e79d7fc9993cf20676e0000e07ed97845bdb447e82584f4e54e28f94fb2bd25c3ec4392b4d5084dca5296fb1d4e7b6f47503a922d4baede62d2a37d72f7d4149a1d664d7c364cca3e64f6929f08df89725bcd6b7535d237c98f65cff86760bb7edf509e65da1c0b0fd792c2fe374f9dd80d22ea5a5446df7634891b7dccdb932f6d7f737a259f1ab69770f40460deb994b2edaf0d5c91bc42e3d57507af72439025d7096a8609ceb5708dd20140e4bfb7d44da0ac3e7c9ef73965d58eeb7059eceee0f1415c0e287097a320abf35e77c862dc21d1a1ddea09a507c55bde3ebeb8bf8b68f7274c7719abac03e677f3be07b854a81665e5e29b0afc389d933e36bb98638c8972521b7350b6a9219a0bf",
  "2.36": "44ab39d22ff86a45a05f3c61:7daa1de5732383cc0c9464f6929b76f3:c129f3e2b53a3c76bc5ccde6f941f7b35cdb56a89f5680173536f6473a4457ad7424240b19d0f34d3b4c6df0deddef8e7369ceedecba41125ab3c783317ccb70499aba6fcaac672d36952da4ebabbbc701206769184f2617e57a1be1ae48c21d3d1a7e9713956fbf7336aa29dc387c931b64d212defa84068fd3d0dcf615cd920b0a273503cb9acf7c907b903bf1c03b292e59489853909107ad0314c78dc95b7b891f4ba8266aee3864af50b9b8bcdd512b7783f03d482d0cc29f24ad54939cc03715d83d6bac5855c947bdb9918fa4bcb163955df97ee4d22fc80fd57eb4d2bf3c7ff97d858e3a7248ad691f632b86ff5a5a29321550151fdcd450f0c49dc8c12c98e305dbf1338a09936f0395ce38468e2db0d5040f45ec0b236a1d225ff51663c3b79790bec1c5a887dbafabc8526e08ef5dc1a39b7f62c5420bc44d5d851f36695780b5206c8005380e29262caa777625464671bea1794cd3df4d2196873338b6e3ffcf52fb943fef8935a7ae5a89ce4bb856907dd7cab5807aa374da93b73dafb1158f3808e2b94ec50f7e63e91619c28f2af65b80c180e5810ec8c81cbbab2d1a628bdb1dd53429f682257aff6b34512c4d0e7942281ffcdd17064122ed57a7fddcf0f577f4f6539851e0b0141020deac28a653d7c221666cddf810fbe8b8f2d1bde052b7e7e839c0ef804959da94cd7999ca39213c342b79853178b712dec5add87beebd0330472a912d4ec824dd312448749ee1888ea715cb26eb4d413db54d68ebfcc5bd951b09bbb835a5938366a64744b549d6cd09b1c2a27f240b8a92d26fa764becf167a26438b79d1feb976c91371d93eaba5487a7aa499156123a1169f4960e83cb41318684b7de5a48645b48b0dea55438ab019ba96581179956429bf3ff9f0d0",
  "2.37": "502f8b4b80b72ffa8db71140:30af71d045853f85c5e2ed12e1e1da83:3fd2a4dec71deb597f74f5ce8f163d30e49de7b464b5f16b679debc7a1bc2c494e1da967389d9d5dbe59031ed86c28ada7dcf05c3af25356873c3494e888262d52c3e841aca180553f445135ccd1e90fc2ea1cc3cb3183bd860fc5cc4c054b15eadd18d9ac5a19580462a7b5fda3077100e2b95800af47681419a06a1674476c6335295795a07061a538f62ecf3eb7750188337fc073bd48b3211188710b928778dd5d8578bf3fa3c735206a74b060ae942091088318af9f539c5c22710ce7aa0d0cd73a2b1b7c017bddc486c46fdc31a28230c0a8bb29064fcaa7498cf1e47b7fbc16ff03c06545076c8c873f7f00b492e95e9b97b70d09057096b942bd249218a38659815c5b90c8716785ea7545b6a517d9b98aaa2166e7264db060d40398ca23ef80cf572471fbc252dfc3ee3c9084d2907e93e18c6ebdee26a060c9202dc27ab0ad17381fd31c5238dd441637c3227ab4cb13f3e489ad5997d41cd4fde201add55b587e8b6a48c5885ee5db64da638c8b7f431e5fc8a2b59a003b6f4a4cc16660ecbf74bb87f97519e74abe1b",
  "2.38": "5d933c8965ddb12f54e13cef:aaef97753bffff935cb15518e2e07cb8:528cb23f08824cdb2605fd04d25402721e44c31da4f5416b9d599852f15c992551c51fb60e114f4b232e4ca936b70e4ba9a9b646ca6fd9391c58a58bc9001534b4fea017addd8d7e42916ba16b0e9180c71ff2674267a5b269dd991cfc0d59eb8b5d488ca7723f9da303b1e859824f6434d292962c8373011d7359dac162fa2642f9d7308150d43c17562f9e85582a296286d9b80ca8b8725804144a5e39ab94b50ceaed5dc14cbe968c1bce52f2bcd823",
  "2.39": "afd2cf00986bf0dc0b940b46:158170b03d9d97f71378e2566f305a20:29d8043dedd6ca1b95cb8ad307cc355d8b49747e50a487283bab1309dd10c1e9d5362ff41a8ad8ec9423b8bbc73d174aaead06900c67e16440ecc06796d2ac56c51d5a81a4165b6282192411e3cb451e51dbf8cd0e58066372221e174f145bdbd2ba5bf07a4c2172a797cb0245b55e67fcd8d7d7c0ad1145f87d6f89b14743611de2fb4d788ff721b8121b72127c90587d368e19778cdfb13903d9db0b696c217361b88a030d265ed2d8a08cf413ed271bdd7e6445f259e6558d0b2525d2a10bd5e8714f7a985465b20010f7b16edb0488361789538aee02330386819fe181d1409cef467e0c6658b8514b7ed7f8ecc458e27b795ddd104b1c63c879f6dac3659a08b7c9037a32e2e1fb6d81e2cb78e2e39ea08e4b1b53d0d84c5d8ca0c3abd69db5964ac607ba235c1819ae91b35cf1b99682eef8372b99c6e8859fc067f23f8a3344f8",
  "2.40": "c01055152869b33dc1f90977:34c0b99c0dc68353def1194633cc42ea:e56b36822bf44c18403a86ab216c4ddadbca28f159200945bf7af7249f3e48b15ba1b8a55428b4bc3cce7d2c7f0a960538aae4a6de67e84e05ce0f5b11c794de3895d5739705469419b4b549cd8e3b2723abe464e106ff24aa10763ada800a320d3618fe1233aa5eb0775fc5e4be162def3010ae98a4c15b039395a18b2ef13d9541375ca6cf3d9fe27557d6839eb9bda4631f2a24260fb9098b5fa6850394ea5eadbbc705cde6bb3fc777bae6058887754f3c8031119f1bdd145e0b831ec7b39d764be4d4a6d74831f1c447e7ae11583b680871ef9580d299453adae390019ab9f88b750a2206301c58dbb7d299233e5734416372e5187e63c142313d88ee9207a824b72776960961f74e28522b2022c2a9d09dfc00599dbb613dfad8e09f67e0c1a0fb15f8d15cf603b2cb84a1196021dba19e70df7bbac9d6e25d8f79679a3ddf916372bf3682801946680f559a59b6d534071320568f67fb383a7e9e8e47deed1b5669ba6ca5fd2593a02e10ade12965e42ae43fc9096eb82fff0f3ec5386c84409998aa9d8b0daa48a5f26bc5111a1eb5da3e5d9083a75d618c18c7f7e622fbd58f06455913e9388dc9b17a97",
  "3.1": "b334436ab18677c8e25a1deb:ad0b53604dd42cb097ac121d1fbc9f2d:fd4638b15118a942707bf9d31e55ca86f3df73ed04655a3281a53c719306040afbcf584d6b77718296bce64cf358ea86aafec5a59efd7a75937687acc9ade80c8aecd96737c91e5f521f0f70769bb0bcab41abd18688fdaac94fd8209170291588e37658f8c11c0ddb190bd0e22ff9bebc5a5ffc5cbb518fecee4e8f8d4ece19fc0ba6abf03ff64dc426eeccc0d02f32ce6fcffd5828831dde237cd96b4ea9e328b072339e20170389245fe3491b1c61a85e75e4da6d2da039e7ac68cc80f1ffd84a45",
  "3.2": "17032920ed8dfe0b3920fade:292a5dc27b6f17802fd79124784a644d:6d84900317007a9cdc8573b5cc673d9227bd80e7a129b98c7ddd388fcfe0e858d67ca0e0341e85f279c701305c81f20601b51ad1ba60cae357e438f256d0aeead31dbc68ae63e6fe7773844774d6b8fcc77bcdcd113d218026d5677a423a16a4cb092e35bfda3a4b33685d10abc98ee0dbb92d1aea5680d6476ff5ff17eb73b57e2c25742a3380372443340b1a589236ccb4b19ef96e35dc97643c36ad99c1087f063016d46c9b67dd8837e72f6b1104da19c507de53a1d42db0ee3897cf70419510f17ffc384cc109b782f8ad21ca3167e58c7692a31c68ed7ac0e506732b",
  "3.3": "875a644b826343ab9279a4f7:16fb745266fcf1d81bd05edbc20fed42:0bcb09d31fbd264383e44c63027083e84e76f9ec30897e0744348a6c3127181d570e84bf93640f5f2cc2eff58d38f7318d40ac9677df5cebce77b36c7cfcc44f9cb77ed8a5157309ef403cde081bf35233e38683133852540f81fb81c7a10267e3a344b8f4a8b9030f6f4b1dac5be16af382cd853873b35f3167900d578221ea46b43885b1d69db25d3a948143dd1aeb8a73ab85edd711d8d5264979e7e0ec9c5850655a8baada452254724a0fbc3e1f2e82cd0c3dddb21dd486aef488f3a610d30fe89635cd7a23e4eaace51435a7b8446889936154ce9fdc29a16dbbbe514a1823f65b4a9a67046ac98fe41968e940cd54bcd75730d58074dae2b9f774ec80118ec2a9ff5577bcce9c6bf6d4484a31fbf6d62b74c9c37c2b81bd1ffc8b8934966cf713e3b38e20c402f45d03b9d2855d97ab006dac24e3e698a0c89640fc21e912e8fa65",
  "3.4": "246b6efce884d189a1d10957:cbcdf113586a9d8519f580e99dacebf5:511fe075ae2a5ba70f915f2e85b6046a082df132b88fd5c9c4f317a46aa5dcdd818b38927714bbd8b775d1b0e9f1e84fb382ab27401778cf45bcfbfd10e0944798d153c73461cad7e14937dd",
  "3.5": "ad675ce8005ad46d3150c44a:83e2517e55d09633507457702620b4d2:25f90ad19fd1b8cf7ae4dfb720b7cbe64d605ecebdccff05f5a76bf10370b93a69daf415e83aecee2c5fc879242dff95ed5e8228634a05618ff4b4ce4c93e72b294249dd3b89f1b16e894559990a56f4c1",
  "3.6": "4ac409729c43d932a3ecf850:ab74d51873ecaea075dff00f6ba6938f:1ef069628687a689164322d0526aeedf08c47e4c80f1588bbc1a",
  "3.7": "96b86481094465811c909133:9bd817861835d8dea2b2ffa2ea093c68:0702c168d54c6e6dff2439c2a7a8caecd0ca69af29fe2ec587666c8b8cf1a860883f6b469e6abe4ce8113ccc827699f111f0d966288217a5cd79316c68946b7a0cb199139285292203a8e3aca695c6ae6a3f91142a805ec380ba7c2b4489ef9ba989438baade1b463bfd23cc21281fb7ad1e227cab687f57e8671faa28cad96f1e82415ea937aaacbeae9ee47a7a5506232385e998d3fd5fd85f4516e82c486981da85a311b5a76624",
  "3.8": "fae6f4ddcaed885c53e02396:b99bc0863418b7d23d93b25724023337:00e2cbf94ce7d62b693425083b057b98ed89601350c9fb807662d8c955f306b119a249facfc9b53b3e8edae3b3de9d3926401511395c6d8ac77a7e0d089c9b84baa88ea19c9f1c0b57929b64d2d634b9e635dd6f10e5fb3f640e3d83affad72cf778d146c905df81fca7de5f1b6d034d06bf6fec1eb5c094be5a12740fbbcd7787cc0d0bf8c63e7687c8e18cbc5ca25273202e230543c9e46c5784a2ef6f",
  "3.9": "b28499b2046c7198027c4a52:9ae86402f62cc50d09b4956fb1dbb408:b356bd23ec1490b52d5a876e553147c0e207dc17e1d8740b2f08a8429bcb727f29ba31c016fb5e11505d27cab781b6d99c015d6a4b60453fd8f4d241c23f367ec3adb9b50016505510fac7b023784f195deb50729c4fd5e48993404c9a80d6365ddffe78c641f6ae8dd508e6f3f59f6f2f9724d8f893a8d4695c35a17af70695d8c0c6b49f9a754b273a3b9e90bf23a4d16ff0f36455d2c026117c7c5a8de47223f359aa",
  "3.10": "8b824fd4ba169569e10ab3f5:dbe980b474dd7d237a8fcc6930ba46b4:32e5f8cb651e275acb935782ab7ab72fef5bfae7d681641839dae075c8302dc45327e7864beb7959d69212ccb981d2e61e9b9ea7fbb4c0fb4fc66aab54a675566152b7fe25ecafb8c351bfdce2beaf6f050284815857f4e0c253c3a8637a467054a21b98a8eb6ffcad948b6309f2d3e03b5e50908c8d579641f44b888c185cb8e2a16930fe01f9ff2dbc4315fd3aeb328989009b9afb7b55c673bd9213979eabd921dd1bd515be977b1e99e75ee7be7e54a36d7a54ba80b4327a997f2c97ef6fe7b1aa66ae66525041e04d459a7c7216d0f8cd26ffbbbbff4e55b85e87def4c2daf5fe368370128708afb9b63c37dbb9e797be396d5920dee0b08e",
  "3.11": "6bed81f34f424cfa28ba4f77:db116694961fcc1c7c1ca286f289a270:9166fd8d3232b30fc83f3be100556d37b4b5e2209567cb94d79224a10d81942670d69c46b579dd384c3d7d4361035c96b40407b86011f291f0ac31ef69aa3ba2cfd4d898b25ea58384f0f53630e328ca4684f9dbcba07d2b70be7744c53e2cb0f3c2b4178624cb1c5b66e1c0c107718385f5e16deb4ff3a2a4b91221d968ba415d9f0c1b31d24daeea2c0bd1a07c22b5da54da80dab3f512176845f5144fce6eeef5cb0395b5a5915fb866a7662f8baa9f932048a9d100117bc58aef23368adfdd6e1f418b65c9b1db338f6fcc2dac1b30f624ab41e784227a5a9cdd193a8dea7728069112a24b8eb044cb01e7958546faf1f12bfab530b67155",
  "3.12": "ce69644a294be251cb194ea6:4b2db2f8cf5b371c8f7bcce7a7ae8f92:50e95ba95374940b56d20a6cfd3958a552ea0082655c09b5a4cb429ac2627f6cd7bfe3f6b80e8a7b0c3270cedc576e502e6b59ce532f22cc336cbdbec66304a931f6d1933f6ee71b3e8e9644d616603e7e2fc653a290a6b2233ff3dc8a82fae9b41406bbc6900f12b13883b4e48b28e851f3477e82ef799f259a71bb2b3803408b83a2803c25fe236c20653cfb35933a8d58d2cb5782cd08b54367b9771aa2be6cef5e27ac2fd760cec8ea7d354277b18b1fd33b83e0ff759740e7d9626a184c19379a4e3b279d9bef0f3064acf6755917b2cfd79c5fedd6c05e2602949ab585b7317071034a2ca1ceee4982b4020780b19e17c16f3a6ea7815ba4010552fbd16cf2c909b9fb9cbd9a773d9f32a8c24ba94efe55f3963e35c3810d0ad85d02679fa2255c6bc381cd33f859757d21183ef69cd16bdf16ac7a68e36c804cc8d75a789d46b21afe233fd50f6c27551b87231c2bab44d81733829e926f71e2691a9a",
  "3.13": "edfebc7d94e44475929ef794:3d7f463208a795c1d9dea06d5e9916a8:24446642ee4638322516f2ad293aafb4fa7f1ed33dfe840e333102277e5de48b268b5e8f96799dfcc4099c2c82545b906cb78a0d9e1822aa17c3e20367bc343fd4e64dc08e93703c7d6eb8392d1a0918c09f04f146844222750d4da294849b1e354a025fab301f887de08ff9f83ea98e9491071893145992027a9d4550be3943ed6bb38a60a9134c7bab701bf9c5ff85157ec5847a89ea71cc2d412b24beb12115ed4d5c8bffc4a335cdc207fe7b4b08388d351191241436ed8341f273046e52a07cee4222d60cb8b1825a47971055656b4e44c3704fb7f9465315bff09e742fede04b785e851d4fbd649f2197e59ae226c0b2f98b",
  "3.14": "df510505b1613efdf0f408bf:5f02d3c31b4b41ed3847f9811a204992:95e6d44d9dc6992dc2d8b41d59f63481a0ad547e1cad0ff939bd5a9b105947c68aede666fdef5d74803825a752f53ee1912e5c2b4f6e81a727af5d739c2df11d385781d39555d3b122eda003256153933e9217956afd10b1f1db67eb5bc4a66af11d4b97e7a3d5c6aca909c4699599eca54a40b651b5f32d4fe4303351477445b69501375780ac286200dd96a1d0a9ac01f3abf59b7d4c07d8f6db06f3f9da0eb10afbce735c4966bb10f6662c63d95be390c6fe9e916c73d0241d13f48cdc4d85739451b6d5bcc66c13",
  "3.15": "55f528663c2b2c8f381892c2:9c759fc765076165204e33834fccd291:9eb1a68d3b309a8b24f4d3a7099ccb33a36097eb4d7222d0c5235ac0f99bd663b2088789f795dc44f758a0bfca725dd1ccbf5055778dedb38f9507ddf0d349fa279c1d1baab063d95e35b139030b58f3cb6ed9e1dcc64aeb8b639e8867af0f47a1510c500b40c1adcf3f133d9a114fcc4b071cc6278bc8f965add8ff54a04745aaa96004bfe3d7cdd3c164253e5b67d2dfb677d2792bd200b01891396a16d765e6d3aa126012eadd8cf88ddda977b294",
  "3.16": "c30310f27373c1314b561e79:f9f9c5710db10b923bcf6952ff949fba:1e79813fa39bd8d0a3ed565b92406fde2f76ba54cd18df2d36ff577b57a10246f4a11b5e05475dac8cabcaccd79100ed5b4323a9368dc7b545abe5be3eebd8e4083926cf6185713def4262e77c97642528ead109d0ff93af1ebcab00665e273bbbeff56e0011d9908d13dc1292319d5cecf495c79f33418fbbc0ff22a6901a9b3ba02bece1b95df18f75624e07fa732b6987a1b8ca8c28890629489f86b05bb4dc",
  "3.17": "5c463da7f34cf302efdbafbf:252d632b1694263ce0717fb44a3a0a88:ae6e246b94a66305ecb84936e77ee70ac8953e545e02c90d7572e8477929418ab06811f0e503813718b21de35d290de19ad74525a007dbbf55b1fc970dc312f7525483b5077a7cf242a197bb64f07f80165c09015525df2c00a9249fdd35666432d1c6ed20b79a8622adb886cf7f7af49e5ec8db16eaf472bd1f8c0cd1f4a97facbf1bb6c853e50283c23d0801eb92afe6475b8fa94300293ee65c05c480c14f4ea51b0a88a5891103848294d2ee3fe51d79a3c09ebb0fcdb677dd333c",
  "3.18": "1e50a569244fd52313ff6118:af7b60dfdf5bf58cfd4629f6f525a715:acef6b32d82d07dfdd6fa2577b7e260449d60f006c9c0c1b5b0247d658bb08b4f093b62c59e2b52aa9fa37ec6e1b165d8cc46a987f29179c98be45664c673a77",
  "3.19": "1862d5f0f98a9e8ed4efa07d:1ef32a7da070af43360a81e04d08e88f:7eecb7c936f7ca98b240236e4eb203527c8d9eec9d40d2ffe214cca1abff6e6c690ffe81d42cdc4842714198795c44d2b41949f34fd030d70dcee81faf6930861f0cd68f3cfecfc08b4563ea7aea6889e34dd9529881e8336cd7ff171020bcc9bae15fe878cb0fcffa3cd61c906a6fa4f34df597bf588cce1558a6d6fcd01af11b9da2ac63dc7fd7d2611d91a4012ab89075a8a6251c772d1522c6e525ddc9244b134d60e550b847b4c8f7963c5aff96f743664a49e3964c1cb7b63c83635fdfa995f165686b1fe02ff27e7aff9824e0d0ce7fe09a87830e0db0335f9764f92a45077b3d0f1918b1425487a182f9d651baf9ee51aa439c91f746a3c5b1b85083bb63805b83",
  "3.20": "c5afb25053cc9fbde6c89bef:52c198b22166d7a67582e3dce968febb:da940230db05e08c49bc0d398057dd7345d48ebc95e085cd2597e72481c50195ed8269c622570e2a508f13b86da6aaf7e5c687169a128de9636c6cd12113e72799c18b022a6b1de051cc4d6872688db17801d214ce91ec20ee1174218efe79aa3540b026661092281eac41befae38ca98b5461061bd11ecac498a92d4a0865cf447e4fded08c4565e3fbcbde8ea703ad4212f8091df6ef14a01f2dd9c6cde8ae6ebb366fd20f5b9ba0308f7940bf7c2c957f81d704b7f94c4c4319794cde9d184d7760ef42d129ae6c594f4540db020e8268b084868a7928338e9080c076d283b8b8533ca0bf5e8115203d85117697499bd440b7654f8473e46045168e",
  "3.21": "5454d66b6207c6637e29d05b:298707a53926c6fa774182502a37bda0:3edc7d190811c29f0cd14fd5fdd9048fec07ff50c63de129bd116c63f7bdba53147227340d1907530d01bcfccba741dd4bee81856c351e5f776460d2ef51492402b60ef2817be63b529630764e0622a640ff2f38fea415631a2d8b1f47b2acbf27d5501ba13f396ebb5bb22a87191659f903b2f9b73383826a176ca13a18c2d0d18267f1eb9fb3960fee8bf46efd76070286dd5f44c8243086e91660ec3635e68e5fed80d03134a582dfe5b0af711ef2b0c5465296289d54cb18092cd1fc69d014b090ea00730601eb63d1d0023093e1d2e236c3454b5115f943342d740db57a25a31bf36892fdbdc5ca1c152edeaee8a58e7b86ba757a3d727704f6d097f4b8f077c4c37a668b3b844925a1647cb6eef052642c8ab1f8857a3fd643909a79005a921b3a5849311348e8",
  "3.22": "333465b357d9d8b3f25373af:62b7141b92595d86315f0b9914acf634:6b3367dd41810a3cb21f6a674b421ea3a7312372e2b8840fee799ffcd8a8128aee13523231e28824830b61867a313fe7377abf7e45b8732a1dd52f114c3269b04da9bbf709627f5f9e961617841998302daeaa98e467a31db758b06f67b127908a46302581accc3821823204adb42d85da7366ef6e74f6bfe08e78fd209d82c3029568b49508bc052a10f698b4a597b4af2407fa6847271d9411ec19d3ee8941d9d597788aa634226a70f2b15ff002206729aee9bcece72800f729fb97590bd40fd3d6d9ef6ecb2b0b84d27b04953b7c8c6c6e6a6f06770f1ced153f11aaefbf29863f1862e46c4aee80c00c0286fa76ced60f286432c586f1c691c2dc6aa1b6b6933cea91101c50ce374e200fe257e4ce7ead736c04a55b04e88b5fea1b1b8873ae3231990630d02179495cee483210eaf2447d9bf68efecde7395b332a74dc578e976aa851267eef304716e30fd18815dc663a9f1dcf3d13d426eda793c9abdc37dd2e6b6333032af8ea68ee1e068a5cbe8f98e773b69c857b1d6f59163a30e938a2ebef476826adc609bf509e9775f85d2f534110273f643e8224195d189cbe6393bf7cceca9c373179d54a987e4168f03eca8222adf7bbe0e80f752a2383409ad0690a8d450f4c8d77fb5ad0ab1ad443c9dec2d2d500a842a35078ead4abc23c389c4c731dfb27604bd3d9583a5e7577158876b83e663812c09aff645e196c7bd5f11d0c3c35e229f5f08afa9864b60fe7362fcc7111f0e58df1123f29e4693cef18dcb8e0653cbc0e671ad305fed494ef3566351f2468964fb10a0608887816f80b2bae5163ec9806730650fc9da2c7d9b0db3ed694de1c622ab2312b49f57825b996527fe987bd3764da9e4207af525f6b8e2e639d485680087150f84072d926f89b853cbf81ae0aa249cf5547baf50f30a7a5341070a215e5c26263aa30656f8fa4a0956dbe08e4fd71cbc298d42b3b754eacba0835bb10b7ca2d6f078b4c5c7c2669a2293673d26a980a",
  "3.23": "cff2d54cc279fb6948102c8a:4d0ce4c6d19f4f0a8bd37b7f67b9280e:a8e9d75fc8f876e5e663f1e70a79901bc8d6f518e8c8d159b851d0f5e47570261f8ba3f7cbf4c0e46f9d174992e270bfa2f35f6b95835e05a6ff148acb68802cd1ac0966f947c8375a94944472bd2c71ef86deeb861f4d1939c0397816727385074ffcc5443cb6ee2f60028cccd59a02c15874a5c0e51ac53260593deec1f1a372e5e83a764e252e82825674017bf42ad6e835bd31e805c8a38fefac32b113faf20d48983005c4040bd8bdd59adcab816d872b0b68808d5825a9909ae70c6d1411f96af7cf3f23c429413e92a8c11d77b614a6dd99957904e65fdba2f4cad89d7389b0aee62c0bc2052fee66ca614c1719e2b3da444286c5449f21cb0d363169fdf437d78c5c53a74617208df3eec9da6ce0ffae4d0e8acd8650c8f8d36a78582af95a13",
  "3.24": "861efc7910c79d16547eb0f0:4c2283b141db5976198afce12a93ff94:e8209c89ad38f4924e9f67d4f578244953547054cd10b671bd84a21cb94c9c22e4d1bfc91e3d5bd0e0b18dc3436fc7985c7269b1ecfd51e048d130c32d9a24c21ee8595234a7fd1d24d897a20428d64c3017381e1acacbb4ee07809a129794fdbf886f304a556b2a4c0843ece5e8b06ed0f5d32bb413bfc839a9d060c49719300ec61e6565be0b0d6335e5bc35830e",
  "3.25": "126fd898b52bad57d9de2092:ba0d60d56830342560c0aa6566ff4a2a:03e82a66f45e7c729874c3d8d09aa50a6c13b9e5cda3f80ca1c11a26852163b9b8e0bafdd33f81fc28623020d667481fef3280f330d9028b41533629651d8f01f5e00aa14d9a070e658e2a9f6861a15104a82914c6866e1d8b0af697a792c348ed5e5fa0b26b80170dc9da02005632404141ea7d058fe798141fee437aab852947319f82c8bb1a4edb302ac7410e74bc5da9f7655e8cdd78f807fed0c487f5025f5d1c83983f26676b7763f48c86902c1c8d9a4da351b271c3c80353c7df1761f177dfeeeba517efbcf40de77fccbdf9557e85c31b252fd8649034c46a01bbf89f49629c77df0aae14fc03e9d9e849bc4c321091093f8e6bc9d2af918d3dd236d3351ebf3447bcf4c159e245a6e916b167f9a23d424e450ab3e720611d4a9c90741d522bad635b9baf85c166d77a739c",
  "3.26": "907cf931d8f5f60b699b90f4:7c141e82f83dee7f261f742ea20b1140:2008efce6f248a27dc19a224b0e728aaa927fa43409ba15c0c8b424a179cdf725e2dae775b2874972a5de9acc905bf629c660510a449603c3f695961e5b3914f633bce9fda3f02a1bc42cd3c07981a96c9265cdbe5334114d49063eb51f442c82b8b14db973ed088c1ba5ac55ed92f865f757469fab6fc888d2725be642010affb9dedfc720facf20ea5806ef11bb5b17543324e9dffbea66134",
  "3.27": "503dfb556d5acf9cdd47e095:35dea014be73d826f5df81ebfc67d7ee:95c01685c46cb52e462d08abbbd73571ab3d5c6c776743368d184931c4a9bc7880b8737f65ce97450aaab8bd6d43587a18cfe054200e7fb480babe34fc4b6cbf41cd6c6aa9d97381cbdf473eaada778741deb2b3b36b2ebbb3b5db483bfdbf5da914c3a4e6a030a6be09b7e044c04c0bee75dc786506ff101ec23b03c389b72e99982491b7459d1c74e5f342b19d6060812dd6ff9f79ec8931ddabafc3569fdc0e6423a74ffb4619a740266f1d55cb2fa006ca2999b87129bc34a670eb46efd20dd85b811186548155f229e540c3c2c0cfe59ee6177d4b85af691145ad9e70a40e87e55a321d4965a20e5cc1dcca0766ba8d61695313c4001674acee152fe3b85d41e191fb63b1de738203136afdcc18ae15b5cb3ab877a5046c",
  "3.28": "49ebf60c21682a81e8516d42:400eb85722b84103aae1d660ef10c088:eae98c906af8062a7525a27f655f2b8d9145d1a4d7303962ce876e9c66044b57c06da8b06d02a3edad8352c9551ee39a09a69dcca2142915d4714c933ba49847767f83673b46e15a0a545b30586bd3603fc5e89bae8f58b3e4f4c9daf9ea53ae8b4a15b6f713756f891300651744dea05844",
  "3.29": "c549822ee8c5f7c60fe54a92:681859ab77d39b967bdd88b733103021:67287a00c8a44b0cb3138ed0600867c1d70fea4ea718dad1c4805ab86bb408902fd2fef700c9709735656ad849f41c460267c21bc36bc74f59c5e2a78eb2d371487646ac20bab659457f42ba5cc19836e344e2e59754da62667754f421933b69da49da1838e273acc28c203123101fd1fdf030e411a41ecc0ed6830a1e68a16c87d3712a3ba35e62c5d976585f32fb53f0f20ee46f9eeb6402efc00969c4c87e07dcfb87df0939d2af3f5097fac2f2b7b7dbdd5f3dba4c6ab32a2a75aa65a47d12333ba6246112b0b2fe4c987ca0d5e28c165c93af93e8d5efe97bfcba",
  "3.30": "3e1c70703f585b842b74be5d:97704bcdb25b9914f0252759940773c6:942e818e9e364a7584d855feb534bcd594e15bf99478e8a3a58b1dc3834f0e3aba878d5ef1a4a5182afd5eba83833dc775bb100b2cbbf30b130b642f786dc26bff2b700e567c2b6dc6e6722755acfaf3aaa1f0bbf4c0d23a941f38cf0805abda08f4698ac0cc28731edbffa613fe7e60c160900564ddbe5be5b92eea62924460f07e6cf493121869ed7e4fe592cd1cad9388f9c27f",
  "3.31": "6c0c563c53bf9e470b65fe2a:1bdca46db8d87addaac0d5be060b763d:6ceac4cbf614e81692966d33972efa28891aefd8f71661adcfba8f8ea188cfa563a4f82c745cdb582c1638a81b60fd3cf9224ab2b80541ffbde5be783deb08dae095bc3fbe80d3633a9abc549b537233847044ee5080851a79699872bd1dc60290b86718a084c4f54ff57f8cf37f6585487578f798bfcfdee676f8a2b15529d83cdfcb3c60937f141500a8ec2d24d003388d2483d39030d46737d940cb166dc3b078d791c754008384267e88e59e35a2f764b8e8e0e04a7db0efef26a1b855955ba2f03098d88538cfac3f41acb7c7a6320cd7b9377969c59a5a6c0eb356298dc51f17e75ad2a2fceff6b2a6390b6f1d1a9a7043aba6dfb2bd65f8c5a2da59c97b3dbce89a7aa87db38eb149a82568e902950be93bc024fff224cad2106f5b85ca42f4366e7629e341c3a7489601481778eab0fc1a8f3653ca1b0d5276a19498a0efe61a92a0f717af33b5bc269ea80faa",
  "3.32": "768efbf68102208afc94ac8a:24682b00abeab57d090206f51aae1672:988ed0dfaf09aec67a262d0b681c71b09b55652f713994a77fab171599a247591bd7b5af2a1c4c497204eaf5ba6582a99b92a7db1294d592048cd4a906199175831efc7e5fccb578f5ff6028cba08626ff06690434a1ddce5a2a133be22b692de32a5cf5a6d02411dde12a5b361751658e846c24c2c06092527d4ff665f605d3771e762a440954e738680b58a4017ac4af9d5bdfbc7f71ecc95be2fe9d8370599ae5f2fbbf219ce21488d1902dc81d298bc3af1e42c20d73a5cdb9a4042f368544b454657221daa2aed4fc3e80c8f4e1dea4341777d0f77599145ae9b86637d8955b9b168c36a0f5590966d7db7fc75fe9b433429a743cb5eac0eadf4cdd455674051278293522b2179c15fad7325829b2b9ec988f0255e6ed4b7189aafd3e01685d16cf2276558daf87384717efb34da64206e02ce877000dbe6688330f97222838233edc0e4dcbb3e897d26e0ff6492bcb1645f5d3cf8e5578729516cc1073aae5bbeed073cc74215bf99413a4a9d67c66fcf2da18a0dfbaa1f5e3581a5eb40b2acb36d5a19f5862be4c875e939eb9ad4190f13cf6ff97787b8d7062304406470eaaac19e9b93efb5aa731bd0ca9a5f89cb20e5a6c7a9550eae8dcdb0769789d82bfbfae8383a7e9978f1a699cdf99ce750f3f73003bfb0b9cbfd4e7fdb8ffd8d00e346c731aca128e20b1f45670bac9a5c7e0d73f145cdcc4e6a5421a0143e65133146994ae751755aec88c5896cc3e0bd27e4b52f2c73ff5ba",
  "3.33": "205641dfec63479efccc7124:44b08d1409f7d123bff07888af309313:73e3ef88dea0bf70037289c7caa9ff5158749487f15bb4e6e6137f3328cd8fa339a390cbf85e6f2118af4abc5a8a2cc956ee55144e3b2f3cf5e0fde163e2051ac1c22174e77f95a5323d4b9f05256fd8798751d400bbf974609c62b763ad44a71c88468af0b788ca5740ce468fe9206c72943f1f9fa40d3ad715685ebe2f650230dd470430a7a978be8279809af6c4a05722f2c587",
  "3.34": "d885eb27bf67df8cbc4e31dc:d3b047629fa3af36094a9e35ddb6688a:7d5ad060bfe0b7a1c7da77d2e5747dfbbeb566727db8cf6c225016607bd6ee1305c892fbd2c2c1e7835d246773f03ee53099ab13f14ff9fb6d3662bd2f6a490e8054abe72b8a75594c443a4dde22f1510a26d60183df9c4954156a09cd233f5b2134b2cb6b2e328b36b6dcd0fda0f2ec290d7273fee53bec1a6c79c20185b0ada7b209e37f346c451b987b4ade456999234084e84da6bd9fa935056fd9acfc1885c0cde529fa7bb7",
  "3.35": "c02cf9476a39136a4485c21c:ea5a27d9c3e750c38d17d0638378f2bb:b856ac79776fa9a46b93b87b1ad7f0b738e63c65f2a78c6ffc83688b01d41ac3983eb537f117208cf41d8e521e9a6c865846cde01bd672f7bd853d04b87abdaf2e5d48c394b47510e7c95fc686da7768900b231c020b4fdc49207c5b63ad60b8b52158acaecedfae8dbafff4cb1af336708757c60ff26cc67d55be7e2cbd20696e01e0dffa1926a590d6f7f73ffe0b088f7adacfcd5c6233e01828f2d222851b7a7e4e0dd4030fedac17b5b48f81f056ba91c130df8d32acd238b72060de5e1fcd02a95be213f0e22665ac1343e40e460935e94b59f786a310fd45e34521adf79284d25e6e87a94d51d9c1c16538e4238c82b5f45b1f3721",
  "3.36": "57231b487f5a74b31822f6bb:82329290457d9b3d073e1794eb43c052:52171e20f0505357abe26060ecd79f0bf299be856073b08a96a1d39b25b3b010a485543016c7d36d46a475d4e28ce133e7046e2c51e7ecdfe42773d29cdc64ca0578f3be2b103f39ac28cfe7e5f9e477667a82ac08a84950d137c0256da2453996dbddb78464aa660729c6eef2d42cc0c915999a82ec14b9b8cd8c2ebad8ec6f33ef2b20c995eb768748bbb36fff7bfdca41df6fa5a933df0db310ca41a69e3822398631e57188e4b261b2cd68068ac25c792a34050eddebb19d36d5800968b88e141bf8babe0dc0bb21f7e6171324a1064f74caf2109ebdb39192722aecc455955da1de41994d741e8ffc16eb30eb9349f2243c89f00866763fd64370f8e1117ab6b15cd78f3044e79867d5efb859d8ed62d8fd656ecb425b80df0dc93cb297dddd0821e3addd68bdfd7979ce414630388940cc9804e1cdb6cc68ea2e6b339336dc607e9b4607a68d5fd02fcbaabfcf554f5848added7ff389175cc8fd27f798efccd862c4bf3a67b0a7431daa91c4ba777667cb48990e73fc1ff73ee977615f21aabb471583e1e52aca58430e7f60d78ebbf3a5d7c41216d62528a45f4e472144b75860f6e7bfdc5b261ae67ef",
  "3.37": "d3c765d89aba3f2428ca0e00:7eef2de04cc640c2d6dfe7db82f54db2:5cd944bb11cda6f53a33bc026ff2fcc0925936101c8337194ad56a8f40ed9c4cc514919818183ff30d8b0b7e4fb4e7880bc1d8acc5cfd9f067b88de394a555ac51665abde4c6f4c238d5722403131b809b04dc8f680a8c25bea3b5dd9f579a67304a0097dedfa0435ed1265c80955ad8764fef6b1023f07aaf4b14105506303c5f2b5b53f0afe5e12e31abaccad64a49cfe0ca86c73b36d1f715f96fc58f9719",
  "3.38": "e927058bd7ae94cb7269b1cb:230dd8e4b8fde25b2fee64dbcf959b72:e51ebd1710078d9cf6b380347a8f28bbd42377348791b0b6d3f743b3c48ee4d729bad6fbc1a3e14615689ab59b45f7c0f8eef8e7a842c557c34a2ea3d64c8b22d5c89d49a283bed2cb7d567c9f45479d43a65bca7023426c7057c203ea6272edd5b6fda9a08dc1d30a8ab3dcfe645b90fe89dc4c90f4481d8d2cc036a4d8faa84e69716a198db9457f6e8584f2f8414e31fa3894845869caf0c85c041310f67c8813776e2f97d64f0c346c2e0e567d8466fe79ef527c18e20bcafb4362f9a889c6723decaba4052beff55324fd9f9e43402bd98dd8ba83f43ef51f4f861407e4cb5a913358b5e943b99cb830dd25ec1991e211c0ff7ff6c55a305f9c02fbdab0ed562efdba2349636bfe41f0414f9d414433ae66c56bc05982635644ad7317d686e3b732f083535c1d9e9592168429667e8fa207d55396eba764cf92e27649577eddd894cf12b07e47c9",
  "3.39": "6299dc57cd8cb39e67a18c34:e2e05e318f0d2bc1f72b97192fdfd3ec:8fedfd556e6c611102489079a8a7edfd89b7a18cb5af7835de12952cff22ce3bfe93a6c819c2c07ebb6eb93ae1e5392e63de7afc131e0e02fa8b19b7fec40594c5e92a7ee6e96f4c8cc24cecf28a0134157fe5fdcee358600ec0acadc4329bda8adb4e14c317ba6c12a264c968b23daa243a0b367f0c75c65cf189b3dde7f30a9ee1f88aa5e1fa72d84093aadc8fa86b9f6a59aee349fede56c49d63888a5b82aca56207e052f81149e4e5b7dc80a83d6a79414fcd0f8ac3577fec36c03a7db634c9c7a53a517f36916764267039857b5053f9c840fb4c11419afa5fb86b7fa939fc0bd21a001572963bcfca9d063c0ca9a91df0436c24ae56281fe6864c1884804f85af8d64e9b19cb29e0495e04d8f0aaea89143fe81de25f0b90d9fedb168242d74ee37f76aefbdd6cfc33aaca2a81408efa4382e52330d392183f12712f37ec967d8519339141945c8db4c9b52ee712f6a867e0e7885a2bfe002a4565f10f6d1d2f35441803cc7fd9aa6eae3c8dadc7eb1d0d11bbbd58d0eb70823e23e155d58e5797fbdc80664e20761adb19d520a376a1a5c4a4e63d1177852313025c5251edfdd316166d83121b3d949a916345630f307d998511142de60cb62ad36710c467398d803df15b29d5b25707315a90ea4bf146a430098dacaeb49fa5b5b68cb94fd6fa1d8f398ca08a780a402e33a90eb9c6801ed6bb3eb642f22b1f2364f551a050930bbd88112b155a468a5d3ec4ac0fe4b6a7a78739a8c99bfc072eeba537f4ac9269d4199f30a3e142594304cc83a5a4aa37ad911d53e533a893b8b1807314454c92eaa0a2fbe950dc5d2362d2a82a1b99150ef66e2f7f7289114c12bd88c3628ed867f747d2fd8ae72",
  "3.40": "98427d6c8c52f430c397422d:170974a08ed3d431a581d926129ae232:44ee94c70a050099002170fcb4615e7e52b2c36ceb05761106cc1880e8946b1bcf642bf174c19f0e8331e5567401ecccd67e87ea3bfb0361967147a86158cc773251f7ff9393fefb2f3bee50d04dc50ffc3353b2d15940a320148fe2f9baf96cb28b895e5f05bf145104135962f00da24c54b1c849c65bff064096307ec552860a2c8f38fff40babf0971c2438de325804dcea91cd691823e020fb67050ed01368d9ca65b643a85011",
  "3.41": "93844297812921cf059cee13:df819a18f2f587c229b203b97139fd33:edc62d8b226f65b0982c67b71e12c0011eb849a40fdcd92d07f6bff2af9c75f215a762496d945ef136c097e9d1da16676f799510fcdb907b0f7e32",
  "3.42": "9c45097c347f59fd1ba68f07:385cc01bd7ed899859c975990496ece4:b4eab0d60dff871a16fafb7cff6c1602f0a6b0e405ed173cf3afd3c3064f4fcebd65ab5f2f2be01acde81e295cee2f906ae3d2dc239b582dcb7cd77f2cb63093d71f79e398e70ef53812b47c1b8ca9da11557ddf1bae3a597230a0e7dfff18d4db13047eb81a10ff885b996ab5413a8f7159e407651a826adff630a6cc0e65042907a69bf625ca8815e93c8d7664348cdcaccadeb283ecce76c203b2a007723c3205841062785d5b93219e430e624a793e9b6db0d0784a33a7b535fdf3d895a1891ba714edb8e91dc430612c2b273ef86b5964fac31d708bd6046067d0d52762f033714ea5",
  "4.1": "8b8725e9dacc030278802364:0b3027b8a2769292ffcacf40332f2307:c28d847304e25748814f6b3015f63902d75f4bfae6945877088811d51af01a1759505d420bf09c830b42c1057e4afde53a241a25ea176139f2d348df6126f4a07c052de603231bc61887bf516e60d4a123ec80",
  "4.2": "d795f576bc247d297cb656b8:e8cb7b9d8ef14ca8e3b734156883294a:ae8df3b422719bd00aa717863dc7aa503bac90fa1ff3c7e7f2e4fe33f4580adfe0661d6de332f52b2ff4a3ec9f4f1b57d2aa856eba0fb3591b2976a137478ff69cf780a1f6956176efd557df61abb77831bea84a5e069d40dd2314a4216ffffe65dac5ccc1ffa00b511423561ee296b81243e5623b6382a0f3fcc406a9a3e1238399f788771daa25bbd33b1634d79097c568b79497045006a02503067bacd6b0a246e6144f62f1792e0fa91e",
  "4.3": "47204cacb1ea01430312164c:1cfe11660d396a323e0be172a88dd5da:d404a2f7d5fdf673dbdfd543a46aad3a8b78137e46daa077e693f6b47c9640b32ce52165c391744b1da0c9a262e2c5fbabfbd055177971c7cc19bd57a14462573f5a5dfad069e5dc72081349ad8b6829bd95a6a07982b8d3cec6390fbc40440874a17987fe5e2f2b4641419d47ad7ac2a05c286b3085a461442b4ae3b9c167bfcbce5acc4ce9052dfb3c899ba058cdc15d319872706ac7da47084120724410e2305bdac7c89db91cbd922072e40fe04006883e916f894b6805d2fff580d2fec7f924824c2752439896f9c71a425fcff103b8186090ff6debf87f9db2ab5b47388a88b139e871074dfc68905bd753828806ebbedee8a899649bf396418c44e165f066698b354bbe04ec246edfd9de257813dd091dd5805b4f5c68a7d2da560ed03be2c42d8021531129241a37bea55d36",
  "4.4": "ee1cd82bf17dfc76eba9c668:23cd0332b152ec2cf4e8b21e5b9ed4ed:6206d9e0e1a6e1859e2f35360aae70d9931088b4514727c1e3d3753fc62689a8fead979e020902126e07c006196c23c2b9e06d93b5275d7314e8ecfb825db1bfe0aedeb300f5dd3712fb5eb72bffa08d9cba8522bac0bbbc68f4d0fb1bebb328ee838605c7890af09b234a02a61eaf36ef83cbb19ae5a58b80d468ddb16194b8666129cdffe8d0f6598caad8fa4bf4d4c530462641573743ba2b201e6aeb572f3c95d0e7a2c95dd3491c9974fa42385d22ba88cd1e8c61c115540fc8c79e011b65b149be0680126cbdd7058d0a551cda353faea8741bc5d40cbbe02477e95be939b8d02be492b54ebff3484062d2db4d63e0df97c8e2e8d2158bde7dc8bad1c176afd05bb50aba2c622ff5af468d4c7b11d3279090804db3cf68c49eacca5f",
  "4.5": "7339f8f20ae04fbb7bf7390f:d9441cc70afa66d1db2bbff94c092c2c:4f20a09f1ad0749fcd7d05113b331bd9ecaa995919243eacbf6df41b1f56134c4f18d1f29817bf87d1496e5b6839d48e125ba2978efc1f4bf30232e6ab0a0de0a4b41d3a84bcd4263175b3739ff8dcc75c6b5f3b138c6bbf053acd8ca9d72e15c80015d4b8468d7e26611e700e65581a4902e9f540be475cca06367cc26dd61ee1f57f0251eadd06e79184fa6f9d2af5845ab6754ca15c2c1bbbb96bef1c64e7c7065c7e3dd070f1cd60ce24f36f4b20aafea8a73e7daf4ce7ed19789a6550449f7e1b623ae2cd24c4ccbc531586d0a07a7ff942c8ec75679820336a0212929f9bd18e59db8a6913b44b6aee26327b31d08a2749e58eceab97e65ebca457eeccb7559b5d5ec8adaafeb06595f09f840c3a749c4236850991233c504ee9d44c087bf7b4",
  "4.6": "dd4c4139d1274e045cd43e7f:4223e2a482b0d029d783cb392f22bae7:e07d065b7c6137354a23056d5bbb25f7149dc8a066c9b8bb0b419de0a254d49d5a5742b38272356bd6158893c9e7609241021531dbfe9dbd9882bc0e619fd9318f0a24e73389048b7d503091605ec05e5a0d77e15a24f973b6118a2a78501b31",
  "4.7": "7dcacda97d75642d0ca2bbe1:6b874608845611c532ae8180d23a73d1:a1d975b8cc94e98fe5e086ea627a967a5e7e201077643fb0157cd67f6af8cf54947dfa8902aedc1bf027ecde9e2472895ebfd46607f6f6f99eb1e295e4f20e034b33b3381fda10a7b4e6c49c557ab41611a36ac73c2f7929bd1bc0e824c86aaee3952ce2",
  "4.8": "cb47dfe58fdf13090e68bb86:19ecb77be4284dd3c2edeb65fadae848:10a8f613dfaf45685c7c6954c39787a0f30e59d40a93bf93e0cf96fb6e3b1fea31effd094aeedd12a60411ef50eab46bec30fab3de3d4ae02b97ab8e2d8cd49fc985a54a736d3408f701e29dcde6ebd59cb032af9875389416675b3e70c09eb468a09bca2cca777216235914d260cb082231f92e2ed8c4190ec09e41708d0a8ec91737a3140597eab029fb773cc99d64b0f7761ad22fa19cba5b1b779006bbd13b4539de5174865d340d9a52881f4be886ec001cc172f64ebf81195e0c1b40582ae656739fd4acd99e82cf629f4cf05bb3d01cd81384467414ceab51ff5d93a11de464eefd6d9b8b520ad7b7481ee36c954fa10484e21ac850e145663eb38018dbfcda26f48a0a51e9fc43e6967726c68b26532561247289123577e094dfda9bfcef62fe2308929fae7bcc728a2283dad6605fa7549bd4feb791dc09ee2f18bcb87c33966f467f60b8010e6385863552cb9508d5322d9387cbc5dbeed09b03233d37d47e6a1ff73c12687f6c3879add3d35eee820f64fa5f1e25ddb35b69216fb294a87ecdd4c7316fcf8e2d19de1ece0ac4fb3eb317dd593d8b2c3d1545a59d243117264f647d1f0cdb111067f36a829c725b5366e6f0f5aee04b48beb172bf9f0cec4cb8a2a6822cb126180265c5555a64",
  "4.9": "30f3b04fc9dcbc7b8a4ba7bd:5b6a6edfeb96ad1595252c8bc582efaa:32141b03a14596e74893badb6a62b671a05eec99abc22e3eb1f4dd65423342cc053efbaac2e0a01f75dc245dd23ee96f173878b75a3d76df91fe9656b9913c72734cee87ee13c248194ef858f99153a02cef82",
  "4.10": "e90cb2afaac1213c4fadbf35:703b499663e4f85a757ea291653d4588:db970531f21bea35af1752cc147b38a8acd9b6037afd20e67d37737ceef5fed750e597324e7723cbd81892d7608f9f0218f24d95d11709af960f80cfc990e8be7b1064c6d697506bb9495145a55f1619592c757198e77ec1f6b2eade814f00b0c8fcfdda5749573063f1556e8303d3a04e72279503a8bef0be36bec62b358ce2c82c330c2a7994955f1aea4dcbe7ed912539d9c5e1202cfc997661ca865e2f1c4bcaa6fa65a88d88a6b55bd619d6278458d9c483148a148d32ce83012bb1fdfd78ed7b49e394e2",
  "4.11": "0a814884d3659a0db25c9108:5d01278395a4a95f8af0a7b937ad48bd:b5bc16e73d983854b333512d2d0e3fb2189ac22393f5c24aec00e0878d5f744d09bc3aaf61d0010571e291a394f6c96ff6d826bdca464d2e2e908c9b30128e4699d7e247c0bc835a8d962a950ee0b94d2535567b9ea03ba29ddfc1a6044d14e767ac6ea4a256b193e2bb86ebe03ac694d16f0c51e61ecddbb9d8239a0c3f5a44fe9a0abb22374721569bbce2757a963ad7a5df2d0c776e625c45a11e7e55a1ccb60af446163d3918b3045f272c38a6bd9b9098f384304e85fd82caeae84243ae794ef01bea0c5d4399a5ff220401c2f4e4701ffe55bb47b3c40b4d11fd05c868458b23fa60bc80d6d3b9b831dbb0de2090ea042072a2f6a35bb16d651fcec718f721a4f9716a7579afe15a1b54b04493e8c5f19412a5c9b2da8f666adb5581c5d499c83d6c4d22b05dbefedbd170fba07d07ff9860da41faa7d21ca1897d072f40e07f8f48af46c2761c153dd30bf6c70339f224b4dda6fee8f68e4dfdc6ee08bc29e31c7a45579f9c0f8c5f93380bfbf8efdb70581002ecbd4c91a163d74e728a9123fccc66963ab47c80571cd55d7fdde218e70c9f34585ce8702fc922010414cc198db8c59c46342d22234266f1a29545e48071a6eb116d9d9033c7a8e2556fe5bf422464b4f45f37adc64b225bc82eb297778260c5c1e06bf96a68794c69556b351d6424600c6c89a36de3933534369930c6758e13578c36a8b4e537bf89d29510fa9d3ed1da929f56e97724c58479104704921ef60d92e33bc0fde8f10c72",
  "4.12": "7bedbec7e959a3e0535605d0:634015e4aa0be6d89e974643b13d5756:e8b33d92de792357c26a77c195494f5cc824f6a6d0662d2717bd286ae3b1ba7548bc5f14f5d424ee5340d6c6f3fc0c9231441a1ab8d72e2b0b7c2b2497d77f5811dede3ab7752e766a627cb149a19e3e6562284100007325ddedff503e3cb98cb418392b94dfce60b2f2e6d50ae65983824af1f57de93a0f8dc278058d59a33a42d39449480eb023ab9cd51792bb96a661c35bc88f694033f2c20a635b432a6ed7a59dcda64a88867f8e9694751c003bf6c20eb75e1a404c4036b16a6d45ab80819ec8bf4880368576161d442faffb317ccc6f76f6327723ed4617f3ea88e2270a167c7abf4ad81c8a03f19c5dc33a3ef6e81136bc2cfdac5ac25271a893f18317ee4df28d",
  "4.13": "a974515c2bb83ea63a8432f7:469a7e4e4a7ca847ec2a002a7159fe44:c5c433b8e4ba7492a6563355ba771e80b3c8c7209c3101e7de67e1deaa2c9363bfb48e38c059f508d5019e0b95aeff9ff020fc92c66fe9e6878cdb34798afba8b6e49360e0a0564a53474837f3b0ab1dc9be3da643f39da0286195a86e924c4863951f343a91015a25cec84439e221d46cb74c005ed2d446276074840c772eb6f4a2ce0c5891b36fa93d39cec249d49acdd125a7b70febc1",
  "4.14": "b80ea0e137d52a6cb11633cd:da5c3d7c349e0943da33681a547db885:6daf1c4d82f6a984f216676410267d2856826b64e281dca24602740bf25b8694538379b0a7cd14e6706d434c742f511bfe168e5f21c8e378a2aaf32ebf59c3cede2c0557d48b1fea9708272466795121014de959c9647ab50f3b710af052bd7c64ee35ace5f3f5157b670915df66df5c3d15a6aa2354944c395cba1f8a94c4dd1a0d30c81430f10e428b42cff9c69c778076c60c0d2d6ad71d98ef1ef9f33de5e09f82a7d9bf46229e5ea42c12c62229d413d5b680d45a6c6a55697304400bdd7ad81168ce47a18400e1bc2d449afbcf65801d00ceb219705e8abe096161e5ece737c03272cc7842dfcbe62ea260b90ba11cbc5e938fd2d7b783f69ff85da646e6d9d95974c1584dbd289d16dfbeb54649465a4de5061771ca480d8fb40912dd225a",
  "4.15": "0548dbd6055aa9113c6fa22b:b97c3aaa86bbb94fe2f098f1e94e047e:d4c20ef0566caca38be11ce88379d777b4c81fb250e47826cae0712dd3da6496a0e6bf0752647ee7f6aa6bfe23c6c1610f148f378c664a2b773173c7b7d7e76cf466dca6d7f6fbcc6a477b2bdbf7c5583f835b0d23a992587665908d7b7c1e56c2e024104edb84a4ab79e501cb3c50b3144edf1cc976a95261e57d544aa346260e41e21166df9b09131649ed523e94dd59ed09eedc960fc434d1ee591b8d114e4c3a42614cf1a6c26cd39ce1d144cd9e56dbd0b1269e5d24e8998c9560adf844e38292584b0de187880dde459bfa12c12e7a70bb4982fe80c33bebd9d5d2c50259adfa0ce3f397cb45158611662f00c00eccc1c9c43134ddfeb028f437657d20f62c94ab87daf5c16757cc0c6c9f6857a5ca815aae39eff8e28608acf2a013d4fc5975bbbbec00e8ab8ca3b87f0f2aec0bb7efaf8bc7235795b6cfa9d6a108bc951f45712a217e9902e3fc31f947cd05b6c73c7db2fcf4120926c9191ea6113722c9776c1d54015301e01ff71c73372c62ded2fbf614f99ce12a16b30370088591d7f4c72b4b055c4f7494e5e1035c8493306255d7b7cb8ed991caff7d4a4815732e57fc4eefdf0b2968eacb8592e2da1d8b873e42b8cb741b804eb482a57b39726bffd253d17e33da97ce46d6e64662774150cfd01912f1c522cd70e65270e45109da6ff9872a890f56919ea4ad96b054f1f17079f39db9b1545b5b0027585c5e9cfebe2436bc29538aecc4c5f1cb34c35208ee956f8a53d20d8afc5cba5bd082ceed3e7917c41a8089dcd97a6afc4451c7b576864c4c74bae4a217af51ce2cf39dbe95d9befee3c6c7279bc0e18ad02ed4d3457a4b9559f191c108c0c9331298eee6385cb772def70863d55420edd98d41b0159b51466a6702e6b357467487706483b4605b089d1b9e80da26030328df80612641bb204d284798e6b7cac10dfb9e2748c22e6bb55d02455f279f2a71",
  "4.16": "d59e651dd91615e1153e3942:127b594b3e836c9d0894ed846114a4cb:bf9fbaa0e2921443f4318f9da77785dc17f2b05e2ec495f7228a98544603d920b0fd398743dde6178ba580d5c5a064aa1b531077e4dc9b62993821fa62a6c98ce0820d37b71bf6fdedfef69e5e12357b4cf8318a0410b3b52a4bede24245b788aa33051c9883c98587",
  "4.17": "4f766f3ae9a0f5bd082a8d05:23591ddadab09e6e057e584a544f93c8:1e2473ec53e60a1aafffa05c088a10a6ac9626b977978d106776ecefe52c70441ab0730abe97313cf7f99e506b99a27f8314aec6fd0a53ffb15a4a7a75b03ffd83c22461178b5019be60a571342c9d7c169f86e1fff6a15389a82b37da4fab205bd2fcfb568cd178c419a0ad289d84b7ede1bed2e988fa2a55bf61492ea50cbc8b22cc171d9829fa8dc666f8ac5b5e3c908db6c6fad4eede78999bbab0e730b96849c1f326eb181785e285fb5a9caed7",
  "4.18": "c440c6d4ee8f0a9922ef4610:ada9c927d37efdb85737800b93b46450:0f66caf5b99d40e173fc72c1273557af6d7b282d8c466b4e73cddb9bf43a460c97ad2f93527ae0794508bcf7b52ec96e21aa92cf1c4101dcc8d61dd5951d7a67acc75e9c4d73de55dda8ba284a8a0e77dd12beb4e024978128d1d28885692c1c8be42ed4bc9db5857e032abcbf73b3f1a48a642bcca779a437c4452d12ed402dede2cf39770d7f504ff0f8fe1261fb5049d93d15f8b25b271869581b27334727d4e589f289c5f3bbe6f22c3fda9996ecdab50d20e52d8add8ad2696a9c758e3f9d35c6d28114894c00ccbd2319f935abd58b43108b8c3b25646024acade6f135b3c2ac74f6383ad308a935b66654d9b4d99e0e8c1aa52770eb28ead6ea90237fa8ff6161fd157ed4757c4a4f0d88b83491faa7281de40e9c9cc76bb572ac7bc43910e13de6054b67bd41e2280f92991db4a4c7e710e0421cf5b76f032620a26eb63fd67f82f0ec2d5ccf2d323639c646a0d2bff5a02be0d11a7041",
  "4.19": "9c49d95dd51d6cc9e3ca8c20:5759fda8107d90f4358d3b9128acdb14:79a1a702b56593f8d97eecffe1acde17a850ab71e90154e7f74fcd12ab542ae1be16bfb8f547c4576fd67240e7465ad61ea4e2cd87b3f77b3910db6ba5c67c728fb3bf949b32b54fc6d11ff862",
  "4.20": "3dfd2308997e158728e256a2:d97c55bd4e05529836963b38a1e2097b:ced733d08a73555e340c9dd8e80cb44643f007a7a226f2c9416081366e00ec19af0dc2febdf51967bc9ae6b3abc963f5ccd5031e69c7be15ec1f9188516ea185436c8c940993d82badf59741d06c8b208ff08f46063de8fd8e16e5c889ec7548d28c081cc7d4a39a4136fd5945ba2045fbb068610f39413c7fb5268d5346535be9a1e96a14fe6bd1fdf28f0dd21ed47dc7096f8ca9623702198987c56c1cc9ac9bcaa974f4e9626f63a9ea7bfcfbedc6230fe2214328a8a1b7c88332",
  "4.21": "ce7765d2d1fa7551369d6c58:3ec4634023cf4d41741d057c4219a482:514b09b58bf2573805a1b2e7360f0bb6d21195cdeee075df4ee97c30a09a72f7983e653e880160735763d2dfec72f739d8677cfa698406a9151d7a2ba7959a7a026b6f6bdd30134964712cb091c18e0a0c81eb667fd3c0eb297fc56fe4ff4cca717fd360f8bb795a87fb3e8d7b66093ae084b8ff67ff6d4a4263c1ff9f15de7bc11bf8008b16c1b111e63d443fd164517ab3fa7339020dd2e3932f3980b4933e201c5621f30093586c2276ab64e62cf1c2d3899f23986a3d5a5be535b6fc461b4b90dee8881f495ce9bc27ae13b7a1ba5139b85b6e1da305c2b1a614250eb641184629193ec68468eaa84b684a265cbc5e15d3b144082c19df722c8d79e235948c3f83b19210e50715de208e093c9d7e8986bf9ccd0566cf9de9f745402fa45156ded181ff81b7a6bbe23370b5e0e85f09470aaeadc874d9190ff44e36baab1f5ae32caeee08403e68cf",
  "4.22": "940af6c6a61cc8417335ee1e:39f1d02c71835f0e301553b71a1c8438:493d9558c8bcbacdd17690f79ef70f44e58268ba375eb087ac70d6a4666df30f9fc13108eecffa618b92863ee5bcac35def62e68eb34901758be08b78e9af8f27626478531f25f5d350395154bf6c26c0c83149c6c1d0a60ab82d6c5276a1269b9b01ec41d6faa9ea3ed09eec85bb09dcad8baf4b3b867bdc2ac158acfb9bbefa3a792eb9812bc7dfb25538b83a917259657693bdc89f9a5f3c5be47dccb42a373a352ae11a7e10c20d1364cb6064c0e7d014b828a47566ceac8e203af",
  "4.23": "769c1fe22ccdc80de8c1c80e:a8389a2e8c1239343cd3006aac2383aa:1f203af7b60965d767947cf6c4a22b1420d6446fc702e6c06caa479d0496ed54afb87a33021a2a2093feddbe73bc38181b6bcbc6934651b3aad0193fa07ee581259a989089a3e5e3e228c5f9ca5a374356362f33255343dee393626da369a71e562f9191b0b5da51e5cecc6f3a4258b366f299357f591a804ddbbd70eae84d028f17cad6d5af52e346e0815df46929d4055a9ab7c1c5fb76ad528d69c37e86321fec168a51a93faf3502d08ed381e2f9d5f3de5067450be897317a6b7ed74ffdcb9f44dccc53698f3f34f1577a784236e2cf3c253abf3074cc4bb308b1731e2b3f98dbbc1310aab06b04758d8f115e077516f21cbe67a9",
  "4.24": "b78ad180e1a208666f6de1d3:597f93a05c2bb49f9b8864d6674cd52a:b9ff2f77c5154753ee0179954f08dfa2f26b5185cef25037bd7d048c7de129b383da745045487ef67ec2a72bcb5fda4b155732522190264862382b3e585d6cd3a4172835c894e80d180ed6fe77bbb5cd84f4c37cc903b11f9e430bbd2ceb160d9541bf66df72076ac19a979cc1bb80a1f8311055179487508778ea9527a72e30128a0a754780a21069d543a788e0657206275f8d6c7bb31ab7602f5f10d4c21a959d019f65e47f07b1f664962d746673c59013687a66810958e4bb9a568fa31e8f82af78243de8d937be28601376b62282efc37eabd4e0f9f2562f950be170489c2ce9fbd5d508886c7be053010ec2a912a95a3ce5c0f572e6f9839023d705f25d6efeddeb00beafd2f6717f0785173314c3b535c41cf425379cde2c2568a00999bb02fbfae77ad28c0f4ff995cf0f50807f204f",
  "4.25": "4d9f44aad6fac03f8b4a1004:84276f8ce3477c8b73bd72d692365c77:52808c68b82d6e4a0f3c74cf47415ca9cceba0e5192ae144954fb6fa63c5cd321abf0c204548f1b8385a233c32d5f5d125ca02d49cfe81962541fed9db14405c7912e2e8d2816b075df3c70202bda90a9126c95172135b68eb063bf17adc3d24acd8540db4b0ce6d8662e75ef729fda251bd9436a93a8e7bb129ce44535099e0921d321555eae07688dcdbc20272fef6f2f4034886023eefd962fdd7c842438c4f38ef7794544764f311211ca0a2ffe947f3614b5b4a2e6486deca5bfeb6",
  "4.26": "fe2ae4d952b7bc107a4706dd:0e8837e3f605c7b3426573843d913637:beb9dfe6caa8d000f07548ed69ca9e08fbd45e3c2b09705c97d844c723dad75a848217b89e715e6b0cceddad87cfd009afa7f493d1153d7a6d8b49195b3d02d968b1cb644fcc24eda72087c586a986004e4729900bbcf75631deabe7b9d7de04da7146c3967baa579204ae1268aa12236e7a4ec0ee23aaca2e26b236a0d3a15584fad8da3543f7b964e33cf2fc6e0c460196ccae5db37278e44adcd4b7c30450e2c5454a33319444275119e3fa7bac7253ca2363f6865d519336fa4b15ae259f0fd1f3f51b2fc003a5dc915bf0c2ff879046706f5a40e07aaac1c907055b24926884790a2ae3b851317f2d75bc2c056ab32937046d3bbb78237551efe8f79990a1dd4ab70e9d7ffd46d750034bebc26952cc5a1d30e95cc8c08de4a3d4a7f84e1aaeea17fe9edecc22fc358a2c1dd372e192757e302e42437e111b0f10570d1497dce7d66e83293b0735defc11641697ba79491abc97bd258c1b833c04905196c5ae9388a6d288f843add95a4568f318d87244b8de7539eabc38b0c5f7bbcc121dec63bbb654f04ac5bbfefe3733316069072758f9dfbf0e44e3b26cb4243f549725582dc7e8bfd447dcba5595a2b278ca3e33847763845011917f96b58df99e96609324f6cdacd753e2a1ac75dad9f6ae6615b1d83033e81c3aa5efd3cb01d1e02cb4fc7d352ab5f543f99995ca3c38a193c8edf031b2c55ceba54e5056b9c3003da1d59bec5057a6ea06239b0cd125b67c2eedab7b91d813ab6f8a7921be5ab95c32e76a0098bb8b6c6637ea6d117b093123de4972cedd30200715e52e9c7c140e076fbfd58c77b4b957f878c9f9c50518e4ef53fef304becf47dfe25499145328a34d8c74b6fad7daed8309ec3786783be9ab700894355d87e4cd11c18d",
  "4.27": "1cac50424dc520168a233803:61070b705c060d9ec4608147b6eef47b:8128f1975f5c693e7c1652c6236c31976669bf71fb9891155fa61d5c9b5724ddd7c3519c625ebc56263b1b24759bffb02ef1d0b6492fa991600a9519e0f6940dedf7560b8660659b39615b1e1b6faeaa7ee9f99411eaa1d9cd6380532750ec2791fb7d7be62acc819a992ea515777e7c09ff1541a332140690dd5be9c9608cfc82a002e748bf3c2af9905d7ccf025f3f93cf10af312e71",
  "4.28": "9a3526acc9046a8dfbcc80c9:d08ee4bd15ddb5ef20c3139d86b34f1d:3bfbbb37631ebdacad67b7e35c09cf8a38dfc568d1ef85ccced4e493bac062a2a4e56ade15f29249ea574b4ad2f940af4bc43767e40bc1ac67aee42def557610c16ac969e2e3867ec84059ad05ed1fab487d064cd9974b27e9efce13fbf58a22b947b977037779271a98debd17c62fc0fcb78f68848f0278af15db6b18fb7a28b96e00029b1fbcd91c374cb70ef369e5ed374f9c2e66747da6ea52dfe7c38a4ce7d70863c8383b3a6d8f965f73c4afd0b3c749e79ec1d5f64acc00a8c868a28e7b9994cc1cb33080af04a0a6a339c3b84731e574cc3d0c866cf1d67e00b8c009852e8b13716f1b7a7759a83d2aec4d6cfbc1a45c426c3c930ea468e98d4a87765f18a9b5a4779eafd8a2f0f4f9a26df56ee17c6658d065c69912defaa2abbef097b706d22121b88993940eed33175dfc8813856f4b9da49a70252eaa0e766184e45da450b0321bcbe30c297d50b148fcdd5f0248b2733cd1137545cedf569b6a71fc093a77861279c59b451879b8331374d007028d25d699bf6a15a68c23afd618a2dadcaecd0a2f247a1aae6c2fd1c3c28e2a4b4b9acd74d7ff80d21cfd8dab027009f41f453fb94eebd4fce08364350d0388e2bcbd8d61a5bc799c4089811cc332887ff5782155cbb47f75002367d841f51764cc341a24425633d9d9eba29f26948b0a50430f938b09f87e7334545a1f4833ec9ef7258d1f17a4ffe0914d293df99b7b42307a5417b26acba5a20c27d7cd599069a7330bdcf0d90cfc2cdbcc96c8356131404befd71541f14a904f04060f7cd8c054f30db8fbe5202e72778e6cd4d9cb98ec72665c01018ff3a0b9cfac7187bb4048682870518fe9b1fd72f406b433e460bc95aa2c93e8a76d67f6c809874bc30ea4f206bd4bb6c612d30944e5a294af2f754b418d6aa52fbec4b1dced553be498b8ff4ab1dff21c2ddcef4826130d5574fb0f0cac0d2cd62d4ca65ea1d7688ece2ba5ec4689843e4107916975194efdd58828b229785704ae8e104e64cd6a028b6cf7f2d0146176aeb3439ca4cf12f794df0bdae38991cd7f0796af5f2da569eaef36766bde200dfbf94460a5bed88ddbaa13fd8b99a2b309f9aa2f9fdd98",
  "4.29": "f37599ef2b126c526f65d5d4:755237a4132dfa28a1e4d84f73c89202:0a08bc00f0461ab6410ef7cc0d193f127ccb44eebc6852a3fbfa202b8d7597df3b01acd078a7fb070373d3e739dcd318f55e241d492c3b912ceab2ac3ebd60c475e121196599bb7c88449f2c380b293cf02084a39165e1ea77bbd61d6d2c12cf145f59111053ddf222a4a5f87d5a6292402f35a68d79325fd09375545bdacd69307d4b7bd5333302d341f56b4efecd65caa1d046d47ae4c7566b9f66686ef6eaaf728667bb032edd4bdb3fa84cb62786686235150601b3c477e30545",
  "4.30": "fe3e3b331def4adf431c7a38:cdbd829efef0f483bfbae0b1882b2cd8:b4fd328f4f175f04911a0b1c4fd0a1815c627dc2b1b7eecd0e7e8a77251eeb36f3a0e5e360a727fdb7fcec9ad87ffab6112059b21c8e086828dbd81f4857ce0eecdf5622ef5c0c4b0014c6c617173e376b0968be1f197af2dc59bf16414f3e1e4c67d1adc19b6a39d73e553a4a485bd50e932a715fde488093569c7f7c2183e60d326d39c95ea0e0200d7953f6e11f864e564548155d54e85f4f55107af8c02498082eb923e273bf662b13deb7a3c6a12f1755183b4a4eb7bfffebb898cbc3b37b9b59628a6c4f664b18607893cde3f6bd47267eef5a6d582423079bd74b69954aaba7473bf4898c40e6481d762ca31e0879d56864eedcb81f63ace39515b0a08ef19a8401c446952898d10d6f2c593ea9b13144e0c7a41e4aa9add0ea4994e2364afc066f36c209ca9b64936080f63536c0bfe645a33d375ca8d37f061cc2a951f0b40100067adb61ae",
  "4.31": "918c1635a700f8a46cff808a:8e251b553eb220956e2626bca1bef6e3:78a3d67e120ff13c0ff9781bc658eb7b9ac5b759fe26fecf60c4189dde7c1a6c9def44d2d2866f20a3faf380dcc0a56585121c20f0055a3fcdcf65591174fc163b640d258d92a07f9e9438edd011192c3fdcb12bfdc964a369624ba63ee039ab4f43fda3e0ff4575ea86115d7406ab6037d8d4c25aca7f87aee56c178b5a22dd53ceeec73c28c03b54a248bc28d754a9a27de29dd82163d953b28f469a2d334bca5d7dc67b6f7c48d9ae78e923f51d326c8b37937e6523ad91cec9af4d0a35630668434c9fcbf98b5f02fe7e634c3bedc7f5fb895c647602b686ec6ebca177ed6ff888653a530342b6fba7bd59361b8074accff23230bb069f190a030d92d3dbbb58294ff330fd0ffc4efe108e197707b5607c2ceb894835677b42b996d6fd6de936e6023115fc4d00a1db727c12c600c57d6aedc41c6b64ea42514fd519fb0d8208e86ae617f9d71a7d9e13b7494871a13731619bad9c699487b878ba28bd1de2e08a473b400ebee899be4426dd1d1c634fc180f7d504c4f3b159752b11907a3e6701f2366a99bf566c94498c069a5a00d26900dd8a0e37c9cf299d7ae6faca496f3f7ab09cf0b882caed0e9cae246c93bfd8299d97f664d76b6383699bf281f557957ebe7b1b5807",
  "4.32": "0111a6dee07e2a61e96b7857:185e385d2e2a78ea6f824bef24964f52:89181574ecaf83260ba348db517f4516fa80700df7db28f0bcd674da927a6b97677741d4cb1bc3a8a36609c6741d0d930f1eed17c943cdace0ac7d23b80f5c876bb3c571125858b602d2bd6e3e1b86d5ac2ba50a3678cf80a0edcc51658860b60a9c8e6cc27eef40d5947ab6cba9841cfe8ba407ee356ee125a61b6fcfa44779256f9cf91253e900bab88945cfaf86629c74c61d",
  "4.33": "ceddfb6a4e726228281d5f94:5d373a8e46647ce68f876d45768264b2:1c3c50b058f5f9a1ccfe6edcc22afbabed73a819902bfe6c6f9d68f6fc038360fb25fe576605106e5358a8fb79d9919a4f6c3ecb4cd09be4179e31ccd8267556c6cfe82a1ff1ed6774bb3a00f46f990409a51072a81697c09dbd4d4345655c276e96557b1a53fecb42957dce75e233f44263f42f1cfaa4126473edf354314506e59667b27012093bea60cef6587893f8f9d1911a0d5074d36d4aeb9df8a10c25529ee1349b567597da16ea7b8b700bc637c744e8483d33c0bc2ae1b9ad61d5b624dca87f1725",
  "4.34": "9caca5304d8a08e9d0dd52ac:2cbbd1f8834abbe955041152fd3bed44:b8679a4a178cb49ce427160572af469dbb8ac0136a3921b0d03476d93b2f05f677ceb940d30c82347bfd3e35e26a7ef574708f5d406082efd245a2fe9dc28c683ef6f76faecf2f46610e7a4582029d",
  "4.35": "5591356b9f1df149769acc26:7185afe2b5b12ba5b8ab758292c52275:a11e16bc475af4e321e790516e0cba09ddae8cb0bb7154aee3dced6e1d1df63bfcb8f2a9190e464d22bf272a9ee2a5d87e7059fd983b904659633f69cd5fbb6c2986666258d2485129caeb926e6d55b5fe77ba1c93dcbb7b3318b4c694a91b06fe70225e81763896245f0a2a1b1811fbdc63a8b40c1c1030e7084bcc71f7f228548c47a408cff02af82d85b009001568da00096e144916e666e90dd211ecc6fe64e99211026a8ad0f66e06c6faf854640363322ae7e4177a3db1c582a8a61d925349a64e521ebd87c2da2cebdd714a85c1d1c97d950ea077af23b2edac8d613032050e813060e44f520ed44a6f7897436f0177e1008683736ed9422c7c3f129cb534b912eb44e27e",
  "4.36": "9907713ef1daf6e8efc06a9f:e6b82e6306f0263b19fb19277d5e83a7:5ba8c9ccd907fb79afed485b20e44a7a80714de10e1cb4b217a5963e8efd643456b5ce3e611899f9c7a2d7087d86ecdbcc44997d920b58a0c8ef95ab614b0e51d734f15ee268376c14f0fab83cdfb2260c0e00c6eb61071d6d56ad9ccad03982980a22e76112ee51c5f035f42db73f00b18f37f4ffda63ffcff4607cf1627d313ccd1d4d9f7487a9e93b2a1310f1a2969d116d856f00a8538de44610dc1fef982c6fe30fa6790581f83a09e70d2a49c2fcca8f689c9bf968bbfb790162e1697717bfa29b80a9b9a001fbaa323c269d9fea7740167fef4a48fda550579c72b9a6cf25813ce3331b75c8acc3947eb2c2",
  "4.37": "78130b5952ccee95a82fdd1d:1212d18d50de3b73fac2e235913e1583:8312e10e020949e4da9e5ba6e77fab1fa19c7309af564b27ce5b41a69c7f39284b69481882b0cac1680c5aa2df6be7e1dbe56e5fc7552405c0d2049c82ee8428db7c7b5b55cbf825ea4cb46c792f03c2ee623d62f85f7bae737288d98e2651b890bc283f9f0224b189e31e3c0ae5cde436d9077226d47259ba7f7cdcd7a090bba166121260717c084444f992ce37b854d03d1f8ea44d2e27760479272d810eb3d5814acb8755756771991dec238292fcd23935e6cc68c23b047b4806cc27691f7e0d25557d556bae2bd8db68097bdd0f4ba498136d3b4c10f2bf1c4eccad4176ae5633265adfa2b16ca2416649e084e6d647ed007e6f38bc881b2935d66d15125a5058a8bf37e4eb7a0faadc199325393ca8b327b58a3f11615a4b67369620f6c5ba8cbd856d6597f105283c34cbb2c481a57188de492e6a0d8d828d29f41b72cd896539fb7a799d0a42b4b1f41ce4a75715a315394395933c6ff25c788542e6ce3f5b7e6d4914f0a513af99758e86",
  "4.38": "639dfce1c14e1668413590d2:b38e5089f008b70f47a7fb53337ea51a:382879c5c7169e5a515b6915e93b4177514badff65c7e0c1c2a7ab05a6bc1a7a79c724b182c53f679d6b7e63e1d2c667ae1f705239599153cd76bef00e3466d436be48f6fd724ec98c3b67c635b53d7668b27a07966e826a8f0724afeb8e67a1b9e246c6fb8bca60174106d6a9ce02cb3657020d2c66897f41f7c28a53caa0bf9b033a58d5a3c2805ea657bdce9fd3ba0963a1e8218116c9f01449b20a6ebb88df2e0a590b7fccfd43b4749c0a9e3478acc8584ec154f60c11bbf5b557ce2d0ae23f0ce081507bf2a3fc30e946636ac57645b0e34d1d9e22ad2c97f043a7409657a5d5068cf8673bcfce81214762ae523a61a4d94e37ed2785a3ab641c3af706573445e5769267abb73517551b820dfd72943d9930b8f2437c4aedfea0f62b280be893ba975e620d4e6437fb787dc3a543fe1b5835432f893b52db8a41a7f68a4b0ffbc36b08",
  "4.39": "3408e68be228a7a6bb42f519:bff347573c3dd4c7923b1ed2646a7549:9bbb58fabb708fbeb3d0def9a67e1bd2f37d5265dccbe2f20a261de56e6f736e2681e4461def3b2a4ce0bf3ac7ffd4e8feb3a75f52be0e37edf80b066867b2f85a59b3e41e8df2296dfe330c9ac2790f0affa2ca31507d561910fe089202656c8c697eac253ed280becb416735c21ab805fcaa4ca130ad3d928370c0de26ad31e068d974a12a41a11f8ad4238ce5d3a6a1a4007d4417dc0138a771add78814b4ed0eb21776ac88c2cdddc2ad4a44fc28a04ae2bde77b721f83eb37c4991ad4318aa089af7634f344a9ce4624ff50bb783cb5b7cc117d4246925b5c9dfbfddb0e0b2ffc2df705badc3d11c155c816a405ca02",
  "4.40": "54d9fb85205369ea6ab24997:87cea8f2540f9b05210893affe8cda98:e2c3697286c022440e6216ababb8ca37e02f803c477154ac4114420f067ef2d7182834938c127d7db991111c83269f152df696c5892e368ddfbfaaecfbd3a56ce355cd16014745d5144c9f7c01d64d02d61a307d901cef62c4c35705812141e9ba1e0a46965113d6a641e3682fbd5e7253829d97605f18c23702822279912acca24a9f9e58ec0edaa0a4c471fbf2eb612fc43353fe8bc5a6ced0cee1d3a1e90b6706491166fb6ded7f03927bbd537a08ce5b4ebb33a1f370a79702dd9d72d92bb366516dccfa956b232de871193fe3c3a734897367764ee853ae38c4f936806ab226058ca55a905155cfa2d309aeb44c40a0f1668a76f65dbfe3b7e57662029712c4f74191643a9ef57873cd7a7f03f531ddf4ab59154beffc93c30ffd854df9423af2404d169a7aab8ff84819b6ae6b9dfe19d922875f1f74614b1a41d440e83624e50707928598d33a0aba31da9560694374",
  "5.1": "e5e960eaf3b344bf12827e2d:06ec338a8389ba856d39aa5905189bda:ce9d1ff4917d1e391a641fc006d8de32fb81c50a2b479c3cbce1406959732ca0ad98293bc95abe4145ca2b55749660f9194f044bdd683435a5aa4917287fa41e2c028cb87660a39d488983437d0a6b3a561277c331d039424d7424347eb65cf8448e00c8ae89f4060e5d611be7bb0e593d050a80509b38f19ca5c1e1d04a893033324ac7370a88b9f98c04c9f1208f10ee0dfd8de1125dba18623d1bd493c5341a256bb1fa6dfa6f4f6d28cc36c252969c534d080048e0017ae7bc4d64a85c38a6e458d5ce9815d08794d65d0554839557685a91d61875373526afb6013aec10e6ba7f2190cf5cf53233aa3eaa19af48",
  "5.2": "6ca9e4aab3d97c722f85a2b0:2fd10f6ea60972f16f9680c07b0576f2:f354e090c1bb6b5c4cac3d74f618c40dbbb0259433df0f868f07fc1d3884619cf2ef1fd20065918dd3311bf259bcaddc31663df1a5fac5263aa5f05f4bc1d9a9affd771a0b8e81cb72fb25beadfef7bc4586ce2c25b2f06398ec7d968f89c3ce60517d7712f6024d10cd85151c821f5acc3b63b70575917eaefe5f321c57666357884f4ae009492f24a81d78ab6f5f9b3b9f8bedab94a998cd657a227112de52b16e17bb728a978f280e6a75529c43ae1dce47da541bc0e274bffab170abe48c7843229f933028f63c07895ea2edf657398dad69dce81de2bceebbd57c45693b02b25fc9b575448f4bb8561ea655c366add05be1a6b216ea6ed240d97ecd2cffd9cb7eb6874a914f0883556da88251a969bf039b4fdc4647c117127d8f85d1b9da902eaa1be8650c2153764364f2dbe2ff6cb2e378824a5b",
  "5.3": "d001aa20d27a899cb7923495:66da675d2bbee6db91568f29fdf36d07:8ae92fe8ecf50637c8995bb22594aa8ea1026089d4c07c887a52f0a3fbc15f63b5ccd51d07ff471da943245e9456961de79fb260a03591b5074884edec37a7cd6a8bef24f98e5196ea77afde350f1ab414950aacf615c8c18d36c06693d546f2859c2bf14218506125bc0a6b3de684c33444e2dc21f8443a2f8d822e917c2aefa76c4465d1adc8",
  "5.4": "568fb24975f520e6ca2a52fb:c0f39bbe5a0c448d534e4234763d35a6:865db019fd88c359f3312e2f6e968365052da8747a90d03f9479cccd84f5b473781c11d2eda332324c524eaa9ed8945867a4ef92fd60fc722cf7be77e9b23830d5669aaf2e1feb55cb6d2f9191d239d48c884495393724523c7eca8d9d89e1035f26cbd365fd9a0960aac2265bb39477f43be0f792a35e0dd0fcc4b41bce7dd928b404be0af6456983d65d09422dd599d17acbd9d5e74e134cbb5a8cd2247af04a3353fc3b410030689ff518b81857d2c0ad466f4ef75ac19ecbf95b056f46b9a33bc69b2426a242761307d3e0ca5519c5bda7bb9e23807dac5d3e4100f16cc0115c8e33419d4f13b10af5526d6be0e2da32632847613205d4ef2927225fc6f92bc139c5dea59feb86af211d3de5c70f7ab0452e0f3c5fa42dcdd68730ddd477c4b7670976a5d22e65d87b5b957b73dfac69db60385c2449ee1c3d0fdc8634e4a7383161c373f4a8aea3a071f70d85e0a7a628d70f0c5131455d8968c178f21b40b578a8ae9aaa64464e6183ef70594d71430a590e204853306d2c8a0e58e1464b3e234935c833b28258ff46a5adea618140a6c6f02e82eb317fc7b063fdd8a61d0322a2697e1e8515e4bb5b5feffd42d730c0f975139908ba6ca56994399e86011b26d2558ef2b36981a88b544270b4058b1607a66b96ceafe1a1e49e974db70146d38ac6f3ff762772f279ccdb461f2d951bf8b5a49a3114db4da012f9e16efd980382e555429ea0afa62d6323ec5b4adadfed3316e1e96a0c7692c1f93fc1ef525323be54af4cea50bc5cc160da34195d35423435ebf0305126e3e3bcb0155557556f61f044f2f9a5091165c8fa66076e924631c343195a658c2a5498c92d15d025bbeda702ecc5c1f98cee830318e19ea4c9df6c0e4445eb37490c3e63400512e35b6bed44a99d2d3685f2eaa92d",
  "5.5": "27822edc63f49e0e68789448:74210cde2aaaa200d417d2aa1823e544:ce93973688f95c4ed159c6cceaada4b31fff3a85755e622793c98633867e28d6cc829d1d2fe5ba4b6dc910b04caa1b668dbe50811d448505dc8d02fefe97775696d8e5209ec6ffe14ebfe6096df4c42cb9a16457ac2cc91f6dde88862bc4d9d658428c4b8d334b279ec449b73dfdf5fb74fda4e5829b827a710fb88b661370c78c7ce26afb45ad18122903619a5a2307d88d497db44e465feafba7c2f05d7478f2cf4b748ce9d5978f0e55e8eb96b108701079c0b14e17914a6b5de86de1358b1178f7e54f021212ff0f05c0b4f447531864a07af62832b8b33c268a65b272a5b886ef933a010cac2f4d12c6001530b36ddedc7678a824ddb36f4ee80595e230d7e6f10193bcf380bc871886f3d478e809ec129d0fffec56b31892f9d92ec3906f8a0a06c4b8b53473f6aa2e07e6beda7e23dfea1a5b7237f2182b727906176280f45147e39dc8f68ec21c7db5ecbc521019b2959edded5d7e355663243e6bae421056fcc440852bb977836be57954935da9c0a1e7316b68f1d9a15694a941d191b77db5ca2140496733822b8870f9ed5538576e919e4bb2d401063e840a0eb26ff729308e8af7584feb367cb17c5d211c50b9d27ef2413a1b19e63072e1a9ece341cc6ca707c67de088b92651800d4854df8ea98b0d9379d32124d245b45d538bc647c8536d1fc0e8ae01dda8896369345cfd7ce445fe455926ec7361d597aa5bc9558eae3fdb7eb43a826b08142d3b71d94a2654bb606d2e580e7a356ddb",
  "5.6": "490beb8eb2fbec584985ca33:ca29e13e95929204c79a17cb029b43a3:073793d435f36445ec27c5f036f71d9ce1d2d0708006f0edb7cb0ffa7d87675292b4907c153cee8d59f20703792f87aa23b2d72ce2195c936f61efcdc62cc8cd04ca763e02345d353690bf2ddae9fe2fa71c1f23aff26d51caf7a7991ac9a591474d8dcb1729caaf73032a14cd5bdf81f05d8a8e5f13e894744efd38a15160acf9448d82de0b671b54e623a43b63236c3e1943795b791a28caf6fbed8d089d0a54d3a36edd5dee1e2684704687382ea34555a010dc55a7b5c30a8b0a84c6e254b6778a4a904fdab6d7d8dd271d5bf1cbc00194716a3a82fd0ee46303271679061000bb001de1dd3b04b776d3d0b5bf58a7add873a93f993a8c50273e68f95cfb2f112ca996ea664802cfdc3558827495f4335564cd4badc28a7c6e113b1b3cba2b6f168d3314e3a829bd769ef3a43d43a1cc880c9fcb91dd19da6aaa41ba527fa162704fd65e73412b785b11b69ea2d71e1a8240a072fa1995fd0fd84e008d7ebb71a028968e45eab69748534789dde659bdb0704aaac7488fc16c307564b0958d0c2bbff2f1fcd60131b659c2cf",
  "5.7": "20da2e797c62f7260f29e29a:4c34ac7088595cddb3363e24e51fe9c8:15473e38dadfcf9ebf73b27b37c72f5d3f763f42e490af7bc09798b9c698a8e1ca7dfc0c7933bb86d4a25cb4e4125a21d2b4856d9f44900b33b568b4a700ae51e71843cf4d834db51e315d24c0820c9577b6f3d68f8039ade5c61622d10e416514afb2a5312996cc3a1d0254dd2f9117823914ef779a99432b7cc70d8e41924de5f5bdfb0a2f24077d55d2d63e44aa89c91802319c51236bca2698b3e45122b40a161ef36d77328c8b198103171ed27d5dd45dc865461c08053ad9900081c12536cadd942e190e30ce1650fba4377de951705d6b99153edb1ba127adf14a6619e654a2b0a1550d115c4beaaeb6b16368e9c5e97da0f5729c8ea8fb184f206d8d4b308cd86f08667c617cbfdfe2f88dfb9575645ea1672526f25497d10ce00b1ad60940cc86329c2fd5",
  "5.8": "3003c2c0be434647c1891537:c278f44a4dd3ffa5b98c66ffe9fd798c:b37cd10f8428e0c9ae2e570817a29dd616b56d63b1748960ade7bd3e98795193dcccbf53ab7c3d7977c82660995a2749e5bce33438fb5fc6d91ecdc3a580dcd6877db214924a14e3584d522b3f55091a295bd48b32f80c73622daf7938890b2bc0e40e96eba295a6cdb8ceb77f937aff21f7bdf15b62240c34c6585af653fd98c71f2966dd5fc35f38ba7139f709a749897032c539279d0513e951bed8db20de1a57dc0d8cf4f3bb6483dcef5a0c3b874a16f6001147ce74cf5e47aee16725aba0b560cdbe4472a4b47ddb451491c03a66c17f8fbf28afa753926630b797095a5296e1a50ac5e2a897e468455db8344f5734942a87c66738889e43202e3c8b824f64e253cf187b07654cac80569365c7da5b8444f3c71709dc7077e13dd57415dce455c4ded32efd704efc5b75aeb8a1ed07d9a57f25c09ab7fceb508b045d05aad63047e7367016dc16ae166853351bfba8e3f3b3ec1a59658c4b4885d192c6bc4f3dcd6aebafc068a0af26d35b60d8cbd3dc2f25fde5ad9a003872f1f0f9c83e0a9043439e1af91d3eb2f514ade5cd650e0da47fb449954e55c363af4c058677c770f32422c459cee123490ca943d9802ab65fea617a56a190852bfcb67c06056ef15424de2f52692a0a0b65f6f39ddcedf44650786c81a19b3974a6f0a63c85c075c602e3cb3666e1d2e367522f4ca5f40b31f66f0d8c853fa3aac9b753b827fbf1590659a98b63434a6863802f951e41f1fb33aeab590c55c2e57e0c75ecddd5729cb5f5282680e7e455c4f8edac4a394ab54babc0153a7da820f504a9b2ce5b6c3f4a04805aec407dcf6c2259152a60017e5f0664573b4621693b5c0b5fa9aab7a2dbe424cc12f0f2110ffe26d88d851dcc25c27b42899f1b15bf51bdbd0fcaebe03a7d0563",
  "5.9": "e50451f2199ee6b8a53fb453:8dc135941933613021e4461822eccb04:1d2eadeb364a67cddcda0e8f085dadfaf129cb597e8f644450ebf9649bb86878ed9959eb8082266a8d3b3c3a27b18f94203387d4395eef0e838b0284364a8667ee090102f977315bba18e59724d73e4ccaf2e17aa419ffc34181591a22ae45ca76283bc39f898c16417c3f4baf96c2a51593c66c61f48b5d84be5a7e13d94a13be2a091aa0b751acac87bc296d4f17c1a9ecc1d4853e015fd14757b42d1388125f6c1629009c6735feceb0607e17853833bd7a0ff2b6fc742636b3d61292cbb16ddd745900898f167910e07d7cd99379a4e60d0eab7cbd14de22924c8d8d4ab8be3e54e826c01fe5b5805570549383c542635d517de92f1e737c194730603c484991d86d6c4b451c9375a537dab10babbeac53ca5cac2faac9eccf9b870068a9a68aa28547566bcd18347cfe864d7cca14a8f06ac5daaa7e3eabcc9f433478309bcce8668d5626fe0a3fd114c8cf2749ffaf203b286149678927a10d666ab5069f778238f5732d1d11e757a46c62fbd8b07b8ab1b827baf68e76db49e9ea1f0a5e416b7a4b948e2e4c4102d3360c2c3e92be6d559cbb8ad93b6011eb715293202f737a0fda8e72d5d777506974da1e346838a4854744bf033f04ddd48f94adcb13aa57a57dcef29210f182e91e2d8a3cc10f54a4675be7a8e71380934a14b98c0a8673db066b712ecb5e942741fccb7b9042b61cff433b15fa8cb364994c6e0d84051c044d5240b2d4d44963a4691674887ff6c7b702130847b68a6590fd5182f3c7a93281e806bcbb8ac8a54bfc23f4e3dd0f7ecbd2affb8159af969ee29eddcfd66a2388f325ac33c3a0b95634502d8b3271d860bbd2fcfcab2c0fbe58eb81860d42893baacc09fc18ac17296a5146c02ed30f9b40cbebf05f9309e2a256a60c62468e2a75a2c96449d4f2c8c8b5151f0b7ff6177b4dfa06f1e8c10cb01fc709962b227156ff62394b89b60bd3811ccb857f88c9636ee7f73539654094ebc07fd8be20322d9d4f4a2fc339112a331e68f2cbcfbe1bab1d00d1d1410b2593d07c2ad98911ebe44e6c9d9d97143628318e9f2cfc417eacd6e71bc2210c90995536084d0ca09c1213bb7836c660c831af5d3502559e2ab25e8bf2a7ebed0019925435f635ff28fc7ed49bcfedcc43d2b45fa80d",
  "5.10": "44dd81264a6830d5c7fe1bca:7d4439db77ae6efaba3690d817630c77:64c1ef7d8c53a20a6d5269f325aa5a411339bddfbc0e8c4f9a8628163207a65b2170f827612fe58c2013773980186851b47789f758537faf5b9d3f4b12fc020d9a8624dbca76112f253cb084fb4ee0d6454fa3074dedc5954c4b63af897aaba5a19d9c59e3f85578a4d1e121ac57034b23d0be8424b746d73f3d8c535b5bd075c66bdce75800ad2f036507a1ad1b3759596045e167e99fdb85149e2f245b5a98b6a4bf205434b9b17e969ef01a4d26756aab5b2d20a60579d53078cfea074d0f1c3fd8e4ae1f8565e7838b2c518d23005f0a635f7d5f918449a59be2d198ea92a6f3886ae10405b10da03e60fcad04db29be7a1300882b76335f7d77e92dd92559e0c1af870c5006c1ac5bc3082e02aab45136db4bea30ef43c9a9343641a4b0de18ac283cae2559122e4e3ea01115d695dae467e56363d525a91c8825aa00235f207f7fa0184962e8d8855d8120385bcbf5c0c2b77090f62f0ba0e2f225d781aecccf0ce6eb8f31ce4cc38ad1f5f94f7094577c4a3f4881d9e50dc85fec6c4271d475c55fc60ab82c0547b8c6bd8d2f34d4069329298369b0ca84dbdc82a88a4a09da1e77563ba1c5e3152330d01e77c812e5e27180e6ed2ae0437420a6ad78458a225f3877d60e47fcbc8b8cdab86ab9c21473160ab75c719f58c1bece13d82652fa6e79d4865df920ea16fae898d4b4d9f401018be419033bc955e2c6dcfcc116a6944e74293c387e8f32ed6cfb844945d08e60cb6456d61df7f834e03f4b4cb73ace02a6c659b4e5f864c929dfaccb7bef9aac7feba9dd6bc0e229f0f8378b037fedb55fc1bfc2beb0bc97f1b4fa53421377c0e539bb0a053a60111a3a010ecc1560342149d0278dbad559c3a607ece566bd689e7f9e2f05d373d08552797aca533db52ab62dbc38875ed60a2bfabe05cc3eca72ed300233cb05af",
  "5.11": "bfa10d758fabf65129bda36e:e324ca053db91e6b25257bb392d926dd:0198443d186f23e42114dc13d4769d34b85b008672677d1bb76c50d2890aa286cf1c0d2c16e2cb399a6ca11cfcfb77c84c3c0f7a815fd05b9777ef8915cffa4b76a734b6ed1e52ad095252cdcdd0c401eb2042735aedb79e66bd8729f589d9b3a7ca3425cbeb1d7dd15c97c7abd779703adcfc8d57b238502aed3f353504a76904ef755eee5d8f2d0a0c7be9288a79d8fb17105b34e2e01fd61b8d9a891f1fedb4e86481f58900ad3c106537946ef5c00f4593025de804a574583dc93692d2eb5e6b2023e8f0839dac8a8867d651e0592ef4d184d94540c69b438b2fe48715c160b75209e9b7b6c967f971ff851c3d72191c897e79acc98db3608eba0ec9c231ca71a77d9dd63493884a481376bf01874e43e76461b37b2cbbb1824a128690ab0d4ace83803f439d081d026a68415ef127a84a2c2128b44a91537f3e3b72fb625b0d06b6a342e903333589300c3c3ef21b14a4799aa4d521c6862914f7b28c7da86f77b0641394b762e15567f1859283471805149a0658c4c85dbd7a149a5593e4b31d1ec9306c9fbb9186c60ddedac2",
  "5.12": "5e2a2b0df4e6f208d8b9da24:7cf5bb8f8b6fe9d4ad5d0322bf7dcb56:2f8ace23f1f397ec6e4e0ac7cd20458fd20c0d322fc445a5d23636b6d9aa5b4506c60f201834805c8ba87deb63d5f80a4116c8fd9a63c08323964853b6807ec082849a7714f98d43a33ae777c63f8818b5f3b795adb95f36dfc6c337c7334c6fae9917fb6b3b43ad47af905d9088cb1fbb8349fbc0cb212935f74f8f3825ac443591c44a69bf1db7b19297be16472ab96b92c4fef7363e97ce1f8e36dfe55110672cc7d1eb9f1c000ec7352f1ab26d064374ab67504cfed58573eb94a4bba2dbeb6d14679237f3cc8f0c19f92937a7438848acc5e4ada81fe6802dd763f3558a96bd7df926f0bf6f007034411160ad5f79782a60b9cb713480a6bfa58665f37c45f3278a9fcd33de0134e4e40e93a9ccf65df669c51ddc93de6ee84aa119656aaf6eb22ebe09c80c2615dd89b81b7ec92b03b2a6ee7bb1fa39563b3a7849fea197d85bc561a7b51f1482495c60f81eee52b9c6f16ced5d6b6b7ad5ab0447c075974fba6816d561d388223e1e460dd0a70f452819eeb8c49a9bf5c60b4101069144c24420d7fe6fc7239e87d651b5932ba3be97f3a153c2815e51b18fd8b1957489f4cc5cf2e7479cebd5f9759772182329a103b2c6a4407faa62f762bed4c23be0671dd2d46fc2383c7407b1660d30da4a1805b3cec64c42d97fdaf5e9cc11583fbc1408b84ab9ad74ac0813f69af8d1f6105cbb497602aaae49acc4acbbd3ae23221ce9807a443b4bfd329bf29c933429bdb3f0c781f60104e99bae829f27de247506dc43129104e7a12137c59c0af4d6a0ed3ed297ba7eb68bba30c97f177e56a4217e671ed69d66c06f2bafb150d13f952abd0578",
  "5.13": "808379ffd6863f3ec49b354c:fcd3f685c3b4650b52116b61041b41b4:e1bfcafd4a965ea679e7c7b4959ac399a5dfb77cd56a52fcba26363864a577fe048330547a3401edbb64bb425af15f9878599d3307695fd2438f849100fdba19c398ab928791d4b4afaed530d5dc48ede081fb8b6cd8da25820d9037f06c3a7cca8377c5f3ae820f616bfead8ff00c08569ae077fa6ccb7a6415c785ed31fe993f665f15c8ca008148a8f957543503d87a22562581e03de01e55decb6390e900e61733a8c1a1afa44221772130d1398686b45efb522b7267e18016805be6836a1ca507d0f36c8c6c16e8be62e632f0f67c94932512b09158960b1e8ba37f95149b6071eb353d99c08a4e1dbbae36e70bf4d2142fe8edb2d5441bb22598d9b3cbb940e4ce91bc37dec927dfa994ddd52b19478b3cfcbbe9db3a105a6b738d28b0235bd3b717ce95297e44174495804ec2256c8acd77e82b2d4d945ae9af379f9c1a42100e02f4ddb3dc1f34caef635c516b3eacd60f4ece901eddccc8777c23d2cc65065ce47e17db5a1957261d6314c0c0212431f1f93ade1358f1cf71d9c835bed532bf633b3ba20bf8fcdabebeae6b2a091ac55c31f13bc6f01bdb9ca1f6454456826b5603488dc288875c8bd19b162560e85806a79b519285577711b27bb02a5d0e11d54a248b955ff988f9df68a72ffeb53d7c251645800bd2037e5376bca0e7cededc0d5784",
  "5.14": "5f4ab1f27354973936d880bb:2dc6c8cc69b41dd76d51649722dab9a5:77c85cc9d1dc0fd5cf9b94ac4f178508d3da9418a1e8f88ade936f37bc5f6f4abab424f121b3d58cc15af8cfff643cb270d951f76444da1ec3f002aace922bdb23a92814516552f33595e2e46dc415e9bccad8e324ecbd6460612a910ed910eca6e330315272cf563ae69ce91b84a5f9c8b773330fd97879311d05610e3c5d3017f437aa424e6a52032c4653b0ad6fc1cb4583630c545ce3ba97fdecb5a23d88e5fb085d9f30829b039313c8706856b223cc27f114489eac419b015350802e44af774ea20c0d57a56a5f4ddb2bc1f5c53ea0fede1c48b59ff9ed08ca0cbac945a651ac0845381c125195b43655f19e89391f7c37da138a4c2b6357fef25be9bcedbb92f6ab2badb6f59f24ec450e97f0d360555bb0b437fc002ec7e07230b08da01791f690db27ed0e84bddd6d2cf3419d0ed739b318251ec9bdc70d028fabe09406982db155e26b466a5dc67f81e3c4fccfa8d69346421eb3d166f8bcccad110c90466ed24440e4572992c62e9bb1313b4772eac5686739762dce52f73f43bcd6058196b64e4a7cfdd81623e1016ec95c5147d2b550964a0cb330dd96c4fe558e80cd03024575f767fce4281fdff7b6953bf0326d9e349e0dd9c4a7b2b68e5b5e43406d3b74ee28d1203e3d695a0c4671146a6cde23aa970607270800dbeda567c7a38c7cb5cf234ac6724bf50e224d418a5898668b4f17c1c928b335e5a6d11eff38a6bd50b3b0db5f5b77f390dd02fabcd0503d59d9bd297155f3c75d03e0ee10221ee866060a74cb9d60f39f34875c547c9ca9e79639e244d3f86148d745293db60ebb6a641ce5ead91b58f798d3bebe9ddc47c1384c21c624a683e4a22512980331cf8153c6729b05540988666a8b6b2a8c9e14812f1c3314a0807519882bd25c4bc8608ff651ab9d420613f90700eee7c36119a2968d1867443698127ae78bda05fa248e05a226a565595360e7a2466053c60ee1cc6af8aca6c1820b5aaf0f80193d92046256b92722e4e5cf4e214bb52db69a82a040ba2ff55684c568fa71d4082819c17c85893315d82a3b36b3c1db86a9b9deda8a4586666a0e5bec0f0807b740b25fc63cb243ee266a7e42388af77ddd8254deb450dd07cc7ba41b4ad377af06cd516c186aea9f54bf30872cbb8cace61c78a63758e46c8f7dc0e772ab4571a96e5d0a972864414a996b3a0810add50361be3784934149cf70aa672198218ca221773a620ad91e1b5ce88c48045f29de7e3319b6767149b61727bc93e94d48f9d7bccd13d3723fb88cca64447fcaddcada0f70140b79776b7dded2d58174af875d9865ce2244f0c6346ceeb46a8d46b8733cd11d4b0d969a804a94759ca23d26",
  "5.15": "f0b76c9b7147b4545a8a1da2:b41fe1eeebeb86b307abdac7f4434e07:167af0d50fb0c45a0a577cf88da7bf84bed12f49ef4ac416b0bf257ebb5b0d3578320dbbc0a5d065ce2b2294639783c525d17e4acf3387f43c14ed550d47b6834b41f3062256f8694f1c8d69541d8ececb61158a84bfe458ac7393df65a7f4d420648bd349cf498b4b7af0f551e68d934c366a6000bb4b97f125ff727b0570d7a0a4879627d3e307d07a697dded51998506d331dd87a2d8482406b1800ffb79caf2a5fed30556287407c5de71b20d4556ac30894c4cac223777a3385db0ac483822ee8713952a155369f98662a154bb1c9a9393e3d23fa0ada5ad46f8ba5b39d5535c37d2a3c729aae4f6e420e39bb58e9dd0a852bc4cee559c3b07d753e36862ae8e2620a1e10b3059e7fb820adb6a1066da22855d6b16b7db037b07dbdced60cdac3db2cb7ed0b4eb75bf7bb25d606a3fde4c55cd186cf00cce99f82ea1cac7cd4f46d3308e03f7cbf5d5866241326638dff5267db4258e16a31d9b3038ce25c56641535a9453f2d8fd3be42e4685d851fb7da04c7e923e81d542936ead659b3f396bef8d13e4cced79ed6fae872dc29a386d60b3397c44bddc180728681118b7dc05fac140f95e264babed10503dd00c215aae690dc56f76ec48caffba55c6ca4e87404f0993911e57508a4d3abff2294974aea6804bb72cc2549663312ff88776b1ab3c1cc12ba0088a009687b8ad87c49900148d39b118a73c472660f8eef8e4bc15ae5cb46ae6b45ea1144e07de9dad52efd5151e1df711c2b39730ac539c7e14f632d95551ca523213370f050e5b7f207b1dbf0c80cab4542b9fcc7a26fd5c83a2b9cc56925d4ef9b12630402d31230a03a80679189fe31e2b7edab466afd0361ee7fbad1b3cc01f2cdabec9a76acdf833e24098d78c0af8ff738fdc43e2a651e418b7fca5280499065edc58ee8bfdbe45786b016f8bf18d0e579e788ea32e71ceeb32b78b8ed30b471f397cf7e137c2e27b4d8646a2f0ab0e3de6bd16c8f7d321b27",
  "5.16": "03f400503f363a834349640c:c86aab68a16837bd003be533e9a12609:c1ee9889da17b2056daa32f55a454fd637770f7d76bfb35f4e83bdf23000f53f18b1eec26e8d416dc11d2fe1f0e0c3a63fab10e0521bc1b7a7c3a578d996f47a8b02da6a84c1733faa58815a255b4aecc7d06f9af5df60edf4b1058c3ab57a0d22ec2badbc417ec1e7df38dfc62edabb3ee9c47ce16f06703c78ddc236a0b4ec3926827b2b1abfcc02a8e1c9a6f1270a97f826eddf741072f700cdb6f6f0321843e47e7401997082f2f5b753453e2ee2fb3239c97e38c5877eb17c39dc5324bd977bf62e6b790056855b0c176d85c9faf2968b2a15da2b7571753447f80e89a395f689db41842d030708cea8d3b8a6842371ef5f59d549710b69822dd90f6421c3516a424d3136aec11c791fb5a6b8de52d1fe452768b2bbbb25c0b9cfab2342b5007a2d2658e294077ec3c73bd1367e3f1e723769c1d95200635caaff690e78fe15b4115b2cf525d0c9b6ddb8c54a224e5f532151ccc0488f7c4d806302b967872a7cc0b2fc6849ef4f2a37bfb7e18d2f9cfede482af45e84e35730c385aa87ba0fa00a356498591f7ff22c10db14a62f6540b595b5787789f378b25e217076157d68dfb7e01e81d748e3d4d4ca625683362435f612a389d7abd98ab0996b5e8f10612d7708417870b0afe859679bdade13a7d9718a182ec6f74380067038cbedc363ec005a0df30c6fef3923f59360fd68c7786570f42e6438410ea4476d2bc81abe02573328838dbd313ef1ed6d8a7c3a87981b341b27cadcc386409c1bc902c9333d6482764bccad1b1245925eac80fb20d45a52028261ecb9af7ae91a6f47e52ad876c13a0a4a666c",
  "5.17": "c2d3731b65825c803355bc86:799042ba210399903ddb33ad4d3740e4:270fd4beac44bd587651425ff9b417e408299e3eb90162dad89f278c85fe910fc5b91fd3d6255688af38a5439b4f7ece38fa1a671d945a766756d8a8d4493940a2bb1bc143178c092740261ac679f657547fc53bdbbef06981cdb5fb90e00295d2bdfbfbd44250fa4402a7d80c6dae60f2130458af5a8da98f8c60f561db68f19e66b322b4b2a2989f40e6b1edff4ca2402b822458c393bb0c69d66556dd484a43515d890226999183187e4cd18d774c76093e76a3fd5c59ab14abb6d5daf5131c0196fcbc6f412cee9e9181c3eb8166c95ab7e471318d27279b11c91db1034edfdc29d5405aeab3cb899fe26a3557abdefd6b56702b34072c65d61e100172c7bfb3019f3f52edcfbf35aadc9f10afbf3d771bf2b01865ac5c93366ca3594058777f715ac66d1738a8bbf66f83cceaeb6144722d61afc89b59e027d624a815b69dc214aaf15725d196f75ddb730b4fb7c10e07eabaf4a077b44a2301de448521fd3f24374c859b03d384f2d4",
  "5.18": "2c94688762b6315b53307334:9f57a415654aec152bf0f4c837a7ccd8:20af3a9aab382101f911a6f1d1c829c2f9d9cd9c5a7f6cd2a89edeee827813bd69b276af6fc4ad7f20658409fe097437ba7483e9fbd33df0c9d8d81dec45fb2c40ae951d4dca6467b457c4883fbc4649e02fe4935cfbe23a8626ddd7e4b7b460688f99537ae2adaf142d461fbe087f796479816204da4ad5f757bafa1a4de93c91fd533d2cebff26c08cc2662f73caa092682a69afc507a1524b0b8ca4b03b9fa2438f8aa61438c84ecb3d2726349d521e99bbefdfccd2adb14fa1329b60979ad8bc72714a591ecaf516d5f29e4a050e4bf79c3d742bfc0f023d4614f54147edc880f1439678c81beb65100b0d811ff3cd73f6e622e48a63452f71b8d0781f8ebbd53181f19c08b586bb2c704a03237ed8d70a848702d712335fefa0e22e17dd9c96b1b2b17c5f61a8db53dec2af2c187a2756e3af69641be137d43fba23b43a5a65593ad0dde7157ac317d5843bd89f4472812d90eca50959bfc5e60aed710b7f967d525d7d0f609d78416225f6559b57fa12639acca43aa0486274896679ac4f38c6691ab3da1fcc5e18fa1fd4cb5f4a340bd031a99bcdfacf0785387bbb9ddb58f2b3569ef023554ef698f9421a0de5fc57cd66a85084d4f33506a0164daf9c6a2f5e86184709b3e5c78659a575fbe817f68324bf2f5a0166c56e7a011cde27e61a594a13f1b5b39456ce186cdce46117dbf08fdbdeb4917c812bfc98c7fdd78b5120bd862338323f641189747a37d21800836895572a32e3d9d48c47ce391c6b31e4fdf0c12f0bbf61f4f336d59bb7a9994dfbe8893bc72ab2058d6187b94a643cc989eaec810d7f2349861729c1f558676cdc1348eeb5fe6f",
  "5.19": "e5581e529106e9c7d967215c:4feb80c699e9a5b1d063fd59b2d2db72:59659ead26722ea663583bb72475255e921ac4768cf58074a412cadcaec779b080a028dc75761cba1e224dba2b7745d4496b6998b4d740719c1a9549b6088ff42394aa12741feccc87dfddc35ac53e77d3ef9ebf6fae0355940a8bc5585069b1fc5f4478f65667906ce1018d91323379aaa554706dd45ab9bf6ddddaabc2ce222d57cf4e9aae1534495466f9e08f484fe680f35339d829d75482f981325a1a51becd74719efce14df3cb433021c4840a404de77a19bd2b914efe46071b0973cdd75f762cc1d517981f302cd0db7b93d8653bd0fc397e89f7d2a50f1bb89af0ec67b51cd9050ca7cb1c9904ebe74b258dce37bb866a2a3f7ad2229fe5daa43246497a528325d0001aeba071adb27973e9bfba3c131ff78550b60c22d4c7055b08fdec0d30ada6213f496112ddf15f8d178b895d796abfa402c6d9d07e5d9757e974f3b41193344d5761ffc93770281a4310585acbfddc8d66a0e2c4b93f33818fab079a48d8a2de5be8f2f69422220941e4983bd17323bc9328b66f4bca79fbe95ac1e82108cc4de63b86a5e2b6e63cf71a9fd372e85dffb8dc558f4312c28c55261bcfd1f7df8c6673ba3e0bdc21ddbad22ccd4ee9994f13a8e4f36e819838519112823fb25a4dcb831c8100a6ed2bd6a7efc1760833cc7c4141134552b76e5d59bd2c63a5d62347ede905f8c009ecdfc3905e1fc39733fdc9bfed418700f16a2d3b8fb2dda0b7c7b5044f186b9a41af42bf07fd1e5f86e0ab201f8badaedd02876314d8ed1ba94d",
  "5.20": "0034b36f8be641b35fe03c09:cfef105a0dd624b04f2cda07a53516de:6743a65f47e8abdae7167886631311de9dfbdd7d451066f27fd5279b5751b4ad727a9b4b43eb0b5001c9c2954c6ad325752ba1a8f6ba37e9fab4025e073c7bc166f52ee190ee9660f7bc02e73d879e1a7584be0cfdc954531ed5739a2b8a15afcb521c9ca14f7f3596d7bd3335790e2298ba5251e89617499f9fc90f968385a11a1f10ad23e66f18265fc330387f57eb3f0184fc9234b2b988971534bb3dbe6b95d0e963281ddf1102c5dc638cc05c438a2cb4152ec10a0494a3fa57719620ecd130e0d51289bc0f32712e83ca449989d5a3507a6ecc0710d642fbddd0acc425fd8b43c316f46e5a96ca9198e39ad7f302aefbea0270d3e1a26e016b15739f9aedce895e5eb10170023122f84560d125907d624f814dd8caceb1dc454f0220d1104b77306fc4f3b93d1a5a2abb9f0beef5ca09b17da71f425c831eabddc263517515fa74e1ff6481c01f068327b9f6d74efdcec3512089b88bbed7cd753702dd5d44962d6e1e42461fc3a7e594a4475adcb097fdd629def30978968fc4ff8b2aea200b",
  "5.21": "cffa79b5c38ca5000bd913fe:b6c3a5ebce858356e7f170cf42cbb3c1:5d955b7773afb01a0eb33699f750c4ad8f21bbb9364801e336dc389e7f0895e0f0bd4dd5058dcec432ba0ed7e52ddd8a49af2f678c033b5b5d2605053882b408798cc03f3db28d1c2db8dae086059749e70b51fd606757a1706debe06cf49610821137f1aa3c021792ebf53afaa1c3354d4a5d998ce8776a48ee84a3f7a110114a4b503ffe34a9bcd7a2d82260324eb7fa135c9f9834f6322d41ef81dec7e49e523f4d8eb2a08481543dbe417393d23bb9929a42edb81c6239570f2e34402e0c6aec2dcfe212bd2c912c2ffd80bd414ce1c4bcba959284760f03d0338dcc6f1091eb8f97134dede8721b3cb73adb2ec100733ea397ff1a928e1e0f3bfea1dc4a36a3c2c5f9e282130fcbe3f610d314b749570ba83384c9172161e2546f27b2629a60239b4c48c4e18af3448481cd8f4c1c0e08a6898229a2cada73fdf76ab76a9c144f7be6602b6c0e99c56cdaacb70af087f67f6d0f7e586121955fbb3ac5163f3196798b3a40cbb59bdad961fcaf09532dbb5443c8700189d6c7d5100fabb0709d6b739c32d96d1cae64b28d3d630f610fa4b3430ba50e914cd30b78121cdd5ccba8f3798a81fb9faefe791198084c878a273b4292c2277e9ac2bb205b6f4a873584ec4ff0aaaf80733ae6131c54da132a75d26ef19fa2b2b675a6bccb289f6404ba6377180e5066e185b440eea918fd90b5721622075aecceee4a22134d20dae6678e24cfd69057fcb4e5d1bf4a098da39052f0a8003e2b228b9a1ad5bca0d0900ae710252fcd0c2d952384d5618e4389ddfaf3b81df6ed703e9f240e6ac06aa4af5fc6ced19067aaff39190e79d929c1deb6ca4111cef76a59a6633733c2823ffd88b3fb828d1fcf1a51ecb8e85c2ffd37ca570f5c07ec821c77178a970fd0c7f4ec76d12bef1a5bc18ec0559abf07b9678ba65e16f40b81d237af2886fb1cb6dad2f0f3c91ee19680ae45375344f8615a59c3eeb31bfd7049a9895e8b55ba2fd8157da7d4c18975014819d07c9ba0c52a78187aa7c914a88dedff4c5e84490f391553ce31b3fbed8c2d2e8acc2278f37b28db8c580110b3811ca684eaf23d8ca0de3c393d67a1fd7ca9d0e828717c268cff3d5bc4688cd041c27a177649a3f29c38619bda240c2aa9333ddddb1956c8a9762a0009d1acdc46f78a78990415c00500d27efade584a05c118322ed91d9609e76217b9abb2ea33f8bfac7497043423a00e8cae111111c51dcd456ec25de8ba87d194daade2e41bd3003a3ad1a47963b1fa7bf8be79653493332dde4486be875f3f51c83b30896358fa252ccc2eb747ff9924566527b8b4930d183a2ff6e9397b45a4a9b0c4017380923dfb467967ed8338ec16f1b9236c401f3d62a61898a5cb7ddc8ad4c0a06ca761ac81d48448d98f79305159ec2c24010db04053afbca94f8a68612dbaf0cd0f2b44e51f07f5b9bd4b59a5f978250a80a46fb623cad6ad430d98ccc7e488c5a23c98f8a564eff8cf260635511e78f3c145ceb32bfaf7e8a17f253e",
  "5.22": "7754e21284fced2a2993a5c6:8169dc1aea88e4687242fa179a8a6304:04928be22e8f31b17a7e82aabb5087e62c1d7b2b83caf43cfec65451384007109eade56448f86ec10159800406bc3bb49a879c78bc4ded1edd959bc8eaad1ebb35d6504f589957967a5a351203a1822491ad4f8665c62c00904a38fb5626c466a1c6104bf8c2835528a0b78c04fe13751985605c14dea5821278ed84c8d88ef476506162f62b98a1742b799b184760ba96febec816302705e0314c3fe4240017a9ab9a564b0f0094b9f80f838ebeb0a76214f734e3ded02d8132b11479723179dbea9e0d5861e6c4",
  "5.23": "5d353f5438400eb837f5de83:107bc88fceeffd5efb6f89c3aee2cea0:60342bf266fabed05402fed70a1616b2435380ab30db3a4e9572a426899ed5b12520567199d021462c8ccda616339208de92713af47bfe04107f7d6dc6bc9ded71e5867195a15bd060579eeddfa2ab8f2dafc1ad60bb72fe2c63681c320f90db6cf1a78c078410285e4e3e6958f4e43341d4c8d58fe8cd2d44d2861040782e99b722301699bd1a76b6a0c679761e796d65608c3d619d5ee8a0d244aca1e2930ffd2900a170283d67d863f69f04d66c75b3c9173e27666b088d3728fc15a03c9847972bb1103f8bae0cb42c1cce35ee80a10628b2691f6310df1a83856bdbba6c06ec204338ec458955fd8b71debe257c3e73a0a02e50d331ba84ae241ee5be16e215dc1829fab63be0d3cb57432b8901d4fe7483a8f3eef04d60d2b1d4fbdb6432b0f89a3358ddf6ddb282eaba31e59b0d3b04f0f898303bcf8e0303204e61d3652d2a852f6b347a8356654b0873cc8727e4e5b52cc7bfa080d5f048cfd21988206b0ea2cb3e68419ace2d2ada7e9115a5feee08592d17bd15e4bf2bc46ee8b7b6b0b3fbb766dcabddbaf07a4ede8c3795bcd55833fc422fc93ed2b7a11597bcb91347bc544c5f54e855e203fe80eb604730970f80b568b016ecfe45b00155ac0489df1b6b1dce5c8cb512839a5797c3becaa6cbb9bf8de1e5de1e2f0d87f387e6dab44fff14d08de21f5213520fa69b907e6d77a9bc25101d5659327b4c8804f2cfbde5ce1f8a38c567bc2d92c9d066e7e6a17a6320d1cf617070c39aad873566fb6339de6510fac67dd493ffc64dc7525db48b07156f48facc95e40de5939a51de3a42db70cda17e70060a8031686ce4fa7a8d1aed1bfeaf75d12811a27a8e520c9b81554c5f24f438d25ca93b6ef4394d4f0796d3a6eb10300d40e3b7752c1023672eac109b08a47e2a4f0c6a065b1fb6c61f2a94e2719a6c70ce4a34bd75ccbbdab2bf2019b5a9aefa0a33ab386782fca3a24d1da99b4a43147939b0f08ce4fa0ee2d016ebc0fa4196c247526355aa9f01605de52f83b1cc8fe1eca2d66a4fa9cd58f2f8ea44c725260262ce56d38533938aa85e6cae0f158a8b498bedba337ce9b5088df481e053d536d0d28f13edbc7730068caf748aba4ce81d2456b7de",
  "5.24": "9c5f63baf00061da32a5b54f:2911648814202f152e48acf1114a2b58:c75e43f23ae3941fe4ce4735800aaf4234af90fb6ac3a51786f09f7c78bbca2b0f5a77efa53820b692b40e08af1c2e5564db74922a8bb0e477e63fbb99d30cef60423a83dc4abeedf806b16cb1821bfa1f5c40de9517f9164cd3141d0240aed50c3240192943ded0a44f4558f1fb264a6ccfc4ab6acb47e3bd021df7b6f5a2a5e88ec396131341313550a396dab0564cbf4de9ae3c0c15618a13f94a83a068dbf4c2697bf2d105a4fe83cdfa93d572934554f78de751f0a6614ec1f5cb29689bbc1c2724dbcc8e35441edd6be188cec81cf6bd8e733b5209d94da0b685123ff350b7a61b9f554b240f96d68cf56a335cc31da12d2d1e51d7692aa195781b021a67cd3dfa22cf025aca131e200fd6c065c13fed5ca80c9f47772ec28a325859f41a090fe3511f9dee9a813f7079535e6aca019b02ee7c9e2d28aeb8fcf25c742942b2da430405596227e63f265200b36ea8d0ced06a3678bfbb4c45c943ff88813181cb6c69c168cf26096464efb8a1f02602bc18e4f90cf9c9f0b5a112abbe342321ef47d54c15e60a0184cdec6a737ead7729c6c7082f0c72bcec407ab177f55bc9659b2c8756765d84fff86071d2599a89d2e2accfedb99a84d6fe5e1a4adeaeafd88ec67177f8c8c03324dee38bb1035d2ce0ec9af6864031b605bbaea8783f7c376d8afef12c5e2c302e39b81428fdc4304a32b7341e49e4df7351444d553e4ee975f430476423588e9eeb854b37dc7282a1e9305b5c1a08ba5234bc20e336d8e5dcea2c00b046d3427ed4cfe6fea867be6dd1eef008c106b5aa63307f86bb3e5448c3661961d39beb346860808e63a93fa81d4a29907e474b6234b9e4e3544ad7f30ec74680b60d5317eba85ad4a2844945834af226131d4702638511ff41fa054247a8a88f531d45566c367a4144f3f473e36f025d5ba5cb768eacbd1f1d27ef3d56e313503e1bd9f53c882cbedc039d3c25b1813603a234a38024960ff87b1c80954c8e6d0a88373a79",
  "5.25": "0824d928b03d294aa2b185a6:48c05eea00be6827ef5d957f01771fce:8ec1757e18eb4243c88c9ae5686cb656b282a66541b9cf130215a73d70f7882e2f9b3169932e6602673abb0177120a592bcacd52395dea97fe15efa16e3cafd79ea9471bab43e1253e229e896e38d2a62154c17d6342e6955888b632398a4342f021ac296045f655e94f5d327ce031e1ac093a09c1fd12c4d719d445ea54540dbf11b498fc1fec16815717ab2d75bb7610ff7c15b0525325fd0c46c9232434c6eb899eb2566c091b0fddd4ca47c7782ff6bd4b6a22048e044cb909ab5de094c0c6552344b18f0d66202d93034d422579648f078ad5ee17e57582137d8584fd608562c52846bd663a06f0ca4f7e48ae680c4a39492eba248df7aaf4c7562d07f80a1f8c6654e5854310784df86af8825979027149db8767ccb67458daadb592a4e42355d715e4f5c39b20c79c9664028dd35a152a4f59ce8dbdf29ddea26b001d8d4889eb5e03b4a4bb96ca6d330bbe93ba288adcf7c550712fa6cd49336341a80921f8a56dc1fe77a489be8a76001e1bad21bf03f5b2f23cec5077ef23ec926052bc3fe3e9a70f458665a1de909ce7aa60a4a1435c52e286e536aeae82b1a797e44330a0a37031ba4156323b19cad99e75ac83d0a91223ff280cca37bf28eaa56b87c6fbbfb2e02a1ef44fc3b01ccbc4e2425e9c117d4bbfedf109e080ac2350f45051779794abcb6a5535081cf31a9df249fdc40f6a62fec6db88aa7169a8c5ff68453a761cb60f4243b0fb056c8cd093e397458a0d456a12a42c96384217305951b43501613753c4b62124dd4c1539eb761856810d010ad4d812662bac8ddc085794806d7eb2ab8f7d42e92c9a44b01519c40aafd41ec8544eb9d1563e497020d3d031dc994b3cc493ea7156a3087f0d98cc286dfad0a1cf0e6cb850d5aa683dad0821f30d07caf1767daf1d3ed332d589306fbe12fa1b87b97d12c7923a1dce1bd9836706f461a3aa09fcb98f9f5adf1e9ff355819d12f3ab746591f07b0ed52c60b0e3696099b9ed0a6f541a7f07b19d5f5a0e760c778b0548e43592f8f190a614832411f7063be07edf8935fbf2550d4793d776c9e6e5dce8587e040b8fa5198b7d4932aa106c9650f36a56b82744fd4f0d53d8d85ed6ae2914a7de9c6183928ab7997a394ae37ed1500d383ed5d8fd8b7d0299e53d1a56a0ff1cef45b663f515d5d794face040b759281880e1b865d92d501e6e84b074ba9d80fda7d34069a7e59593bf6cafe1d01b3205e603270c123b941dadeb03895f3695713a86e778dd40491002ad3d1e93f3d3ea4092738c3d813d2df9b45b7d758e4e0b317ca156009f1db622b40500a9c9ebd2e70b481965156083e5cd4d94c16c8442b994faae7c004412b9bdc467e3c7ff3fa60bd0cbf1aa1b3aad14ebc1dfce52f20c587464523ddde706e5d9cd329bca54abbdf4666b3b756780c1f7985a181745b57d32fbaf5c56c4b0449115ae6569f1383ec10f9691f",
  "5.26": "ec7cb28dfeb014cd3f4e29fe:db4608a0959b46f897a4ff14eb9e789d:f5a45fa2f695bdb2da7bff473831a2e93b77554527cd5f56f1f6eb52ac05e69d014777547d203680a890a4d3a6e98c7caaeb159e7c5e04c7d2370c82964e570620b91d03c277282a914ba68f12dd76b86112adb18710ed2d6d5b53cd1bb7d437efb3c87922cc5616e9a2ccfd257caf5ac24003598d09a4562757069dea1e748102d1586905e5427f5167a1d78ba11c05c353a130d2e21f2cd4a57d9a2479d7b303f9b3f1c96172b2ec175bcae70341d50a2980cf53950fb6fb15e8a04a302b341871124ec49fe0aeda12a52fbecd019c15dd25154a8001ae527a83b6dc9a639adb2ead0eb81ce73191637480d4dba1cbe765e784db6f514d8ed199a8c9f420113a64e2cb05a2702e2ad60bf1fb54bc48164041fcdd6f3646367cc4627b3202d6bc6134a357dcea015ed0e7c9de13789a783c97324478309ec5ecb784df3a02f2eba1f142139aca206c53da5423cd2b0c79485319be4c983a1548d142eb1c5f1d35aff7126ba9d25c47ac77bb41d0807b04ed70a5e69ed6759aeca2d2b35eb0779ed8d80435072dea340e159d2f33e7bd2c39c7fe3daeeb12d9298b4ce435963db80a616fc5901e95853bbd5ccac780aa83ade11ee3e822abec09255e971fb77bbccb3f107e0cb86ef394636a834d99c282712f29631920511fc4478c78d27fbbedea0a2d9d9c748fda47dc619d4289dfee6a03b5cbcfff8a011fd5168638e1d76595a2dea49d810cfb5497013f943e08f1cfc06afb0d610338d2dc8ce1f80772ad9a117bc23406c4b0af51b21f2028cd4c4c401cf717e349ede584bd20626c834aa821e44a9e81d6b7be307603ed973441ecb9b02b9faf6951e77f50e124febb99b4b4efe0329ccc0476912412b23d96a5992ec07a458c1999d499ec05d2f49fdf10e525f726825636d668a62e98b737226d54b28e5057ebc66456b8f0d4222eba60a64a3d8db60ff25bcfbc772e283e3fa37d174e8150a4503fbe06206c2fbfd55a749d0206b2f7c7548fe5a3a35f9f637aa5fec1eca506ba1996cb1f2fb6c7055086460ce1ff0e15c24a38620cc019c321279cd5c0ee641d56bfe997ba7e7aa63e598415678674420e00e477dc7176339e664a155a48351a9286248417e327b37d042648fdb327c72c9f26bf84e7d8c137d292404e9bd21c015207321d0c974c7273bbb82924c7725304c2873441bc78e25ce0577fa2146f2e20758c086af245",
  "5.27": "9b182ba18f17c5dcfa07409b:52ab9d23945e47f3ac6073e33dfa8cbd:af2f22d0466c9bfaa649e172ba1df6281bfeddef00e2f5d513408eb984ec69ab20e038f8dd9ec91ee2a5ec8956e384592845891d0df2007ee623ad4f8a28b2bab365289719d1c3312afc0bb7ca2859352c6235cc96d2b9b15a5b4320b85a601a1bb1b1b6c99af4bfbe51446f5eb1fa3d968e6fb31b4ea251dceb0795cdeea56bd2fcd73c2837b9933027c6b56fb59bdc6ce2eec808a2902dafdeefd4937df7293991ba9da379d6785ed655d1e4ed1e0ffb922919fe0480f23536112f7d4c30f00604c3f2f90953d2c5c79d42f02321a262ba08b0bcad7e6f6f3efa134de1e0789c0e575b04cbae4fdb73e871e86d22b247c76ea43d714e81c96594d3ab42d196f2356d54496f077052548de5aa841a06823a053439234411f76030d54269cd97836612fe61125fc1a2114251715072742e668483309c9dbc6335015a2dc548bf7255f848e32a51358639efdf013340dd65e95f81d0da858c08bd79499a9ff55dc2313a516af604b88f53e070b0c1efeb7889c23138b83fc206272fa768a8df2529423feba24b48ac502e80911a5a2d03aae790e250ef959dcf7a4fb3de4f7dc6676ab386b3303f539de1c6698a1dc95e32d558",
  "5.28": "5fe18821f1943283b0d82876:297b4c1bb9d2f083185f65567bfefa96:91e3cc00f29da3bc25e37b84cc1ab0db480d437864d2456b84514c92d6a7a6da21f8137045f46b2de99222858c95aa90c4a8bf431a0da5549870c5f23028c496e756fc7797195fd057fb6c23a455754650829f8c208a8767fa999ea1f994e8fa05180fdb254432c2d77b5c86fd7adb5b0528cbe77351d29ca67846c790e096c12abb2270464bcf3dc09d6d05b19194170d60c94f2fcd7b1d3e033dc854abc3b4d600b557f5f90f67407fa7ce34fbcbb89da83fd20c79b0e8cff4343cc55d58bedd4d8877ace538d33287653599b57296fdc3a6f718211583b43bf00a29c74e5c96e6675610c56c681e58217dc5e0c0bc6a36c2ed12a43289e1660b0531f243905baefd34ea8679cfd8309aa7b7dc86722988fc9171bdb480fa4424dc1b65bdc10dbc0885c9e6655fc4e7bd06d2b33e786660691068f14782c6d4970026d803c68e5dd3ee1d7e6fa92e597e73ad05d0458a0e183ee3851cdb365a252fc2aafb91fd32be88d7dc0575cf31f0a59502dfb30f4e8ebc96ecdb4b93559566e381448c6aa9733046f8afb79f39e67bf37185c38ca30e393dd7ba610f097d746436c59ce9d88dbc30b110f36377fe20aecf1e7ffe58e84c7c4f5bad46f8a7dc015bfad6603a6774eca715768a5f10c549c2027059e0441130fce585925f7282e81672c020a3ef75ed0843172f44d0dde8e61edecb71434db8490f0158eb4d42227fe21753cc5557f5039aa5f16c51244b2dbb7b3ac01c5b02712a90567186c236c0ae48ca5a0c0fef92034f99a3c7234bd5026f5c6761d648b0f59a9acf8eb4bcac9c14d87415e007d227fa48deb0c42d24e47b127d4da9813504f73f0ce235644c7ef7c228c8f4b30f86d7f774becf7c0cb5377355371952dfefa7c62e1058dfd911d4e4a79ca1b10dc049b7962963c71664f1d783213169b158eefb2c247656127a3f2a7d3fbe90ada03068fa1d6bb4b98a38a1923c240b63bc7dbfc9592d87a321c5f7afb99e6ff3eb8751ffeb6c8db81160159700dbc20c1cf0d57e81610376833e75f982284b7f600d84c8",
  "5.29": "192f812c79ab247301c50a32:5daa826ac31d1ca98c80406277458b97:2da38931c68474ffdc2637fd28611e6b1d8ac824612caab147a06812cb7c2ae25e6a7515040b6d251967dfc18a75c372b628850a72d57288c5b5a6369d535304701b0e141282e21d5f088941a2acaf87e65515a9d5e3c3e459f015481d415e760f1c353b305946c7a30e3777e2c6cb54b69a35a9b2ffe0ffc39c473a5d81f3b6600768483b3e03b04850af3f765dc3d944ff8aadc06c62a06b5462f16109c0cc5fcef7f152f9e9a3b991af270b8eb77a459a0e426183d87431b6674c2bddb1f0783b5e8793d7a1d72e3ef86c08f61e10be4b9c88973f4117bdec78f75d20868b8d4c11a37f1fc94db2ee7c8ffe303e814b2311a49646e743a893c8258c2355fa402cf2e3cad52895e429de299a09afee20377a7f45695e9a53dc6f5f1da51fc51bc439227eb759d9e7c10f65985ea5d3dec392709ff5f242ea2d0a71f33b207ea10ae298692a790461ab0d4209d6800fb83220701e131e253c4108d3168e3e9102736ddd5b88adba012531cad5a7c331e6f60eba05f69655565c467f89d6632f77381ad33037871caf827a14cf09ddcad1a42dad6521897166d7a93cd760324bd3b2b291744e47384dbad82a4cea112282c12a871d46f268c48b97d7eaf2b6b6b92824a045940a2e9bbdc700e904be402e6a45bb6716f1c560205b1165b3db55e6f6ef7b6dfd9029f41ead47b202b4aa9c7d4cc0a614165d0330389619cb8cbdf13d3077043310bc4f940e91acee119d3e972682a33b8c530bb2a9f5dc9087ca80fede86a0f6ddfa882eb2e998f83bf5540d970f7d751c68f19d2b70e9663d855d83d9a826ef5730d10dcb357215905969a065f18b0d15a39ff24a7da6e1cf4b60133ee47602a6a8e83c88112e",
  "5.30": "3bf2f4b400621528df432219:ff5cb514214c86b947581f044414c27c:7c22a2141dc0bb2e2851f327b32be37b02409035429a23f90107b310b1e1aaf5cc63597fbbd818bca67b9e6ec5cf5be21567d86a2a4091506fe53a562424891d7644afc02761611167ea950d82b2e2940c19ff9d66fa6294d87b009f041019793939c61dd6b517577a721646ec72eeca78466c65c5e02898ce9cd140c8eb4cdcf28a4f2b2281077ea0e25905a646f9491dd195a522648cc72315b68dbae4ed883b5a1caedf3f6b9cc242d6d5a5622dee1d209e2c3612e7baa1d543fd6fe2bb2d73255fc1d1d41e793de385996e5dfc22899b57be7427ceab7efb3cc224fa3aaae8b1c3d3979978329f6af9ec1dc85471a29709b76aa982bafaff78aad4676cc888a506750194324893a804b6a0673bf3b48c3aff717dfc6618da723b64b6a8c207fefb8509ca6282a5ff95d07622d8727ff10b05bbdbe952c61bba02caaf781740610efeefd20362c5f86b19022b79d2a51cc5705f1019debfe625827211c1b669063f79ce6c8f86b2fbe53b5ca9b46acf1d5007858b70b5c77f9932b3dba080949f12606382230180cbf0b0509921b8c4e1e6e7a9d192953203661ca5f949a45879b3650f446323c70027824d189147a5b1a8e2cb82eb9538a9f73d0ed741c867682a668a2b1517b8c69ac6c54482704c76d27d1e901aa74cef7c7335218703c15a8d0f44181a9a6ec2aaa0289529819ae5af65c18780ed1adf9ed5b53282737d82bf0e1d87eabdaaa4ad433b28aba3bf1d7c445d87b25c44a5f8e6119dc8f0cf1250f10f4fde341afd116a4fad95beb200a9b99522ea1f3230be34fe6e6d6b37a9c29bb0ff8b",
  "5.31": "619df1abd610986fabce838a:e983d0ec7dcce71f4910c7ff3513d2cf:5a718fad94da1e2e2f45e1059d621c783d17ded094c55e97e720a4010bb0222ae4ebb558b05551d43747fd5b86bc0007e036e163cd022375ac89c87a7fd677be87d4f62989011f4a71cdb1dae46e12007a949fde5b23e98ec6297fab94b47055f917d92034294b790952a11191d98399894d740c69d84e5fbbaf049207c27fe47226e0cceb7620831cf38137047f213c153563296d33c24fed3335e19827a3a9084cae7e19df073ff32ee07e0fdc5f7b7092a699babd277dc226d678fa11b190fffcac20f71897062f9a311e560c609b21646470432011c067c21bcd7e2af5d0173834be431b065f975331dd77335ae655e73091172246f5109b5291839befecf31cd5a16e4f7f79c14cef21ab7ce13b5cdd91921044f8423eedacf88ecc23057a168ff0f8bddac2bcb41a1041425752308acd45dadb327a85ea42243e3fb28553d7922797ddebe91f15b8e69c914117f647144cc26533f4d56c792f9443880d56e3d55270e57aacf2db223092aee84b6eb2a8a41428f87106c74bce2fa0d477432983c32026312d0c8c5a00919d1b20dd3d495d743a7963ee6cfd74f4dee7a64541453aee52ddcb26d8be25136a32ad99238305d206066f7c7582149e036df8b720b7ae69a5db506b959b",
  "5.32": "395e156ac9d185324ad66b91:91f24ae216db105f80c299671d3c50fe:5f0f7285d1111eb6e60668d708d8f8435f2628ae568092dafd64ad015187a3610e18e7fd625feec489c42388fc54e4f556d9d9c7ac7b65558fcd8cd0a0d92240f28b9ee10e1769472ea579ac892853a8cf90bb1718e9a439e98bc3b299b9876628c88576221876a22924e65c49e71b98f9c96f027ceba49754f79d8a52b52e70b548b604b302509538f615fed7faa6b2ffc1db36514a02b308058f4cc1a37f55e94b9b677cc8d70067136b2057ec39d9ec09392eabdd906af2dbb9c1b62eb9531189a25512f74a3c740d9409c3acf711fd037f4bca17c36f4ca93a318bb54b12d385376104de12882cfd3b3630d2d89ed8c6aae88ed2ab1562416a200b3938326fb07d733bd0c3e12f1f5f39da798196e91a420776c938a74d4e15a9c573d082d8a8397da11e154e28d7cbe89471fee0d8a112201db826d2ddc91eebdb64086a6012994850a13c050574c2715961b73064c9487fb7d3329bb9c2a83e9dae3497476d1e63f43c4297941c081976a8a372e087b00dccdfe6378d4f4be1c495d6d29052d2c8cfa128b13879182f719aa882954885e2636087a4862b6d644c6eccc1e41c1e7cb033fa5bb1cd79805426172a2c2eacbe5fb247ffd235c375b450d58d7174c670d8fbe488cd07d14d3251dcd12e8884850702b36fb83893da917c14ebafa0f93d16172adfa0f82c3d248964aab767a5a451021fa145a0e428a97445d0950dd6bb9928345f3869fdf8fc997c28860abb466585dab261738d23ac7b25911f6c1db84354b330cfbf9c6bef822df4111828c7941e657b645a63d11e7bd2f160f0a1f65ef2e862a55e6601ebb665b96bb5598e89b22615e0",
  "5.33": "6d9d7a5c8b8d231eafc138a3:54ecfbe1910db8a9fc6b1ce4aa2b4200:f7ad3985b691e1ab7989b0ae8e208aeca7477e6f11d8796e793fdf736c345a20e1c5eff70833a1e4ae31b02406b46bbb33ad0074846d0ddea4e44b2389f696b8db739081367e4ac0b44afbd28d3e1e094ba55777d3764ef9f457b16aeb615e3ae71c7d1163ef669f4c1ddd82dfad5c48a051ff84bc3894de6f4f85ff6eb89fde3acb3b057b29623b45e45dcb3d339752e337ad91b381cc2d6c999ca2a78dadc41b923cdb5cdfd6aa52b2612a7caba4e7e56ec3103649f00c0956562c9326f59086ce9be02e544fa5f8ecab927f17192ad95f0e958a29cc9fdc04047add63240ad39ca526bba177d7104228521cd850373a02169938807fb90ddbe61e9a7cdc0d111286df1c967f25d503fce89e42da6eb19323b170ade5abbe283668ce14f3d5e2eb9547827f0cca73ebf5c643b0309b1cfbd36f7322009306b0cda6a18811010364376aa9088532ed75585ebd8f6ea57dbc96a1212b4faecb6a2fdb5d457813b2f8f603d5304f9208bc446d1a8c53be2a360a40c700170631c32b668fe1a4e62f5ad5feec83c904fa13cdc872147622578b845592965be5",
  "5.34": "e9405e8a57a8de56c331183c:3e77c0a273e13ec2c36be8f33577c85b:afa5de16be7b37547d429c9d21180092c1ea22605a0b23b9169444b5368582b688b36e8846ca8491e86965a562a39d516ea8168b56f4bda6996a475189936b6c4c806f54640eb440ab9ab129cf466208bdf9583c69550b0bc1c33213b9de691f62d2ee8028d38cde8d790b8e51ab2fb5670f41af7d6337f6f5c4742cb90ced649849cadb7c302344fee23d039b297eaa1ff948132004caa0ae6ab87dcd06caceed9308e525298eaad547e74943780275e0c0bb90130990c505d58ad3da037619247a12fbf0b562c968a2cad70cd548d9dcfdbfe70a5706cbd238e895e5ad4e9ac06cf1f5b94ee9163d2c364b038fb4a4de83aba37617f9aa16f416aba092f10956bfe2fb4e67b667ed6d03b027afd1efd390d27b6b4f29133518c24a939c0bfe9e81adaafd7ceabadf9c1119c79a2b8a563d3ebb050d29efa14757dc4e35d11fab8ddf8000fad91facd9ae70913b506d624f40287e1504c34f19657003368b1af5f3429cb94d5c29901294317d7df6dad10ae9fee9e5f29454fd00725a830ea5451c8b37c4f4bc3b108977a7b93a8af7cd7ecbd9abed0504f07823d895f5103063df70cd0fcca2ca51ba801f8ce402744617022402f6ad3e290017e82ab682f738b808049c4b9023f1819f1c321032e97ad9e4696bdf620a84e81035aa264c5bc4f48fdc049efdf7e49b876af279985db69c41c1151cbdb1a7d0acc63ccbfba228d01d58fe8d84008a1901e06991582823042c4b33dd15acc4cb600766076c4238984bf3b5fdd74c568550576e6480ef6736b7a168bda7d88610fd4c21229edfd28706274b47c70419dc211381a7adbbf721deca43cd912ad635c6cc6db58be64e5ae3cc725bf81d700e9b8f898fea08df19aff25b08d467532bb47ca03acb005ecee52c56a2edb8cc1992baaa66",
  "5.35": "0c021ae5df3e90dd59b7f672:695600494a671d35d81a0a2e6e670e79:7b0be47b2c7cc86e1a06584cb7de12e806654f5c219912360079732a6ff480ae1a83ad480fe49719d2a290c760c0619894b53d911913ce8e19463658b3ddf25e47ed04d66878a6c45325fbebe0b736d1fbb0c580c23c286943fb08eddd6e75d81322618379839943fe476cc8f6afba33387fb6bf93e39d2b02a250d7e742ba1151991b09954903dc0d1258065b619a77cd377ae784f9ba24faa71f48c433aae34d4152e4545f68b53905cf41d2aa2664a79a5baa629923f0ad70e7c2a9af6d5fa33ea2521bb3ab81cc7dc56831bdfd468c8f686f9090dd27947f8a927ce799cbfd2bb237435cb19d85f3b74c4420170a498bb3466839c7876af748d968ab14f99c0d31af59567cc2348bebfaef805f8d6b50e230bf823cf8d3b8720a25d78eb91f469f2b2c4d4fcadbc8a914af3d3f452160c9d3a7ba0460b52c90b7a4cce0d23f7255e4711fc5d557811bdb6dbdb528d6e1a80ee128d177c9610b2133a8714ca914b2a1433650bc49efb041cde5bb27a21964d25c31a878f21f970897b23d751d9db464d211df250c3d33c9b4dfe799dd3fed7e4551e7848222c4ade85d63e683daa13d6d9919e15203da17ecb74b69cbb43ce20e4e18ef8b381fc09d53cd71664c9638ba7b32ee060faed7f21f3bfbe1bb9fb851766fd70b438153e0c7e1567e77d77fa034c7704b7964d2ea210d4d127490d2f366edffeaeedee3fa3f59d9a82d81f5f188804c7e4928c5ac5e81d8012a4d084009558f90c1aff6df7638bcfbe5e92e95a3612708c761b516a678cbe5066bb5aa1b37348e8b8b190ddd14aef5270a3d4148480616faff336ed03fce2c2e5d382060f7cd2c3f857a4a5ab12c69b860e733e53ad36131ca2ce40fa51e6c18eee7b86f65ed16d535a5cce3ed465ddf795320453917e8ceab1ec53a12f3e0a09e1691562c05d1b9f2dcca59846acea14c7646bf657f1962d1765cd323d5781233ba5ebddab42eedeae5833ad5b844c3bfdf648a07431b9ed8332ac24970335d52299d1e0abb397be7ae034f50b02f36c7bb18d78096d5efb7862239b0e73323e5bfc1227867cb18465fc6f3756522ca70ec0a118f1896efc30809b2c796929e5676477c473f6a3f8c085cd7fa9c30a339188964b37ba02481f68b980ac8601f6565838d324d679bb3c8d4dc7f84b0af53a65e632aaba3cf4757fe38ffcda9220d6c17ce4ab5f52386b59e999212bdd554a87b3c4dc4c58043b5804c06c1e159a62b0bbf90437cfb6c92cb679bcb",
  "5.36": "5f8c85cc2a3aeec6800b7e99:9c0a9964469c65db300dcd838a389fab:c1a6a33404a3dcb8121c8d977d91e6c96d32fb43cd223d2ce6d3fe4abcffcd79a2c8751b228da731209808cc658628de3094309f693b65d7991acf3306672c4fc787873db30741fd1a7ad59d06ff0387b8b06b8dccb7b9a9c266ecec2c5e1affd729f6fb09fda84170c496d5bc8d02b2b879463f8a080c29dc8e53e44c2df774890ab6acc56817660af70f4d485c84e41e74b8d6ae63cc454d2bbbc13a00772c8d7c3bd12fc6f8ce26816a5f9642c8449dc405f4cf030273e7477be468fa16b86960116519f2ba430b8c0cfc02794509e1d4086946fbd8561aac68f00e37a39539290ee1b8ea10c2512a0dc1b046415e5530e145df951317dfe57ef9b77b58efc7e7139c28b4e7c330a0958979b165bdf299ad9a42ba2e2b15823b2b64ba859f7563a51533844c03ec8a40291e6aa1228a325c7e50370f3a9ff544dcfbcbfad2a28cc25c1d1f88e84f3639bf62618b71ffc1e55f53d39a44c1c2e0c20b04ee44b603252e6ce3d928c791c9d6b64bb8ab9d75e9b6cc43baa2be81a54ed5a754dae12c7102c03942506b740b23987bb8818228c64c07bfed19883bc1c6f335474621664a33c36f3a7e8953f569273d321703650a79caacd7c98db6c0a63fa6119d22373b388c9f8e47f9d4ef960be13c8e8ef8b1d03fc7765d406d5a71ed1631822aec87d0e9c267642e6cbc7efb8bf0b77c071c01116ed95ec15b430765f83997dac3bc328c7b9aa43359175a361bfe7e3c3387dcc8f0662f0945212a23f65c2a16479c5e49c5b6c2641f6dbad0182275f06b2e1040617f73794d1fe9c2a879e94c82bd84eed36179926b06a48e800e5708dea58553c27568ae9f2d0129de113507160a35ceb36b43d6eaf245b811c67fbdd907ed9ca5cc2f38b5b7c095a9d93d025a3dc3ae9da56900b492220f7af64ba1216831e53bad17d8ce4baf0c6ed6f837c508da12611baf4007ccc24b13ed047344596ce29f4d5761176fa69a759d23bcd6b6bc6988e6b4c6835ef6637ae65bc70617c11b8b8a108bd82a84dc434d4b949d9fbd69a637f7fb22a9eabf6445ca88bf04174941a5ff496bd4f35749827758f9f1",
  "5.37": "f175a4e605a8af53455bd7c8:4a788d52ae1d5b5b5efb22ce196c3420:aa11813ff82a97f269b6181dfa4c102bed14bc82ee40c0a18a8387b15f6e6dbe93d5a0a602ee1f067b6f5acf858c2d73d6ee06fe309da35a30337e2a9aa68e8c204ba78b78c23f695ec6e844846efecac36ea60785a001a2e1bac1086b202e74b114896e6a1673caa9f76cb967c1158daf2c5703e148adf2587d891b455158381c6ec5a96ee0be6d33bd7afb7c4a669dbf3d7df04ab188e03aa7cf0d55c11aab29501bba9518e7e1017ac7e4332c9c3c31aec578e1be17945f5376ff542bcda8b5bada0294070030975ed6a9318fad3aa3d9c2118b44e04b8b9a4cccbbcd9e7d800df57e2fd398fc7f36e9c139631b49510fed99a456e1bc647459112c0d0b07bc4fdd863d0f5d5f4ebf1f9c438851c72c475ad8bb7eb842c00389e4e05160d9943ad0495fcc2ac6c55fbe9e475d370195fe65ef6ee0c23f6fd95f7d2f3ca611e3e6abf9008114f77c4b6bbd5136c3cb727a172dd0a4cf781612e197cb60aee989025070ea937961f9df0245cd961ad25c35a7ee33e8c4558242e476177fdaac386a8f4a47b7f72bf2ae5d7911301d8deb965166d135c4d2124da99720e6cde2b337be1cdf4991befe1c659a624a9a3e4377fadf7ab1dbd6060463d9ec8a301079150c73392a66c896ee2356e332f258b05216a561aa7dcab54f996a2db214fb70760cf599604c36404a995acee105ed707204bcc552ceaf71c30ff31e4e06f444373562f2a3769d5967598b66ea0588d83d94cb855d9ce685c3f709d77103659853bc1f0a346e88ba5bc928e829f4e0822d76c8f03f88b0a9fa29d9fe7ebb3a98269d65aa9ce3f4fb99c2b6dc45fd8a4e5f0327f6242ad2d4f196dbf56e8e22c48b0785a972403f2d0dff2f9c5936da146acd1cbe245a442b7e13f0aff3a7e287d1ab5ea45ad5d65fa820b0d3a6940abd843797b386219135610279dbe275696569e4671d7e55c99915dd26d4458e3a437aeaa04f7b4c0ff19cc8270274f51b27a87e3fb4d59222e35d28706a8cd59e877cb96a84cb2be0bc93841717129845f59aec9d36b39fda15dfb7316e652aa0b14871a4f9873d5dd1691f1b25c3e62b83fed3f49566e159b620a43d4af78f231667a8290f684e3507dcddfa133dd1d2e7d9013424a3e9135dc4ade2dffb2c8ff08301567fdbc6825581445f7d09dcb083b5bb6889555231fb7f0cd0f034a9651a33d1760ace5d9a3ad15c2ccec68a2c7e02d773bef1cc25c1d99a987c3c615e4f2b6ec29daf354d1647cac1246a8772daca2c65806e7a7428712793fc26bea81fd25bbe5c519ffe35d9a7f6426a53fa5ea44a7e92107f4de6f39f3b67cc46e7799f54819556154a2905b396daa4b5a48236f9106158da302bb6cc095d0937e1eb8d571233d6d165e294fd42bf407232dc7a799e603cb532e625dabbad2d9234122276fe1613f4f1806514fe043863c8a157dc1234c76ccf40225d423b328dc620f420dc8cbdc46b408236b407b3aee5d15bd27e62d14f677714d61e49bd73703ceb2e6c9234c13003d93645bd1d47a2307b63daf7856eed0bf93f7d500896dab8602db8219d5dcbc323166f9671d5bb32a9edaf818e63d43fd4979ae13c8de3e4af910cd1d62635a11a4d57da4ce070397a0b462ae3b7d7778979b2b4d3ab26906e649cdd13c9110159a89e98eac4ba895aca9322c21bddc7b6d21754b9cef168d14912a3f2babc8ab02ed929cb81c9fcdc22b4a2ea460c151fab7f56fffc7b7aafd883f1d1b9446f47e2c466d96aa4136cea48b9a4a86d557ec5423c928a7fa090af81c9dbb699dccae481f3dad9cd4039aa70dfb1df9736ade711ef99b2cdfc2bcf55f9a47d0bdbaa29f2d62d15",
  "5.38": "e527663e830d9756f7598a8f:83f435e32cb07741e505a3f60fd13ead:c7c403e6589d45f001afb6bfb6599541a433861eacfb9a6ff38bc28576978bf5fd99762568f6379b2aac93adde34599f7164420ac5830b07e76270960d6dd2e6e3406046deaf2bd3e3c9347a60ff23da019a145d73e7b7ac986354334f82f5457a77ff49b401ae6ea686f6f73d3302c25216ac05321bc3765fb731f049c4894516b1dbb259214b29da2d9b2d03cfea11acb87593f2cd99b013c385bfcade28830dd161b1d868a2945a887dec90e32e7aaaca9f86a426039e1a43d16151430c4405b1da7701b1d0a45a052dc199df97a61bbfe9f44920aa0ebb03202028e9a01890ee3e13ebb47238027676539d215eb096d1076d5075242a9d018b1cceba811bf02f5bd565ce3b5362f87e59d9a6a16d7950c9d2cd4da0ee637f9171d93bf30f229c3aea0c6f1a7f864fdc7d93f103efd76d69af82bd1a3bafaba19dbb0a2d7c3d40acbc3f44300c2a9cbf96de4682c2a345104b33baa98ca35df22de9f3691ad9001c2d8af51a8a4e4d5b829beb0404181f7313eca049ed6ab60cb989101eb3158ae697ea90c04dc6d5c79c1d501f185366e5ca5fe82f9f30e81b45b480c9e66f0a3fd7342ffa0af6ee1e195c45c14aeda6b9d215b3c673570d54bd6e3dbd41a6bd0b3dced21a31caf228356ea50927335ebe04fe005ce3346925a11f831424046c0eb2d7230c84fb082067355f67ce6e09537a6efdf22ace5599e8aa141c",
  "5.39": "39851fd465320757f3ce2254:4b0decc78f9f9368151336fc8f9e8f48:b0a0ea7cb2d3e8f15116c0fef3b3ddae359002f224de568e284db7432bffdafe0f06f469787fe76bf4b8d8e487ea4378b1b3a481493d06d3acdc0a699cbb854f3d06bc8212f136bce40a7d86c8f9de38ccdcea786e2fccbea297cee81a2880462bdde2f57927fa4db8d09471c6fca59bc6dac80e5d43111a077319f290edad08e4b493133da320a2d5b59070732ae268e06381af36ac3b5bf344034c92dd4780ee7ead1c08687450f7be263967729b67a0426fd5afa96c8a70966c9b20a6836fb5488a9960fc4a05a2ea9c32cb6aad7cc1ba1d49eecca51effc7aa918cafefd88c2375529be65a328fb92a0998cd640e600bdd8a56979cca54f67e159bee277d2153941520e617d2a7f4419d86e9c8f822b1e9f3bb1ec17c55cf291838bc294cfecfa5f700048d657812e6c93418f44efd2f9b023b50c2a7bc8bbfd933a972f1db386fd98e951cb1253df707c48bfd4501484e4f41c56b94449ae2f9c69283628ed1ea1f05ce6bea8f1fb50eb25450ecfb7576644038e3b1b754656225946fc6cfcbc083926c741d4383a832c5dc4ea11a7a7ce75ee949009e9183d71419384a883ed2be28cd6b17e372e7ba8545ad6d5c2db587a073e168639976e38919c993f03e39add3a67ce7cf2aa5dc6c9a4b67af44bf502c9f43f7dc124b2a12b8397cb4a2eb19e7afce7ca409d69d2184cbb3c4fcd5a1d8fe4f123da4a0f2b43af4ad4310be614fd2b0276656015620e0f9f0f37f7612b576b850d0c03b408df0eff5a4ef973d00fd34e8cc7d2f3451b23569bc3d913ce7ce0a654b8e52b889c8b7d930a76c5ae6e9a8ab7c3be83be473df19f6b46c0a37dc2896352d2981bb022586c609f092fee6bbc7ed9c344add9e913663c35c26b337b6a6916c153c52f7e38a9158e772f661884b0d1436f6c64a20ea42814c3db3ae32f33e12e548439f8cea76e116832e773dded05f2b3ebf7aa9866d0817d68e41cd65d28e11a8b585a9bd884a296b413c4b873741b197b466e87907f46a15975f49161ae8365b7afff6a9ccf4b5eaef0698a69820883516a25d4c0c5cf1202880e57dae62d82718b0673ca98666a8f55025e61b13942fddd57ca6bbce83abc394db547543717cbde0299f540ecd21254e5daf678359ad355d6e2b8e48ce15b26f7a63befc2680da78ec300df566b595d94f74bb980329001ee7114a1b972ba778adfb4e04ae560ec075f788894a47d3a4db346fe07eafb8b876c185421fbc145aa3b8fe34fdabc4ce8d3c24de9c266650c17a7bac192cb07f56286ec7fe4ea421b4bd19a90348e782cac88e09528833067e0f9c8182744b431a8dbb9ae1ad72176feea32a2b6dfb16f57364bb381411054fbf2e3a47baa4cf39ed0670747d3e36936437c1ed7ba347f834751fc4443951d7740385b13f88ef7e7f986371f89b08235890a5d9a271825fc74b199db97fd68d8d1602f42e8668fdf7235b99708ea260aa2957bf819aa90ebc0e5cf5593b8cec084bf19662991811a634c145b02e235cf8f76d08b5b735b63cb01a7aecadfcd11a01aa34c028e6ff48f7248ece19c51f9a0fe19dc6f9c84714bb13d09a7d9598992d40b2405a3927359645d82237157f73ad40ef928f4e9256e4606ca5876ce6502dc4a308ec0434fb21909d2b01f7227159c794592cf8c5ac61cb3237d1d49e9ba55f96155fc59c6e57f5a9033944be21074b2c2f100874",
  "5.40": "7add8ce0b25f2adfbc977a2c:afad8a894b2caf3df19e55640f01cd4b:f56ded83c4f37ce5d9a268f16377dbb7ef9f13b4b77da662e71fa7be003a6c2dabde611b77aada21dbd593ca3a0ffd92b1a78c6466037b8dc618e07bde282f9a0fa5cfc0f5a0f58948f1951b45dc9bc112ac32deb9a9daf63479264261dcab19a4db323a6b22ca1a6a091cce4bf12dd259739c7e707a958605a01966055717f9506b365147c93f574af01cfdf2a4b742d0b0d6cc693976f4b8c54a5d9c71fb18a095589bedce840ab868002d90ec53ba03a82c68b5f19527dbcbc57804ea4060e684b326b00681f96c506512d2e8d9f12c6ac9813f9ed9de9d0f9fc2df974db31481ce7f2d02fc4e092c929560107b6faa258ebb07d4edb8fd9845f83e31300c290da44592aa79e90f1ee47822294edcbbe46b4d7b883cab97bb16946034aad59d8fb0d00e668456c5ebaa26cb2e9d942632ae2d35e37dc529524dfb94835d61a5230d4ec1f1687a256955308a7c52713feb5d12f3e968d1a298565a0a4bb786dec4edc02ee57cffc8784b2a336d4897726f95d632aa3921df0a02058768bcff5f1b89ed0537501408ef14cc545a00e680398a8b0b0e75ccd4d682802dce0890d933f39703240e36206fb3e742fd186a859c26912351d00ab9cac1ef611a4e1f11e7f2858dcf2110482963c609e5a502485d1b26b08bf19d705da2d40686c78c6e3601012c9ef32e4cb319421f284c26ac7df69218299e0504cb3d8881c1db4d6fa8f80271d6da2dc92996798ab79c5e57fc6c3dcaadd70f055aa48c4aff3e24f6c0ad0b85dbfb0d5bb944a899681bf52c57c382b795d0ed0117ce925f02b7d9005b4c76cf2b21f25efba92c2de618b438dee7b24458ea57c2",
  "6.1": "51d350cdb8cec3761d600477:14f184f9d73e8438b8ff19991cc5b7f6:1f785e0dae71766d419947b1cfead6a582a988a63ad47176e1f27de926130e81f013dd931d0f3518fde87309cb2378fd7268be9107390e0b552580ae40a2f25a1ba0069ad99fcc81a0223a78352b01c4b2f059ca1c04b4e3f8991a97dd9aad5b3d0b8e2bb389e49ca43350249cea2a3fe4b667f6484d5737f24a2c184efdcfd57d5646d95c426852dc9c3b01f4b0959f52dd9672c0475c709b1bba8af80fcb8124d70d45ae3bef643616126ec3e1b4d8d3e40de76893779aa65635712b0947af148a49a366eafb9b21ec3151d998a65845ef24d41ba7c848d179db01af070398d2362bf23df8f25c1803af559a98c6983f26b11fc293d53ffc08c0d16223e8b4009e79141c44b0e49c09b7561aa60447e36fa768c345d32231baf4581381893d6738cfad6785c71d4c4bece7b8e487a2cb5532697a12c2ab046027",
  "6.2": "68b0da8149e3b7f96a3d5fc9:0df54aa6c2111c20986437dbec45281c:61a726a55106b256418fdf94ae9bcb23aaa27c1b4d26cab42fb80642b85035c67677c3db09a0c6564b5956373e88073ba181e9345648f5514acfe15eb3a630c1a9f8d7709c3246af0023d903147f3682e664cd098ac0ba68a1bc356141471126cc6c11692a4daab9adae3e58407fe4fbeeca6e9142228dba8d1ab8342f24c2f2e04ba346b49196d1e051560bbb1475bc31ff3fdcd62247ca75fad4a436b85b3b0db08ea3fd92a3ebec50729e64c88a26054ff5a61143847cc957e71916fed0ebbbecfb52b4d7d0ee95e8edd835cd6507d36158ab0764382bb453f6a66bf059a6b6158c22476a4830bf99adb6e555c756699558f92a0ecf3b25db78d2bf02056126de6a23ac1268fb582c438f455886168b442f9fb0924ca68520325a86807bdbfc5658d4d5bd1c1b600e3a57d65e3bf94479036cd9d7d959af04edbcd807f341bf35c917495529a318d9d395541af92328d096e692af4367468bb158260d28d65896a446b02359d2da6d61823c645d06c5dd0431d5d932a55051dba3377d0e644b239aee1b11cdd713fd4264048ef96fdeb00705c18dc4",
  "6.3": "02b1edf3c136428be8ea188d:c03c6d7894d1adbc0542852e75aab4c5:1ecf2a4f061017ebcd7694841e27787808d2449bcf629ff9ea4f91c8f43386fe270b4c1e60eb05d82be5703d363dd926a965c10bf257a97310824ef6e40186e3891f2bb507568a12e867938a086a2a982b0fbc6904275e6d148c0ce05d2ea857731ed5b622982ce37deefecc332391a8c570431fd300ee26de09472df280c60f0a174d600a6c643233087c43b6e8e8b45aba497758597a703826b17f968b88232edab660959ac8dfacc4c8a3c7d7255f680749b4805d1746e2534bd9d104a86133cd76e63377084f647393c7828ebd10dd9283e456f9e8a7e4fad775028265521dce329bd150e70590026caa49aa4f6be929f0532c7596a9f80bb590abda0eeab9708fb09d6f7ec27df73c7544c7f663b7590e14a95ff589f5bd4f0205166e322bf4d291ddd476018c6dd8c66518eeaa17530a3c322afda8a12ff689e68357190a0dc10c3273625081b1c6106c6e973ec62fc3d518be488da28f4c05727a2088392fb9885879ccb98b306779798b4bf3acfda7bbbc600685e1f2027740734d835585695e67acc846b6904c3f3b73b5d8ccb9b37397449f68389bb13ef5f1c640a7315c2172c585639013c47081ef4fd2ab85e66c80fb82176d93002b4093ccb6d0ca02173d9f5899ae7ac951eea0e999d83043c8640974b67d72aaf6805d064b5c2a2b1ae860d9bb0c8c9ef5240dfd5fbd2e0c35497b6a4a67bf19e87b6fcdb8730479239212dc6356f3fa7dca350165a7e12667b0cc82591e5c9a188772341194a5d1b6c6a9560fef5901ad8de982debe1c7fb8e16c3b08cdf28f7d68",
  "6.4": "9cb1d6bd659b165f53a19371:c40c3582f3794b6893d380afd423e1ef:e40a1d7d43345a0024241675ac7aae213915567c886c33912fc1ab237b9bdac406439415402364bfb14ad8c9e042a1c70e6d137e984672abaab6f816206a79b6b3a7d87efd7663e7973885f2d1fa8b4d47c5b72764851df5723adbc1f7036b17932c350453183ec8c7d08606f1349c17132ea33d41983f5be2f1598ba00acb382dabab6ecb8b776f27eaefa2331f8f063005a669f3bb73158d915d5067fe11fd243c74d19d5c6541a0a09c136b0fbd84cd31265b0eb4ee8c61ef9ef77ed27deb5ad0239d0fb2a48a8b3740efa8e69171e9dcfede8f9ea8c76ff1532fd8859dfcf5a1cf203c47d1a8b303d5fe1915fada64395a7757f2221505385a59b1bc1f3df3f6d92de4976da22746e69366af443824e104ead7e21b1bfc612b50d9b304cb7f83b6e07929a70702fa0e01fc1f768f34a4be2cb1e3119a195d128d020667481e4203ba68ae141abb7cbf725b57e5655187835dd4185df1942923288be7d4efc70536215c7571f847d72baee9cbd255f01b12249fc975e905ba03451e066e340b5c553bf274498c166a14a74b4ff3ba1749837deaf68ac42255519de4c22671610a0e7b95f900a4ca2622522a29e3a564f0d6360258f8a4a57c61d5465005602e39e1e1f3c40493fe53d571941202a67889bcbfcfb86660b68e4495ce18aa4dfa2a246b40ab6561081b0dc234f209400139eec1694507c2b4a9d78e",
  "6.5": "e09b47014ebb139a27b02462:0531da3b0e28633f422053e2b8689ca7:c4ac464e5602fd4d1dfcd46bc211c97f64902ef5b31a41aaaea20a9501b937c95774bb7906f85f9ff935b5903402d9da52fd5793b69923363e8db6fa6b58dbeadf66920419579a145876401897ea4dfb8244083bbafc221a8679d68fc2d01b771dc588110c9fb76b282908888ec560dcb9924a2b9d697c155d921134fdd567cd2948a03a60b91cdd709cb96edbb287ab09b2afa587c00a35eb92723e93a7718e2b12015aaa789f9f51eaf7b84337a2d51b4e851b8d1a6945d309e1edf5dfaa6e9119198181749e5a1c4079d3f0b0f23a60edbb9869918a8faac57acf77a3fcb96b6392bfd6a51af50bfd70095a15b9fe2f6e6787def1db215ee3d6db5e81107b4a18b1bcdcba2bfa853e9aa3af81e78824e9b1870d80beb1eb42fc52205552c3a489ad0597b7779a57b4e444b2b00f1a7663d5530de6617e136cde29f771c24975fa908b01d56eb918ea48f0f24e667127e333d37db8594f3ef11063d8a42468a12133be80fd4a8225c96aedc05ffa5ead1caa737745770efe02bd03b5bf22a003c5f770f2fe8c403ed06b8318bd2af9223cc67c0fb205f0d3377351179f1f4236ea16a3c41dab1c6f583f46c6f3a2c44df4c6b52e5b269c95b4ed1111984862d524e3df6af06f9cb1c81f4144c8007bf90cfee1e2b766cd09723d340d028b2c6ad590a1b3f23f3e309016d8dab3b462dadae0e5bbd0adf0f086c8e6a887e2fa533384edf341777fa30d72af92cac375c842a3be699591d91b5abe6c8ae9e78c9394525276151792aad8345e37d572613aa43c552fddf5d8611aae6a1bc76f239ecd56ab184399037bb73c1f2f5d214127567b4e",
  "6.6": "16c5e1c35fe39ab9a13fb8cf:7dc8412c86702e424342947fed5b5561:18e270d318c5fc078b26f9a243250e6685181f38673eac907b524350c670fe1a0b15e9489e2d0d6c34cf0551e1aad0ccbd0a7ad51a1ad30cc4945512095dc25245e930426e607f867af227124a6022f9e59060628a9cfc81f1b5ff311e75f8f7666de27a87e5f2734a3bdc79646d823a49a4210a64e98f3567ec27454406ff1393408b8b55e0e7887435c65d0f1141f812e2ab305dcbfb6b2571021aa4de1b18fab521b10c857fc265a7afdf943d16e7c385545ea15ec8f5b52d801a7dfe7ab86d03e2d2723899297c88aa356fe7d8e1bd5fdcb6ba47183c2582f59ef9f0c19ecef2ad1cbadc31fda24a2410e470190e4907686282d7eb52e066b23d3fe2bed35360f8971997267091ce5794e6fdf576fecc29b8c92a435967f6428eacdd60c3cacbe9691e9c0c329acab89f4f7908b24eab88e55bcb1069f87f3d0d079885b83aca7185687fea230a496a13ce71362a8a86ca36fe6a3e9cc591447e0706b5735429c80640cc485be88ac991f877b0b733c217b0c482b99c66544cf1b7",
  "6.7": "bbb539dc81ca1d64bfba9c33:f2c0a2c592acc2d2d71d869aaff5eb87:e41f77c124deb43cf08988d248572c23e9ef710f539257c6b2cbeeb04bc630a8f4ca93815d5d46f0c6d6a0bc5a7763f9469b04e838253ba8e1ba1237ac48575a35ef563aaa46c378bc12be62cf0fb616a7aaeeb048d4e3197874126724465565294223f5dd8df8f58a2f5c1e2506e12c4af8242172a9c1250a3421a1f36cd4bbe960a1a4852b0ed71447906e4fa515559c768a495e97b51fa467c2fae7427189c1eb946271aee50d3abb90898a1701eeffcb545a9ad1e27bfdbcce8cd1440acff92e79733123150849757408871f3eea8333f4249f785606a591c58a63d9c4bbbbd270445c4b680b2ba0ca96f487036b1fb100d5dad43ee4b389e2a56901e70ba3bf5bc67dbc7b4b9850018d1fbf8909008e2ef56c8327faa0439406adee4c298b87cb6d5a0b48bd6b623d49483ed53d3c162ed1019c04992b530f5e42a0cbdaa4b6c927dd960b0f26f5c14cc819b02826903c63e85e4fa6b501f8a2a8e7d67fb0e380cac2ff7d983bf46e6e17d6c1a0eea260e6253bd492d5e1e732a25070810d05048ef0de63e02079f5",
  "6.8": "46f3f858f888726ce7dd8ba7:9e463e740ff1db3d1567f8fa59b9669b:edf2e36ddba996578339b41c10d32dbd3aa47dac50f7e1460a1886d6f80c97da7b8d459341276abe7169efe01f8167b937dd93d5a8dee5ee08b6aa060cadaced1421849f30c3549862bc765228dc5630f59bb23110894e22d04d2b7ffef4f48d0bca9b51ff6d87f1a3554ee90be0fc3b5b23e47e4e3201139c2ed699e2a90f5183c006dfefd2ff78612c8a7e4998c2fa8f914c996f68c5f694f052953f28372ad7c91e53bc4902a0864650b55ad8c8e2e193eca40b3a1a98c493fc9f22a836bd1188fcf81616ad77b942bf6304bb9a67f20271b0f1a0a9a567d4d5d579e30f0fa1ef6c7b157689efb5a110925dc4a3b0478c9df6022bab3adf15745ab641684a76b8dd634e5d3ec0544ea271f04a60b8cb4b1cadc6a54f2cc2ebce13c44500b323745a2aa452c0e0d3cb04a19766b8e5631ba1c1192bfbc80520cf55da9e394c3d22e98ba756b33bcc88fcb5ec48c7573757de1f1588cc361a868c4d9c3da535dc011c7da3e6ec2a1770a304e3228c4fd8a9c926fd6ae9b95a5b0cea4b72bbceb85637bbad8e7c74d8cda2dbb7a80b196c158ce70d8bb47064ef5e32f0de5c732027e1882affca6eac25434187b29f3db8d180cda95afc3bf6368ce496c34e16a5cfc7c0073127b52fdf8f2429bcbc064b2f86e073184615a86c2a37c3f64bd9dc54a8ddd925a398718a76a93d40c673df2f15836816863604abe07fa2745c14bbce3e75c0fa",
  "6.9": "227c34bd030d2c0225caeadb:37d9579bc3598b8ce39cbd65933b2506:bf8249ae508c4881f833d39630a7e09c16b908178b3cfeb25f359df024b8819ebf361d18c63c0171595798d4a3fd5b5ccce765abf29649e2829c41a520adacbe408d247cd9552cd967dfd73c2ba423b33634dfab33fb46147ce96f87e1d99da5ff400a9534fa97746e3271a16813bbe8ec5a64a0fb5846ad3d7ac092649342fb671cf3e136ad3b04004530a34a268fe4ea8d3bbea76686df7a7735269ba530578be5bca1559b688c05b82ae12ebbb44e16b41d8d46ead9d6ed8eb3b2db2baa4d598e96db5cb3b9b347936d3abb4f55009dd4934cda89add8982b17e14223879781099cdc70eadd7dc650dae0579a4639e779d8143420bf7e24185efbac4274363ccff4eae1667ca113e6753e01dc79621bcfe05768278a13dfcf74cf740262d0d5710d9f4f7088c7f8207eb6d918521b0d975a2eeb34ffe7ca33a65a9d330442a3b2018e0af7dd9b580ff253f3964454f91b5bf35a",
  "6.10": "905928075263ee81fdf78eae:d8fc8405b99cd73ce205b8e44b7ca946:3ce0fa4da4d0258e4508bc661deadad2ad3ecaefce90c21f018756e22e23d3b71c3380215277657d3094cc1ea75398b6aea0909689e8f3ec033e7f205aa2c3f5a6ced5a4ce75be18461dffa22f0fe0e92ae8003785751ec6c682830d4dad7e6925b1f953a1c0e93f47db7890a0e136a0048b4bdf41947ba765dcf6a397bc1ca09cc1899490c07a685e6bfe31194c230f79108fdb4557d0b84a779a68c69033e41aea47b4768d14c24445ce2480bb32e3896ea87ea8208211590b9f1357b1f722c143d81f6a4f5044fdc37495112ce070d474dbcb0be969ff8add8470f54d0c99272d4fdeb4283879019d1ca9489721c7dfc2c72420d41b684de5fe199246639a062d027a9611ebebc1ad5c361b73b9597c635865cddce19fd5ab0672e87b682719133ba9a526f4cda0384e0c51139d921c92f2b6bc6e84d37230a437e5b2ed9fe730139bdeb4420c121f7c2601722f5bc378e6d0bcdfd4d1e898d59d9c6e1584a4eaa30a9519a5373db4ce502bf3ac70125cbb65fce128106b904e6b0213581c0f99fc034b0700ee56105f50215128c9375b3f13aa030f9af99e65f38b6522270faff5e8b660c7f7c3d6b831191183a6873dd5cb9b2cead5f212cf65384fc5b7286ffc4c9adcc4fdff9a4b2611dbc1b6ab9a5abeb7699a242c7c095820d295ba30c09017b659383e975b292174354ae559826d242f337b0e76ae8ed46a1f90819a26cb220e78a8efa9d14a3b7bab86cce88406f5cd9efb8a1d67949adb75814e4388fa3ffda01e0c284201a8471ef9b74b0bb0352e130514dcbf4cd7b91dc6116218662282e5090480585403c7f2c4a13b8073f6ec9e43c64dc25504e06e55a1c1c45fe4c1756e97696b0372efc6cf7c4d36ea0ae95866f93abfb3cc"
};


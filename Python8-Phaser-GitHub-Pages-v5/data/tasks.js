window.PYTHON8_DATA = {
  "title": "Код експедиції",
  "version": "python8-final-1",
  "tasks": [
    {
      "id": "p01",
      "title": "Кнопка запуску",
      "instruction": "Створи стандартну кнопку з підписом «Старт» і параметром command.",
      "code": "def click():\n    label[\"text\"] = \"Старт\"\nw = {{b0}}(root, text=\"Старт\", command=click)",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "Button",
          "options": [
            "Entry",
            "Button",
            "Label",
            "Button[]"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/buttons/lesson.js"
    },
    {
      "id": "p02",
      "title": "Напис результату",
      "instruction": "Створи напис для показу тексту, без поля введення.",
      "code": "label = {{b0}}(root, text=\"Результат\")",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "Label",
          "options": [
            "Label",
            "Button",
            "label",
            "Entry"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/buttons/lesson.js"
    },
    {
      "id": "p03",
      "title": "Текст кнопки",
      "instruction": "Зміни підпис кнопки на «Готово», не змінюючи колір.",
      "code": "button[{{b0}}] = \"Готово\"",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "\"text\"",
          "options": [
            "\"fg\"",
            "text",
            "\"text\"",
            "\"bg\""
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/buttons/lesson.js"
    },
    {
      "id": "p04",
      "title": "Фон напису",
      "instruction": "Зроби фон напису жовтим; колір символів не змінюй.",
      "code": "label[{{b0}}] = \"yellow\"",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "\"bg\"",
          "options": [
            "bg",
            "\"text\"",
            "\"bg\"",
            "\"fg\""
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/buttons/lesson.js"
    },
    {
      "id": "p05",
      "title": "Колір символів",
      "instruction": "Зроби символи напису синіми, зберігши фон.",
      "code": "label[{{b0}}] = \"blue\"",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "\"fg\"",
          "options": [
            "\"width\"",
            "\"fg\"",
            "\"bg\"",
            "fg"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/buttons/lesson.js"
    },
    {
      "id": "p06",
      "title": "Розміщення за координатами",
      "instruction": "Розмісти кнопку на 50 пікселів праворуч і 40 вниз від лівого верхнього кута вікна.",
      "code": "button.{{b0}}(x=50, y=40)",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "place",
          "options": [
            "pack",
            "place",
            "get",
            "bind"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/buttons/lesson.js"
    },
    {
      "id": "p07",
      "title": "Розміщення",
      "instruction": "Розмісти створену кнопку методом pack, викликавши його.",
      "code": "button.{{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "pack()",
          "options": [
            "get()",
            "pack()",
            "pack",
            "pack[]"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/buttons/lesson.js"
    },
    {
      "id": "p08",
      "title": "Запуск після натискання",
      "instruction": "Передай обробник click кнопці. Під час створення кнопки обробник запускати не потрібно.",
      "code": "def click():\n    label[\"text\"] = \"Так\"\nbutton = Button(root, command={{b0}})",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "click",
          "options": [
            "click[]",
            "click",
            "\"click\"",
            "click()"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/buttons/lesson.js"
    },
    {
      "id": "p09",
      "title": "Поле введення",
      "instruction": "Створи однорядкове поле для тексту користувача.",
      "code": "entry = {{b0}}(root)",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "Entry",
          "options": [
            "Entry",
            "entry",
            "Button",
            "Label"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/fields/lesson.js"
    },
    {
      "id": "p10",
      "title": "Прочитай текст",
      "instruction": "Прочитай увесь текст поля, залишивши його на місці.",
      "code": "text = entry.{{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "get()",
          "options": [
            "get()",
            "get[]",
            "delete(0, END)",
            "insert(0, \"\")"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/fields/lesson.js"
    },
    {
      "id": "p11",
      "title": "Дробове число",
      "instruction": "Поле містить 2.5. Перетвори введення на число, з яким можна виконувати обчислення.",
      "code": "x = {{b0}}(entry.get())",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "float",
          "options": [
            "Float",
            "int",
            "str",
            "float"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/fields/lesson.js"
    },
    {
      "id": "p12",
      "title": "Сума чисел",
      "instruction": "З полів уже прочитано числа 2.5 і 4. Отримай 6.5.",
      "code": "a = 2.5\nb = 4\nresult = {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "a + b",
          "options": [
            "a - b",
            "str(a) + str(b)",
            "a * b",
            "a + b"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/fields/lesson.js"
    },
    {
      "id": "p13",
      "title": "Передай результат",
      "instruction": "Запиши число result у напис як текст.",
      "code": "result = 6.5\nlabel[\"text\"] = {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "str(result)",
          "options": [
            "entry.get()",
            "str(result)",
            "str[result]",
            "\"result\""
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/fields/lesson.js"
    },
    {
      "id": "p14",
      "title": "Очисть усе поле",
      "instruction": "Прибери весь старий текст поля — від першого символу до кінця.",
      "code": "entry.{{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "delete(0, END)",
          "options": [
            "delete(0)",
            "delete(0, END)",
            "get()",
            "delete(END, 0)"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/fields/lesson.js"
    },
    {
      "id": "p15",
      "title": "Початковий текст",
      "instruction": "У порожнє поле встав слово «Привіт» з початку.",
      "code": "entry.{{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "insert(0, \"Привіт\")",
          "options": [
            "insert(\"Привіт\", 0)",
            "delete(0, END)",
            "get(\"Привіт\")",
            "insert(0, \"Привіт\")"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "practice/fields/lesson.js"
    },
    {
      "id": "p16",
      "title": "Рівність",
      "instruction": "Умова має бути істинною саме для x = 0.",
      "code": "x = 0\nready = {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "x == 0",
          "options": [
            "x != 0",
            "x = 0",
            "x > 0",
            "x == 0"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "branching/lesson.js"
    },
    {
      "id": "p17",
      "title": "Нижня межа",
      "instruction": "Допускаються значення 14 і більше.",
      "code": "age = 14\nready = {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "age >= 14",
          "options": [
            "age => 14",
            "age <= 14",
            "age >= 14",
            "age > 14"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "branching/lesson.js"
    },
    {
      "id": "p18",
      "title": "Заперечення",
      "instruction": "ready позначає готовність. blocked має бути істинним, лише коли ready хибне.",
      "code": "ready = False\nblocked = {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "not ready",
          "options": [
            "ready and True",
            "!ready",
            "ready",
            "not ready"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "branching/lesson.js"
    },
    {
      "id": "p19",
      "title": "Обидві умови",
      "instruction": "Дозвіл є лише за наявності квитка та відкритого входу.",
      "code": "ticket = True\nopened = False\nallowed = {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "ticket and opened",
          "options": [
            "ticket or opened",
            "not ticket",
            "ticket && opened",
            "ticket and opened"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "branching/lesson.js"
    },
    {
      "id": "p20",
      "title": "Досить одного",
      "instruction": "Дозвіл є за наявності квитка або запрошення, зокрема коли є обидва.",
      "code": "ticket = False\ninvite = True\nallowed = {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "ticket or invite",
          "options": [
            "ticket || invite",
            "ticket or invite",
            "not invite",
            "ticket and invite"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "branching/lesson.js"
    },
    {
      "id": "p21",
      "title": "Всередині проміжку",
      "instruction": "Приймаються числа від 1 до 5 включно. Для 0 і 6 відповідь має бути хибною.",
      "code": "x = 5\ninside = {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "x >= 1 and x <= 5",
          "options": [
            "x >= 1 and x <= 5",
            "x == 1 and x == 5",
            "x >= 1 or x <= 5",
            "x > 1 and x < 5"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "branching/lesson.js"
    },
    {
      "id": "p22",
      "title": "Три гілки",
      "instruction": "Для додатного x покажи «Плюс», для нуля — «Нуль», для від’ємного — «Мінус».",
      "code": "if x > 0:\n    text = \"Плюс\"\n{{b0}} x == 0:\n    text = \"Нуль\"\nelse:\n    text = \"Мінус\"",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "elif",
          "options": [
            "else",
            "if",
            "elif",
            "elseif"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "branching/lesson.js"
    },
    {
      "id": "p23",
      "title": "Безпечне ділення",
      "instruction": "Покажи повідомлення про нуль, якщо ділити не можна; інакше обчисли частку.",
      "code": "a = 6\nb = 0\nif {{b0}}:\n    result = \"Ділення на нуль\"\nelse:\n    result = a / b",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "b == 0",
          "options": [
            "b != 0",
            "b = 0",
            "a == 0",
            "b == 0"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "branching/lesson.js"
    },
    {
      "id": "p24",
      "title": "Логічний стан прапорця",
      "instruction": "Створи спеціальну змінну, яка зберігає True або False для прапорця.",
      "code": "flag = {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "BooleanVar()",
          "options": [
            "BooleanVar",
            "IntVar()",
            "boolean()",
            "BooleanVar()"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "checkboxes/index.html"
    },
    {
      "id": "p25",
      "title": "Незалежний вибір",
      "instruction": "Створи прапорець, який можна незалежно вмикати та вимикати.",
      "code": "flag = BooleanVar()\nw = {{b0}}(root, text=\"Колір\", variable=flag)",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "Checkbutton",
          "options": [
            "Label",
            "Checkbutton",
            "Check-button",
            "Radiobutton"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "checkboxes/index.html"
    },
    {
      "id": "p26",
      "title": "Прочитай позначку",
      "instruction": "Змінюй фон лише за встановленої позначки.",
      "code": "if {{b0}}:\n    root[\"bg\"] = \"red\"",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "flag.get()",
          "options": [
            "not flag.get()",
            "flag.get()",
            "flag.set(False)",
            "flag.get[]"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "checkboxes/index.html"
    },
    {
      "id": "p27",
      "title": "Дві незалежні дії",
      "instruction": "За двох позначок виконай обидві дії. За однієї — тільки відповідну.",
      "code": "if title.get():\n    root.title(\"Готово\")\n{{b0}} color.get():\n    root[\"bg\"] = \"red\"",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "if",
          "options": [
            "else if",
            "elif",
            "while",
            "if"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "checkboxes/index.html"
    },
    {
      "id": "p28",
      "title": "Спільна група",
      "instruction": "Обидва перемикачі належать до однієї групи: вибір одного знімає інший.",
      "code": "choice = IntVar()\nother = IntVar()\nRadiobutton(root, variable=choice, value=1).pack()\nRadiobutton(root, variable={{b0}}, value=2).pack()",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "choice",
          "options": [
            "choice",
            "2",
            "other",
            "choice.get()"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "checkboxes/index.html"
    },
    {
      "id": "p29",
      "title": "Початковий режим",
      "instruction": "Одразу вибери режим зі значенням 2.",
      "code": "choice = IntVar()\n{{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "choice.set(2)",
          "options": [
            "choice.set(1)",
            "choice.set(2)",
            "choice.get(2)",
            "choice = 2"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "checkboxes/index.html"
    },
    {
      "id": "p30",
      "title": "Дія другого режиму",
      "instruction": "Зміни напис тільки для режиму 2. Для 0 та 1 не змінюй його.",
      "code": "if {{b0}}:\n    label[\"text\"] = \"Другий\"",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "choice.get() == 2",
          "options": [
            "choice.get() != 2",
            "choice.get() = 2",
            "choice.get()",
            "choice.get() == 2"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "checkboxes/index.html"
    },
    {
      "id": "p31",
      "title": "Три повідомлення",
      "instruction": "Покажи слово «Крок» рівно тричі, кожного разу з нового рядка.",
      "code": "for i in {{b0}}:\n    print(\"Крок\")",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "range(3)",
          "options": [
            "range(4)",
            "range(3)",
            "range(2)",
            "range[3]"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loop/loops36.html"
    },
    {
      "id": "p32",
      "title": "Від нуля",
      "instruction": "Виведи числа 0, 1, 2, 3, кожне з нового рядка.",
      "code": "for i in range(4):\n    print({{b0}})",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "i",
          "options": [
            "i",
            "4",
            "i - 1",
            "i + 1"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loop/loops36.html"
    },
    {
      "id": "p33",
      "title": "Від одного",
      "instruction": "Цикл повторюється 4 рази. Виведи номери кроків 1, 2, 3, 4.",
      "code": "for i in range(4):\n    print({{b0}})",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "i + 1",
          "options": [
            "i + 2",
            "4",
            "i + 1",
            "i"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loop/loops36.html"
    },
    {
      "id": "p34",
      "title": "Права межа",
      "instruction": "Виведи всі цілі числа від 2 до 5 включно.",
      "code": "for i in range(2, {{b0}}):\n    print(i)",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "6",
          "options": [
            "7",
            "4",
            "6",
            "5"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loop/loops36.html"
    },
    {
      "id": "p35",
      "title": "Через одне",
      "instruction": "Виведи 2, 4, 6 і 8. Початок та права межа вже задані.",
      "code": "for i in range(2, 9, {{b0}}):\n    print(i)",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "2",
          "options": [
            "3",
            "2",
            "1",
            "0"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loop/loops36.html"
    },
    {
      "id": "p36",
      "title": "Зворотний відлік",
      "instruction": "Виведи 5, 4, 3, 2, 1. Нуль виводити не потрібно.",
      "code": "for i in {{b0}}:\n    print(i)",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "range(5, 0, -1)",
          "options": [
            "range(5, 1, -1)",
            "range(5, 0, 1)",
            "range(5, 0, -1)",
            "range(5, -1, -1)"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loop/loops36.html"
    },
    {
      "id": "p37",
      "title": "Сума у for",
      "instruction": "Додай до початкової суми по 3 чотири рази. Після циклу має вийти 12.",
      "code": "s = {{b0}}\nfor i in range(4):\n    s = {{b1}}\nprint(s)",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "0",
          "options": [
            "0",
            "3",
            "1"
          ],
          "aliases": []
        },
        {
          "key": "b1",
          "label": "Пропуск 2",
          "kind": "select",
          "expected": "s + 3",
          "options": [
            "3",
            "s + 3",
            "s - 3",
            "s * 3"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loop/loops36.html"
    },
    {
      "id": "p38",
      "title": "Один раз після циклу",
      "instruction": "Після трьох додавань числа 2 виведи лише остаточну суму 6. Команда виведення вже стоїть після циклу.",
      "code": "s = 0\nfor i in range(3):\n    {{b0}}\nprint(s)",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "s = s + 2",
          "options": [
            "s = s - 2",
            "s = s + 2",
            "s = 2",
            "print(s)"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loop/loops36.html"
    },
    {
      "id": "p39",
      "title": "Перша умова while",
      "instruction": "У while умова перевіряється перед кожним повторенням. Виведи 1, 2, 3 та зупинись перед 4.",
      "code": "i = 1\nwhile {{b0}}:\n    print(i)\n    i = i + 1",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "i < 4",
          "options": [
            "i < 4",
            "i = 4",
            "i > 4",
            "i <= 4"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loops39.html"
    },
    {
      "id": "p40",
      "title": "Зміна лічильника",
      "instruction": "Виведи 0, 1, 2. На кожному кроці переходь до наступного числа, щоб цикл завершився.",
      "code": "i = 0\nwhile i < 3:\n    print(i)\n    {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "i = i + 1",
          "options": [
            "i = i + 1",
            "i = i",
            "i = i - 1",
            "i = 0",
            "i += 1"
          ],
          "aliases": [
            "i += 1"
          ]
        }
      ],
      "points": 2,
      "source": "loops39.html"
    },
    {
      "id": "p41",
      "title": "Спочатку хибна",
      "instruction": "Умова i < 3 хибна для початкового i = 3. Заповни кількість виконань тіла циклу.",
      "code": "i = 3\nwhile i < 3:\n    print(i)\n    i = i + 1\n\n# Кількість виконань тіла\nrepeats = {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "0",
          "options": [
            "1",
            "0",
            "3"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loops39.html"
    },
    {
      "id": "p42",
      "title": "Рівно один крок",
      "instruction": "Зміни тільки початкове i так, щоб цикл вивів лише число 2 й завершився.",
      "code": "i = {{b0}}\nwhile i < 3:\n    print(i)\n    i = i + 1",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "2",
          "options": [
            "1",
            "0",
            "3",
            "2"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loops39.html"
    },
    {
      "id": "p43",
      "title": "Не втрать межу",
      "instruction": "Виведи 1, 2, 3 і 4. Четвірку теж потрібно вивести.",
      "code": "i = 1\nwhile {{b0}}:\n    print(i)\n    i += 1",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "i <= 4",
          "options": [
            "i >= 4",
            "i <= 4",
            "i == 4",
            "i < 4"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loops39.html"
    },
    {
      "id": "p44",
      "title": "Зменшуй до нуля",
      "instruction": "Виведи 3, 2, 1. Зупинись, коли i стане нулем.",
      "code": "i = 3\nwhile i > 0:\n    print(i)\n    {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "i = i - 1",
          "options": [
            "i = 3",
            "i = i - 1",
            "i -= 1",
            "i = i + 1",
            "i = i"
          ],
          "aliases": [
            "i -= 1"
          ]
        }
      ],
      "points": 2,
      "source": "loops39.html"
    },
    {
      "id": "p45",
      "title": "Крок у два",
      "instruction": "Виведи 2, 4, 6 і 8. У кожному повторенні збільшуй число на 2.",
      "code": "i = 2\nwhile i <= 8:\n    print(i)\n    {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "i += 2",
          "options": [
            "i = i + 2",
            "i = 2",
            "i += 1",
            "i *= 2",
            "i += 2"
          ],
          "aliases": [
            "i = i + 2"
          ]
        }
      ],
      "points": 2,
      "source": "loops39.html"
    },
    {
      "id": "p46",
      "title": "Передбач виведення",
      "instruction": "Запиши число, яке покаже print після завершення циклу.",
      "code": "s = 0\nfor i in range(3):\n    s += 4\nprint(s)",
      "fields": [
        {
          "key": "answer",
          "label": "Результат print(s)",
          "kind": "number",
          "expected": 12,
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loops39.html"
    },
    {
      "id": "p47",
      "title": "Що буде після циклу",
      "instruction": "Змінна i починається з 1 і збільшується, поки менша за 4. Заповни її значення після завершення.",
      "code": "i = 1\nwhile i < 4:\n    i += 1\n\nexpected_i = {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "4",
          "options": [
            "1",
            "5",
            "4",
            "3"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loops39.html"
    },
    {
      "id": "p48",
      "title": "Виправ нескінченне повторення",
      "instruction": "У циклі бракує однієї команди. Він має вивести 0 і 1 та завершитися.",
      "code": "i = 0\nwhile i < 2:\n    print(i)\n    {{b0}}",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "i += 1",
          "options": [
            "print(i)",
            "i = 0",
            "i -= 1",
            "i += 1"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loops39.html"
    },
    {
      "id": "p49",
      "title": "Досягни цілі",
      "instruction": "Додавай по 3, поки сума не стане не меншою за 10. Зупинись на 12.",
      "code": "s = 0\nwhile {{b0}}:\n    s += 3\nprint(s)",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "s < 10",
          "options": [
            "s < 10",
            "s <= 12",
            "s == 10",
            "s > 10"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loops39.html"
    },
    {
      "id": "p50",
      "title": "Підсумок · Внески до цілі",
      "instruction": "Заповни три пропуски. Початкова сума — 0 грн, кожен внесок — 5 грн. Зупинись, коли сума стане не меншою за ціль. Порахуй внески.\nДля goal = 20 очікується 20 і 4. Для goal = 12 — 15 і 3. Для goal = 0 — 0 і 0.",
      "code": "goal = 20\ns = 0\ncount = 0\nwhile {{b0}}:\n    {{b1}}\n    {{b2}}\nprint(s, count)",
      "fields": [
        {
          "key": "b0",
          "label": "Пропуск 1",
          "kind": "select",
          "expected": "s < goal",
          "options": [
            "s > goal",
            "s < goal",
            "s <= goal",
            "s == goal"
          ],
          "aliases": []
        },
        {
          "key": "b1",
          "label": "Пропуск 2",
          "kind": "select",
          "expected": "s += 5",
          "options": [
            "s += 5",
            "s += 1",
            "s = 5"
          ],
          "aliases": []
        },
        {
          "key": "b2",
          "label": "Пропуск 3",
          "kind": "select",
          "expected": "count += 1",
          "options": [
            "count += 1",
            "count = 1",
            "count += 5"
          ],
          "aliases": []
        }
      ],
      "points": 2,
      "source": "loops39.html"
    }
  ],
  "repository": "https://github.com/msikaliuk-vzosh/FinalTest_1module_8_class",
  "commit": "3da7f1d77e9ee8dee9d934f30244b4cfef994799"
};

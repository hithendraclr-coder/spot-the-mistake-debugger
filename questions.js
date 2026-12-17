// Curated challenges + endless procedural generators across C, Java, Python, JS, SQL, Math & English
window.CURATED_CHALLENGES = [
  // ---- C ----
  {
    topic: "C",
    difficulty: "easy",
    title: "scanf Missing Address-Of (&) in C",
    desc: "Reads an integer from standard input and prints it.",
    isCode: true,
    lines: [
      'int n = 0;',
      'printf("Enter number: ");',
      'scanf("%d", n);',
      'printf("Value = %d\\n", n);'
    ],
    mistakeIndex: 2,
    hint: "How does `scanf` write into a primitive variable?",
    explanation: "`scanf(\"%d\", ...)` expects a memory address (`&n`), not the value of `n`. Passing `n` causes undefined behavior.",
    fix: 'scanf("%d", &n);'
  },
  {
    topic: "C",
    difficulty: "medium",
    title: "Null Terminator Missing in C String",
    desc: "Creates a character array to print \"Hi\".",
    isCode: true,
    lines: [
      'char word[2];',
      'word[0] = \'H\';',
      'word[1] = \'i\';',
      'printf("%s\\n", word);'
    ],
    mistakeIndex: 0,
    hint: "C strings (`%s`) need a trailing '\\0' character.",
    explanation: "`char word[2]` has no room for the null terminator `'\\0'`, so `printf(\"%s\")` reads past the buffer.",
    fix: 'char word[3]; // and set word[2] = \'\\0\';'
  },
  {
    topic: "C",
    difficulty: "hard",
    title: "Dangling Pointer After free()",
    desc: "Allocates an integer on the heap, frees it, and prints.",
    isCode: true,
    lines: [
      'int *ptr = (int *)malloc(sizeof(int));',
      '*ptr = 42;',
      'free(ptr);',
      'printf("%d\\n", *ptr);'
    ],
    mistakeIndex: 3,
    hint: "What happens when you dereference a pointer after `free()`?",
    explanation: "Dereferencing `*ptr` after `free(ptr)` is a use-after-free / dangling pointer bug (undefined behavior).",
    fix: 'ptr = NULL; // avoid reading freed memory'
  },

  // ---- JAVA ----
  {
    topic: "Java",
    difficulty: "easy",
    title: "String Comparison Bug in Java",
    desc: "Why doesn't this greet the user even when name is \"Hithendra\"?",
    isCode: true,
    lines: [
      'String name = new String("Hithendra");',
      'if (name == "Hithendra") {',
      '    System.out.println("Welcome back!");',
      '}'
    ],
    mistakeIndex: 1,
    hint: "In Java, how should you compare the contents of two Strings?",
    explanation: "`==` compares object memory references, not text content. Always use `.equals()` for Strings.",
    fix: 'if (name.equals("Hithendra")) {'
  },
  {
    topic: "Java",
    difficulty: "easy",
    title: "Off-by-One Loop Error",
    desc: "This loop tries to print every element in the array.",
    isCode: true,
    lines: [
      'int[] nums = {10, 20, 30, 40};',
      'for (int i = 0; i <= nums.length; i++) {',
      '    System.out.println(nums[i]);',
      '}'
    ],
    mistakeIndex: 1,
    hint: "What is the last valid index of an array of length 4?",
    explanation: "Valid indices are 0 to `nums.length - 1`. Using `<=` triggers an `ArrayIndexOutOfBoundsException`.",
    fix: 'for (int i = 0; i < nums.length; i++) {'
  },
  {
    topic: "Java",
    difficulty: "medium",
    title: "Integer Division Precision Loss",
    desc: "Calculates the average of two integers.",
    isCode: true,
    lines: [
      'int a = 5, b = 2;',
      'double avg = (a + b) / 2;',
      'System.out.println("Average: " + avg);',
      '// Expected: 3.5'
    ],
    mistakeIndex: 1,
    hint: "Both `(a + b)` and `2` are `int` values.",
    explanation: "`(5 + 2) / 2` performs integer division first (`7 / 2 = 3`) before widening to `double` (`3.0`).",
    fix: 'double avg = (a + b) / 2.0;'
  },
  {
    topic: "Java",
    difficulty: "hard",
    title: "Switch Statement Fall-Through",
    desc: "Prints the role name for role code 1.",
    isCode: true,
    lines: [
      'int role = 1;',
      'switch (role) {',
      '    case 1: System.out.println("Admin");',
      '    case 2: System.out.println("Editor"); break;',
      '    default: System.out.println("Viewer");',
      '}'
    ],
    mistakeIndex: 2,
    hint: "What happens after `case 1` prints \"Admin\"?",
    explanation: "Without a `break;` statement at the end of `case 1`, execution falls through and also prints \"Editor\".",
    fix: '    case 1: System.out.println("Admin"); break;'
  },

  // ---- PYTHON ----
  {
    topic: "Python",
    difficulty: "easy",
    title: "Assignment vs Comparison",
    desc: "Checks whether the score equals 100.",
    isCode: true,
    lines: [
      'score = 100',
      'if score = 100:',
      '    print("Perfect score!")',
      'else: print("Keep trying")'
    ],
    mistakeIndex: 1,
    hint: "Look closely at the operator inside the `if` condition.",
    explanation: "A single `=` assigns a value. Use `==` to compare equality in an `if` statement.",
    fix: 'if score == 100:'
  },
  {
    topic: "Python",
    difficulty: "medium",
    title: "Mutable Default Argument Trap",
    desc: "Adds an item to a fresh list when none is passed.",
    isCode: true,
    lines: [
      'def add_item(item, bucket=[]):',
      '    bucket.append(item)',
      '    return bucket',
      'print(add_item("a")); print(add_item("b"))'
    ],
    mistakeIndex: 0,
    hint: "Python evaluates default function arguments only once.",
    explanation: "Using `bucket=[]` shares the same list across calls, so the second call returns `['a', 'b']`. Use `None` instead.",
    fix: 'def add_item(item, bucket=None):'
  },
  {
    topic: "Python",
    difficulty: "hard",
    title: "Modifying List While Iterating",
    desc: "Tries to remove all even numbers from the list.",
    isCode: true,
    lines: [
      'nums = [2, 4, 5, 6]',
      'for n in nums:',
      '    if n % 2 == 0:',
      '        nums.remove(n)',
      'print(nums)'
    ],
    mistakeIndex: 3,
    hint: "Removing elements shifts the indices during iteration.",
    explanation: "Mutating `nums` while iterating over it skips elements (so `4` gets skipped!). Iterate over a copy `nums[:]` or use a list comprehension.",
    fix: 'nums = [n for n in nums if n % 2 != 0]'
  },

  // ---- JAVASCRIPT ----
  {
    topic: "JavaScript",
    difficulty: "easy",
    title: "const Reassignment Error",
    desc: "Updates a counter inside a loop.",
    isCode: true,
    lines: [
      'const count = 0;',
      'for (let i = 0; i < 3; i++) {',
      '    count += i;',
      '}'
    ],
    mistakeIndex: 0,
    hint: "Can a variable declared with `const` be reassigned?",
    explanation: "Reassigning a `const` variable throws a `TypeError`. Use `let` when the variable's value changes.",
    fix: 'let count = 0;'
  },
  {
    topic: "JavaScript",
    difficulty: "medium",
    title: "Array.sort() Lexicographical Trap",
    desc: "Sorts numbers in ascending order.",
    isCode: true,
    lines: [
      'const scores = [100, 20, 3, 45];',
      'scores.sort();',
      'console.log(scores);',
      '// Expected: [3, 20, 45, 100]'
    ],
    mistakeIndex: 1,
    hint: "By default, `Array.prototype.sort()` sorts strings alphabetically.",
    explanation: "Without a compare function `(a, b) => a - b`, `'100'` comes before `'20'` because `'1' < '2'`.",
    fix: 'scores.sort((a, b) => a - b);'
  },

  // ---- SQL ----
  {
    topic: "SQL",
    difficulty: "medium",
    title: "Filtering Aggregated Groups with WHERE",
    desc: "Finds departments with more than 5 employees.",
    isCode: true,
    lines: [
      'SELECT dept, COUNT(*) AS total',
      'FROM employees',
      'WHERE COUNT(*) > 5',
      'GROUP BY dept;'
    ],
    mistakeIndex: 2,
    hint: "Which SQL clause filters results *after* `GROUP BY`?",
    explanation: "`WHERE` filters individual rows before grouping. Use `HAVING COUNT(*) > 5` to filter aggregated groups.",
    fix: 'HAVING COUNT(*) > 5'
  },

  // ---- MATH ----
  {
    topic: "Math",
    difficulty: "easy",
    title: "Order of Operations (BODMAS)",
    desc: "Spot the flawed step in simplifying this expression.",
    isCode: false,
    lines: [
      'Evaluate: 8 + 4 × 3 - 2',
      'Step 1: 12 × 3 - 2',
      'Step 2: 36 - 2',
      'Step 3: 34'
    ],
    mistakeIndex: 1,
    hint: "Should addition happen before multiplication?",
    explanation: "By BODMAS/PEMDAS, multiply before adding: `4 × 3 = 12`, then `8 + 12 - 2 = 18`.",
    fix: 'Step 1: 8 + 12 - 2 = 18'
  },
  {
    topic: "Math",
    difficulty: "medium",
    title: "Flawed Quadratic Expansion",
    desc: "Find the line where the algebra breaks.",
    isCode: false,
    lines: [
      'Expand: (x + 5)²',
      'Step 1: (x + 5)(x + 5)',
      'Step 2: x² + 25',
      'Answer: x² + 25'
    ],
    mistakeIndex: 2,
    hint: "Don't forget the middle term `2ab`!",
    explanation: "`(a + b)² = a² + 2ab + b²`. The middle term `2(x)(5) = 10x` was dropped.",
    fix: 'Step 2: x² + 10x + 25'
  },
  {
    topic: "Math",
    difficulty: "hard",
    title: "Illegal Division by Zero",
    desc: "This 'proof' claims 2 = 1. Click the exact illegal step.",
    isCode: false,
    lines: [
      'Let a = b',
      'Multiply by a: a² = ab',
      'Subtract b²: a² - b² = ab - b²',
      'Factor: (a + b)(a - b) = b(a - b)',
      'Cancel (a - b): a + b = b'
    ],
    mistakeIndex: 4,
    hint: "Since `a = b`, what is the value of `(a - b)`?",
    explanation: "Because `a = b`, `a - b = 0`. Dividing both sides by `(a - b)` is division by zero, which is undefined.",
    fix: 'You cannot cancel (a - b) because (a - b) = 0.'
  },

  // ---- ENGLISH ----
  {
    topic: "English",
    difficulty: "easy",
    title: "Subject-Verb Agreement",
    desc: "Click the sentence containing a grammar mistake.",
    isCode: false,
    lines: [
      'The students are preparing for the seminar.',
      'Each of the books were placed on the shelf.',
      'She writes clean and readable code.',
      'They have already completed the assignment.'
    ],
    mistakeIndex: 1,
    hint: "What is the subject in 'Each of the books'?",
    explanation: "`Each` is singular, so it requires the singular verb `was` instead of `were`.",
    fix: 'Each of the books was placed on the shelf.'
  },
  {
    topic: "English",
    difficulty: "medium",
    title: "Its vs It's Confusion",
    desc: "Spot the line with the incorrect word usage.",
    isCode: false,
    lines: [
      'The laptop lost it\'s battery during the demo.',
      'It\'s important to double-check your edge cases.',
      'The team celebrated its first open-source release.',
      'We know it\'s going to be a long week.'
    ],
    mistakeIndex: 0,
    hint: "`it's` always means 'it is' or 'it has'.",
    explanation: "Possessive pronouns do not take an apostrophe. Use `its` to show ownership.",
    fix: 'The laptop lost its battery during the demo.'
  },
  {
    topic: "English",
    difficulty: "hard",
    title: "Subject-Verb Agreement After Neither/Nor",
    desc: "Find the grammatically flawed sentence.",
    isCode: false,
    lines: [
      'Between you and me, this algorithm is faster.',
      'Neither the manager nor the developers was available.',
      'If I were you, I would write unit tests first.',
      'She asked whom we had invited to the workshop.'
    ],
    mistakeIndex: 1,
    hint: "With 'neither... nor', the verb agrees with the nearest subject.",
    explanation: "The nearer subject `developers` is plural, so the verb should be `were`, not `was`.",
    fix: 'Neither the manager nor the developers were available.'
  }
];

// Procedural endless generator so levels never run out across all topics!
window.generateChallenge = function (level, topicFilter, diffFilter, customChallenges = []) {
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[rand(0, arr.length - 1)];

  let diff = diffFilter;
  if (diff === "all") {
    if (level <= 3) diff = "easy";
    else if (level <= 7) diff = "medium";
    else diff = "hard";
  }

  const allPool = [...window.CURATED_CHALLENGES, ...customChallenges];
  const matchingPool = allPool.filter(
    (c) => (topicFilter === "all" || c.topic === topicFilter) && (diffFilter === "all" || c.difficulty === diffFilter)
  );
  if (matchingPool.length && Math.random() < 0.45) {
    return { ...pick(matchingPool), level };
  }

  const topics = topicFilter === "all"
    ? ["C", "Java", "Python", "JavaScript", "SQL", "Math", "English"]
    : [topicFilter];
  const topic = pick(topics);

  // Endless C Generator
  if (topic === "C") {
    const n = rand(3, 7);
    const arr = Array.from({ length: n }, () => rand(10, 99));
    return {
      topic: "C",
      difficulty: diff,
      level,
      title: `C Array Bound Bug — Level ${level}`,
      desc: "Spot the line that reads past the end of the C array.",
      isCode: true,
      lines: [
        `int arr[${n}] = {${arr.join(", ")}};`,
        `int total = 0;`,
        `for (int i = 0; i <= ${n}; i++) {`,
        `    total += arr[i];`,
        `}`
      ],
      mistakeIndex: 2,
      hint: `An array of size ${n} has indices 0 through ${n - 1}.`,
      explanation: `When i reaches ${n}, arr[${n}] accesses out-of-bounds memory.`,
      fix: `for (int i = 0; i < ${n}; i++) {`
    };
  }

  // Endless Math Generator
  if (topic === "Math") {
    const a = rand(3, 12 + level);
    const b = rand(2, 9 + Math.min(level, 10));
    const c = rand(2, 6);
    const wrongAddFirst = (a + b) * c;
    const rightAns = a + b * c;
    return {
      topic: "Math",
      difficulty: diff,
      level,
      title: `BODMAS Check — Level ${level}`,
      desc: "Click the exact step where the calculation went wrong.",
      isCode: false,
      lines: [
        `Expression: ${a} + ${b} × ${c}`,
        `Step 1: ${a + b} × ${c}`,
        `Step 2: = ${wrongAddFirst}`,
        `Check: Expected positive integer`
      ],
      mistakeIndex: 1,
      hint: "Multiplication has higher precedence than addition.",
      explanation: `You must multiply ${b} × ${c} = ${b * c} first, then add ${a} to get ${rightAns}.`,
      fix: `Step 1: ${a} + ${b * c} = ${rightAns}`
    };
  }

  // Endless Java Generator
  if (topic === "Java") {
    const n = rand(3, 8 + Math.min(level, 6));
    const arr = Array.from({ length: n }, () => rand(1, 9));
    return {
      topic: "Java",
      difficulty: diff,
      level,
      title: `Java Array / Loop Audit — Level ${level}`,
      desc: "Find the line that causes a runtime or logic bug.",
      isCode: true,
      lines: [
        `int[] data = {${arr.join(", ")}};`,
        `int sum = 0;`,
        `for (int i = 0; i <= data.length; i++) {`,
        `    sum += data[i];`,
        `}`
      ],
      mistakeIndex: 2,
      hint: "Check the loop termination condition carefully.",
      explanation: `When i == data.length (${n}), data[i] throws ArrayIndexOutOfBoundsException.`,
      fix: "for (int i = 0; i < data.length; i++) {"
    };
  }

  // Endless Python Generator
  if (topic === "Python") {
    const target = rand(5, 50 + level * 2);
    const names = ["marks", "count", "score", "total"];
    const v = pick(names);
    return {
      topic: "Python",
      difficulty: diff,
      level,
      title: `Python Condition Check — Level ${level}`,
      desc: "Spot the syntax or logic error in this snippet.",
      isCode: true,
      lines: [
        `${v} = ${target}`,
        `if ${v} = ${target}:`,
        `    print("Matched!")`,
        `print("Done")`
      ],
      mistakeIndex: 1,
      hint: "Single '=' is assignment, not comparison.",
      explanation: `In Python, \`if ${v} = ${target}:\` raises a SyntaxError. Use \`==\` for comparison.`,
      fix: `if ${v} == ${target}:`
    };
  }

  // Endless JavaScript Generator
  if (topic === "JavaScript") {
    const startVal = rand(1, 20);
    return {
      topic: "JavaScript",
      difficulty: diff,
      level,
      title: `JS Strict Equality Check — Level ${level}`,
      desc: "Find the line with a risky loose comparison.",
      isCode: true,
      lines: [
        `const input = "${startVal}";`,
        `const expected = ${startVal};`,
        `if (input == expected) {`,
        `    console.log("Exact match");`,
        `}`
      ],
      mistakeIndex: 2,
      hint: "Loose `==` coerces string and number types.",
      explanation: `"${startVal}" == ${startVal} is true due to type coercion; use strict \`===\` to avoid type bugs.`,
      fix: "if (input === expected) {"
    };
  }

  // Endless SQL Generator
  if (topic === "SQL") {
    const minVal = rand(2, 10);
    return {
      topic: "SQL",
      difficulty: diff,
      level,
      title: `SQL GROUP BY Filter — Level ${level}`,
      desc: "Click the clause that causes an SQL query error.",
      isCode: true,
      lines: [
        `SELECT course, COUNT(*) AS students`,
        `FROM enrollments`,
        `WHERE COUNT(*) >= ${minVal}`,
        `GROUP BY course;`
      ],
      mistakeIndex: 2,
      hint: "Aggregate functions like COUNT(*) cannot be filtered in WHERE.",
      explanation: `Use \`HAVING COUNT(*) >= ${minVal}\` after \`GROUP BY\` instead of \`WHERE\`.`,
      fix: `HAVING COUNT(*) >= ${minVal}`
    };
  }

  // Fallback English dynamic variant
  const englishPool = [
    {
      lines: [
        "She don't like waking up early on Sundays.",
        "They have visited Anantapur twice this year.",
        "We should submit the project before Friday.",
        "He enjoys reading books in the evening."
      ],
      mistakeIndex: 0,
      hint: "Third-person singular subject ('She') needs 'doesn't'.",
      explanation: "With singular third-person subjects (`he/she/it`), use `doesn't` instead of `don't`.",
      fix: "She doesn't like waking up early on Sundays."
    },
    {
      lines: [
        "The code runs faster after the optimization.",
        "One of my friend is moving to Bengaluru.",
        "Please double-check every test case.",
        "Their presentation was clear and well-paced."
      ],
      mistakeIndex: 1,
      hint: "After 'One of my...', the noun should be plural.",
      explanation: "`One of` refers to one item out of a plural group, so use `friends`.",
      fix: "One of my friends is moving to Bengaluru."
    }
  ];
  const e = pick(englishPool);
  return {
    topic: "English",
    difficulty: diff,
    level,
    title: `Grammar Proofread — Level ${level}`,
    desc: "Click the sentence containing the grammatical mistake.",
    isCode: false,
    ...e
  };
};

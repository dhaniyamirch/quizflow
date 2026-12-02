import { ChapterData } from '../../types/handbook';

export const chapter1: ChapterData = {
  id: 'ch1',
  number: 1,
  title: 'Programming Fundamentals',
  subtitle:
    'The ideas every language shares: how code runs, how data is stored, how loops, functions, recursion and memory behave, and how to measure an algorithm’s cost.',
  pageRange: 'Pages 9–24',
  thirtySecondRevision: [
    'A program is an algorithm in a language. C++ compiles to native code; Java compiles to bytecode for the JVM.',
    'C++ build: preprocess, compile, link. Linker errors mean a missing definition.',
    'Java sizes are fixed (int 32 bits, long 64). C++ sizes depend on the platform; signed overflow is undefined behavior.',
    'Integer division truncates; -7 % 3 is -1; n & (n-1) == 0 tests a power of two; never compare floats with ==.',
    'switch falls through without break. Loops: watch off-by-one and unsigned underflow.',
    'Java is always pass-by-value; C++ gives you & and *. Java strings are immutable.',
    'Pointer: address, nullable, reassignable. Reference: alias, bound for life. Beware dangling pointers.',
    'Recursion needs a base case; memoise overlapping subproblems; stack depth costs memory.',
    'Stack is automatic and fast; heap needs delete in C++ and a garbage collector in Java.',
    'Big-O ignores constants; nested multiplies, sequential adds; state the space trade-off.'
  ],
  goDeeper: [
    {
      title: 'Big O Notation, Full Course (about 2 hours)',
      source: 'freeCodeCamp video',
      type: 'video',
      url: 'https://www.youtube.com/results?search_query=freeCodeCamp+Big+O+Notation+Full+Course'
    },
    {
      title: 'Big O notation explained with examples',
      source: 'freeCodeCamp article',
      type: 'article',
      url: 'https://www.freecodecamp.org/news/big-o-notation-why-it-matters-and-why-it-doesnt-1674cfa8a23c/'
    }
  ],
  topics: [
    {
      id: '1.1',
      number: '1.1',
      title: 'What Is Programming?',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 9,
      quickAnswer:
        'Programming means writing precise, step-by-step instructions (an algorithm) in a language a computer can execute. The same algorithm can be written in C++, Java or Python; the languages differ in how the code is checked, run and managed in memory.',
      tables: [
        {
          title: 'Language Comparison: C++ vs Java vs Python',
          headers: ['Feature', 'C++', 'Java', 'Python'],
          rows: [
            ['Typing', 'Static', 'Static', 'Dynamic'],
            ['How it runs', 'Compiled ahead of time to machine code', 'Compiled to bytecode, run by the JVM (hot code is JIT-compiled)', 'Compiled to bytecode, run by the interpreter'],
            ['Memory', 'Manual, usually via RAII and smart pointers', 'Garbage collected', 'Reference counting plus a cycle collector'],
            ['Typical use', 'Systems, games, performance-critical code', 'Enterprise backends, Android, large services', 'Scripting, data, AI/ML, automation']
          ]
        }
      ],
      mustRemember: [
        'Algorithm: a finite, unambiguous sequence of steps that solves a problem. Program: an algorithm written in a language.',
        'Static typing: types are checked before the program runs. Dynamic typing: types are checked while it runs.',
        '“Compiled or interpreted” describes how a language is usually implemented, not a fixed property of the language.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'Is Java compiled or interpreted?',
          answer:
            'Both. javac compiles source to platform-independent bytecode; the JVM then interprets that bytecode and JIT-compiles frequently used code to machine code at run time.'
        },
        {
          level: 'Beginner',
          question: 'What is the difference between a compiler and an interpreter?',
          answer:
            'A compiler translates the whole program before it runs and reports many errors up front. An interpreter executes the program step by step, so some errors appear only when that line runs. Modern runtimes (JVM, CPython) mix both ideas.'
        }
      ],
      questions: [
        {
          id: 'q-1.1-1',
          topicId: '1.1',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'How does Python primarily manage memory compared to Java and C++?',
          options: [
            'Manual delete[] and unique_ptr',
            'Reference counting plus a cycle collector',
            'Ahead-of-time stack-only allocation',
            'No garbage collection of any kind'
          ],
          correctOptionIndexes: [1],
          explanation:
            'Python uses reference counting plus a cycle-detecting garbage collector, whereas Java uses generational JVM garbage collection and C++ relies on manual/RAII management.'
        },
        {
          id: 'q-1.1-2',
          topicId: '1.1',
          type: 'fill-blank',
          level: 'Beginner',
          prompt: 'In _____ typing, types are checked before the program runs, whereas in _____ typing, types are checked while the program runs.',
          acceptedAnswers: ['static, dynamic', 'static'],
          wordBank: ['static, dynamic', 'dynamic, static', 'weak, strong', 'compiled, interpreted'],
          explanation: 'Static typing (C++, Java) checks types at compile time; dynamic typing (Python) checks types at run time.'
        }
      ]
    },
    {
      id: '1.2',
      number: '1.2',
      title: 'Compilation and Execution',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 10,
      quickAnswer:
        'Source code is not run directly. A toolchain turns it into something the machine can execute. In C++ the result is a native executable. In Java it is bytecode that the JVM runs.',
      formulas: [
        {
          id: 'f-1.2-toolchains',
          label: 'C++ Ahead-of-Time vs Java Bytecode Execution Pipelines',
          expression: 'C++: main.cpp → Preprocessor → Compiler → Linker → a.out | Java: Main.java → javac → Main.class (Bytecode) → JVM + JIT',
          explanation:
            'C++ links object files directly into an OS-specific binary, whereas Java compiles to platform-independent bytecode executed and JIT-optimized by each OS’s JVM.'
        }
      ],
      codeSnapshots: [
        {
          language: 'shell',
          label: 'Build & Run Commands',
          code: `g++ -std=c++17 main.cpp -o main && ./main   # C++
javac Main.java && java Main                 # Java
python3 main.py                              # Python`
        }
      ],
      tables: [
        {
          title: 'Four Categories of Program Errors',
          headers: ['Error type', 'When it appears', 'Example'],
          rows: [
            ['Compile-time', 'Before the program runs', 'Missing semicolon, wrong type, undeclared variable'],
            ['Link-time', 'After compiling, while joining (C++)', 'undefined reference: a function is declared but never defined'],
            ['Runtime', 'While the program runs', 'Division by zero, null dereference, index out of range'],
            ['Logical', 'The program runs but gives wrong output', 'Using < where <= was needed']
          ]
        }
      ],
      mustRemember: [
        'C++: preprocess, compile, link. Java: javac to bytecode, then JVM.',
        'Bytecode is why Java is “write once, run anywhere”: each OS has its own JVM.',
        'A linker error is not a syntax error; it means a definition is missing.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is bytecode and why does Java use it?',
          answer:
            'Bytecode is an intermediate, platform-independent instruction set. The same .class file runs on any operating system that has a compatible JVM, which handles the platform differences.'
        },
        {
          level: 'Intermediate',
          question: 'What does the linker do?',
          answer:
            'It combines the compiled object files and libraries into one executable and resolves references between them. If a function is declared but no object file defines it, the linker reports undefined reference.'
        },
        {
          level: 'Intermediate',
          question: 'What does the JIT compiler do?',
          answer:
            'While the program runs, the JVM detects frequently executed (“hot”) methods and compiles them to optimized machine code, so long-running Java programs approach native speed.'
        }
      ],
      questions: [
        {
          id: 'q-1.2-1',
          topicId: '1.2',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'In C++, you declare a function prototype `void solve();` and call it in `main()`, but forget to write its body. Which stage fails?',
          options: [
            'Preprocessor',
            'Compiler syntax check',
            'Linker (undefined reference)',
            'Runtime segmentation fault'
          ],
          correctOptionIndexes: [2],
          explanation:
            'The compiler knows the declaration and succeeds, but the linker fails with "undefined reference" when trying to resolve the symbol definition.'
        },
        {
          id: 'q-1.2-2',
          topicId: '1.2',
          type: 'fill-blank',
          level: 'Intermediate',
          prompt: 'While a Java program runs, the _____ compiler detects frequently executed ("hot") methods and compiles them into native machine code.',
          acceptedAnswers: ['JIT', 'Just-In-Time', 'just in time'],
          wordBank: ['JIT', 'javac', 'Linker', 'Preprocessor'],
          explanation: 'The Just-In-Time (JIT) compiler inside the JVM compiles hot bytecode paths into native machine code at run time.'
        }
      ]
    },
    {
      id: '1.3',
      number: '1.3',
      title: 'Variables and Data Types',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 11,
      quickAnswer:
        'A variable is a named location in memory that holds a value of a particular type. The type decides how many bytes it uses, which values it can hold and which operations are allowed.',
      formulas: [
        {
          id: 'f-1.3-ranges',
          label: '32-Bit vs 64-Bit Signed Integer Bounds & Safe Midpoint Formula',
          expression: 'int32 ∈ [-2³¹, 2³¹ - 1] ≈ ±2.14 × 10⁹  |  int64 ∈ [-2⁶³, 2⁶³ - 1] ≈ ±9.22 × 10¹⁸  |  mid = lo + (hi - lo) / 2',
          interactiveType: 'midpoint-overflow',
          variables: [
            { symbol: 'lo + hi', meaning: 'Can overflow 32-bit signed int when lo + hi > 2,147,483,647' },
            { symbol: 'lo + (hi - lo) / 2', meaning: 'Mathematically equivalent midpoint that never overflows when 0 ≤ lo ≤ hi' },
            { symbol: '|a - b| < 10⁻⁹', meaning: 'Floating-point epsilon tolerance comparison since 0.1 + 0.2 ≠ 0.3 in IEEE-754 binary' }
          ],
          explanation:
            'Signed 32-bit integers hold up to 2,147,483,647. Adding two large indices (lo + hi) overflows before division; subtracting first prevents overflow.'
        }
      ],
      tables: [
        {
          title: 'Core Data Types in C++ and Java',
          headers: ['Type', 'C++', 'Java'],
          rows: [
            ['Whole numbers', 'int (usually 32-bit), long (32 or 64-bit), long long (at least 64-bit)', 'byte 8, short 16, int 32, long 64 bits (always fixed)'],
            ['Decimals', 'float, double (IEEE 754 32 and 64 bit)', 'float 32 bit, double 64 bit'],
            ['Single character', 'char (1 byte)', 'char (16-bit UTF-16 unit)'],
            ['True / false', 'bool', 'boolean'],
            ['Text', 'std::string (mutable)', 'String (immutable object)']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'C++',
          code: `int big = INT_MAX;
long long safe = big + 1LL;
cout << safe << "\\n";
cout << 7 / 2 << " " << 7 / 2.0 << "\\n";
cout << (0.1 + 0.2 == 0.3);`,
          output: `2147483648
3 3.5
0`
        },
        {
          language: 'java',
          label: 'Java',
          code: `int big = Integer.MAX_VALUE;
System.out.println(big + 1); // wraps
long safe = big + 1L;
System.out.println(safe);
System.out.println(7 / 2 + " " + 7 / 2.0);
System.out.println(0.1 + 0.2 == 0.3);`,
          output: `-2147483648
2147483648
3 3.5
false`
        },
        {
          language: 'python',
          label: 'Python',
          code: `big = 2 ** 63 + 1
print(big, 7 // 2, 7 / 2, 0.1 + 0.2 == 0.3)`,
          output: `9223372036854775809 3 3.5 False`
        }
      ],
      mustRemember: [
        'Java sizes are fixed; C++ sizes are implementation-defined. Use int32_t or int64_t from <cstdint> when you need exact widths.',
        'Overflow: Java wraps silently. In C++, signed overflow is undefined behavior.',
        'Integer division truncates (7 / 2 is 3). Make one operand a decimal for 3.5.',
        'Never compare floating-point numbers with ==; 0.1 has no exact binary representation.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'Why is 0.1 + 0.2 == 0.3 false?',
          answer:
            'Floats and doubles store binary fractions, and 0.1 and 0.2 cannot be represented exactly in binary. The sum is slightly off 0.3. Compare with a tolerance, such as abs(a - b) < 1e-9.'
        },
        {
          level: 'Intermediate',
          question: 'How do you avoid integer overflow, for example when computing a midpoint?',
          answer:
            'Use a wider type, check before the operation, or rearrange the math. (lo + hi) / 2 can overflow; lo + (hi - lo) / 2 cannot. In Java, Math.addExact throws an exception instead of wrapping.'
        },
        {
          level: 'Beginner',
          question: 'What is the difference between char in C++ and Java?',
          answer:
            'C++ char is one byte, normally holding an ASCII value. Java char is 16 bits and holds a UTF-16 code unit, so it can store many more characters.'
        }
      ],
      questions: [
        {
          id: 'q-1.3-1',
          topicId: '1.3',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'What happens when a signed 32-bit `int` overflows in Java versus C++?',
          options: [
            'Both languages throw an ArithmeticException automatically',
            'Java wraps around silently; in C++, signed integer overflow is undefined behavior',
            'C++ wraps around silently; Java crashes the JVM',
            'Both promote the variable automatically to a 64-bit long'
          ],
          correctOptionIndexes: [1],
          explanation:
            'In Java, signed integer overflow wraps silently (e.g., Integer.MAX_VALUE + 1 becomes -2147483648). In C++, signed overflow is undefined behavior.'
        },
        {
          id: 'q-1.3-2',
          topicId: '1.3',
          type: 'fill-blank',
          level: 'Intermediate',
          prompt: 'To compute the midpoint between `lo` and `hi` without risking `(lo + hi)` overflow, write `mid = lo + _____ / 2`.',
          acceptedAnswers: ['(hi - lo)', 'hi - lo'],
          wordBank: ['(hi - lo)', '(lo + hi)', '(hi * lo)', '(lo - hi)'],
          explanation: 'Writing lo + (hi - lo) / 2 prevents the intermediate sum from exceeding INT_MAX.'
        }
      ]
    },
    {
      id: '1.4',
      number: '1.4',
      title: 'Operators',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 12,
      quickAnswer:
        'Operators combine values: arithmetic (+ - * / %), relational (< > == !=), logical (&& || !), bitwise (& | ^ ~ << >>), assignment (= += -=) and the ternary cond ? a : b.',
      formulas: [
        {
          id: 'f-1.4-bitwise',
          label: 'Bitwise Identities: Power of Two, Lowest Set Bit & Left Shift',
          expression: 'Power of 2: n > 0 && (n & (n - 1)) == 0   |   Lowest Set Bit: n & (-n)   |   Shift: x << k = x · 2ᵏ',
          interactiveType: 'bitwise-pow2',
          variables: [
            { symbol: 'n & (n - 1)', meaning: 'Clears the lowest set 1-bit of n. Equals 0 iff n has at most one set bit' },
            { symbol: 'n & -n', meaning: 'Isolates the lowest set 1-bit using two’s complement negation' },
            { symbol: '-7 % 3', meaning: 'Evaluates to -1 in C++/Java (sign of left operand), but +2 in Python (floors toward -∞)' }
          ],
          explanation:
            'Subtracting 1 from a positive integer flips its lowest set bit to 0 and all lower bits to 1. Bitwise ANDing n with (n - 1) clears that lowest set bit.'
        }
      ],
      tables: [
        {
          title: 'Operator Traps & Details',
          headers: ['Watch out for', 'Detail'],
          rows: [
            ['% with negatives', 'In both C++ and Java the result takes the sign of the left operand: -7 % 3 is -1. Python gives 2.'],
            ['Short-circuit', 'In a && b, b is skipped when a is false. In a || b, b is skipped when a is true. Use it for guards like p != nullptr && p->x.'],
            ['& vs &&', '& is bitwise (and non-short-circuit on booleans in Java). && is logical and short-circuits.'],
            ['i++ vs ++i', 'Post-increment yields the old value; pre-increment yields the new one.'],
            ['Shifts', 'x << k multiplies by 2ᵏ. x >> k is an arithmetic shift. Java adds >>> for an unsigned right shift.']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'C++',
          code: `int n = 12;
bool pow2 = n > 0 && (n & (n - 1)) == 0;
int ones = __builtin_popcount(n); // GCC
int low = n & -n;                 // lowest set bit
int i = 5, a = i++, b = ++i;
cout << pow2 << " " << ones << " " << low;
cout << " " << a << b << " " << -7 % 3;`,
          output: `0 2 4 57 -1`
        },
        {
          language: 'java',
          label: 'Java',
          code: `int n = 12;
boolean pow2 = n > 0 && (n & (n - 1)) == 0;
int ones = Integer.bitCount(n);
int low = n & -n; // lowest set bit
int i = 5, a = i++, b = ++i;
System.out.print(pow2 + " " + ones + " " + low);
System.out.println(" " + a + b + " " + -7 % 3);`,
          output: `false 2 4 57 -1`
        },
        {
          language: 'python',
          label: 'Python',
          code: `print(-7 % 3, -7 // 2, 5 > 3 > 1, 6 & (6 - 1))`,
          output: `2 -4 True 4`
        }
      ],
      commonMistakes: [
        'Writing = instead of == in a condition. C++ accepts if (x = 5); Java rejects it for int.',
        'Expecting % to behave like a mathematical modulo for negative numbers.',
        'Relying on evaluation order of side effects such as i = i++ + ++i; in C++ this is undefined.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is the difference between & and &&?',
          answer:
            '& works bit by bit on integers and always evaluates both sides. && is a logical AND on booleans and skips the right side when the left is false.'
        },
        {
          level: 'Beginner',
          question: 'How do you check whether a number is a power of two?',
          answer:
            'A positive power of two has exactly one set bit, so n > 0 && (n & (n - 1)) == 0. Subtracting 1 flips the lowest set bit and everything below it, so the AND becomes zero.'
        },
        {
          level: 'Intermediate',
          question: 'How do you swap two integers without a temporary variable?',
          answer:
            'With XOR: a ^= b; b ^= a; a ^= b;. It works for two distinct variables, but a temporary is clearer and no slower, so use it in real code. Mention that it fails if both names refer to the same location.'
        }
      ],
      mustRemember: [
        'In C++ and Java, -7 % 3 evaluates to -1 (takes the sign of the left operand).',
        'n > 0 && (n & (n - 1)) == 0 checks if n is a power of two in O(1) time.',
        'Short-circuit evaluation in && and || prevents null-pointer dereferences in guard clauses.'
      ],
      questions: [
        {
          id: 'q-1.4-1',
          topicId: '1.4',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'What does `-7 % 3` evaluate to in C++ and Java versus Python?',
          options: [
            '-1 in C++ and Java; 2 in Python',
            '2 in C++ and Java; -1 in Python',
            '-1 in all three languages',
            '2 in all three languages'
          ],
          correctOptionIndexes: [0],
          explanation:
            'In C++ and Java, the remainder operator % takes the sign of the left operand (-7 % 3 == -1). In Python, % rounds toward negative infinity, giving 2.'
        },
        {
          id: 'q-1.4-2',
          topicId: '1.4',
          type: 'fill-blank',
          level: 'Beginner',
          prompt: 'A positive integer `n` is a power of two if and only if `(n & _____) == 0`.',
          acceptedAnswers: ['(n - 1)', 'n - 1', 'n-1', '(n-1)'],
          wordBank: ['(n - 1)', '(n + 1)', '(-n)', '(n >> 1)'],
          explanation: 'A power of two has a single set bit; subtracting 1 flips that bit and all lower bits, making the bitwise AND zero.'
        }
      ]
    },
    {
      id: '1.5',
      number: '1.5',
      title: 'Conditional Statements',
      level: 'Beginner',
      priority: 'Good to Know',
      pdfPage: 13,
      quickAnswer:
        'if / else if / else picks one branch based on a condition. switch chooses between many fixed values. The ternary cond ? x : y is a one-line if that produces a value.',
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'C++ switch fall-through',
          code: `switch (day) {
  case 1: cout << "Mon"; break;
  case 2: cout << "Tue"; // no break
  case 3: cout << "Wed"; break;
  default: cout << "?";
}`,
          output: `TueWed`
        },
        {
          language: 'java',
          label: 'Java 14+ switch expression',
          code: `String name = switch (day) {
  case 1 -> "Mon";
  case 2, 3 -> "Tue or Wed";
  default -> "Other";
};`,
          output: `Tue or Wed`
        }
      ],
      mustRemember: [
        'Without break, switch falls through into the next case.',
        'C++ switch accepts integral and enum types. Java also accepts String (since Java 7) and enums.',
        'Prefer if / else for ranges and complex conditions.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What happens if you forget break in a switch?',
          answer:
            'Execution continues into the following cases until a break or the end of the switch. This is called fall-through. It is occasionally intentional, but usually a bug.'
        },
        {
          level: 'Beginner',
          question: 'Can switch be used on a string?',
          answer:
            'In Java, yes (Java 7 and later). In C++, no; use if / else if or map the string to an enum.'
        }
      ],
      questions: [
        {
          id: 'q-1.5-1',
          topicId: '1.5',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'Which statement about `switch` on a String is true?',
          options: [
            'Both C++17 and Java 17 natively support switch(string)',
            'Java supports switch on a String (since Java 7), whereas C++ switch only accepts integral and enum types',
            'C++ supports switch on std::string, whereas Java only allows primitives',
            'Neither language allows switch on strings or enums'
          ],
          correctOptionIndexes: [1],
          explanation: 'Java has supported String in switch statements since Java 7. C++ switch requires integral or enum types.'
        }
      ]
    },
    {
      id: '1.6',
      number: '1.6',
      title: 'Loops',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 14,
      quickAnswer:
        'A loop repeats a block while a condition holds. Use for when you know the count, while when you repeat until something changes, and do-while when the body must run at least once.',
      formulas: [
        {
          id: 'f-1.6-loops',
          label: 'Triangular Nested Loop Summation & Logarithmic Halving',
          expression: '∑(i=0 to n-1) i = 0 + 1 + … + (n - 1) = n(n - 1) / 2 = O(n²)   |   Halving/Doubling: k steps where 2ᵏ = n ⇒ k = log₂(n) = O(log n)',
          variables: [
            { symbol: 'n(n-1)/2', meaning: 'Total iterations when inner loop runs j < i for i from 0 to n-1' },
            { symbol: 'log₂ n', meaning: 'Number of steps when loop counter halves (n /= 2) or doubles (i *= 2) each iteration' }
          ],
          explanation:
            'Even though the inner loop j < i only does half the work of an n × n grid, n(n-1)/2 still grows quadratically as O(n²).'
        }
      ],
      tables: [
        {
          title: 'Loop Shapes & Time Complexity',
          headers: ['Loop shape', 'Iterations', 'Time'],
          rows: [
            ['for (i = 0; i < n; i++)', 'n', 'O(n)'],
            ['Nested: both loops run to n', 'n × n', 'O(n²)'],
            ['Inner loop runs j < i', '0 + 1 + … + (n−1) = n(n−1)/2', 'O(n²)'],
            ['Variable halves or doubles each time', 'log₂ n', 'O(log n)'],
            ['Outer n, inner halving', 'n × log n', 'O(n log n)']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'C++',
          code: `int sum = 0;
for (int i = 1; i <= 5; i++) sum += i;
int n = 5, k = 0;
while (n > 0) { n /= 2; k++; } // halving
int arr[] = {4, 7, 9};
for (int v : arr) cout << v << " ";
cout << sum << " " << k;`,
          output: `4 7 9 15 3`
        },
        {
          language: 'python',
          label: 'Python range & enumerate',
          code: `total = sum(range(1, 6))          # 1 + 2 + 3 + 4 + 5
for i, ch in enumerate("abc"):    # index and value together
    print(i, ch, end=" ")
print(total)`,
          output: `0 a 1 b 2 c 15`
        }
      ],
      commonMistakes: [
        'Off-by-one: < versus <=, or starting at 1 instead of 0.',
        'Modifying a list while iterating over it (ConcurrentModificationException in Java, invalidated iterators in C++).',
        'C++: for (size_t i = n - 1; i >= 0; i--) never ends, because an unsigned value cannot go below zero.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is the difference between break and continue?',
          answer:
            'break exits the loop entirely. continue skips the rest of the current iteration and moves to the next one.'
        },
        {
          level: 'Beginner',
          question: 'How does do-while differ from while?',
          answer:
            'do-while checks its condition after the body, so the body always runs at least once.'
        },
        {
          level: 'Intermediate',
          question: 'What is the time complexity of a loop where the counter doubles each step?',
          answer: 'O(log n), because the counter reaches n after about log₂ n steps.'
        }
      ],
      mustRemember: [
        'Never use an unsigned type (size_t) in a countdown loop condition i >= 0; it wraps around and loops forever.',
        'Halving or doubling the loop variable yields O(log n) iterations.',
        'do-while always executes its body at least once.'
      ],
      questions: [
        {
          id: 'q-1.6-1',
          topicId: '1.6',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'Why does `for (size_t i = n - 1; i >= 0; i--)` cause an infinite loop in C++?',
          options: [
            'size_t does not support the decrement operator --',
            'size_t is an unsigned integer type, so when i decrements past 0 it wraps to a huge positive number and is always >= 0',
            'n - 1 is evaluated as a float',
            'The compiler optimizes away the loop termination check'
          ],
          correctOptionIndexes: [1],
          explanation:
            'Because size_t is unsigned, subtracting 1 from 0 underflows to SIZE_MAX, which satisfies i >= 0 forever.'
        }
      ]
    },
    {
      id: '1.7',
      number: '1.7',
      title: 'Functions',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 16,
      quickAnswer:
        'A function is a named, reusable block that takes parameters and may return a value. The key interview question is how arguments are passed: C++ lets you choose by value, reference or pointer; Java always passes by value.',
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'C++ Pass by Reference',
          code: `void swapRef(int& a, int& b) {
  int t = a; a = b; b = t;
}
void addOne(int arr[]) { arr[0]++; }`,
          output: `212`
        },
        {
          language: 'java',
          label: 'Java Pass by Value',
          code: `static void swap(int a, int b) {
  int t = a; a = b; b = t;
}
static void addOne(int[] arr) { arr[0]++; }`,
          output: `122`
        },
        {
          language: 'python',
          label: 'Python Mutable Default Trap Avoided',
          code: `def add_item(x, items=None): # None default avoids a shared list
    items = [] if items is None else items
    items.append(x)
    return items

nums = [1]
add_item(2, nums)            # the caller's list is changed
print(nums, add_item(5))`,
          output: `[1, 2] [5]`
        }
      ],
      tables: [
        {
          title: 'Function Capabilities in C++ vs Java',
          headers: ['Feature', 'C++', 'Java'],
          rows: [
            ['Overloading (same name, different parameters)', 'Yes', 'Yes'],
            ['Default arguments', 'Yes (int f(int a, int b = 0))', 'No (use overloads)'],
            ['Variable arguments', '... or templates', 'int... nums'],
            ['Pass by reference', 'int&', 'Not available; references are passed by value']
          ]
        }
      ],
      mustRemember: [
        'Java is always pass-by-value. For objects, the reference is copied: you can change the object, not re-point the caller’s variable.',
        'C++ passes by value unless you write & or *. Pass large objects as const T& to avoid copies.',
        'Overloads are chosen at compile time from the argument types.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'Is Java pass-by-value or pass-by-reference?',
          answer:
            'Always pass-by-value. For objects, the value copied is the reference. A method can modify the object it points to, but assigning a new object to the parameter does not affect the caller.'
        },
        {
          level: 'Beginner',
          question: 'What is function overloading?',
          answer:
            'Several functions with the same name but different parameter lists (types, count or order). The compiler picks one at compile time. Return type alone cannot distinguish overloads.'
        }
      ],
      questions: [
        {
          id: 'q-1.7-1',
          topicId: '1.7',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'How are object arguments passed to methods in Java?',
          options: [
            'Pass-by-reference: reassigning the parameter variable inside the method re-points the caller’s variable',
            'Pass-by-value: the object reference is copied by value, so the method can mutate the object’s fields but cannot re-point the caller’s variable',
            'Deep copy: Java clones the entire object on every method call',
            'Pass-by-pointer with pointer arithmetic enabled'
          ],
          correctOptionIndexes: [1],
          explanation:
            'Java is strictly pass-by-value. For objects, the value passed is a copy of the reference.'
        }
      ]
    },
    {
      id: '1.8',
      number: '1.8',
      title: 'Arrays and Strings',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 17,
      quickAnswer:
        'An array stores elements of one type in contiguous memory, so reading a[i] is O(1). Its size is fixed once created. A string is a sequence of characters; in Java it is immutable, in C++ std::string is mutable.',
      formulas: [
        {
          id: 'f-1.8-address',
          label: 'Contiguous Array O(1) Address Calculation & Character Indexing',
          expression: 'Addr(a[i]) = Base(a) + i × sizeof(T)   |   Alphabet Index: idx = c - \'a\' ∈ [0, 25]',
          explanation:
            'Because elements sit side by side in contiguous memory, jumping to index i is a single multiplication and addition: O(1) time.'
        }
      ],
      tables: [
        {
          title: 'Arrays & Strings Syntax Comparison',
          headers: ['Task', 'C++', 'Java'],
          rows: [
            ['Array length', 'sizeof(a)/sizeof(a[0]) (true arrays), v.size() (vectors)', 'a.length'],
            ['String length', 's.size() or s.length()', 's.length()'],
            ['Character at index', 's[i]', 's.charAt(i)'],
            ['Substring', 's.substr(start, length)', 's.substring(start, end)'],
            ['Compare contents', 's1 == s2', 's1.equals(s2) (== compares references)'],
            ['2D array', 'int g[3][4]; or vector<vector<int>>', 'int[][] g = new int[3][4];'],
            ['Out-of-range access', 'Undefined behavior', 'ArrayIndexOutOfBoundsException']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'C++',
          code: `string s = "hello";
string t(s.rbegin(), s.rend());
string part = s.substr(1, 3); // start, len
s += " world";                // in place
int cnt[26] = {0};
for (char c : s)
  if (c != ' ') cnt[c - 'a']++;
cout << t << " " << part << " " << cnt['l' - 'a'];`,
          output: `olleh ell 3`
        },
        {
          language: 'java',
          label: 'Java',
          code: `String s = "hello";
String t = new StringBuilder(s).reverse().toString();
String part = s.substring(1, 4); // start, end
s += " world";                   // makes a new String
int[] cnt = new int[26];
for (char c : s.toCharArray())
  if (c != ' ') cnt[c - 'a']++;
System.out.println(t + " " + part + " " + cnt['l' - 'a']);`,
          output: `olleh ell 3`
        }
      ],
      mustRemember: [
        'Arrays: O(1) access, O(n) search, fixed size. Need resizing? Use vector (C++) or ArrayList (Java).',
        'Java strings are immutable; repeated += in a loop creates many objects, so use StringBuilder.',
        'substr(start, length) in C++, substring(start, end) in Java: easy to mix up.',
        "Character arithmetic (c - 'a') maps letters to indices 0 to 25."
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'How do you reverse a string in place?',
          answer:
            'Use two pointers, one at each end, swap the characters and move inward until they meet. O(n) time, O(1) extra space. This works for std::string or a Java char[]; Java String is immutable, so convert first.'
        },
        {
          level: 'Beginner',
          question: 'How do you check whether two strings are anagrams?',
          answer:
            'Count characters in a 26-slot (or 256-slot) array: increment for one string, decrement for the other, and check that all counts are zero. O(n) time, O(1) space. Sorting both strings also works in O(n log n).'
        }
      ],
      questions: [
        {
          id: 'q-1.8-1',
          topicId: '1.8',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'For `s = "hello"`, what is the difference between C++ `s.substr(1, 3)` and Java `s.substring(1, 3)`?',
          options: [
            'Both return "ell"',
            'C++ second argument is length ("ell"), whereas Java second argument is exclusive end index ("el")',
            'C++ second argument is end index ("el"), whereas Java second argument is length ("ell")',
            'Both throw an IndexOutOfBoundsException'
          ],
          correctOptionIndexes: [1],
          explanation:
            'C++ substr(start, length) takes a character count (3 chars -> "ell"), while Java substring(start, end) takes an exclusive end index (indices 1 and 2 -> "el").'
        }
      ]
    },
    {
      id: '1.9',
      number: '1.9',
      title: 'Pointers and References',
      level: 'Intermediate',
      priority: 'Must Know',
      pdfPage: 18,
      quickAnswer:
        'A pointer stores the memory address of another variable. A reference is another name for an existing variable. Java has no raw pointers; its object variables are references that cannot be used for address arithmetic.',
      formulas: [
        {
          id: 'f-1.9-pointer-diagram',
          label: 'Memory Indirection Model: int x = 42; int* p = &x;',
          expression: 'x @ 0x1000 = [ 42 ]   ←(points to)―   p @ 0x1008 = [ 0x1000 ]   |   *p == 42, &x == 0x1000',
          interactiveType: 'pointer-memory',
          explanation:
            'Variable x lives at memory address 0x1000 holding value 42. Pointer p lives at address 0x1008 and stores 0x1000. Dereferencing *p reads or writes x directly.'
        }
      ],
      tables: [
        {
          title: 'C++ Pointer vs C++ Reference vs Java Reference',
          headers: ['Property', 'C++ pointer', 'C++ reference', 'Java reference'],
          rows: [
            ['Can be null', 'Yes (nullptr)', 'No', 'Yes (null)'],
            ['Can be re-pointed', 'Yes', 'No, bound for life', 'Yes'],
            ['Arithmetic (p + 1)', 'Yes', 'No', 'No'],
            ['Access', '*p, p->field', 'Same as the variable', 'obj.field']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'C++',
          code: `int x = 42;
int* p = &x; // p holds x's address
*p = 50;     // write through the pointer
int& r = x;  // r is another name for x
r++;
cout << x << " " << *p;`,
          output: `51 51`
        },
        {
          language: 'java',
          label: 'Java',
          code: `int[] a = {1, 2};
int[] b = a;      // b copies the reference
b[0] = 99;        // same array object
b = new int[]{7}; // b now points elsewhere
System.out.println(a[0] + " " + b[0]);`,
          output: `99 7`
        }
      ],
      commonMistakes: [
        'Dangling pointer: using a pointer after the memory was freed, or returning the address of a local variable.',
        'Uninitialised pointer: always set it to nullptr or a valid address.',
        'Null dereference: undefined behavior in C++, NullPointerException in Java.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is the difference between a pointer and a reference in C++?',
          answer:
            'A pointer is a variable that holds an address; it can be null, reassigned and incremented. A reference is an alias that must be initialised, cannot be null and cannot be re-bound.'
        },
        {
          level: 'Intermediate',
          question: 'What is a dangling pointer?',
          answer:
            'A pointer that still holds an address whose memory has been freed or gone out of scope. Using it is undefined behavior. Setting freed pointers to nullptr and using smart pointers prevents most cases.'
        },
        {
          level: 'Intermediate',
          question: 'Does Java have pointers?',
          answer:
            'Not in the C++ sense. Object variables are references managed by the JVM; there is no address arithmetic or manual freeing, which removes whole classes of memory bugs.'
        }
      ],
      mustRemember: [
        'A C++ reference (&) must be initialized when declared, cannot be null, and cannot be rebound to another object.',
        'A C++ pointer (*) holds a memory address, can be nullptr, and supports pointer arithmetic.',
        'Never return a pointer or reference to a local stack variable.'
      ],
      questions: [
        {
          id: 'q-1.9-1',
          topicId: '1.9',
          type: 'multi-select',
          level: 'Intermediate',
          prompt: 'Which of the following are TRUE about a C++ reference (`int& r = x;`)? (Select all that apply)',
          options: [
            'It must be initialized when declared',
            'It can be reassigned later to refer to a different variable y',
            'It cannot be null',
            'It acts as an alias for the existing variable x'
          ],
          correctOptionIndexes: [0, 2, 3],
          explanation:
            'A C++ reference is an alias bound for life at initialization and cannot be null or re-pointed to a different variable.'
        }
      ]
    },
    {
      id: '1.10',
      number: '1.10',
      title: 'Recursion',
      level: 'Intermediate',
      levels: ['Beginner', 'Intermediate'],
      priority: 'Must Know',
      pdfPage: 19,
      quickAnswer:
        'Recursion solves a problem by calling the same function on a smaller version of it. Every recursive function needs a base case (when to stop) and a recursive case that moves toward the base case. Each call gets its own stack frame.',
      formulas: [
        {
          id: 'f-1.10-stack',
          label: 'Call Stack Frame Growth & Fibonacci Recurrence',
          expression: 'fact(n) = n · fact(n - 1), fact(1) = 1   |   T_naive(n) = T(n-1) + T(n-2) + O(1) = O(2ⁿ)  →  T_memo(n) = O(n)',
          interactiveType: 'recursion-stack',
          explanation:
            'Each recursive call pushes a frame onto the call stack (O(n) space). Naive Fibonacci recomputes overlapping subproblems exponentially O(2ⁿ); memoisation caches each state to run in O(n).'
        }
      ],
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'C++ Factorial & Memoised Fibonacci',
          code: `long long fact(int n) {
  if (n <= 1) return 1;        // base
  return n * fact(n - 1);      // smaller
}
long long fib(int n, vector<long long>& m) {
  if (n <= 1) return n;
  if (m[n] != -1) return m[n]; // cached
  return m[n] = fib(n - 1, m) + fib(n - 2, m);
}`,
          output: `120 12586269025`
        },
        {
          language: 'python',
          label: 'Python @lru_cache',
          code: `from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(50))`,
          output: `12586269025`
        }
      ],
      tables: [
        {
          title: 'Fibonacci Implementations Compared',
          headers: ['Version', 'Time', 'Extra space'],
          rows: [
            ['Naive fib(n) = fib(n-1) + fib(n-2)', 'O(2ⁿ) (recomputes same values)', 'O(n) stack'],
            ['Memoised (top-down, as above)', 'O(n)', 'O(n)'],
            ['Iterative with two variables', 'O(n)', 'O(1)']
          ]
        }
      ],
      mustRemember: [
        'Write the base case first; a missing or unreachable base case gives infinite recursion and a stack overflow.',
        'Deep recursion costs stack space: Java throws StackOverflowError; C++ typically crashes.',
        'Memoisation stores results of repeated subproblems; it is the first step toward dynamic programming (Vol 2).',
        'Java does not perform tail-call optimisation, so do not rely on tail recursion to save stack.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'Why does a recursive function need a base case?',
          answer:
            'The base case is the smallest input whose answer is known directly. Without it the function calls itself forever until the stack overflows.'
        },
        {
          level: 'Intermediate',
          question: 'What is the time complexity of naive Fibonacci, and how do you improve it?',
          answer:
            'Exponential, about O(2ⁿ), because the same subproblems are recomputed. Cache results (memoisation) or build the answer bottom-up; both give O(n).'
        },
        {
          level: 'Intermediate',
          question: 'Recursion or iteration?',
          answer:
            'Recursion expresses tree, graph and divide-and-conquer problems naturally. Iteration avoids call overhead and stack-depth limits. Any recursion can be rewritten with an explicit stack.'
        }
      ],
      questions: [
        {
          id: 'q-1.10-1',
          topicId: '1.10',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'What are the time and extra space complexities of naive recursive Fibonacci `fib(n) = fib(n-1) + fib(n-2)`?',
          options: [
            'O(n) time and O(1) space',
            'O(2ⁿ) time and O(n) call-stack space',
            'O(2ⁿ) time and O(2ⁿ) call-stack space',
            'O(n log n) time and O(log n) space'
          ],
          correctOptionIndexes: [1],
          explanation:
            'The recursion tree branches into 2 calls per level (~2ⁿ total calls), while the maximum depth of active frames on the call stack at any moment is n, so extra space is O(n).'
        }
      ]
    },
    {
      id: '1.11',
      number: '1.11',
      title: 'Memory Management',
      level: 'Intermediate',
      priority: 'Must Know',
      pdfPage: 21,
      quickAnswer:
        'A running program uses several memory regions. The stack holds function calls and local variables and is managed automatically. The heap holds objects created at run time and must be freed: by you in C++, by the garbage collector in Java.',
      formulas: [
        {
          id: 'f-1.11-memory-layout',
          label: 'Process Virtual Address Space Layout',
          expression: '[ Stack (LIFO frames, per-thread) ↓ ]  ··· Free Space ···  [ ↑ Heap (new/malloc/GC, shared) ]  [ Static/Global ]  [ Code (Text) ]',
          interactiveType: 'memory-layout',
          explanation:
            'Each thread gets its own fast, fixed-size Stack for local variables and call frames. All threads share the Heap for dynamic allocations.'
        }
      ],
      tables: [
        {
          title: 'Stack vs Heap Memory',
          headers: ['Aspect', 'Stack', 'Heap'],
          rows: [
            ['Holds', 'Local variables, parameters, return addresses', 'Dynamically created objects and arrays'],
            ['Freed by', 'Automatically when the function returns', 'C++: you (delete) or a smart pointer. Java: garbage collector'],
            ['Speed', 'Very fast', 'Slower'],
            ['Failure', 'Stack overflow (too deep recursion, huge locals)', 'Out of memory, fragmentation, leaks']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'C++ Heap & Smart Pointer',
          code: `int* p = new int(10); // on the heap
delete p;             // you must free it
p = nullptr;
int* a = new int[3]{1, 2, 3};
delete[] a;           // arrays: delete[]
auto sp = make_unique<int>(5);
cout << *sp;          // freed automatically`,
          output: `5`
        },
        {
          language: 'java',
          label: 'Java Heap & GC',
          code: `int[] arr = new int[3]; // object on the heap
Integer boxed = 10;     // also on the heap
arr = null;             // old array is now unreachable,
                        // so the GC may reclaim it`,
          output: `10`
        }
      ],
      mustRemember: [
        'Stack: automatic and fast. Heap: manual in C++, garbage collected in Java.',
        'C++ rule: every new needs a delete, every new[] needs delete[]. Better: use unique_ptr and make_unique so cleanup is automatic (RAII).',
        'Java can still leak memory: objects stay reachable from static collections, caches or listeners that are never cleared.',
        'StackOverflowError means too-deep recursion; OutOfMemoryError means the heap is exhausted.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is the difference between stack and heap memory?',
          answer:
            'The stack stores function-call data and local variables, allocated and released automatically in last-in-first-out order. The heap stores dynamically allocated objects, with lifetimes you or the garbage collector manage. Stack is faster and smaller.'
        },
        {
          level: 'Intermediate',
          question: 'Can a memory leak happen in Java?',
          answer:
            'Yes. The garbage collector frees only unreachable objects. If an object is still referenced, for example from a static map that keeps growing, it stays in memory even if the program never uses it again.'
        },
        {
          level: 'Intermediate',
          question: 'What causes StackOverflowError versus OutOfMemoryError?',
          answer:
            'A stack overflow comes from too many nested calls, usually infinite or very deep recursion. OutOfMemoryError means the heap cannot supply the requested memory, for example from a leak or a huge allocation.'
        }
      ],
      questions: [
        {
          id: 'q-1.11-1',
          topicId: '1.11',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'How can a memory leak still occur in a garbage-collected language like Java?',
          options: [
            'When you forget to call delete[] on an array',
            'When objects remain reachable from GC roots (e.g., inside a static collection, cache, or listener that is never cleared)',
            'When a method has too many primitive int local variables on the stack',
            'When System.gc() is not called manually at the end of every method'
          ],
          correctOptionIndexes: [1],
          explanation:
            'Java’s garbage collector only reclaims unreachable objects. Unused objects still referenced by static maps, caches, or unremoved listeners cannot be collected.'
        }
      ]
    },
    {
      id: '1.12',
      number: '1.12',
      title: 'Time and Space Complexity Basics',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 22,
      quickAnswer:
        'Big-O describes how running time or memory grows as the input size n grows. It ignores constants and smaller terms, so 3n² + 5n + 2 is simply O(n²). Time complexity counts steps; space complexity counts extra memory, including the recursion stack.',
      formulas: [
        {
          id: 'f-1.12-bigo',
          label: 'Big-O Asymptotic Dominance & 10⁸ Operations/Sec Rule of Thumb',
          expression: 'f(n) = 3n² + 5n + 2 ∈ O(n²)   |   O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)',
          interactiveType: 'big-o-curve',
          variables: [
            { symbol: 'n ≤ 10', meaning: 'O(n!) factorial limit (~3.6 × 10⁶ operations)' },
            { symbol: 'n ≤ 25', meaning: 'O(2ⁿ) exponential limit (~3.3 × 10⁷ operations)' },
            { symbol: 'n ≤ 10⁴', meaning: 'O(n²) quadratic limit (~10⁸ operations)' },
            { symbol: 'n ≤ 10⁶', meaning: 'O(n log n) linearithmic limit' },
            { symbol: 'n ≤ 10⁷–10⁸', meaning: 'O(n) linear single-pass limit (~1 second budget)' }
          ],
          explanation:
            'Drop multiplicative constants and lower-order terms. A modern CPU executes roughly 10⁸ simple operations per second.'
        }
      ],
      tables: [
        {
          title: 'Common Complexity Classes',
          headers: ['Class', 'Name', 'Typical example', 'Max n (~1 sec at 10⁸ ops/s)'],
          rows: [
            ['O(1)', 'Constant', 'Array index, hash map lookup (average)', 'Any'],
            ['O(log n)', 'Logarithmic', 'Binary search, balanced tree lookup', 'Any'],
            ['O(n)', 'Linear', 'One pass over an array', '~10⁷ to 10⁸'],
            ['O(n log n)', 'Linearithmic', 'Merge sort, heap sort', '~10⁶'],
            ['O(n²)', 'Quadratic', 'Two nested loops, simple sorts', '~10⁴'],
            ['O(2ⁿ)', 'Exponential', 'All subsets, naive Fibonacci', '~25'],
            ['O(n!)', 'Factorial', 'All permutations', '~10']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'python',
          label: 'Python: O(n²) vs O(n) vs O(log n)',
          code: `def has_dup_quadratic(a): # O(n^2) time, O(1) space
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            if a[i] == a[j]:
                return True
    return False

def has_dup_hash(a):      # O(n) time, O(n) space
    seen = set()
    for x in a:
        if x in seen:
            return True
        seen.add(x)
    return False

def binary_search(a, t):  # O(log n) time, O(1) space
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] == t:
            return mid
        if a[mid] < t:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
          output: `True False 2`
        }
      ],
      mustRemember: [
        'Drop constants and lower-order terms; keep the fastest-growing one.',
        'Sequential steps add; nested steps multiply.',
        'Say which case you mean: best, average or worst. Quick sort is O(n log n) on average and O(n²) in the worst case.',
        'Amortised O(1): an occasional expensive step averaged over many cheap ones, such as appending to a dynamic array.',
        'Faster algorithms often spend more memory (the hash-set version above): state the trade-off.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is the time complexity of two nested loops where the inner one runs to i?',
          answer: 'The inner loop runs 0, 1, 2, …, n−1 times, a total of n(n−1)/2, which is O(n²).'
        },
        {
          level: 'Beginner',
          question: 'What does amortised O(1) mean?',
          answer:
            'The average cost per operation over a long sequence is constant even though a few operations are expensive. Appending to a dynamic array is the classic case: occasional resizes cost O(n), but they are rare enough that the average is O(1).'
        },
        {
          level: 'Intermediate',
          question: 'Is an O(n) algorithm always faster than an O(n²) one?',
          answer:
            'Not for small inputs. Big-O describes growth, and constants matter at small n. For large n, the lower growth rate wins.'
        }
      ],
      questions: [
        {
          id: 'q-1.12-1',
          topicId: '1.12',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'If a machine executes roughly 10⁸ operations per second, what is the largest input size `n` typically feasible for an O(n²) algorithm within 1 second?',
          options: ['n ≈ 10', 'n ≈ 25', 'n ≈ 10⁴ (10,000)', 'n ≈ 10⁷ (10,000,000)'],
          correctOptionIndexes: [2],
          explanation: 'When n = 10⁴, n² = 10⁸ operations, which takes roughly 1 second on a standard judge/machine.'
        },
        {
          id: 'q-1.12-2',
          topicId: '1.12',
          type: 'fill-blank',
          level: 'Beginner',
          prompt: 'An occasional expensive O(n) resize averaged over many cheap O(1) appends to a dynamic array is called _____ O(1) time.',
          acceptedAnswers: ['amortised', 'amortized'],
          wordBank: ['amortised', 'exponential', 'quadratic', 'worst-case'],
          explanation: 'Amortised O(1) means the average cost per operation over a sequence of operations is constant.'
        }
      ]
    }
  ]
};

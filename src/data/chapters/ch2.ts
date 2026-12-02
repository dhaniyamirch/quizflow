import { ChapterData } from '../../types/handbook';

export const chapter2: ChapterData = {
  id: 'ch2',
  number: 2,
  title: 'C++ Quick Reference',
  subtitle:
    'Syntax, memory, classes, the STL and the questions interviewers ask most. Written for C++17 and kept short enough to revise in an evening.',
  pageRange: 'Pages 25–39',
  thirtySecondRevision: [
    "Start at main; use '\\n' over endl; sync_with_stdio(false) and cin.tie(nullptr) for fast input.",
    'const = read-only, constexpr = compile-time, auto = deduce. Beware signed versus unsigned comparisons.',
    'Prefer vector over raw arrays. v.at(i) checks bounds; v.size() - 1 on an empty vector underflows.',
    'Read pointer declarations right to left. Arrays decay to pointers, so sizeof lies inside functions.',
    'Classes: initializer lists, Rule of Three/Five/Zero, deep copy versus shallow copy, virtual destructor for base classes.',
    'Use unique_ptr by default, shared_ptr for shared ownership, weak_ptr to break cycles. Never mix new[] with delete.',
    'Containers: vector default, unordered_map fast lookup, map sorted, priority_queue max-heap by default.',
    'Algorithms work on half-open ranges: sort, lower_bound (first >=), unique (after sort), accumulate.',
    'std::move is only a cast; moves leave the source valid but unspecified.',
    'Virtual dispatch uses a vtable; slicing loses the derived part; undefined behavior is never “just wrong output”.'
  ],
  goDeeper: [
    {
      title: 'C++ Tutorial for Beginners, Full Course (4 hours)',
      source: 'freeCodeCamp video',
      type: 'video',
      url: 'https://www.youtube.com/results?search_query=freeCodeCamp+C%2B%2B+Tutorial+for+Beginners'
    },
    {
      title: 'C++ Reference Documentation',
      source: 'cppreference.com',
      type: 'docs',
      url: 'https://en.cppreference.com/w/'
    }
  ],
  topics: [
    {
      id: '2.1',
      number: '2.1',
      title: 'Program Structure and Input/Output',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 25,
      quickAnswer:
        'A C++ program starts at main. #include pulls in library headers, std::cin and std::cout handle input and output, and using namespace std; saves typing std:: (fine in interviews, avoided in header files).',
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'Fast I/O & Line Reading in C++17',
          code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false); // faster I/O for large inputs
    cin.tie(nullptr);
    int n;
    string name;
    cin >> n;                    // reads one whitespace-separated token
    getline(cin >> ws, name);    // skips whitespace, then reads a full line
    cout << "n=" << n << ", name=" << name << '\\n';
    return 0;                    // optional in main
}`,
          output: `n=42, name=Ada Lovelace`
        }
      ],
      tables: [
        {
          title: 'Common C++ I/O Idioms',
          headers: ['Need', 'Code'],
          rows: [
            ['Read values until end of input', 'while (cin >> x) { ... }'],
            ['Read a whole line', 'getline(cin, line);'],
            ['Print with a newline', "cout << x << '\\n'; (prefer over endl)"],
            ['Formatted output', 'printf("%d %.2f\\n", i, d); from <cstdio>']
          ]
        }
      ],
      mustRemember: [
        "Use '\\n' instead of std::endl in loops; endl also flushes the buffer, which is slow.",
        'sync_with_stdio(false) and cin.tie(nullptr) speed up input, but after them do not mix cin with scanf.',
        '#include <x> searches system paths; #include "x" searches your project first. Guard headers with #pragma once or include guards.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: "What is the difference between endl and '\\n'?",
          answer:
            "Both end a line. endl additionally flushes the output buffer, which costs time when called often. Use '\\n' unless you need an immediate flush."
        },
        {
          level: 'Beginner',
          question: 'What is the difference between #include <file> and #include "file"?',
          answer:
            'Angle brackets search the compiler’s standard include paths; quotes search the current project directory first and then fall back to the standard paths.'
        }
      ],
      questions: [
        {
          id: 'q-2.1-1',
          topicId: '2.1',
          type: 'mcq',
          level: 'Beginner',
          prompt: "Why should you prefer `'\\n'` over `std::endl` inside tight loops in C++?",
          options: [
            'std::endl is deprecated in C++17',
            'std::endl flushes the output buffer on every call, causing significant I/O overhead',
            'std::endl only works on Windows systems',
            "'\\n' automatically synchronizes cin and scanf"
          ],
          correctOptionIndexes: [1],
          explanation: "std::endl outputs a newline AND flushes the stream buffer every time, whereas '\\n' simply writes the newline character."
        }
      ]
    },
    {
      id: '2.2',
      number: '2.2',
      title: 'Types, const and auto',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 26,
      quickAnswer:
        'C++ is statically typed. const makes a value read-only, constexpr asks for compile-time evaluation, auto lets the compiler deduce the type, and static_cast converts between types explicitly.',
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'const, constexpr, auto & Signed/Unsigned Trap',
          code: `const int MOD = 1'000'000'007;            // digit separators (C++14)
constexpr int N = 5 * 4;                  // computed at compile time
auto x = 3.5;                             // deduced as double
double avg = static_cast<double>(7) / 2;  // 3.5, not 3
unsigned int u = 3;
int i = -1;
cout << (i < u) << " " << avg << " " << N; // 0: -1 becomes a huge unsigned value`,
          output: `0 3.5 20`
        }
      ],
      tables: [
        {
          title: 'Key Type & Storage Specifiers',
          headers: ['Keyword', 'Meaning'],
          rows: [
            ['const', 'Value cannot change after initialisation (checked by the compiler)'],
            ['constexpr', 'Value (or function result) can be computed at compile time'],
            ['auto', 'Deduce the type from the initialiser. Great for iterators and lambdas'],
            ['static (local)', 'Variable keeps its value between calls'],
            ['static (class member)', 'One copy shared by all objects'],
            ['static (file level)', 'Visible only in this source file (internal linkage)'],
            ['size_t', 'Unsigned type returned by size(); mixing it with negative int causes bugs']
          ]
        }
      ],
      commonMistakes: [
        'Comparing signed and unsigned values: -1 < 3u is false.',
        'Writing (double)(a / b): the integer division happens first. Cast an operand instead.',
        'Using an uninitialised local variable: its value is indeterminate.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is the difference between const and constexpr?',
          answer:
            'const means read-only after initialisation; the value may still be known only at run time. constexpr requires the value to be computable at compile time, so it can be used for array sizes and template arguments.'
        },
        {
          level: 'Intermediate',
          question: 'What are the different meanings of static?',
          answer:
            'A local static variable persists across calls. A static data member or member function belongs to the class, not to an object (it has no this). A static global or function has internal linkage, visible only within its translation unit.'
        }
      ],
      mustRemember: [
        'Never mix signed negative ints with unsigned types like size_t: -1 converts to a huge unsigned integer.',
        'constexpr guarantees compile-time evaluation; const only guarantees read-only after initialization.',
        'Cast an operand before division: static_cast<double>(a) / b.'
      ],
      questions: [
        {
          id: 'q-2.2-1',
          topicId: '2.2',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'In C++, what does `(-1 < 3u)` evaluate to, and why?',
          options: [
            'true (1), because -1 is negative and 3u is positive',
            'false (0), because signed -1 is promoted to unsigned int, wrapping to a huge positive value (UINT_MAX)',
            'Compile error: cannot compare signed and unsigned types',
            'Undefined behavior at run time'
          ],
          correctOptionIndexes: [1],
          explanation:
            'When comparing signed int and unsigned int, the signed int is converted to unsigned. -1 becomes UINT_MAX (4294967295), which is greater than 3.'
        }
      ]
    },
    {
      id: '2.3',
      number: '2.3',
      title: 'Conditions and Loops in C++',
      level: 'Beginner',
      priority: 'Good to Know',
      pdfPage: 27,
      quickAnswer:
        'This topic collects the C++-specific forms you will meet in modern code: the range-based for, structured bindings, if with an initializer (C++17) and switch on an enum class.',
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'C++17 Range-for, Structured Bindings & if-with-initializer',
          code: `map<string, int> ages = {{"Ann", 31}, {"Bob", 25}};
for (const auto& [name, age] : ages) // range-for + structured binding
    cout << name << ":" << age << " ";
if (auto it = ages.find("Bob"); it != ages.end()) // if with initializer (C++17)
    cout << "found " << it->second << " ";`,
          output: `Ann:31 Bob:25 found 25`
        }
      ],
      mustRemember: [
        'for (auto x : v) copies every element. Use const auto& for large objects.',
        'switch falls through without break. C++17 adds [[fallthrough]]; to mark it intentional.',
        'Do not add or remove elements of a container while a range-for is iterating over it.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is the difference between for (auto x : v) and for (auto& x : v)?',
          answer:
            'The first copies each element, so changes do not affect the container and large objects are slow to copy. The second binds a reference, so you can modify the elements in place and avoid copies. Add const (const auto&) when you only read.'
        },
        {
          level: 'Intermediate',
          question: 'What is an if statement with an initializer?',
          answer:
            'A C++17 form, if (init; condition), that declares a variable scoped to the if and else branches. It keeps temporaries such as an iterator or lock out of the surrounding scope.'
        }
      ],
      questions: [
        {
          id: 'q-2.3-1',
          topicId: '2.3',
          type: 'fill-blank',
          level: 'Beginner',
          prompt: 'To iterate over a `vector<string> v` without copying elements and without allowing modifications, write `for (_____ x : v)`.',
          acceptedAnswers: ['const auto&', 'const string&', 'const std::string&'],
          wordBank: ['const auto&', 'auto', 'auto*', 'mutable auto'],
          explanation: 'Using const auto& binds a const reference to each element, avoiding copies while preventing mutation.'
        }
      ]
    },
    {
      id: '2.4',
      number: '2.4',
      title: 'Functions, Lambdas and Default Arguments',
      level: 'Intermediate',
      levels: ['Beginner', 'Intermediate'],
      priority: 'Good to Know',
      pdfPage: 29,
      quickAnswer:
        'Functions can have default arguments, be overloaded, and take parameters by value, reference or pointer. A lambda is an unnamed function you can define on the spot, ideal for sort comparators.',
      tables: [
        {
          title: 'C++ Lambda Capture Clauses',
          headers: ['Capture', 'Meaning'],
          rows: [
            ['[]', 'Captures nothing'],
            ['[=]', 'Captures used variables by value'],
            ['[&]', 'Captures used variables by reference'],
            ['[x, &y]', 'x by value, y by reference']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'Default Arguments & const Reference',
          code: `int power(int base, int exp = 2) { // default argument
    return exp == 0 ? 1 : base * power(base, exp - 1);
}
double mean(const vector<int>& v) { // const ref: no copy, no change
    return accumulate(v.begin(), v.end(), 0.0) / v.size();
}`,
          output: `9 1024 3 5 15 9`
        }
      ],
      mustRemember: [
        'Pass large objects as const T& to avoid copying while preventing changes.',
        'Default arguments go at the end of the parameter list.',
        'A lambda that captures by reference must not outlive the variables it refers to.'
      ],
      questions: [
        {
          id: 'q-2.4-1',
          topicId: '2.4',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'What does the lambda capture list `[x, &y]` mean in C++?',
          options: [
            'Both x and y are captured by reference',
            'x is captured by value (copied), while y is captured by reference',
            'x is a pointer and y is a bitwise AND',
            'Neither variable can be accessed inside the lambda body'
          ],
          correctOptionIndexes: [1],
          explanation: 'In a lambda capture clause, bare variable names (x) are captured by value, while [&y] captures y by reference.'
        }
      ]
    },
    {
      id: '2.5',
      number: '2.5',
      title: 'Arrays, Vectors and Strings',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 29,
      quickAnswer:
        'Prefer std::vector over raw arrays: it grows automatically, knows its size, and cleans up after itself. Use std::string for text. Raw arrays are fixed-size and decay to pointers when passed to functions.',
      tables: [
        {
          title: 'C Array vs std::array vs std::vector',
          headers: ['Feature', 'C array int a[5]', 'std::array<int,5>', 'std::vector<int>'],
          rows: [
            ['Size', 'Fixed at compile time', 'Fixed at compile time', 'Grows at run time'],
            ['Knows its size', 'No (sizeof trick only in scope)', 'Yes, .size()', 'Yes, .size()'],
            ['Bounds check', 'None', '.at(i)', '.at(i) throws out_of_range'],
            ['Memory', 'Stack', 'Stack', 'Heap (buffer)']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'std::vector & std::string Operations',
          code: `vector<int> v = {5, 2, 9};
v.push_back(7);                // amortised O(1)
v.insert(v.begin() + 1, 4);    // O(n): shifts later elements
v.pop_back();                  // remove 7
int last = v.back();
vector<vector<int>> grid(3, vector<int>(4, 0)); // 3 x 4, all zeros
string s = "interview";
s.push_back('!');`,
          output: `5 4 2 9 9 3x4 5 168`
        }
      ],
      commonMistakes: [
        'v.size() - 1 on an empty vector underflows to a huge unsigned number.',
        'Keeping an iterator or reference across push_back: growth can reallocate the buffer and invalidate it.',
        'Calling reserve(n) and then using v[i]: reserving changes capacity, not size.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What happens when a vector runs out of capacity?',
          answer:
            'It allocates a larger buffer (commonly 1.5x or 2x), moves or copies the elements across, frees the old buffer, and invalidates existing iterators and references. This is why push_back is amortised O(1) but a single call can cost O(n).'
        },
        {
          level: 'Beginner',
          question: 'What is the difference between v[i] and v.at(i)?',
          answer:
            'v[i] does no bounds check (out-of-range is undefined behavior). v.at(i) checks and throws std::out_of_range.'
        }
      ],
      mustRemember: [
        'push_back is amortised O(1), but reallocations invalidate all existing pointers, references, and iterators into the vector.',
        'v.reserve(n) allocates capacity without changing v.size(); use v.resize(n) if you want n default-constructed elements.',
        'v.at(i) performs bounds checking; v[i] does not.'
      ],
      questions: [
        {
          id: 'q-2.5-1',
          topicId: '2.5',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'What happens if you call `v.reserve(10)` on an empty `std::vector<int> v` and then inspect `v.size()`?',
          options: [
            'v.size() is 10 and all elements are initialized to 0',
            'v.size() is still 0; reserve(10) only changes capacity, not size',
            'It throws std::out_of_range',
            'It shrinks the vector to 0 capacity'
          ],
          correctOptionIndexes: [1],
          explanation: 'reserve(n) pre-allocates heap capacity to avoid reallocations, but size() remains 0 until elements are added or resize(n) is called.'
        }
      ]
    },
    {
      id: '2.6',
      number: '2.6',
      title: 'Pointers, References and const',
      level: 'Intermediate',
      priority: 'Must Know',
      pdfPage: 30,
      quickAnswer:
        'Pointers store addresses and support arithmetic; references are aliases. The tricky part is const with pointers: read the declaration from right to left.',
      formulas: [
        {
          id: 'f-2.6-ptr-math',
          label: 'Pointer Arithmetic & Right-to-Left const Rule',
          expression: 'arr[i] ≡ *(arr + i)   |   Addr(p + k) = Addr(p) + k × sizeof(*p)   |   const int* const p ⇒ const pointer to const int',
          explanation:
            'Adding 1 to a pointer advances the address by sizeof(*p) bytes (e.g., 4 bytes for int*), not 1 byte.'
        }
      ],
      tables: [
        {
          title: 'Reading const Pointer Declarations Right-to-Left',
          headers: ['Declaration', 'Reads as', 'You can…'],
          rows: [
            ['const int* p', 'pointer to a const int', 'repoint p, but not change *p'],
            ['int* const p', 'const pointer to an int', 'change *p, but not repoint p'],
            ['const int* const p', 'const pointer to a const int', 'neither']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'Pointer Arithmetic & const Pointers',
          code: `int a[] = {10, 20, 30};
int* p = a;                        // array decays to &a[0]
cout << *(p + 2) << " " << p[1];   // 30 20: same as a[2], a[1]
const int* cp = &a[0];             // cannot write through cp
int* const fixed = &a[1];          // cannot be repointed
*fixed = 25;
cout << " " << a[1] << " " << (&a[2] - &a[0]); // 25 2`,
          output: `30 20 25 2`
        }
      ],
      commonMistakes: [
        'Using sizeof(arr) on an array parameter: it returns the pointer size, because the array decayed.',
        'int* p, q; declares q as a plain int, not a pointer.',
        'Returning a pointer or reference to a local variable.'
      ],
      interviewCorner: [
        {
          level: 'Intermediate',
          question: 'What does const int* const p mean?',
          answer:
            'p is a constant pointer to a constant integer: you can neither change what it points to nor change the integer through it. Read right to left: “p is a const pointer to const int”.'
        },
        {
          level: 'Intermediate',
          question: 'Why does sizeof(arr) give the wrong size inside a function?',
          answer:
            'A raw array parameter decays to a pointer, so sizeof returns the size of the pointer. Pass the length separately, or use std::vector, std::array or a reference to an array.'
        }
      ],
      mustRemember: [
        'p + 1 moves by sizeof(*p) bytes, not by one byte.',
        'arr[i] is defined as *(arr + i).',
        'Use nullptr, not NULL or 0, for null pointers.'
      ],
      questions: [
        {
          id: 'q-2.6-1',
          topicId: '2.6',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'With `int* const p = &x;`, which operation is allowed and which is forbidden?',
          options: [
            'You can repoint p = &y, but you cannot modify *p = 99',
            'You can modify *p = 99, but you cannot repoint p = &y',
            'Neither *p nor p can be modified',
            'Both *p and p can be freely modified'
          ],
          correctOptionIndexes: [1],
          explanation: 'Reading right-to-left: `p` is a `const` pointer (`* const`) to an `int`. The pointer address is fixed, but the int value `*p` is mutable.'
        }
      ]
    },
    {
      id: '2.7',
      number: '2.7',
      title: 'Classes, Constructors and Destructors',
      level: 'Intermediate',
      priority: 'Must Know',
      pdfPage: 31,
      quickAnswer:
        'A class bundles data and the functions that work on it. A constructor initialises an object, a destructor runs automatically when it dies, and the copy constructor defines what copying means. Members are private by default in a class, public by default in a struct.',
      tables: [
        {
          title: 'Resource Management Rules in C++',
          headers: ['Rule', 'Meaning'],
          rows: [
            ['Rule of Three', 'If you write a destructor, copy constructor or copy assignment, you almost certainly need all three'],
            ['Rule of Five', 'Add the move constructor and move assignment when you manage a resource'],
            ['Rule of Zero', 'Best: hold resources in vector, string or smart pointers and write none of them']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'Deep Copy & Copy-and-Swap Buffer Class',
          code: `class Buffer {
    int* data;
    size_t n;
public:
    Buffer(size_t size) : data(new int[size]()), n(size) {} // initializer list
    Buffer(const Buffer& o) : data(new int[o.n]), n(o.n) {  // deep copy
        copy(o.data, o.data + n, data);
    }
    Buffer& operator=(Buffer o) {                           // copy-and-swap
        swap(data, o.data);
        swap(n, o.n);
        return *this;
    }
    ~Buffer() { delete[] data; }                            // release the memory
    int& at(size_t i) { return data[i]; }
};`,
          output: `7 9`
        }
      ],
      mustRemember: [
        'Members are initialised in declaration order, not in the order written in the initializer list.',
        'const and reference members must be set in the initializer list.',
        'A shallow copy copies the pointer, so two objects free the same memory (double delete). A deep copy copies the data.',
        'Mark single-argument constructors explicit to block surprising implicit conversions.'
      ],
      interviewCorner: [
        {
          level: 'Intermediate',
          question: 'Why use an initializer list?',
          answer:
            'It constructs members directly with the right value instead of default-constructing and then assigning. It is mandatory for const members, reference members and members without a default constructor.'
        },
        {
          level: 'Intermediate',
          question: 'What is the Rule of Three (and Five, and Zero)?',
          answer:
            'If a class manages a resource and needs a custom destructor, copy constructor or copy assignment, it needs all three. C++11 adds the move constructor and move assignment (Rule of Five). The Rule of Zero says to avoid raw resources so the compiler-generated versions are correct.'
        },
        {
          level: 'Intermediate',
          question: 'What is the difference between a shallow and a deep copy?',
          answer:
            'A shallow copy duplicates member values, including pointer addresses, so both objects share the same resource. A deep copy allocates new resources and copies the pointed-to data, so objects are independent.'
        }
      ],
      questions: [
        {
          id: 'q-2.7-1',
          topicId: '2.7',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'In what order are class data members initialized when using a constructor initializer list in C++?',
          options: [
            'In the exact left-to-right order written in the constructor initializer list',
            'In the order the members are declared inside the class definition',
            'Alphabetical order by member variable name',
            'Primitive types first, followed by class objects'
          ],
          correctOptionIndexes: [1],
          explanation:
            'C++ always initializes class members in the order they are declared in the class body, regardless of the order listed in the initializer list.'
        }
      ]
    },
    {
      id: '2.8',
      number: '2.8',
      title: 'Dynamic Memory and Smart Pointers',
      level: 'Intermediate',
      priority: 'Must Know',
      pdfPage: 33,
      quickAnswer:
        'RAII (Resource Acquisition Is Initialisation) ties a resource’s lifetime to an object’s: acquire in the constructor, release in the destructor. Smart pointers apply RAII to heap memory so you rarely write delete.',
      tables: [
        {
          title: 'C++ Smart Pointers Compared',
          headers: ['Smart pointer', 'Ownership', 'Copyable', 'Use it for'],
          rows: [
            ['unique_ptr<T>', 'Single owner', 'No (move only)', 'Default choice; zero overhead'],
            ['shared_ptr<T>', 'Shared, reference-counted', 'Yes', 'Genuinely shared ownership'],
            ['weak_ptr<T>', 'Non-owning observer', 'Yes', 'Breaking shared_ptr cycles, caches']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'unique_ptr, shared_ptr & weak_ptr',
          code: `auto u = make_unique<int>(10);
auto u2 = move(u);              // ownership moves; u is now null
auto s1 = make_shared<int>(20);
auto s2 = s1;                   // two owners: count = 2
weak_ptr<int> w = s1;           // does not increase the count
cout << (u == nullptr) << " " << s1.use_count() << " "
     << *s2 << " " << w.expired() << " " << *u2;`,
          output: `1 2 20 0 10`
        }
      ],
      commonMistakes: [
        'Creating two shared_ptrs from the same raw pointer: each thinks it owns it and both delete it.',
        'shared_ptr cycles (A holds B, B holds A) never reach zero and leak; make one side a weak_ptr.',
        'Mixing allocation and release styles: new with delete, new[] with delete[], malloc with free.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is RAII?',
          answer:
            'A design where acquiring a resource happens in a constructor and releasing it in the destructor. Because destructors run automatically, even when exceptions are thrown, resources such as memory, files and locks are always released.'
        },
        {
          level: 'Intermediate',
          question: 'unique_ptr versus shared_ptr?',
          answer:
            'unique_ptr has exactly one owner, cannot be copied, and costs nothing extra. shared_ptr keeps a reference count so several owners can share an object; the object is destroyed when the last owner goes away.'
        },
        {
          level: 'Beginner',
          question: 'What is the difference between new / delete and malloc / free?',
          answer:
            'new allocates and calls the constructor, returns a typed pointer, and throws bad_alloc on failure. malloc only allocates raw bytes, returns void*, and returns NULL on failure. delete calls the destructor; free does not.'
        }
      ],
      mustRemember: [
        'Default to unique_ptr; use shared_ptr only when ownership is genuinely shared.',
        'Break circular shared_ptr references using weak_ptr.',
        'Never mix new/delete with malloc/free, or new[] with plain delete.'
      ],
      questions: [
        {
          id: 'q-2.8-1',
          topicId: '2.8',
          type: 'fill-blank',
          level: 'Intermediate',
          prompt: 'When two objects hold `shared_ptr` references to each other (a cycle), their reference counts never reach zero. You should change one link to a `_____` to break the cycle.',
          acceptedAnswers: ['weak_ptr', 'std::weak_ptr'],
          wordBank: ['weak_ptr', 'unique_ptr', 'auto_ptr', 'raw_ptr'],
          explanation: 'weak_ptr is a non-owning observer that does not increment the shared reference count, breaking reference cycles.'
        }
      ]
    },
    {
      id: '2.9',
      number: '2.9',
      title: 'STL Containers',
      level: 'Intermediate',
      levels: ['Beginner', 'Intermediate'],
      priority: 'Must Know',
      pdfPage: 34,
      quickAnswer:
        'The Standard Template Library provides ready-made containers. Pick by the operations you need: vector by default, unordered_map for fast lookups, map/set when you need sorted order, priority_queue for the largest or smallest item.',
      tables: [
        {
          title: 'STL Container Complexity & Structure',
          headers: ['Container', 'Typical structure', 'Key operations'],
          rows: [
            ['vector', 'Dynamic array', 'Index O(1); push_back amortised O(1); middle insert/erase O(n)'],
            ['deque', 'Chunked array', 'Push/pop at both ends O(1); index O(1)'],
            ['list', 'Doubly linked list', 'Insert/erase O(1) at a known position; no indexing'],
            ['stack, queue', 'Adapters over deque', 'push, pop, top or front all O(1)'],
            ['priority_queue', 'Binary heap in a vector', 'top O(1); push, pop O(log n); max-heap by default'],
            ['set, map', 'Balanced tree (red-black)', 'Find, insert, erase O(log n); sorted by key'],
            ['unordered_set, unordered_map', 'Hash table', 'Average O(1); worst case O(n)']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'STL Containers in Action',
          code: `stack<int> st; st.push(1); st.push(2);                      // top() is 2
queue<int> q; q.push(1); q.push(2);                         // front() is 1
priority_queue<int> maxH; maxH.push(5); maxH.push(9);       // top() is 9
priority_queue<int, vector<int>, greater<int>> minH;        // min-heap
minH.push(5); minH.push(2);                                 // top() is 2
map<string, int> m; m["b"] = 2; m["a"] = 1;                 // iterates in key order`,
          output: `2 1 9 2 a1 3 2`
        }
      ],
      commonMistakes: [
        'm[k] inserts a default value when k is missing. To only look up, use find, count or at.',
        'Erasing from a container inside a range-for over the same container invalidates the iterator; use the iterator returned by erase.',
        'unordered_map has no built-in hash for pair; supply your own hash or use map.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'When would you use map instead of unordered_map?',
          answer:
            'Use map when you need keys in sorted order, range queries (lower_bound), or guaranteed O(log n) worst case. Use unordered_map for the fastest average lookups when order does not matter.'
        },
        {
          level: 'Intermediate',
          question: 'How does priority_queue work, and how do you make it a min-heap?',
          answer:
            'It is a binary heap stored in a vector, with the largest element at the top. Pass greater<T> as the comparator for a min-heap: priority_queue<int, vector<int>, greater<int>>.'
        }
      ],
      mustRemember: [
        'C++ priority_queue is a max-heap by default (unlike Java PriorityQueue which is a min-heap).',
        'Reading m[k] on a map or unordered_map silently inserts key k with a default value if absent.',
        'std::map and std::set use balanced red-black trees with O(log n) operations.'
      ],
      questions: [
        {
          id: 'q-2.9-1',
          topicId: '2.9',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'What is a common side effect of checking `if (m["alice"] == 1)` on a `std::map<string, int> m` when `"alice"` is not yet in the map?',
          options: [
            'It throws std::out_of_range',
            'operator[] silently inserts the key "alice" with a default value of 0, increasing m.size() by 1',
            'It returns nullptr without modifying the map',
            'It causes a segmentation fault'
          ],
          correctOptionIndexes: [1],
          explanation:
            'In C++ std::map and std::unordered_map, operator[] inserts the key with a value-initialized default (0) if it is missing. Use m.find(k) or m.count(k) to check existence without inserting.'
        }
      ]
    },
    {
      id: '2.10',
      number: '2.10',
      title: 'STL Algorithms and Iterators',
      level: 'Intermediate',
      levels: ['Beginner', 'Intermediate'],
      priority: 'Must Know',
      pdfPage: 35,
      quickAnswer:
        '<algorithm> and <numeric> work on iterator ranges [begin, end): the end iterator points one past the last element. Learn sort, lower_bound, reverse, unique, accumulate and max_element; they cover most interview needs.',
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'sort, lower_bound, unique & accumulate',
          code: `vector<int> v = {5, 2, 9, 1, 7, 2};
sort(v.begin(), v.end());                      // 1 2 2 5 7 9
auto it = lower_bound(v.begin(), v.end(), 5);  // first element >= 5
int idx = it - v.begin();                      // index 3
v.erase(unique(v.begin(), v.end()), v.end());  // drop duplicates: 1 2 5 7 9
int sum = accumulate(v.begin(), v.end(), 0);   // 24`,
          output: `3 24 9 9 c`
        }
      ],
      mustRemember: [
        'Ranges are half-open: [begin, end).',
        'lower_bound is the first element >= x; upper_bound is the first element > x.',
        'sort needs random access (vector, array, deque). A list has its own list.sort().',
        'The comparator must be a strict weak ordering: use < or >, never <=.'
      ],
      questions: [
        {
          id: 'q-2.10-1',
          topicId: '2.10',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'In a sorted vector, what is the difference between `lower_bound(v.begin(), v.end(), x)` and `upper_bound(v.begin(), v.end(), x)`?',
          options: [
            'lower_bound finds the first element >= x; upper_bound finds the first element > x',
            'lower_bound finds the first element < x; upper_bound finds the first element >= x',
            'lower_bound runs in O(n) while upper_bound runs in O(log n)',
            'There is no difference on sorted arrays'
          ],
          correctOptionIndexes: [0],
          explanation: 'lower_bound returns an iterator to the first element greater than or equal to x (>= x), whereas upper_bound returns the first element strictly greater than x (> x).'
        }
      ]
    },
    {
      id: '2.11',
      number: '2.11',
      title: 'Common Coding Syntax Cheat Sheet',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 36,
      quickAnswer:
        'The small idioms that appear in almost every coding round. Memorise this page and you will stop losing minutes to syntax.',
      tables: [
        {
          title: 'High-Frequency C++17 Interview Idioms',
          headers: ['I want to…', 'C++'],
          rows: [
            ['Largest and smallest int', 'INT_MAX, INT_MIN (<climits>); LLONG_MAX for long long'],
            ['Max or min of two values', 'max(a, b), min(a, b) (both arguments must have the same type)'],
            ['Vector of n zeros or -1s', 'vector<int> v(n, 0); , fill(v.begin(), v.end(), -1);'],
            ['2D grid, r rows and c columns', 'vector<vector<int>> g(r, vector<int>(c));'],
            ['Sort descending', 'sort(v.begin(), v.end(), greater<int>());'],
            ['Min-heap', 'priority_queue<int, vector<int>, greater<int>>'],
            ['Greatest common divisor', 'gcd(a, b) (C++17, <numeric>)'],
            ['Count set bits', '__builtin_popcount(x) (GCC and Clang)'],
            ['Substring present?', 's.find("ab") != string::npos'],
            ['Char to digit and back', "c - '0', char('0' + d)"]
          ]
        }
      ],
      mustRemember: [
        'Use 0LL as the initial value in accumulate(v.begin(), v.end(), 0LL) when summing into a 64-bit integer.',
        's.find("ab") returns string::npos when the substring is absent.',
        '<bits/stdc++.h> is convenient for coding tests, but production code should include only specific headers.'
      ],
      questions: [
        {
          id: 'q-2.11-1',
          topicId: '2.11',
          type: 'fill-blank',
          level: 'Beginner',
          prompt: 'When `std::string::find` fails to locate a substring, it returns the constant `string::_____`.',
          acceptedAnswers: ['npos'],
          wordBank: ['npos', 'end', 'null', 'eof'],
          explanation: 'std::string::find returns std::string::npos when the searched substring is not found.'
        }
      ]
    },
    {
      id: '2.12',
      number: '2.12',
      title: 'Templates and Move Semantics at a Glance',
      level: 'Advanced',
      priority: 'Good to Know',
      pdfPage: 37,
      quickAnswer:
        'Templates let one function or class work for many types, resolved at compile time. Move semantics let an object hand over its resources instead of copying them, which makes returning and passing large objects cheap.',
      tables: [
        {
          title: 'Copy vs Move Semantics',
          headers: ['Aspect', 'Copy', 'Move'],
          rows: [
            ['Source object afterwards', 'Unchanged', 'Valid but unspecified'],
            ['Cost for a vector of n items', 'O(n)', 'O(1) (pointer swap)'],
            ['Triggered by', 'T b = a;', 'T b = std::move(a); or returning a temporary']
          ]
        }
      ],
      interviewCorner: [
        {
          level: 'Advanced',
          question: 'What does std::move actually do?',
          answer:
            'It does not move anything. It is a cast that turns its argument into an rvalue reference, which allows a move constructor or move assignment to be chosen. The actual stealing happens inside those functions.'
        },
        {
          level: 'Intermediate',
          question: 'Template or macro?',
          answer:
            'Templates are type-checked, scoped and debuggable. Macros are plain text substitution with no type safety and surprising side effects, so prefer templates, constexpr and inline functions.'
        }
      ],
      mustRemember: [
        'std::move is purely an rvalue-reference cast; the move constructor or move assignment operator performs the actual pointer transfer.',
        'Moving a std::vector takes O(1) time by swapping internal buffer pointers.',
        'After being moved from, an object remains in a valid but unspecified state.'
      ],
      questions: [
        {
          id: 'q-2.12-1',
          topicId: '2.12',
          type: 'mcq',
          level: 'Advanced',
          prompt: 'What does `std::move(x)` actually do at run time?',
          options: [
            'It copies every byte of x to a new heap address and zeros out x',
            'Nothing at run time—it is a compile-time cast to an rvalue reference (T&&) that enables a move constructor or move assignment to be selected',
            'It deallocates x immediately like delete',
            'It pins x in CPU cache registers'
          ],
          correctOptionIndexes: [1],
          explanation:
            'std::move performs no data movement itself; it casts its argument to an rvalue reference so overload resolution selects the move constructor/assignment.'
        }
      ]
    },
    {
      id: '2.13',
      number: '2.13',
      title: 'Frequently Asked C++ Interview Questions',
      level: 'Intermediate',
      priority: 'Must Know',
      pdfPage: 38,
      quickAnswer:
        'These rapid-fire C++ questions come up again and again: struct vs class, nullptr vs NULL, virtual functions & vtables, pure virtual functions, virtual destructors, object slicing, undefined behavior, and RVO.',
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'Virtual Dispatch & Virtual Destructor Order',
          code: `struct Base {
    virtual void hello() { cout << "Base "; }
    virtual ~Base() { cout << "~Base "; } // virtual destructor
};
struct Derived : Base {
    void hello() override { cout << "Derived "; }
    ~Derived() override { cout << "~Derived "; }
};`,
          output: `Derived ~Derived ~Base`
        }
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is the difference between struct and class in C++?',
          answer:
            'Only the defaults: members and inheritance are public in a struct and private in a class. Everything else is identical.'
        },
        {
          level: 'Beginner',
          question: 'What is the difference between nullptr and NULL?',
          answer:
            'NULL is a macro for 0, so it is an integer and can pick the wrong overload. nullptr has its own type (std::nullptr_t) and converts only to pointer types.'
        },
        {
          level: 'Intermediate',
          question: 'What is a virtual function and how does it work?',
          answer:
            'A virtual function is resolved at run time by the object’s real type. Each class with virtual functions has a table of function pointers (vtable); each object holds a hidden pointer (vptr) to its class’s table.'
        },
        {
          level: 'Intermediate',
          question: 'Why should a base class destructor be virtual?',
          answer:
            'If you delete a derived object through a base pointer and the destructor is not virtual, only the base destructor runs: the derived part leaks and behavior is undefined.'
        },
        {
          level: 'Intermediate',
          question: 'What is object slicing?',
          answer:
            'Assigning or passing a derived object by value to a base type copies only the base part, so the derived data and overrides are lost. Pass by pointer or reference to keep polymorphism.'
        },
        {
          level: 'Advanced',
          question: 'What happens if a virtual function is called inside a constructor?',
          answer:
            'The base-class version runs, not the derived override, because the derived part of the object has not been constructed yet. The same applies in destructors.'
        }
      ],
      mustRemember: [
        'Always make a polymorphic base class destructor virtual so deleting through a Base* destroys the Derived part.',
        'Pass polymorphic objects by pointer or reference to prevent object slicing.',
        'Each polymorphic class has a vtable; each object stores a hidden vptr.'
      ],
      questions: [
        {
          id: 'q-2.13-1',
          topicId: '2.13',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'What happens if you `delete` a `Derived` object through a `Base*` pointer when `Base` does NOT have a `virtual` destructor?',
          options: [
            'The compiler refuses to compile the delete statement',
            'Only the Base destructor runs, leaking Derived resources and causing undefined behavior',
            'Only the Derived destructor runs',
            'Both destructors still run in reverse order automatically'
          ],
          correctOptionIndexes: [1],
          explanation:
            'Without a virtual destructor in Base, deleting a Derived instance via a Base* invokes static dispatch, running only ~Base() and causing undefined behavior.'
        },
        {
          id: 'q-2.13-2',
          topicId: '2.13',
          type: 'fill-blank',
          level: 'Intermediate',
          prompt: 'Passing a `Derived` object by value to a function taking `Base b` copies only the base subobject and strips off derived members—a bug known as object _____.',
          acceptedAnswers: ['slicing'],
          wordBank: ['slicing', 'erasure', 'decay', 'shadowing'],
          explanation: 'Object slicing occurs when a derived object is copied by value into a base-type variable, losing its derived fields and vtable overrides.'
        }
      ]
    }
  ]
};

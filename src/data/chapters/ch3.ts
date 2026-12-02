import { ChapterData } from '../../types/handbook';

export const chapter3: ChapterData = {
  id: 'ch3',
  number: 3,
  title: 'Java Quick Reference',
  subtitle:
    'Syntax, strings, collections, exceptions, threads and the JVM, plus the questions Java interviewers ask most. Written for Java 17 and later.',
  pageRange: 'Pages 40–56',
  thirtySecondRevision: [
    'Program structure: class plus public static void main. Use BufferedReader for big input; Scanner for small.',
    '== compares references, equals compares contents. Integer caches −128 to 127. Always equals for strings and wrappers.',
    'String is immutable (pool, thread-safe, cached hash). StringBuilder for edits. split takes a regex.',
    'arr.length, str.length(), list.size(). Arrays.sort: dual-pivot quicksort for primitives, TimSort (stable) for objects.',
    'Override equals and hashCode together. static is per class; final means unchangeable. Java has no destructors.',
    'Checked exceptions must be handled or declared; finally runs even after return; use try-with-resources.',
    'ArrayList default list, HashMap default map, TreeMap sorted, ArrayDeque stack and queue, PriorityQueue is a min-heap.',
    'HashMap: buckets, load factor 0.75, treeifies at 8 entries per bucket. Never mutate keys.',
    'synchronized = lock plus visibility; volatile = visibility only; start() makes a thread, run() does not.',
    'JDK includes JRE includes JVM. Heap is shared, stacks are per thread. GC frees unreachable objects.'
  ],
  goDeeper: [
    {
      title: 'Java Programming for Beginners, Full Course (4 hours)',
      source: 'freeCodeCamp video',
      type: 'video',
      url: 'https://www.youtube.com/results?search_query=freeCodeCamp+Java+Programming+for+Beginners'
    },
    {
      title: 'The Java Tutorials',
      source: 'Oracle documentation',
      type: 'docs',
      url: 'https://docs.oracle.com/javase/tutorial/'
    }
  ],
  topics: [
    {
      id: '3.1',
      number: '3.1',
      title: 'Program Structure and Input/Output',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 40,
      quickAnswer:
        'Every Java program lives inside a class. Execution starts at public static void main(String[] args). The file name must match the public class it contains. Use Scanner for simple input and BufferedReader when the input is large.',
      codeSnapshots: [
        {
          language: 'java',
          label: 'Scanner Input & newline consumption',
          code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        sc.nextLine(); // consume the rest of that line
        String name = sc.nextLine(); // read a full line
        System.out.printf("n=%d, name=%s%n", n, name);
    }
}`,
          output: `n=42, name=Ada Lovelace`
        },
        {
          language: 'java',
          label: 'Fast I/O with BufferedReader & StringTokenizer',
          code: `BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
StringTokenizer st = new StringTokenizer(br.readLine());
int a = Integer.parseInt(st.nextToken());
int b = Integer.parseInt(st.nextToken());
System.out.println(a + b);`,
          output: `7`
        }
      ],
      mustRemember: [
        'public static void main(String[] args): public so the JVM can call it, static so no object is needed, void because it returns nothing, args carries command-line arguments.',
        'After nextInt(), call nextLine() once to clear the leftover newline before reading a line.',
        'Build large outputs in a StringBuilder and print once; thousands of println calls are slow.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'Why is main declared public static void?',
          answer:
            'The JVM must be able to call it from outside the class (public) before any object exists (static), and it expects no return value (void).'
        },
        {
          level: 'Beginner',
          question: 'Can you overload main?',
          answer:
            'Yes, you can add other methods named main with different parameters, but the JVM only starts the program from the standard main(String[]) signature.'
        }
      ],
      questions: [
        {
          id: 'q-3.1-1',
          topicId: '3.1',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'Why must the Java `main` entry point be marked `static`?',
          options: [
            'So that subclasses cannot override it',
            'So the JVM can invoke it without instantiating an object of the class first',
            'So that all variables inside main are stored in the string pool',
            'So that the method executes on multiple threads simultaneously'
          ],
          correctOptionIndexes: [1],
          explanation: 'Marking main static allows the JVM to call it directly on the class at startup before any instance of the class exists.'
        }
      ]
    },
    {
      id: '3.2',
      number: '3.2',
      title: 'Data Types, Wrappers and Equality',
      level: 'Intermediate',
      levels: ['Beginner', 'Intermediate'],
      priority: 'Must Know',
      pdfPage: 41,
      quickAnswer:
        'Java has 8 primitive types (byte, short, int, long, float, double, char, boolean) and an object wrapper for each (Integer, Long, Double, Character, etc.). Collections hold only objects, so Java converts between the two automatically: autoboxing and unboxing.',
      codeSnapshots: [
        {
          language: 'java',
          label: 'Integer Cache (-128 to 127) & String Pool vs Heap',
          code: `Integer a = 127, b = 127, c = 128, d = 128;
System.out.println((a == b) + " " + (c == d) + " " + c.equals(d));
String s1 = "hi", s2 = "hi", s3 = new String("hi");
System.out.println((s1 == s2) + " " + (s1 == s3) + " " + s1.equals(s3));`,
          output: `true false true
true false true`
        }
      ],
      commonMistakes: [
        'Comparing wrapper objects or strings with ==. Use .equals().',
        'Unboxing a null wrapper: int x = nullInteger; throws NullPointerException.',
        'Forgetting the L on a large literal: long big = 3000000000; does not compile; write 3000000000L.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is autoboxing?',
          answer:
            'The automatic conversion between a primitive and its wrapper, such as int to Integer when adding to a List<Integer>. Unboxing is the reverse. It is convenient but allocates objects and can throw NullPointerException when unboxing null.'
        },
        {
          level: 'Intermediate',
          question: 'Why is new Integer(128) == new Integer(128) false but Integer.valueOf(127) == Integer.valueOf(127) true?',
          answer:
            'valueOf returns cached objects for −128 to 127, so both calls give the same reference. Values outside that range (and anything created with new) are separate objects. Always compare wrappers with equals.'
        }
      ],
      mustRemember: [
        '== on objects compares references; .equals() compares contents.',
        'Integer caches boxed values from -128 to 127.',
        'Unboxing a null wrapper reference throws NullPointerException.'
      ],
      questions: [
        {
          id: 'q-3.2-1',
          topicId: '3.2',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'In Java, given `Integer a = 127, b = 127, c = 128, d = 128;`, what do `(a == b)` and `(c == d)` evaluate to?',
          options: [
            'true and true',
            'true and false (because Integer caches values from -128 to 127)',
            'false and false',
            'false and true'
          ],
          correctOptionIndexes: [1],
          explanation:
            'Autoboxing uses Integer.valueOf(), which caches Integer instances in the range [-128, 127]. Thus a and b share the same cached reference (true), while c and d are distinct heap objects (false).'
        }
      ]
    },
    {
      id: '3.3',
      number: '3.3',
      title: 'Conditions, Loops and Methods in Java',
      level: 'Beginner',
      priority: 'Good to Know',
      pdfPage: 42,
      quickAnswer:
        'This section covers the Java-specific forms: the enhanced for, labeled break and continue, switch expressions (Java 14+), and methods with varargs. Java has no default arguments; you overload methods instead.',
      codeSnapshots: [
        {
          language: 'java',
          label: 'Varargs, Labeled Break & Switch Expression',
          code: `static int sum(int... nums) { // varargs: zero or more ints
    int s = 0;
    for (int n : nums) s += n;
    return s;
}`,
          output: `1 3 2 6 B Weekday`
        }
      ],
      mustRemember: [
        'Compare with equals inside conditions, not ==, for strings and wrappers.',
        'Prefer switch expressions (->): no fall-through and they return a value.',
        'Break out of nested loops with a labeled break rather than a flag variable.'
      ],
      questions: [
        {
          id: 'q-3.3-1',
          topicId: '3.3',
          type: 'fill-blank',
          level: 'Beginner',
          prompt: 'To immediately exit an outer nested loop labeled `outer:` in Java, use the statement `break _____;`.',
          acceptedAnswers: ['outer'],
          wordBank: ['outer', 'all', '2', 'loop'],
          explanation: 'A labeled break (`break outer;`) terminates the specified outer loop and all inner loops inside it.'
        }
      ]
    },
    {
      id: '3.4',
      number: '3.4',
      title: 'Strings and StringBuilder',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 44,
      quickAnswer:
        'String is immutable: every “change” creates a new object. For repeated edits use StringBuilder. String literals are stored in a shared string pool, which is why "hi" == "hi" is true but new String("hi") == "hi" is false.',
      tables: [
        {
          title: 'String vs StringBuilder vs StringBuffer',
          headers: ['Property', 'String', 'StringBuilder', 'StringBuffer'],
          rows: [
            ['Mutable', 'No', 'Yes', 'Yes'],
            ['Thread-safe', 'Yes (immutable)', 'No', 'Yes (synchronised)'],
            ['Speed for many edits', 'Slow', 'Fast', 'Slower than StringBuilder'],
            ['Use when', 'Fixed text, map keys', 'Building text in one thread', 'Legacy shared code']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'java',
          label: 'split, join & StringBuilder',
          code: `String s = "a,b,,c";
String[] parts = s.split(","); // ["a", "b", "", "c"]
String joined = String.join("-", parts);
StringBuilder sb = new StringBuilder();
for (int i = 0; i < 5; i++) sb.append(i).append(',');
sb.setLength(sb.length() - 1); // drop the trailing comma
sb.insert(0, "[").append("]");`,
          output: `4 a-b--c [0,1,2,3,4] 2`
        }
      ],
      commonMistakes: [
        'str.split(".") and split("|") treat the argument as a regex. Escape it: split("\\\\."), split("\\\\|").',
        'split drops trailing empty strings: "a,b,,".split(",") has length 2.',
        'Building a string with += inside a loop is O(n²) because each step copies the text.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'Why is String immutable in Java?',
          answer:
            'Immutability makes strings safe to share across threads, allows the string pool to reuse objects, lets hashCode be cached (fast map keys), and protects security-sensitive values such as file paths and connection details.'
        },
        {
          level: 'Beginner',
          question: 'What is the difference between String, StringBuilder and StringBuffer?',
          answer:
            'String is immutable. StringBuilder is mutable and fast but not thread-safe. StringBuffer is mutable and synchronised, so it is thread-safe but slower.'
        },
        {
          level: 'Intermediate',
          question: 'How many objects does new String("hi") create?',
          answer:
            'One object on the heap, plus the literal "hi" in the string pool if it was not already there. Call intern() to get the pooled instance.'
        }
      ],
      mustRemember: [
        'Use StringBuilder for string concatenation inside loops to avoid O(n²) copying.',
        'String.split() takes a regular expression, so "." and "|" must be escaped as "\\\\." and "\\\\|".',
        'Immutability enables the string pool, thread safety, and cached hashCodes.'
      ],
      questions: [
        {
          id: 'q-3.4-1',
          topicId: '3.4',
          type: 'multi-select',
          level: 'Intermediate',
          prompt: 'Why is `String` designed to be immutable in Java? (Select all that apply)',
          options: [
            'It allows the String Pool to safely share literal instances and save memory',
            'It makes String instances inherently thread-safe',
            'It allows String to cache its hashCode(), making it fast as a HashMap key',
            'It allows characters inside a String to be mutated in-place via s.charAt(0) = \'X\''
          ],
          correctOptionIndexes: [0, 1, 2],
          explanation:
            'String immutability enables the String Pool, thread safety, security, and hashCode caching. Characters cannot be mutated in-place.'
        }
      ]
    },
    {
      id: '3.5',
      number: '3.5',
      title: 'Arrays and the Arrays Class',
      level: 'Beginner',
      priority: 'Good to Know',
      pdfPage: 45,
      quickAnswer:
        'Java arrays are objects with a fixed length, a length field (no parentheses), and bounds checking. The java.util.Arrays helper class provides sorting, searching, copying and printing.',
      codeSnapshots: [
        {
          language: 'java',
          label: 'Arrays.sort, binarySearch & deepToString',
          code: `int[] a = {5, 2, 9, 1};
Arrays.sort(a);                             // [1, 2, 5, 9]
int pos = Arrays.binarySearch(a, 5);        // 2 (array must be sorted)
int[] copy = Arrays.copyOf(a, 6);           // pads with zeros
Integer[] boxed = {3, 1, 2};
Arrays.sort(boxed, Collections.reverseOrder());`,
          output: `[1, 2, 5, 9] 2 [1, 2, 5, 9, 0, 0]`
        }
      ],
      mustRemember: [
        'Length: arr.length (field), str.length() (method), list.size() (method).',
        'Arrays.sort on primitives uses dual-pivot quicksort (not stable). On objects it uses TimSort (stable).',
        'Printing an array with System.out.println(arr) shows an address; use Arrays.toString or Arrays.deepToString.',
        'Arrays.asList(arr) returns a fixed-size list backed by the array; List.of(...) returns an immutable list.'
      ],
      questions: [
        {
          id: 'q-3.5-1',
          topicId: '3.5',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'Which sorting algorithms does `Arrays.sort()` use in Java for primitive arrays versus object arrays?',
          options: [
            'Bubble sort for primitives; Merge sort for objects',
            'Dual-Pivot Quicksort (unstable) for primitives; TimSort (stable) for objects',
            'TimSort for primitives; HeapSort for objects',
            'Radix sort for both primitives and objects'
          ],
          correctOptionIndexes: [1],
          explanation:
            'Java uses Dual-Pivot Quicksort for primitive arrays (fast, in-place, unstable since primitives have no identity) and TimSort for object arrays (stable O(n log n)).'
        }
      ]
    },
    {
      id: '3.6',
      number: '3.6',
      title: 'Classes, Objects, static and final',
      level: 'Intermediate',
      levels: ['Beginner', 'Intermediate'],
      priority: 'Must Know',
      pdfPage: 46,
      quickAnswer:
        'A class is a blueprint; new creates an object from it. static members belong to the class and are shared by every object. final means “cannot change”: a final variable cannot be reassigned, a final method cannot be overridden, and a final class cannot be extended.',
      tables: [
        {
          title: 'Core java.lang.Object Methods',
          headers: ['Object method', 'What to know'],
          rows: [
            ['equals(Object)', 'Defaults to ==. Override for value equality'],
            ['hashCode()', 'Must be consistent with equals: equal objects need equal hash codes'],
            ['toString()', 'Defaults to ClassName@hash. Override for readable output'],
            ['getClass()', 'The runtime class; used in equals implementations']
          ]
        }
      ],
      mustRemember: [
        'If you override equals, override hashCode too, or HashMap and HashSet will misbehave.',
        'Java has no destructors. The garbage collector reclaims unreachable objects.',
        'Constructors are not inherited and cannot be static, final or abstract.',
        'this(...) calls another constructor in the same class; super(...) calls the parent constructor. Either must be the first statement.'
      ],
      questions: [
        {
          id: 'q-3.6-1',
          topicId: '3.6',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'What happens if you override `equals()` in a custom Java class used as a `HashMap` key, but forget to override `hashCode()`?',
          options: [
            'The Java compiler throws a syntax error',
            'Two logically equal objects may have different hash codes and land in different HashMap buckets, causing lookups to fail',
            'HashMap automatically switches to TreeMap',
            'hashCode() is automatically generated by bytecode reflection'
          ],
          correctOptionIndexes: [1],
          explanation:
            'The equals/hashCode contract requires equal objects to return the same hashCode. Without overriding hashCode(), two equal keys get distinct Object identity hashes and look up different buckets.'
        }
      ]
    },
    {
      id: '3.7',
      number: '3.7',
      title: 'Interfaces and Abstract Classes (Syntax)',
      level: 'Intermediate',
      priority: 'Must Know',
      pdfPage: 47,
      quickAnswer:
        'An interface declares what a class can do; an abstract class is a partly built class. A class can implement many interfaces but extend only one class.',
      codeSnapshots: [
        {
          language: 'java',
          label: 'Interface Default Method & Abstract Class',
          code: `interface Shape {
    double area();                    // abstract by default
    default String describe() {       // default method (Java 8+)
        return "Shape with area " + area();
    }
}
static abstract class Polygon implements Shape {
    protected final int sides;
    Polygon(int sides) { this.sides = sides; }
    abstract double perimeter();
}`,
          output: `Shape with area 12.0 14.0`
        }
      ],
      mustRemember: [
        'Interface methods are implicitly public abstract; interface fields are implicitly public static final.',
        'Since Java 8, interfaces may have default and static methods; since Java 9, private ones.',
        'An abstract class cannot be instantiated but can have constructors, fields and concrete methods.'
      ],
      questions: [
        {
          id: 'q-3.7-1',
          topicId: '3.7',
          type: 'fill-blank',
          level: 'Intermediate',
          prompt: 'All fields declared inside a Java `interface` are implicitly `public static _____`.',
          acceptedAnswers: ['final'],
          wordBank: ['final', 'volatile', 'transient', 'abstract'],
          explanation: 'Interface fields in Java are compile-time constants: implicitly public static final.'
        }
      ]
    },
    {
      id: '3.8',
      number: '3.8',
      title: 'Exception Handling',
      level: 'Intermediate',
      priority: 'Must Know',
      pdfPage: 47,
      quickAnswer:
        'An exception is an object describing an error that interrupts normal flow. You throw it, and a surrounding try / catch handles it. finally runs whether or not an exception occurred. Checked exceptions must be declared or caught; unchecked ones need not be.',
      tables: [
        {
          title: 'Java Throwable Categories',
          headers: ['Category', 'Examples', 'Compiler forces you to handle?'],
          rows: [
            ['Checked (extends Exception, not RuntimeException)', 'IOException, SQLException, InterruptedException', 'Yes: catch it or declare throws'],
            ['Unchecked (extends RuntimeException)', 'NullPointerException, ArrayIndexOutOfBoundsException, IllegalArgumentException', 'No'],
            ['Errors (extends Error)', 'OutOfMemoryError, StackOverflowError', 'No; usually not recoverable']
          ]
        }
      ],
      codeSnapshots: [
        {
          language: 'java',
          label: 'try / catch / finally & AutoCloseable',
          code: `static int parse(String s) {
    try {
        return Integer.parseInt(s);
    } catch (NumberFormatException e) { // most specific catch first
        return -1;
    } finally {
        System.out.print("done ");      // runs even though we return
    }
}`,
          output: `done 12
done -1`
        }
      ],
      mustRemember: [
        'Order catch blocks from most specific to most general, or the code will not compile.',
        'finally runs even after return. It does not run if the JVM exits (System.exit) or crashes.',
        'throw raises an exception; throws declares that a method might.',
        'Use try-with-resources for anything that implements AutoCloseable (files, connections). Resources close in reverse order.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is the difference between checked and unchecked exceptions?',
          answer:
            'Checked exceptions represent recoverable conditions outside the program’s control (like file or network failures), and the compiler forces you to handle or declare them. Unchecked exceptions (RuntimeException) signal programming bugs and need not be declared.'
        },
        {
          level: 'Intermediate',
          question: 'Will finally always execute?',
          answer:
            'Almost always: after normal completion, after a caught exception, and even after return. It will not run if the JVM terminates (System.exit, a fatal crash) or the thread is killed first.'
        }
      ],
      questions: [
        {
          id: 'q-3.8-1',
          topicId: '3.8',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'Does a `finally` block execute if the `try` block executes a `return` statement?',
          options: [
            'No, return exits the method immediately before finally can run',
            'Yes, finally executes even after a return statement in try or catch (unless the JVM exits via System.exit or crashes)',
            'Only if an exception was thrown before the return statement',
            'Only when using checked exceptions'
          ],
          correctOptionIndexes: [1],
          explanation: 'In Java, the finally block is guaranteed to execute even when try or catch executes a return statement.'
        }
      ]
    },
    {
      id: '3.9',
      number: '3.9',
      title: 'Collections Framework',
      level: 'Intermediate',
      levels: ['Beginner', 'Intermediate'],
      priority: 'Must Know',
      pdfPage: 48,
      quickAnswer:
        'The Collections Framework gives you ready-made data structures behind common interfaces. Program to the interface (List, Set, Map, Queue) and pick the implementation by the operations you need: ArrayList for indexed access, HashMap for fast lookup, TreeMap for sorted keys, ArrayDeque for stacks and queues.',
      formulas: [
        {
          id: 'f-3.9-hashmap',
          label: 'Java HashMap Bucket Index, Load Factor & Treeification Threshold',
          expression: 'spread(h) = h ^ (h >>> 16)   |   bucket = spread(h) & (n - 1)   |   Resize at size > capacity × 0.75   |   List → Red-Black Tree at ≥ 8 nodes (capacity ≥ 64)',
          interactiveType: 'hashmap-buckets',
          variables: [
            { symbol: 'n = 16', meaning: 'Default initial bucket array capacity (always a power of 2)' },
            { symbol: '0.75', meaning: 'Default load factor: table doubles when entries > 0.75 × capacity' },
            { symbol: '8 entries', meaning: 'TREEIFY_THRESHOLD: bucket linked list converts to O(log n) red-black tree' }
          ],
          explanation:
            'Java spreads high bits into low bits via XOR right-shift so (n - 1) bitmasking distributes keys evenly across buckets. Heavy collision chains upgrade from O(n) lists to O(log n) balanced trees.'
        }
      ],
      tables: [
        {
          title: 'Java Collections Complexity & Notes',
          headers: ['Implementation', 'Lookup', 'Add / remove', 'Notes'],
          rows: [
            ['ArrayList', 'get(i) O(1); contains O(n)', 'End: amortised O(1). Middle: O(n)', 'Backed by an array; default list'],
            ['LinkedList', 'O(n)', 'Ends O(1); index O(n) to reach', 'Rarely better than ArrayDeque or ArrayList'],
            ['HashMap, HashSet', 'Average O(1)', 'Average O(1)', 'No order; allows one null key'],
            ['LinkedHashMap', 'Average O(1)', 'Average O(1)', 'Keeps insertion order (or access order, for LRU caches)'],
            ['TreeMap, TreeSet', 'O(log n)', 'O(log n)', 'Sorted; red-black tree; supports ranges'],
            ['PriorityQueue', 'peek O(1)', 'offer, poll O(log n)', 'Min-heap by default; remove(Object) is O(n)'],
            ['ArrayDeque', 'Ends O(1)', 'Ends O(1)', 'Use as stack and queue. Better than legacy Stack']
          ]
        }
      ],
      commonMistakes: [
        'Removing from a list inside a for-each loop throws ConcurrentModificationException. Use Iterator.remove() or removeIf.',
        'Using a mutable object as a HashMap key and then changing it: the entry can no longer be found.',
        'list.remove(1) removes index 1; on a List<Integer> use list.remove(Integer.valueOf(1)) to remove the value.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'ArrayList versus LinkedList?',
          answer:
            'ArrayList is an array: O(1) indexed access and cache-friendly, but inserting or removing in the middle shifts elements (O(n)). LinkedList inserts and removes in O(1) once you hold the node, but reaching position i is O(n) and each node costs extra memory.'
        },
        {
          level: 'Beginner',
          question: 'HashMap versus Hashtable versus ConcurrentHashMap?',
          answer:
            'HashMap is unsynchronised and permits one null key. Hashtable is a legacy class with every method synchronised and no null keys or values. ConcurrentHashMap is thread-safe with fine-grained locking and much better concurrency; it also forbids null keys and values.'
        },
        {
          level: 'Intermediate',
          question: 'What is the difference between Comparable and Comparator?',
          answer:
            'Comparable defines a class’s single natural order through compareTo. Comparator is a separate object defining any other order through compare, so one class can be sorted in many ways.'
        }
      ],
      mustRemember: [
        'Map does not extend the Collection interface in Java.',
        'HashMap default capacity is 16, load factor is 0.75, and a bucket treeifies into a red-black tree at 8+ entries (when table capacity >= 64).',
        'Java PriorityQueue is a min-heap by default; pass Comparator.reverseOrder() for a max-heap.'
      ],
      questions: [
        {
          id: 'q-3.9-1',
          topicId: '3.9',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'In Java 8+, what happens inside a `HashMap` when a single bucket accumulates 8 or more colliding entries (and total table capacity is at least 64)?',
          options: [
            'The HashMap throws a BucketOverflowException',
            'The bucket’s linked list is converted into a balanced Red-Black Tree, improving worst-case lookup from O(n) to O(log n)',
            'Old entries in that bucket are evicted like an LRU cache',
            'The load factor is automatically reset to 1.0'
          ],
          correctOptionIndexes: [1],
          explanation:
            'When a bucket reaches 8 entries (and table capacity is at least 64), Java 8+ treeifies the bucket linked list into a red-black tree so worst-case lookup is O(log n).'
        },
        {
          id: 'q-3.9-2',
          topicId: '3.9',
          type: 'fill-blank',
          level: 'Intermediate',
          prompt: 'On a `List<Integer> list`, calling `list.remove(1)` removes the element at index 1. To remove the integer value `1`, you must pass `Integer._____(1)`.',
          acceptedAnswers: ['valueOf'],
          wordBank: ['valueOf', 'parseInt', 'toString', 'intValue'],
          explanation: 'List has two overloads: remove(int index) and remove(Object o). Passing Integer.valueOf(1) calls remove(Object).'
        }
      ]
    },
    {
      id: '3.10',
      number: '3.10',
      title: 'Generics, Lambdas and Streams',
      level: 'Intermediate',
      priority: 'Good to Know',
      pdfPage: 51,
      quickAnswer:
        'Generics let a class or method work with any type while the compiler checks types (List<String>). Lambdas are short anonymous functions, and streams process collections as a pipeline of operations: filter, map, collect.',
      tables: [
        {
          title: 'Core Java Functional Interfaces',
          headers: ['Functional interface', 'Method', 'Meaning'],
          rows: [
            ['Predicate<T>', 'boolean test(T)', 'A yes-or-no test'],
            ['Function<T,R>', 'R apply(T)', 'Transform a value'],
            ['Consumer<T>', 'void accept(T)', 'Use a value'],
            ['Supplier<T>', 'T get()', 'Produce a value'],
            ['Comparator<T>', 'int compare(T, T)', 'Define an order']
          ]
        }
      ],
      mustRemember: [
        'Streams are lazy: nothing runs until a terminal operation (collect, count, forEach, sum) is called.',
        'A stream can be used once. It does not modify its source collection.',
        'Type erasure: generic types exist only at compile time, so you cannot write new T() or List<int> (use List<Integer>).'
      ],
      questions: [
        {
          id: 'q-3.10-1',
          topicId: '3.10',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'Why can you NOT write `List<int>` or `new T()` in Java generics?',
          options: [
            'Because Java generics use type erasure at compile time, erasing type parameters to Object (or their bound)',
            'Because List is a final class',
            'Because Java does not support primitive int variables anywhere',
            'Because Streams only work on Strings'
          ],
          correctOptionIndexes: [0],
          explanation: 'Java implements generics via type erasure: generic type arguments exist at compile time and are erased to Object at run time.'
        }
      ]
    },
    {
      id: '3.11',
      number: '3.11',
      title: 'Multithreading Basics',
      level: 'Intermediate',
      levels: ['Intermediate', 'Advanced'],
      priority: 'Must Know',
      pdfPage: 52,
      quickAnswer:
        'A thread is an independent path of execution inside a process. Threads share the heap, so shared data needs protection. The central problem is the race condition: two threads read-modify-write the same variable and updates get lost.',
      tables: [
        {
          title: 'Java Concurrency Primitives',
          headers: ['Tool', 'Gives you', 'Does not give you'],
          rows: [
            ['synchronized', 'Mutual exclusion and visibility', 'Fine-grained control (no timeout, no try-lock)'],
            ['volatile', 'Visibility and ordering for one variable', 'Atomicity of counter++'],
            ['AtomicInteger', 'Lock-free atomic operations', 'Multi-variable consistency'],
            ['ReentrantLock', 'tryLock, timeouts, fairness', 'Automatic release (use finally)'],
            ['ExecutorService', 'A reusable pool of threads', 'Unlimited scalability']
          ]
        }
      ],
      mustRemember: [
        'start() creates a new thread and calls run() there. Calling run() directly just runs the code on the current thread.',
        'Prefer executors over creating threads by hand.',
        'Deadlock needs four conditions: mutual exclusion, hold-and-wait, no preemption and circular wait. Break one, for example by always taking locks in the same order.',
        'Java 21 adds virtual threads, lightweight threads that make blocking-style code scale to very many concurrent tasks.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is the difference between start() and run()?',
          answer:
            'start() asks the JVM to create a new thread, which then calls run(). Calling run() yourself executes it in the calling thread like any normal method, with no concurrency.'
        },
        {
          level: 'Intermediate',
          question: 'synchronized versus volatile?',
          answer:
            'synchronized gives mutual exclusion and visibility for a block of code. volatile guarantees only that reads see the latest write and prevents reordering around that variable; it does not make compound actions like count++ atomic.'
        },
        {
          level: 'Intermediate',
          question: 'Runnable versus Callable?',
          answer:
            'Runnable.run() returns nothing and cannot throw checked exceptions. Callable.call() returns a value and may throw; submit it to an executor to get a Future.'
        }
      ],
      questions: [
        {
          id: 'q-3.11-1',
          topicId: '3.11',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'Why is declaring `volatile int count = 0;` NOT sufficient to make `count++` thread-safe across multiple threads?',
          options: [
            'volatile variables cannot be modified after initialization',
            'volatile only guarantees memory visibility and ordering, not atomicity for compound read-modify-write operations like count++',
            'volatile only works on boolean variables',
            'volatile locks all threads permanently'
          ],
          correctOptionIndexes: [1],
          explanation:
            'count++ is a three-step read-modify-write operation. volatile ensures threads read the latest value, but two threads can still read the same value simultaneously and overwrite each other. Use AtomicInteger or synchronized.'
        }
      ]
    },
    {
      id: '3.12',
      number: '3.12',
      title: 'JVM, JRE and JDK',
      level: 'Intermediate',
      levels: ['Beginner', 'Intermediate'],
      priority: 'Must Know',
      pdfPage: 53,
      quickAnswer:
        'The JVM runs bytecode. The JRE is the JVM plus the standard libraries needed to run programs. The JDK is the JRE plus development tools such as javac. Modern distributions ship only the JDK, but the concept still appears in interviews.',
      formulas: [
        {
          id: 'f-3.12-jvm',
          label: 'Concentric Java Architecture & Generational GC Promotion Flow',
          expression: 'JDK ⊃ JRE ⊃ JVM   |   Heap: Young Gen [ Eden → Survivor S0/S1 (Minor GC) ] ──(aged)──► Old Gen (Major/Mixed GC)',
          interactiveType: 'jvm-architecture',
          explanation:
            'New objects allocate in Eden. Survivors of Minor GC move between Survivor spaces and eventually promote to Old Generation. Metaspace holds class metadata in native memory.'
        }
      ],
      tables: [
        {
          title: 'JVM Memory Areas',
          headers: ['JVM memory area', 'Holds', 'Shared by threads?'],
          rows: [
            ['Heap', 'All objects and arrays. Split into young (Eden, survivor spaces) and old generations', 'Yes'],
            ['Stack', 'One frame per method call: locals, parameters, return address', 'No: one per thread'],
            ['Metaspace (method area)', 'Class metadata, static variables, constant pool. Lives in native memory (replaced PermGen in Java 8)', 'Yes'],
            ['PC register, native stack', 'Current instruction; frames for native code', 'No']
          ]
        }
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is the difference between JDK, JRE and JVM?',
          answer:
            'The JVM executes bytecode. The JRE bundles the JVM with the standard libraries needed to run applications. The JDK adds development tools like the compiler and debugger on top of the JRE.'
        },
        {
          level: 'Intermediate',
          question: 'Which objects are eligible for garbage collection?',
          answer:
            'Objects that can no longer be reached from any GC root through a chain of references. Setting a variable to null only makes the object eligible if nothing else still references it.'
        }
      ],
      mustRemember: [
        'JDK = JRE + development tools (javac, jdb); JRE = JVM + standard libraries.',
        'Heap and Metaspace are shared across all threads; each thread has its own Stack and PC register.',
        'GC roots include local variables on thread stacks, static fields, and active native references.'
      ],
      questions: [
        {
          id: 'q-3.12-1',
          topicId: '3.12',
          type: 'multi-select',
          level: 'Intermediate',
          prompt: 'Which of the following JVM memory areas are SHARED across all threads? (Select all that apply)',
          options: [
            'Heap (Young & Old generations)',
            'Thread Call Stack (local variables & stack frames)',
            'Metaspace (class metadata, static variables, constant pool)',
            'Program Counter (PC) Register'
          ],
          correctOptionIndexes: [0, 2],
          explanation: 'The Heap and Metaspace are shared by all threads in the JVM process, while each thread has its own private Stack and PC register.'
        }
      ]
    },
    {
      id: '3.13',
      number: '3.13',
      title: 'Frequently Asked Java Interview Questions',
      level: 'Intermediate',
      priority: 'Must Know',
      pdfPage: 54,
      quickAnswer:
        'Short, high-frequency questions that did not fit into earlier topics, plus a verified example of the initialisation order that interviewers love.',
      codeSnapshots: [
        {
          language: 'java',
          label: 'Static & Instance Initialisation Order',
          code: `static class A {
    static { System.out.print("A-static "); }
    { System.out.print("A-init "); }
    A() { System.out.print("A-ctor "); }
}
static class B extends A {
    static { System.out.print("B-static "); }
    { System.out.print("B-init "); }
    B() { System.out.print("B-ctor "); }
}`,
          output: `A-static B-static A-init A-ctor B-init B-ctor`
        }
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is the difference between final, finally and finalize?',
          answer:
            'final is a modifier: constant variable, non-overridable method, non-extendable class. finally is the block that runs after try/catch. finalize() was a method called before garbage collection; it is deprecated.'
        },
        {
          level: 'Intermediate',
          question: 'In what order do static blocks, instance blocks and constructors run?',
          answer:
            'Parent static, child static (once, when the class loads), then for each new: parent instance initialisers and constructor, then child instance initialisers and constructor.'
        },
        {
          level: 'Intermediate',
          question: 'How do you create an immutable class?',
          answer:
            'Declare the class final, make all fields private final, set them only in the constructor, provide no setters, and defensively copy any mutable objects passed in or returned.'
        },
        {
          level: 'Intermediate',
          question: 'Arrays.asList versus List.of?',
          answer:
            'Arrays.asList returns a fixed-size list backed by the array (you can set but not add). List.of returns a truly immutable list and rejects null elements.'
        }
      ],
      mustRemember: [
        'Initialization order on new B(): A-static → B-static → A-init → A-ctor → B-init → B-ctor.',
        'A subclass cannot override a static method; declaring the same signature hides the parent static method.',
        'Use Java 16+ record types or final classes with defensive copies for immutability.'
      ],
      questions: [
        {
          id: 'q-3.13-1',
          topicId: '3.13',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'When `new B()` is called for the first time (where `class B extends A`), in what exact order do blocks and constructors execute?',
          options: [
            'A-ctor → B-ctor → A-static → B-static',
            'A-static → B-static → A-init → A-ctor → B-init → B-ctor',
            'B-static → A-static → B-init → B-ctor → A-init → A-ctor',
            'A-static → A-init → A-ctor → B-static → B-init → B-ctor'
          ],
          correctOptionIndexes: [1],
          explanation:
            'Class loading runs parent static then child static blocks once (A-static, B-static). Object instantiation then runs parent instance initializers and constructor (A-init, A-ctor) followed by child instance initializers and constructor (B-init, B-ctor).'
        }
      ]
    }
  ]
};

import { ChapterData } from '../../types/handbook';

export const chapter4: ChapterData = {
  id: 'ch4',
  number: 4,
  title: 'Object-Oriented Programming (OOPs)',
  subtitle:
    'The four pillars and the design ideas around them, each with a plain-English definition, a real-world analogy, side-by-side C++ and Java code, and the question interviewers ask.',
  pageRange: 'Pages 57–73',
  thirtySecondRevision: [
    'Four pillars: encapsulation (hide data), abstraction (hide complexity), inheritance (is-a reuse), polymorphism (one interface, many behaviors).',
    'Class is a blueprint, object is an instance. C++ objects can be on stack or heap; Java objects are on the heap.',
    'Overloading = same name, different parameters, compile time. Overriding = same signature in a subclass, run time. C++ needs virtual; use override and @Override.',
    'Constructors run base to derived; C++ destructors run derived to base. Not inherited, not virtual.',
    'Access: C++ has public, protected, private. Java adds package-private; Java protected includes the package.',
    'Interface = capability (many allowed). Abstract class = shared base (one allowed). Interfaces cannot hold instance state.',
    'Favor composition over inheritance unless it is a true is-a that fits everywhere.',
    'Aggregation: part outlives whole. Composition: part dies with whole.',
    'SOLID: one reason to change; extend without modifying; subtypes substitutable; small interfaces; depend on abstractions.',
    'Diamond problem: C++ virtual inheritance; Java forbids multiple class inheritance.'
  ],
  goDeeper: [
    {
      title: 'Intro to Object Oriented Programming, Crash Course (30 min)',
      source: 'freeCodeCamp video',
      type: 'video',
      url: 'https://www.youtube.com/results?search_query=freeCodeCamp+Intro+to+Object+Oriented+Programming+Crash+Course'
    },
    {
      title: 'Object-Oriented Programming in C++ (1.5 hours)',
      source: 'freeCodeCamp video',
      type: 'video',
      url: 'https://www.youtube.com/results?search_query=freeCodeCamp+Object+Oriented+Programming+C%2B%2B'
    }
  ],
  topics: [
    {
      id: '4.1',
      number: '4.1',
      title: 'The Big Picture: Four Pillars',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 57,
      quickAnswer:
        'Object-oriented programming organises software as objects that bundle data with the behavior that works on it. Interviews revolve around four ideas: encapsulation, abstraction, inheritance and polymorphism.',
      tables: [
        {
          title: 'The Four Pillars of OOP (A PIE)',
          headers: ['Pillar', 'One-line meaning', 'C++ mechanism', 'Java mechanism'],
          rows: [
            ['Encapsulation', 'Keep data private; expose a controlled interface', 'private / protected members, getters and setters', 'private fields, getters and setters'],
            ['Abstraction', 'Show what an object does, hide how', 'Abstract classes with pure virtual functions', 'abstract classes and interfaces'],
            ['Inheritance', 'A new class reuses and extends an existing one', 'class D : public B', 'class D extends B'],
            ['Polymorphism', 'One interface, many behaviors', 'virtual functions, overloading, templates', 'Overriding (default), overloading, generics']
          ]
        }
      ],
      mustRemember: [
        'Memory aid: A PIE: Abstraction, Polymorphism, Inheritance, Encapsulation.',
        'Encapsulation hides data; abstraction hides complexity.',
        'Inheritance models is-a; composition models has-a.',
        'Runtime polymorphism needs inheritance, an overridden method and a base-class reference.'
      ],
      questions: [
        {
          id: 'q-4.1-1',
          topicId: '4.1',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'Which concise distinction best separates Encapsulation from Abstraction?',
          options: [
            'Encapsulation hides data (implementation level via private fields); Abstraction hides complexity (design level via interfaces/abstract classes)',
            'Encapsulation is only in C++; Abstraction is only in Java',
            'Encapsulation requires multiple inheritance; Abstraction forbids methods',
            'They are identical terms for function overloading'
          ],
          correctOptionIndexes: [0],
          explanation:
            'Encapsulation hides internal data and enforces invariants via private fields and public methods. Abstraction hides implementation complexity behind a clean interface.'
        }
      ]
    },
    {
      id: '4.2',
      number: '4.2',
      title: 'Class and Object',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 58,
      quickAnswer:
        'A class is a blueprint that describes data (fields) and behavior (methods). An object is one concrete instance built from that blueprint, with its own copy of the data.',
      analogy:
        'A house plan is the class; each house built from it is an object. They share a design but have different owners, colors and furniture.',
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'C++ Object on the Stack',
          code: `class Dog {
public:
    string name;
    void bark() { cout << name << " barks"; }
};
int main() {
    Dog d; // object (on the stack)
    d.name = "Rex";
    d.bark();
}`,
          output: `Rex barks`
        },
        {
          language: 'java',
          label: 'Java Object on the Heap',
          code: `class Dog {
    String name;
    void bark() { System.out.print(name + " barks"); }
}
public class Main {
    public static void main(String[] args) {
        Dog d = new Dog(); // object (heap)
        d.name = "Rex";
        d.bark();
    }
}`,
          output: `Rex barks`
        }
      ],
      mustRemember: [
        'Class = blueprint (no memory for field data until instantiated). Object = instance.',
        'C++ objects can live on the stack, heap, or as members. Java objects always live on the heap.',
        'Each object has its own copy of instance fields; static members are shared.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is the difference between a class and an object?',
          answer:
            'A class is a template that defines the structure and behavior; an object is a runtime instance of that class occupying memory with its own field values. One class can produce many objects.'
        }
      ],
      questions: [
        {
          id: 'q-4.2-1',
          topicId: '4.2',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'Where do class instances (objects) live in memory in C++ versus Java?',
          options: [
            'In both C++ and Java, objects can only live on the call stack',
            'C++ objects can live on the stack, heap, or as direct members; Java objects always live on the heap',
            'Java objects live on the stack; C++ objects live only on the heap',
            'Objects do not occupy memory at run time'
          ],
          correctOptionIndexes: [1],
          explanation:
            'In C++, `Dog d;` allocates the object directly on the stack (or `new Dog()` on the heap). In Java, `new Dog()` allocates the object on the heap while the reference variable `d` lives on the stack.'
        }
      ]
    },
    {
      id: '4.3',
      number: '4.3',
      title: 'Encapsulation',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 59,
      quickAnswer:
        'Encapsulation bundles data and the methods that manipulate it, and restricts direct access to the data. Outside code goes through public methods, which can validate input and protect the object’s invariants.',
      analogy:
        'A medicine capsule or an ATM: you use the buttons and the slot, but you cannot reach in and take the cash. The machine decides what is allowed.',
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'C++ Encapsulated Account',
          code: `class Account {
    double balance = 0; // hidden
public:
    void deposit(double a) { if (a > 0) balance += a; }
    double get() const { return balance; }
};`,
          output: `100`
        },
        {
          language: 'java',
          label: 'Java Encapsulated Account',
          code: `class Account {
    private double balance = 0;
    void deposit(double a) { if (a > 0) balance += a; }
    double get() { return balance; }
}`,
          output: `100.0`
        }
      ],
      mustRemember: [
        'Make fields private; expose behavior through methods.',
        'Benefit: validation in one place, freedom to change the internals, fewer bugs.',
        'Encapsulation is data hiding plus bundling; it is implemented with access modifiers.'
      ],
      questions: [
        {
          id: 'q-4.3-1',
          topicId: '4.3',
          type: 'fill-blank',
          level: 'Beginner',
          prompt: 'Encapsulation protects an object’s rules (such as a non-negative account balance), which are formally called the object’s _____.',
          acceptedAnswers: ['invariants', 'invariant'],
          wordBank: ['invariants', 'polymorphs', 'destructors', 'statics'],
          explanation: 'Invariants are conditions that must always hold true for an object’s state (e.g., balance >= 0).'
        }
      ]
    },
    {
      id: '4.4',
      number: '4.4',
      title: 'Abstraction',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 59,
      quickAnswer:
        'Abstraction exposes only the essential operations and hides the implementation details. Callers depend on what something does, not how it does it.',
      analogy:
        'A car’s pedals and steering wheel. You drive without knowing how fuel injection works, and a different engine can sit underneath without changing how you drive.',
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'C++ Pure Virtual Interface',
          code: `struct Shape {
    virtual double area() const = 0;
    virtual ~Shape() = default;
};
struct Circle : Shape {
    double r;
    Circle(double r) : r(r) {}
    double area() const override { return 3.14 * r * r; }
};`,
          output: `12.56`
        }
      ],
      mustRemember: [
        'Achieved with abstract classes and interfaces (pure virtual functions in C++).',
        'Abstraction works at design level (what to expose); encapsulation at implementation level (how to protect data).',
        'You cannot instantiate an abstract type directly.'
      ],
      questions: [
        {
          id: 'q-4.4-1',
          topicId: '4.4',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'How do you declare a pure virtual function in C++ to make a class abstract?',
          options: [
            'abstract double area();',
            'virtual double area() const = 0;',
            'pure virtual double area();',
            'interface double area();'
          ],
          correctOptionIndexes: [1],
          explanation: 'In C++, appending `= 0` to a virtual function declaration (`virtual double area() const = 0;`) makes it a pure virtual function and the class abstract.'
        }
      ]
    },
    {
      id: '4.5',
      number: '4.5',
      title: 'Inheritance',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 60,
      quickAnswer:
        'Inheritance lets a derived (child) class acquire the fields and methods of a base (parent) class and add or change behavior. It models an is-a relationship: a Dog is an Animal.',
      tables: [
        {
          title: 'Inheritance Shapes in C++ and Java',
          headers: ['Type', 'Shape', 'C++', 'Java'],
          rows: [
            ['Single', 'B → D', 'Yes', 'Yes'],
            ['Multilevel', 'A → B → C', 'Yes', 'Yes'],
            ['Hierarchical', 'A → B and A → C', 'Yes', 'Yes'],
            ['Multiple', 'A and B → C', 'Yes (with classes)', 'Classes: no. Interfaces: yes']
          ]
        }
      ],
      deepDive: {
        title: 'The Diamond Problem',
        content:
          'If B and C both inherit from A, and D inherits from both B and C, then D gets two copies of A and calls to A’s members become ambiguous. C++ solves it with virtual inheritance (class B : virtual public A), which shares one copy of A. Java avoids the problem by allowing only one parent class; if two interfaces provide the same default method, the implementing class must override it to resolve the conflict.'
      },
      mustRemember: [
        'Use inheritance only when the relationship is truly is-a.',
        'Derived classes call the base constructor first (explicitly with super(...) in Java, or in the initializer list in C++).',
        'Private members are never directly accessible in the child. Use protected or accessors.',
        'Java: single class inheritance, multiple interfaces. C++: multiple inheritance with virtual inheritance to fix the diamond.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What is the diamond problem and how do C++ and Java handle it?',
          answer:
            'When a class inherits the same base through two paths, it can contain duplicate base members and ambiguous calls. C++ uses virtual inheritance to keep a single shared base. Java sidesteps it by forbidding multiple class inheritance and requiring an explicit override when two interfaces supply conflicting default methods.'
        }
      ],
      questions: [
        {
          id: 'q-4.5-1',
          topicId: '4.5',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'How does C++ resolve the Diamond Problem in multiple inheritance so that only one shared instance of the top base class `A` exists?',
          options: [
            'By marking the base class constructor static',
            'By using virtual inheritance (`class B : virtual public A` and `class C : virtual public A`)',
            'By deleting the base class destructor',
            'By using friend classes'
          ],
          correctOptionIndexes: [1],
          explanation: 'Virtual inheritance (`virtual public A`) ensures the most-derived class `D` contains only a single shared subobject of `A`.'
        }
      ]
    },
    {
      id: '4.6',
      number: '4.6',
      title: 'Polymorphism',
      level: 'Intermediate',
      levels: ['Beginner', 'Intermediate'],
      priority: 'Must Know',
      pdfPage: 62,
      quickAnswer:
        'Polymorphism means one interface, many behaviors. The same call, animal.speak(), runs different code depending on the real type of the object. Compile-time polymorphism picks the method when compiling (overloading); runtime polymorphism picks it while the program runs (overriding).',
      tables: [
        {
          title: 'Compile-Time vs Runtime Polymorphism',
          headers: ['Aspect', 'Compile-time (static)', 'Runtime (dynamic)'],
          rows: [
            ['Also called', 'Early binding', 'Late binding'],
            ['Achieved by', 'Overloading, operator overloading (C++), templates and generics', 'Overriding through a base reference'],
            ['Decided by', 'Argument types in the call', 'The object’s actual type'],
            ['Needs', 'Same name, different parameters', 'Inheritance and an overridden method']
          ]
        }
      ],
      mustRemember: [
        'C++ needs the virtual keyword for runtime polymorphism. Java instance methods are virtual by default (except static, private and final).',
        'Always use override in C++ and @Override in Java so the compiler catches typos.',
        'Polymorphism works through pointers or references in C++; passing a derived object by value slices it.'
      ],
      questions: [
        {
          id: 'q-4.6-1',
          topicId: '4.6',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'Which Java methods are NOT virtual (cannot be dynamically dispatched via overriding)?',
          options: [
            'Public instance methods',
            'static, private, and final methods',
            'Methods declared in an interface',
            'Abstract methods in an abstract class'
          ],
          correctOptionIndexes: [1],
          explanation: 'In Java, all instance methods are virtual by default EXCEPT those marked static, private, or final, which are bound at compile time.'
        }
      ]
    },
    {
      id: '4.7',
      number: '4.7',
      title: 'Method Overloading vs Overriding',
      level: 'Intermediate',
      levels: ['Beginner', 'Intermediate'],
      priority: 'Must Know',
      pdfPage: 63,
      quickAnswer:
        'Overloading: same method name, different parameters, in the same class. Overriding: a subclass supplies its own implementation of a method with the same signature that it inherited.',
      tables: [
        {
          title: 'Overloading vs Overriding Rules',
          headers: ['Rule', 'Overloading', 'Overriding'],
          rows: [
            ['Where', 'Same class (or inherited)', 'Subclass'],
            ['Signature', 'Parameters must differ', 'Parameters must match'],
            ['Return type', 'Can differ (but cannot be the only difference)', 'Same, or a subtype (covariant return)'],
            ['Resolved', 'Compile time', 'Run time'],
            ['Access level', 'Any', 'Cannot be more restrictive than the parent’s'],
            ['static methods', 'Can be overloaded', 'Cannot be overridden (they are hidden)'],
            ['Java exceptions', 'No restriction', 'Cannot throw broader checked exceptions']
          ]
        }
      ],
      commonMistakes: [
        'Trying to overload by return type alone: it does not compile.',
        'Forgetting virtual in C++: the derived function then hides the base one and no runtime dispatch happens.',
        'Misspelling the method name or parameter type: without @Override or override you silently create a new method instead of overriding.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'Can you overload a method by changing only its return type?',
          answer:
            'No. The compiler chooses an overload from the call’s argument list, and the return type is not part of that decision, so two methods differing only in return type are ambiguous.'
        },
        {
          level: 'Intermediate',
          question: 'What is a covariant return type?',
          answer:
            'An overriding method may return a more specific type than the method it overrides, for example the parent returns Animal and the child returns Dog. Both C++ and Java allow this.'
        }
      ],
      mustRemember: [
        'An overriding method cannot have a more restrictive access modifier than the parent method.',
        'An overriding method may return a subtype of the parent’s return type (covariant return type).',
        'Return type alone cannot distinguish overloaded methods.'
      ],
      questions: [
        {
          id: 'q-4.7-1',
          topicId: '4.7',
          type: 'multi-select',
          level: 'Intermediate',
          prompt: 'Which rules MUST be satisfied when a subclass overrides a parent method in Java? (Select all that apply)',
          options: [
            'The parameter types and method name must match the parent signature',
            'The access modifier cannot be more restrictive than the parent method’s access modifier',
            'The return type must be the same or a covariant subtype',
            'It must throw broader checked exceptions than the parent method'
          ],
          correctOptionIndexes: [0, 1, 2],
          explanation:
            'An overriding method must match parameters, cannot narrow visibility, can use a covariant return type, and CANNOT throw broader checked exceptions.'
        }
      ]
    },
    {
      id: '4.8',
      number: '4.8',
      title: 'Constructors in OOP',
      level: 'Intermediate',
      levels: ['Beginner', 'Intermediate'],
      priority: 'Good to Know',
      pdfPage: 64,
      quickAnswer:
        'A constructor has the same name as its class, has no return type, and runs automatically when an object is created to put it in a valid state. In an inheritance chain, the base part is always constructed first.',
      codeSnapshots: [
        {
          language: 'cpp',
          label: 'C++ Base-to-Derived Construction & Reverse Destruction',
          code: `struct A {
    A() { cout << "A "; }
    ~A() { cout << "~A "; }
};
struct B : A {
    B() { cout << "B "; }
    ~B() { cout << "~B "; }
};
int main() { B obj; }`,
          output: `A B ~B ~A`
        }
      ],
      mustRemember: [
        'Constructors run base to derived; C++ destructors run derived to base.',
        'Constructors are not inherited and cannot be virtual (C++) or abstract (Java).',
        'Once you write any constructor, the compiler stops generating the default no-arg one.'
      ],
      questions: [
        {
          id: 'q-4.8-1',
          topicId: '4.8',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'When an object of derived class `B` (inheriting from `A`) is created and later destroyed in C++, what is the order of constructors and destructors?',
          options: [
            'Constructors: B then A; Destructors: A then B',
            'Constructors: A then B; Destructors: ~B then ~A',
            'Constructors: A then B; Destructors: ~A then ~B',
            'Constructors: B then A; Destructors: ~B then ~A'
          ],
          correctOptionIndexes: [1],
          explanation: 'Base constructors run before derived constructors (A then B), and destructors run in exact reverse order (~B then ~A).'
        }
      ]
    },
    {
      id: '4.9',
      number: '4.9',
      title: 'Access Modifiers',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 65,
      quickAnswer:
        'Access modifiers control who can see a class member. Use the narrowest level that works: private fields, public methods for the real interface.',
      tables: [
        {
          title: 'Java Visibility Matrix',
          headers: ['Java visibility', 'Same class', 'Same package', 'Subclass (other package)', 'Everywhere'],
          rows: [
            ['public', 'Yes', 'Yes', 'Yes', 'Yes'],
            ['protected', 'Yes', 'Yes', 'Yes', 'No'],
            ['package-private (no modifier)', 'Yes', 'Yes', 'No', 'No'],
            ['private', 'Yes', 'No', 'No', 'No']
          ]
        }
      ],
      mustRemember: [
        'Default in a C++ class is private; in a struct it is public. Java’s default is package-private.',
        'In Java, protected grants access to subclasses AND to every class in the same package.',
        'C++ friend grants a specific function or class access to private members; use it sparingly.'
      ],
      questions: [
        {
          id: 'q-4.9-1',
          topicId: '4.9',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'How does `protected` visibility in Java differ from `protected` in C++?',
          options: [
            'Java protected is more restrictive than C++ protected',
            'In Java, protected also grants access to all classes in the same package (even non-subclasses), whereas C++ protected is only for the class, derived classes, and friends',
            'In C++, protected members are accessible from anywhere in main()',
            'Java does not have a protected keyword'
          ],
          correctOptionIndexes: [1],
          explanation: 'In Java, protected includes package-private access plus subclasses in other packages.'
        }
      ]
    },
    {
      id: '4.10',
      number: '4.10',
      title: 'Interfaces and Abstract Classes',
      level: 'Intermediate',
      priority: 'Must Know',
      pdfPage: 66,
      quickAnswer:
        'An interface is a pure contract: it says what a class can do. An abstract class is a partly finished class: it can share state and code, and leave some methods for subclasses to implement. Neither can be instantiated directly.',
      tables: [
        {
          title: 'Interface vs Abstract Class',
          headers: ['Feature', 'Interface (Java)', 'Abstract class'],
          rows: [
            ['Instance fields', 'Only public static final constants', 'Any fields'],
            ['Constructors', 'No', 'Yes'],
            ['Methods', 'Abstract, plus default, static, private (Java 8 and 9+)', 'Abstract and concrete, any access level'],
            ['How many can a class use', 'Implement many', 'Extend one'],
            ['Use it for', 'A capability shared by unrelated classes (Comparable, Runnable)', 'A common base with shared state and behavior'],
            ['C++ equivalent', 'A class with only pure virtual functions', 'A class with at least one pure virtual function']
          ]
        }
      ],
      mustRemember: [
        'Interface = “can do” (a capability). Abstract class = “is a kind of” with shared code and state.',
        'Need multiple types of behavior? Interfaces. Need shared instance fields or a constructor? Abstract class.',
        'Java default methods let interfaces evolve without breaking existing implementations.'
      ],
      questions: [
        {
          id: 'q-4.10-1',
          topicId: '4.10',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'Can an abstract class have a constructor, even though you cannot instantiate it directly?',
          options: [
            'No, compilers forbid constructors inside abstract classes',
            'Yes, an abstract class can have constructors that are invoked when a concrete subclass is instantiated (to initialize shared fields)',
            'Only if all methods in the abstract class are static',
            'Only in Python, not in C++ or Java'
          ],
          correctOptionIndexes: [1],
          explanation: 'Abstract classes often have constructors to initialize their fields; subclasses call them via super(...) or the initializer list.'
        }
      ]
    },
    {
      id: '4.11',
      number: '4.11',
      title: 'Composition vs Inheritance',
      level: 'Intermediate',
      priority: 'Must Know',
      pdfPage: 67,
      quickAnswer:
        'Inheritance says “is a”; composition says “has a”. Composition builds a class by holding other objects and delegating to them. The common advice is to favor composition over inheritance, because it is more flexible and less tightly coupled.',
      tables: [
        {
          title: 'Inheritance vs Composition Trade-Offs',
          headers: ['Aspect', 'Inheritance', 'Composition'],
          rows: [
            ['Relationship', 'Is-a', 'Has-a'],
            ['Coupling', 'Tight: child depends on the parent’s internals', 'Loose: depends on a public interface'],
            ['Change at run time', 'No', 'Yes: swap the held object'],
            ['Risk', 'Fragile base class; breaks encapsulation', 'More wiring code'],
            ['Good fit', 'A true subtype that can replace its parent everywhere', 'Reusing behavior without claiming a subtype']
          ]
        }
      ],
      mustRemember: [
        'Ask: “Is it always true that a D is a B?” If not, use composition.',
        'Classic misuse: Java’s Stack extends Vector, which exposes unwanted list operations.',
        'Composition plus an interface (the strategy idea) lets you swap behavior at run time.'
      ],
      questions: [
        {
          id: 'q-4.11-1',
          topicId: '4.11',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'Why is `java.util.Stack extends Vector` considered a classic OOP design flaw in the Java standard library?',
          options: [
            'Because Vector is an interface',
            'Because a Stack is NOT a true subtype of Vector—inheriting from Vector exposes random-access insert/remove methods that violate LIFO stack invariants',
            'Because Stack cannot hold Integer objects',
            'Because inheritance is slower at runtime than recursion'
          ],
          correctOptionIndexes: [1],
          explanation: 'By extending Vector instead of composing one, java.util.Stack allows callers to insert or delete elements at arbitrary indices, breaking the LIFO contract.'
        }
      ]
    },
    {
      id: '4.12',
      number: '4.12',
      title: 'Association, Aggregation and Composition',
      level: 'Intermediate',
      priority: 'Must Know',
      pdfPage: 68,
      quickAnswer:
        'These describe how objects relate and, importantly, who controls whose lifetime. Association is a general “uses” link. Aggregation is a weak “has-a”: the parts can exist on their own. Composition is a strong “part-of”: the parts die with the whole.',
      formulas: [
        {
          id: 'f-4.12-uml',
          label: 'UML Object Relationship & Lifetime Ownership Hierarchy',
          expression: 'Association (Doctor ──► Patient: independent)  |  Aggregation (Team ◇── Player: part outlives whole)  |  Composition (House ◆── Room: part dies with whole)',
          interactiveType: 'uml-relationships',
          explanation:
            'Ask: “If the whole container is destroyed, does the part still exist independently?” Yes → Aggregation (hollow diamond ◇). No → Composition (filled diamond ◆).'
        }
      ],
      tables: [
        {
          title: 'Association vs Aggregation vs Composition',
          headers: ['Relationship', 'Lifetime', 'Typical code', 'Example'],
          rows: [
            ['Association', 'Independent', 'A method parameter or a reference field', 'Doctor and Patient'],
            ['Aggregation', 'Part outlives whole', 'Holds references passed in from outside', 'Team and Player'],
            ['Composition', 'Part dies with whole', 'Creates the part itself; usually a member object', 'House and Room']
          ]
        }
      ],
      mustRemember: [
        'Ask “if the whole is deleted, does the part still make sense?” Yes: aggregation. No: composition.',
        'Composition is the strongest relationship; aggregation is a “weak has-a”.',
        'In C++, a member object gives composition naturally; a pointer or reference to an external object gives aggregation.'
      ],
      questions: [
        {
          id: 'q-4.12-1',
          topicId: '4.12',
          type: 'fill-blank',
          level: 'Intermediate',
          prompt: 'A `Team` holds a list of `Player` objects that continue to exist even if the `Team` is dissolved. This weak "has-a" relationship is called _____.',
          acceptedAnswers: ['aggregation', 'Aggregation'],
          wordBank: ['aggregation', 'composition', 'inheritance', 'abstraction'],
          explanation: 'In aggregation, the contained objects (Players) have an independent lifecycle and outlive the container (Team).'
        }
      ]
    },
    {
      id: '4.13',
      number: '4.13',
      title: 'SOLID at a Glance',
      level: 'Intermediate',
      priority: 'Must Know',
      pdfPage: 70,
      quickAnswer:
        'SOLID is five guidelines for designing classes that are easy to change. They are asked in most design-oriented interviews.',
      tables: [
        {
          title: 'The Five SOLID Principles',
          headers: ['Principle', 'Meaning', 'Warning sign', 'Fix'],
          rows: [
            ['Single Responsibility (S)', 'A class should have one reason to change', 'A class that parses, validates, saves and emails', 'Split it into focused classes'],
            ['Open / Closed (O)', 'Open for extension, closed for modification', 'A growing if / else or switch on type', 'Add new subclasses or strategies instead'],
            ['Liskov Substitution (L)', 'A subclass must work wherever its parent is expected', 'An override that throws “not supported” or breaks assumptions', 'Rethink the hierarchy; prefer composition'],
            ['Interface Segregation (I)', 'Many small interfaces beat one fat interface', 'Classes forced to implement methods they never use', 'Split the interface by role'],
            ['Dependency Inversion (D)', 'Depend on abstractions, not concrete classes', 'new of a concrete dependency deep inside a class', 'Pass the dependency in through the constructor']
          ]
        }
      ],
      deepDive: {
        title: 'The Classic Liskov Substitution Violation',
        content:
          'Square extends Rectangle looks natural, but code that sets a rectangle’s width and height independently breaks when handed a square, because setting one side changes the other. The square is not substitutable for the rectangle, so it should not inherit from it.'
      },
      interviewCorner: [
        {
          level: 'Intermediate',
          question: 'Explain the Open/Closed Principle with an example.',
          answer:
            'A discount calculator with an if / else for every customer type must be edited whenever a new type appears. Instead, define a Discount interface and add a new class per customer type; the calculator calls the interface and never changes.'
        },
        {
          level: 'Intermediate',
          question: 'What is dependency injection?',
          answer:
            'Giving a class its dependencies from outside (usually through the constructor) instead of creating them inside. It applies the Dependency Inversion Principle and makes the class easy to test with fakes.'
        }
      ],
      mustRemember: [
        'S: One reason to change.',
        'O: Extend behavior via new classes implementing an interface rather than modifying a giant switch/if chain.',
        'L: Square extends Rectangle violates Liskov Substitution when width and height are mutable.',
        'I: Prefer focused role interfaces over one fat interface.',
        'D: Inject abstract dependencies through constructors.'
      ],
      questions: [
        {
          id: 'q-4.13-1',
          topicId: '4.13',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'Why does `class Square extends Rectangle` (where Rectangle has `setWidth(w)` and `setHeight(h)`) violate the Liskov Substitution Principle (LSP)?',
          options: [
            'Because Square has more sides than Rectangle',
            'Because callers expecting a Rectangle assume setting width leaves height unchanged, which Square breaks by forcing width == height',
            'Because Java forbids extending concrete classes',
            'Because area() returns an int instead of a double'
          ],
          correctOptionIndexes: [1],
          explanation:
            'LSP states that a subtype must honor the behavioral contract of its base type. Mutating width and height independently on a Rectangle fails when passed a Square.'
        }
      ]
    },
    {
      id: '4.14',
      number: '4.14',
      title: 'OOP in Python (Quick View)',
      level: 'Intermediate',
      priority: 'Good to Know',
      pdfPage: 71,
      quickAnswer:
        'Python supports all four pillars, but with a lighter touch: there are no enforced access modifiers (privacy is a naming convention), abstract classes come from the abc module, and duck typing means polymorphism does not need a shared base class.',
      codeSnapshots: [
        {
          language: 'python',
          label: 'Python ABC, @property & Inheritance',
          code: `from abc import ABC, abstractmethod

class Shape(ABC):          # abstraction: cannot be instantiated
    @abstractmethod
    def area(self): ...

class Rect(Shape):         # inheritance
    def __init__(self, w, h):
        self._w, self._h = w, h # leading underscore: "protected" by convention

    @property
    def width(self):       # encapsulation through a property
        return self._w

    def area(self):        # overriding
        return self._w * self._h`,
          output: `Rect(2x3) 6
Rect(2x2) 4
abstract!`
        }
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'Does Python have private members?',
          answer:
            'Not enforced. A single leading underscore (_x) signals “internal, do not touch”; a double underscore (__x) triggers name mangling to avoid accidental clashes in subclasses. Both are conventions, not security.'
        },
        {
          level: 'Intermediate',
          question: 'What is duck typing?',
          answer:
            '“If it walks like a duck and quacks like a duck, it is a duck.” Code uses an object’s methods without checking its class, so any object with the right methods works. It gives polymorphism without inheritance.'
        },
        {
          level: 'Intermediate',
          question: 'What is the MRO?',
          answer:
            'The method resolution order is the sequence in which Python searches a class and its parents for an attribute. It uses the C3 linearisation so that, with multiple inheritance, each class appears once and parents come after children.'
        }
      ],
      mustRemember: [
        '_name is internal by convention; __name triggers name mangling (_ClassName__name).',
        'Use abc.ABC and @abstractmethod for abstract base classes in Python.',
        'Python resolves multiple inheritance using C3 linearisation Method Resolution Order (MRO).'
      ],
      questions: [
        {
          id: 'q-4.14-1',
          topicId: '4.14',
          type: 'fill-blank',
          level: 'Intermediate',
          prompt: 'In Python multiple inheritance, the sequence in which classes are searched for a method using C3 linearisation is called the _____ (MRO).',
          acceptedAnswers: ['Method Resolution Order', 'method resolution order'],
          wordBank: ['Method Resolution Order', 'Memory Reference Offset', 'Multiple Runtime Override', 'Mutable Reference Object'],
          explanation: 'MRO stands for Method Resolution Order.'
        }
      ]
    },
    {
      id: '4.15',
      number: '4.15',
      title: 'OOP Interview Question Bank',
      level: 'Intermediate',
      levels: ['Beginner', 'Intermediate', 'Advanced'],
      priority: 'Must Know',
      pdfPage: 72,
      quickAnswer:
        'High-yield rapid-fire OOP synthesis questions covering procedural vs OOP, coupling and cohesion, static vs dynamic binding, constructor overridable call hazards, safe downcasting, marker interfaces, and vtable mechanics.',
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'What are coupling and cohesion?',
          answer:
            'Cohesion is how closely a class’s members belong together; coupling is how much classes depend on each other’s internals. Good design aims for high cohesion and low coupling.'
        },
        {
          level: 'Intermediate',
          question: 'What is static binding versus dynamic binding?',
          answer:
            'Static (early) binding resolves a call at compile time (overloaded, static, private, final methods). Dynamic (late) binding resolves it at run time using the object’s actual type (overridden virtual methods).'
        },
        {
          level: 'Intermediate',
          question: 'Is it safe to call an overridable method from a constructor?',
          answer:
            'No. The derived part of the object may not be initialised yet. In C++ the base-class version runs; in Java the overriding method runs but may see uninitialised fields. Avoid it.'
        },
        {
          level: 'Intermediate',
          question: 'How do you safely convert (cast) a base reference to a derived type?',
          answer:
            'In Java, test with instanceof before casting, or you risk ClassCastException. In C++, use dynamic_cast<Derived*>(basePtr), which returns nullptr when the object is not of that type.'
        },
        {
          level: 'Advanced',
          question: 'How does runtime polymorphism work under the hood?',
          answer:
            'Each class with virtual methods has a table of function pointers (vtable). Each object stores a hidden pointer (vptr) to its class’s table. A virtual call follows that pointer so the correct override is called.'
        }
      ],
      mustRemember: [
        'Aim for high cohesion (focused classes) and low coupling (minimal interdependence).',
        'Never call overridable methods inside a constructor.',
        'Use instanceof in Java and dynamic_cast in C++ for safe downcasting.'
      ],
      questions: [
        {
          id: 'q-4.15-1',
          topicId: '4.15',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'Good object-oriented software architecture aims for:',
          options: [
            'High coupling and low cohesion',
            'High cohesion and low coupling',
            'Maximum coupling and zero encapsulation',
            'Global mutable state shared across all classes'
          ],
          correctOptionIndexes: [1],
          explanation:
            'High cohesion means each class has a focused, well-defined purpose; low coupling means classes depend minimally on each other’s internal details.'
        },
        {
          id: 'q-4.15-2',
          topicId: '4.15',
          type: 'mcq',
          level: 'Intermediate',
          prompt: 'What happens if a parent constructor calls an overridable method in C++ versus Java?',
          options: [
            'In C++, the base-class version runs; in Java, the child’s overridden method runs BEFORE child fields are initialized (seeing default/null values)',
            'Both languages throw a compile-time error',
            'In both languages, child fields are initialized before the parent constructor runs',
            'In Java, the base version runs; in C++, the child version runs'
          ],
          correctOptionIndexes: [0],
          explanation:
            'In C++, the vptr points to Base during Base() construction so Base’s version runs. In Java, dynamic dispatch already targets the child override even though the child constructor has not run yet!'
        }
      ]
    }
  ]
};

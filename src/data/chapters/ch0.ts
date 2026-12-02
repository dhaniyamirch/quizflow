import { ChapterData } from '../../types/handbook';

export const chapter0: ChapterData = {
  id: 'ch0',
  number: 0,
  title: 'Start Here',
  subtitle:
    'How this handbook works, a repeatable framework for solving any interview problem, and what each interview round is really testing.',
  pageRange: 'Pages 5–8',
  thirtySecondRevision: [
    'Learn Must Know topics first; they cover most of what gets asked.',
    'Say answers aloud; interviews test explanation, not recognition.',
    'Understand why before memorising syntax.',
    'Seven-step routine: Clarify → Example → Brute force → Optimize → Code → Test → Analyze.',
    'Name the pattern behind the problem; patterns transfer across questions.',
    'A resume line can become a question; know every technology you list.'
  ],
  topics: [
    {
      id: '0.1',
      number: '0.1',
      title: 'How to Use This Handbook',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 5,
      quickAnswer:
        'Every topic follows the same pattern: a tag line, a Quick Answer, the key content, and a Must Remember box. You can read only the boxes and still walk away with the core idea. Open any page, spend two to five minutes, and you should leave with something usable.',
      tables: [
        {
          title: 'The Page Elements',
          headers: ['Element', 'What it gives you', 'When to read it'],
          rows: [
            ['Quick Answer', 'The idea in two or three plain sentences', 'Always'],
            ['Must Remember', 'The 3 to 5 points interviewers expect you to know', 'Always, and again before the interview'],
            ['Code Snapshot', 'Short C++ and Java (sometimes Python) side by side', 'When you want syntax or a pattern'],
            ['Interview Corner', 'Real questions with concise answers, each tagged by level', 'After you understand the topic'],
            ['Deep Dive', 'Extra detail where the short version hides a trap', 'When you have time, or are aiming for senior roles'],
            ['Common Mistakes', 'Points candidates misunderstand most often', 'Before the interview'],
            ['30-Second Revision', 'The whole chapter in a few lines (end of each chapter)', 'The night before']
          ]
        },
        {
          title: 'Three Study Paths',
          headers: ['If you have', 'Do this'],
          rows: [
            [
              'One day',
              'Read only topics tagged Must Know: the Quick Answer and Must Remember boxes, then each chapter’s 30-Second Revision.'
            ],
            [
              'One week',
              'Add the Interview Corners and run every code snapshot yourself. Answer each question aloud before reading the answer.'
            ],
            [
              'Four weeks or more',
              'Read everything, type the code from memory, then write a variation of each example.'
            ]
          ]
        }
      ],
      mustRemember: [
        'Learn Must Know topics first; they cover most of what gets asked.',
        'Say answers aloud; interviews test explanation, not recognition.',
        'Understand why before memorising syntax.'
      ],
      deepDive: {
        title: 'Code Conventions Used in This Volume',
        content:
          'C++ examples use C++17 (compile with g++ -std=c++17). Java examples target Java 17 or later and avoid preview features. Python examples use Python 3. Short snippets omit #include lines, main and class wrappers to save space.'
      },
      questions: [
        {
          id: 'q-0.1-1',
          topicId: '0.1',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'If you have only ONE day before your interview, which study path does the handbook recommend?',
          options: [
            'Read every Deep Dive and type all C++ and Java snippets from memory',
            'Read only topics tagged Must Know (Quick Answer + Must Remember boxes) and each chapter’s 30-Second Revision',
            'Skip Foundations & Languages and only practice Mock Interviews',
            'Memorise syntax tables without reading explanations'
          ],
          correctOptionIndexes: [1],
          explanation:
            'For a one-day cram, focus exclusively on Must Know topics (Quick Answer + Must Remember boxes) followed by each chapter’s 30-Second Revision.'
        },
        {
          id: 'q-0.1-2',
          topicId: '0.1',
          type: 'fill-blank',
          level: 'Beginner',
          prompt: 'C++ examples in Volume 1 target the _____ standard (compiled with g++ -std=c++17), while Java examples target Java _____ or later.',
          acceptedAnswers: ['C++17, 17', 'C++17', '17'],
          wordBank: ['C++17, 17', 'C++11, 8', 'C++20, 21', 'C99, 11'],
          explanation: 'Volume 1 is written and verified for C++17 and Java 17 or later.'
        }
      ]
    },
    {
      id: '0.2',
      number: '0.2',
      title: 'The Interview Problem-Solving Framework',
      level: 'Beginner',
      priority: 'Must Know',
      pdfPage: 6,
      quickAnswer:
        'Do not start by coding. Strong candidates follow a repeatable routine: clarify, work an example, state a brute-force solution, improve it, code it, test it, state the complexity. The routine keeps you calm, shows your thinking, and often reveals the answer on the way.',
      formulas: [
        {
          id: 'f-0.2-pipeline',
          label: 'Seven-Step Coding Interview Pipeline & Trade-Off Equation',
          expression: 'Clarify → Example → Brute Force O(n²) → Optimize O(n) → Code → Test → Analyze (Time vs. Space)',
          variables: [
            { symbol: 'T(n)', meaning: 'Time complexity (operations as a function of input size n)' },
            { symbol: 'S(n)', meaning: 'Extra space complexity (auxiliary memory + recursion stack)' }
          ],
          explanation:
            'Trading O(n) extra hash-map memory often reduces nested-loop O(n²) time down to a single O(n) pass.'
        }
      ],
      tables: [
        {
          title: 'Seven Steps for Any Coding Question',
          headers: ['Step', 'What you do', 'What you say aloud'],
          rows: [
            [
              '1. Clarify',
              'Confirm input type, size limits, whether values can be negative, empty, or repeated, and what to return when no answer exists',
              '“Can the array be empty? Are values unique? What should I return if nothing matches?”'
            ],
            [
              '2. Example',
              'Trace a small input by hand, then a tricky one',
              '“For [2, 7, 11, 15] and target 9, the answer is indices 0 and 1.”'
            ],
            [
              '3. Brute force',
              'State the obvious solution and its cost, even if slow',
              '“Check every pair: O(n²) time, O(1) space. Let me see if I can do better.”'
            ],
            [
              '4. Optimize',
              'Look for repeated work, sorted order, or a data structure that makes lookups cheap',
              '“Repeated lookups suggest a hash map, which brings this to O(n).”'
            ],
            [
              '5. Code',
              'Write readable code with meaningful names and helper functions',
              'Narrate each block in one sentence'
            ],
            [
              '6. Test',
              'Dry-run on your example, then edge cases: empty, one element, duplicates, extremes',
              '“Let me trace the empty array and a single element.”'
            ],
            [
              '7. Analyze',
              'State time and space complexity and trade-offs',
              '“O(n) time, O(n) extra space; I traded memory for speed.”'
            ]
          ]
        },
        {
          title: 'Which Hint Does the Problem Give You?',
          headers: ['Clue in the problem', 'Idea to try first'],
          rows: [
            ['Sorted array, or “find in log time”', 'Binary search, two pointers'],
            ['Contiguous subarray or substring', 'Sliding window, prefix sums'],
            ['“Have I seen this before?” or counting', 'Hash map or set'],
            ['Matching brackets, “next greater”, undo', 'Stack'],
            ['Shortest path in an unweighted grid or graph', 'BFS'],
            ['All combinations or arrangements', 'Backtracking'],
            ['Overlapping subproblems, optimal value', 'Dynamic programming'],
            ['Top K, running minimum or maximum', 'Heap']
          ]
        }
      ],
      commonMistakes: [
        'Coding in silence. Interviewers cannot award marks for thoughts they never hear.',
        'Jumping to the optimal solution without stating the brute force. You lose the chance to show how you improve.',
        'Skipping edge cases. Empty input, one element, duplicates and integer overflow cause most failed tests.',
        'Never testing. Always trace your own code with one example before saying “done”.'
      ],
      interviewCorner: [
        {
          level: 'Beginner',
          question: 'You are stuck on a problem. What do you do?',
          answer:
            'Say so calmly and keep talking. Restate the problem in your own words, work a smaller example by hand, and write the brute force first. Ask whether a hint about constraints or expected complexity is fair to request.'
        },
        {
          level: 'Beginner',
          question: 'Is it acceptable to start with the brute-force solution?',
          answer:
            'Yes. State it, give its complexity, then say what makes it slow and how you will improve it. A clearly explained brute force plus a sensible optimization beats a half-remembered optimal answer.'
        },
        {
          level: 'Intermediate',
          question: 'How do you decide between two valid approaches?',
          answer:
            'Compare time, space, code complexity, and the constraints. For example, sorting gives O(n log n) with O(1) extra space, while a hash map gives O(n) with O(n) extra space. Pick based on input size and memory limits, and say that you did.'
        }
      ],
      mustRemember: [
        'Clarify, example, brute force, optimize, code, test, analyze.',
        'Talk throughout. Thinking aloud is part of the evaluation.',
        'Name the pattern behind the problem; patterns transfer across questions.',
        'Always finish with a dry run and the complexity.'
      ],
      questions: [
        {
          id: 'q-0.2-1',
          topicId: '0.2',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'When a coding problem asks for a contiguous subarray or substring, which algorithmic pattern should you try first?',
          options: [
            'Backtracking and recursion',
            'Sliding window or prefix sums',
            'Breadth-First Search (BFS)',
            'Binary heap / Priority queue'
          ],
          correctOptionIndexes: [1],
          explanation:
            'Contiguous subarray or substring problems map directly to sliding window or prefix sum techniques.'
        },
        {
          id: 'q-0.2-2',
          topicId: '0.2',
          type: 'multi-select',
          level: 'Intermediate',
          prompt: 'Which of the following are listed as Common Mistakes during a live coding interview? (Select all that apply)',
          options: [
            'Coding in silence without narrating your thought process',
            'Stating the brute-force approach and its complexity before optimizing',
            'Skipping edge cases like empty input, single element, or integer overflow',
            'Saying "done" without dry-running your code on an example'
          ],
          correctOptionIndexes: [0, 2, 3],
          explanation:
            'Stating the brute-force solution first is actually recommended! Coding in silence, skipping edge cases, and not testing are common mistakes.'
        },
        {
          id: 'q-0.2-3',
          topicId: '0.2',
          type: 'fill-blank',
          level: 'Beginner',
          prompt: 'For finding the shortest path in an unweighted grid or graph, the first pattern to try is _____.',
          acceptedAnswers: ['BFS', 'Breadth-First Search', 'breadth first search'],
          wordBank: ['BFS', 'DFS', 'Heap', 'Stack'],
          explanation: 'BFS explores level by level, guaranteeing the shortest path in an unweighted grid or graph.'
        }
      ]
    },
    {
      id: '0.3',
      number: '0.3',
      title: 'What Each Interview Round Tests',
      level: 'Beginner',
      priority: 'Good to Know',
      pdfPage: 8,
      quickAnswer:
        'Most software interview processes combine a few round types. Knowing what each one measures tells you where to spend your preparation time. Formats vary between companies, so treat this as a general map rather than a prediction.',
      tables: [
        {
          title: 'Interview Round Breakdown',
          headers: ['Round type', 'What it checks', 'Where to prepare'],
          rows: [
            ['Online assessment or coding test', 'Speed and accuracy on data structure and algorithm problems, sometimes SQL or aptitude', 'Vol 2 (DSA)'],
            ['DSA / problem-solving interview', 'Pattern recognition, optimization, clear communication, clean code', 'Vol 2 (DSA), Vol 1 Chapter 0'],
            ['Language and OOP round', 'Whether you really understand the language you list: memory, collections, exceptions, OOP principles', 'Vol 1: Chapters 2, 3, 4'],
            ['CS fundamentals', 'Operating systems, DBMS and SQL, computer networks', 'Vol 3'],
            ['Design round', 'Low-level class design and, for experienced roles, high-level system design', 'Vol 3'],
            ['Project and resume discussion', 'Whether you built what you claim, and why you made your technical decisions', 'Vol 4'],
            ['HR / behavioral / manager round', 'Communication, ownership, teamwork, motivation', 'Vol 4']
          ]
        }
      ],
      mustRemember: [
        'A resume line can become a question; know every technology you list.',
        'Fundamentals (OOP, DBMS, OS, networks) come up even for coding-heavy roles.',
        'Different roles weigh rounds differently: backend roles lean on databases and systems, QA roles on testing and automation.'
      ],
      questions: [
        {
          id: 'q-0.3-1',
          topicId: '0.3',
          type: 'mcq',
          level: 'Beginner',
          prompt: 'What is the primary focus of a Language and OOP interview round?',
          options: [
            'High-level distributed caching and microservices sharding',
            'Whether you deeply understand the language you list: memory, collections, exceptions, and OOP principles',
            'Speed and accuracy on timed aptitude puzzles',
            'Salary negotiation and relocation preferences'
          ],
          correctOptionIndexes: [1],
          explanation:
            'The Language and OOP round tests whether you truly understand the language on your resume—how memory, collections, exceptions, and OOP principles work under the hood.'
        }
      ]
    }
  ]
};

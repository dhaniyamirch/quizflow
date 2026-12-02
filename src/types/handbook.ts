export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type PriorityTag = 'Must Know' | 'Good to Know';
export type QuestionType = 'mcq' | 'multi-select' | 'fill-blank';

export interface FormulaCard {
  id: string;
  label: string;
  expression: string;
  variables?: { symbol: string; meaning: string }[];
  explanation: string;
  interactiveType?:
    | 'big-o-curve'
    | 'bitwise-pow2'
    | 'pointer-memory'
    | 'recursion-stack'
    | 'memory-layout'
    | 'hashmap-buckets'
    | 'jvm-architecture'
    | 'uml-relationships'
    | 'midpoint-overflow';
}

export interface CodeSnapshot {
  language: 'cpp' | 'java' | 'python' | 'shell';
  label: string;
  code: string;
  output?: string;
}

export interface ComparisonTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface InterviewQA {
  level: DifficultyLevel;
  question: string;
  answer: string;
}

export interface PracticeQuestion {
  id: string;
  topicId: string;
  type: QuestionType;
  level: DifficultyLevel;
  prompt: string;
  codeContext?: string;
  /** For 'mcq' and 'multi-select' */
  options?: string[];
  /** Index for 'mcq' (number) or array of indices for 'multi-select' (number[]) */
  correctOptionIndexes?: number[];
  /** For 'fill-blank': acceptable answers (case-insensitive trimmed match) */
  acceptedAnswers?: string[];
  /** Optional word bank hints for fill-in-the-blank */
  wordBank?: string[];
  explanation: string;
}

export interface TopicSection {
  id: string;
  number: string;
  title: string;
  level: DifficultyLevel;
  levels?: DifficultyLevel[];
  priority: PriorityTag;
  pdfPage: number;
  quickAnswer: string;
  analogy?: string;
  formulas?: FormulaCard[];
  tables?: ComparisonTable[];
  codeSnapshots?: CodeSnapshot[];
  mustRemember: string[];
  commonMistakes?: string[];
  interviewCorner?: InterviewQA[];
  deepDive?: {
    title: string;
    content: string;
  };
  questions: PracticeQuestion[];
}

export interface ChapterData {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  pageRange: string;
  thirtySecondRevision: string[];
  goDeeper?: {
    title: string;
    source: string;
    type: 'video' | 'article' | 'docs';
    url: string;
  }[];
  topics: TopicSection[];
}

export interface HandbookDataset {
  volume: number;
  totalVolumes: number;
  title: string;
  subtitle: string;
  pdfAssetUrl: string;
  lastUpdated: string;
  chapters: ChapterData[];
}

import { HandbookDataset, ChapterData, TopicSection, PracticeQuestion } from '../types/handbook';
import { chapter0 } from './chapters/ch0';
import { chapter1 } from './chapters/ch1';
import { chapter2 } from './chapters/ch2';
import { chapter3 } from './chapters/ch3';
import { chapter4 } from './chapters/ch4';

export const DEFAULT_HANDBOOK_DATASET: HandbookDataset = {
  volume: 1,
  totalVolumes: 4,
  title: 'Software Engineering Interview Preparation Handbook',
  subtitle:
    'Foundations & Languages: programming fundamentals, C++, Java, Python snippets and OOPs, built for last-minute revision and deeper preparation.',
  pdfAssetUrl: '/assets/aistudio/SE_Interview_Handbook_Vol1_Foundations_and_Languages_8b9ce2fc.pdf',
  lastUpdated: '2026-12-02',
  chapters: [chapter0, chapter1, chapter2, chapter3, chapter4]
};

const STORAGE_KEY = 'se_handbook_vol1_dataset_v1';

export function loadHandbookDataset(): HandbookDataset {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_HANDBOOK_DATASET;
    const parsed = JSON.parse(raw) as HandbookDataset;
    if (!parsed || !Array.isArray(parsed.chapters) || parsed.chapters.length === 0) {
      return DEFAULT_HANDBOOK_DATASET;
    }
    return parsed;
  } catch {
    return DEFAULT_HANDBOOK_DATASET;
  }
}

export function saveHandbookDataset(dataset: HandbookDataset): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataset));
  } catch (err) {
    console.error('Failed to save dataset to localStorage:', err);
  }
}

export function resetHandbookDataset(): HandbookDataset {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return DEFAULT_HANDBOOK_DATASET;
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

export type EnrichedPracticeQuestion = PracticeQuestion & {
  chapterNumber: number;
  topicTitle: string;
};

export function getAllQuestions(dataset: HandbookDataset): EnrichedPracticeQuestion[] {
  const list: EnrichedPracticeQuestion[] = [];

  // Collect all Interview Corner answers across dataset to serve as realistic distractors
  const allInterviewAnswers: string[] = [];
  for (const ch of dataset.chapters) {
    for (const topic of ch.topics) {
      for (const qa of topic.interviewCorner || []) {
        allInterviewAnswers.push(qa.answer);
      }
    }
  }

  for (const ch of dataset.chapters) {
    for (const topic of ch.topics) {
      // 1. Explicit topic questions from JSON
      for (const q of topic.questions || []) {
        list.push({
          ...q,
          chapterNumber: ch.number,
          topicTitle: `${topic.number} ${topic.title}`
        });
      }

      // 2. Automatically synthesize interactive MCQs from every Interview Corner Q&A in the JSON
      // so that even newly added PDF topics with Interview Corner entries automatically appear in the random quiz pool
      if (topic.interviewCorner && topic.interviewCorner.length > 0) {
        topic.interviewCorner.forEach((qa, qaIdx) => {
          const syntheticId = `q-ic-${topic.id}-${qaIdx}`;
          // Pick 3 distinct distractor answers from other interview questions
          const distractors = allInterviewAnswers
            .filter((ans) => ans !== qa.answer)
            .filter((_, i) => (i + qaIdx * 7 + ch.number * 3) % 11 === 0)
            .slice(0, 3);

          if (distractors.length === 3) {
            list.push({
              id: syntheticId,
              topicId: topic.id,
              type: 'mcq',
              level: qa.level,
              prompt: `[Interview Corner ${topic.number}] ${qa.question}`,
              options: [qa.answer, ...distractors],
              correctOptionIndexes: [0],
              explanation: qa.answer,
              chapterNumber: ch.number,
              topicTitle: `${topic.number} ${topic.title}`
            });
          }
        });
      }
    }
  }

  return list;
}

export function addTopicToChapter(
  dataset: HandbookDataset,
  chapterId: string,
  newTopic: TopicSection
): HandbookDataset {
  const updatedChapters: ChapterData[] = dataset.chapters.map((ch) => {
    if (ch.id !== chapterId) return ch;
    const existingIdx = ch.topics.findIndex((t) => t.id === newTopic.id);
    const nextTopics =
      existingIdx >= 0
        ? ch.topics.map((t, i) => (i === existingIdx ? newTopic : t))
        : [...ch.topics, newTopic];
    return { ...ch, topics: nextTopics };
  });
  const nextDataset = {
    ...dataset,
    lastUpdated: new Date().toISOString().slice(0, 10),
    chapters: updatedChapters
  };
  saveHandbookDataset(nextDataset);
  return nextDataset;
}

export function addQuestionToTopic(
  dataset: HandbookDataset,
  chapterId: string,
  topicId: string,
  newQuestion: PracticeQuestion
): HandbookDataset {
  const updatedChapters: ChapterData[] = dataset.chapters.map((ch) => {
    if (ch.id !== chapterId) return ch;
    return {
      ...ch,
      topics: ch.topics.map((t) => {
        if (t.id !== topicId) return t;
        return {
          ...t,
          questions: [...(t.questions || []), newQuestion]
        };
      })
    };
  });
  const nextDataset = {
    ...dataset,
    lastUpdated: new Date().toISOString().slice(0, 10),
    chapters: updatedChapters
  };
  saveHandbookDataset(nextDataset);
  return nextDataset;
}

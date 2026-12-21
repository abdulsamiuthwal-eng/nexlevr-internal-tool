export interface QuestMeta {
  winCondition: string;
  tags: string[];
}

const QUEST_META_BY_ORDER: Record<number, QuestMeta> = {
  1: {
    winCondition:
      'A deployed tool with sign-in that tracks at least one intern end to end.',
    tags: ['Code', 'Visual'],
  },
  2: {
    winCondition:
      'A documented Lighthouse & WCAG audit with measurable before/after improvements.',
    tags: ['Performance', 'A11y'],
  },
};

export function getQuestMeta(orderIndex: number): QuestMeta {
  return (
    QUEST_META_BY_ORDER[orderIndex] ?? {
      winCondition:
        'Ship a live deployment with clear documentation and submit your links for review.',
      tags: ['Code'],
    }
  );
}

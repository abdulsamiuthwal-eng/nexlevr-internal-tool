'use client';

import { useMemo, useState } from 'react';
import { Filter } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/empty-state';
import { QuestCard } from '@/components/dashboard/quest-card';
import { filterQuests, getQuestFilterCounts } from '@/lib/quests/filter';
import { getQuestMeta } from '@/lib/quests/metadata';
import { getActiveTaskId, isTaskUnlocked } from '@/lib/quests/progression';
import type {
  QuestFilter,
  SubmissionWithDetails,
  Task,
} from '@/types/database';
import { QuestActionBar } from './quest-action-bar';
import { QuestFilterBar } from './quest-filter-bar';
import { SubmissionCard } from './submission-card';
import { SubmissionForm } from './submission-form';

interface InternQuestListProps {
  tasks: Task[];
  submissions: SubmissionWithDetails[];
}

export function InternQuestList({ tasks, submissions }: InternQuestListProps) {
  const [filter, setFilter] = useState<QuestFilter>('all');
  const [openFormTaskId, setOpenFormTaskId] = useState<string | null>(null);

  const submissionByTask = useMemo(() => {
    const map = new Map<string, SubmissionWithDetails>();
    for (const sub of submissions) {
      map.set(sub.task_id, sub);
    }
    return map;
  }, [submissions]);

  const activeTaskId = useMemo(
    () => getActiveTaskId(tasks, submissionByTask),
    [tasks, submissionByTask]
  );

  const counts = useMemo(
    () => getQuestFilterCounts(tasks, submissionByTask),
    [tasks, submissionByTask]
  );

  const visibleTasks = useMemo(
    () => filterQuests(tasks, submissionByTask, filter),
    [tasks, submissionByTask, filter]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <QuestFilterBar value={filter} onChange={setFilter} counts={counts} />
      </div>

      {visibleTasks.length === 0 ? (
        <EmptyState
          icon={Filter}
          title="No quests match this filter"
          description="Try switching back to All Quests to see your full Advanced Track timeline."
        />
      ) : (
        <div>
          {visibleTasks.map((task) => {
            const sub = submissionByTask.get(task.id);
            const unlocked = isTaskUnlocked(task, tasks, submissionByTask);
            const isActive = task.id === activeTaskId;
            const meta = getQuestMeta(task.order_index);
            const isFormOpen = openFormTaskId === task.id;

            return (
              <QuestCard
                key={task.id}
                task={task}
                status={sub?.status}
                active={isActive}
                locked={!unlocked}
                winCondition={meta.winCondition}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {meta.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>

                  {isFormOpen ? (
                    <SubmissionForm
                      taskId={task.id}
                      existing={sub ?? null}
                      onCancel={() => setOpenFormTaskId(null)}
                      onSuccess={() => setOpenFormTaskId(null)}
                    />
                  ) : sub ? (
                    <SubmissionCard
                      taskTitle={task.title}
                      submission={sub}
                      onEdit={() => setOpenFormTaskId(task.id)}
                    />
                  ) : (
                    <QuestActionBar
                      unlocked={unlocked}
                      onStartSubmit={() => setOpenFormTaskId(task.id)}
                    />
                  )}
                </div>
              </QuestCard>
            );
          })}
        </div>
      )}
    </div>
  );
}

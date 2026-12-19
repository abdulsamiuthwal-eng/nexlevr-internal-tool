import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { SubmissionStatus, Task } from '@/types/database';
import { StatusBadge } from './status-badge';

interface QuestCardProps {
  task: Task;
  status?: SubmissionStatus;
  children?: React.ReactNode;
}

export function QuestCard({ task, status, children }: QuestCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-zinc-200 bg-zinc-100 text-zinc-700">
              Quest {task.order_index}
            </Badge>
            <Badge className="border-red-200 bg-red-50 text-red-700">
              +{task.xp} XP
            </Badge>
            {status ? <StatusBadge status={status} /> : null}
          </div>
          <CardTitle className="pt-1 text-lg">{task.title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-relaxed text-zinc-600">
          {task.description}
        </p>
        {children}
      </CardContent>
    </Card>
  );
}

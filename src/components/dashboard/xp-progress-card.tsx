import { Trophy } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { ProgressBar } from '@/components/ui/progress-bar';

interface XpProgressCardProps {
  earnedXp: number;
  totalXp: number;
  approvedCount: number;
  totalTasks: number;
  track: string;
}

export function XpProgressCard({
  earnedXp,
  totalXp,
  approvedCount,
  totalTasks,
  track,
}: XpProgressCardProps) {
  return (
    <Card className="border-zinc-200 bg-gradient-to-br from-zinc-950 to-zinc-900 text-white">
      <CardContent className="space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-600/20 text-red-400">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                {track}
              </p>
              <h2 className="text-lg font-semibold">
                {earnedXp} / {totalXp} XP Earned
              </h2>
            </div>
          </div>
          <span className="rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-200">
            {approvedCount} of {totalTasks} Quests Approved
          </span>
        </div>

        <ProgressBar
          value={approvedCount}
          max={totalTasks > 0 ? totalTasks : 1}
          label="Certificate Completion"
          barClassName="bg-red-500"
        />
      </CardContent>
    </Card>
  );
}

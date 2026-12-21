export interface RankInfo {
  level: number;
  title: 'Rookie' | 'Builder' | 'Pro';
  nextTargetXp: number | null;
}

export function getRankInfo(earnedXp: number, totalXp: number): RankInfo {
  if (totalXp > 0 && earnedXp >= totalXp) {
    return { level: 3, title: 'Pro', nextTargetXp: null };
  }
  if (earnedXp >= 300) {
    return { level: 2, title: 'Builder', nextTargetXp: totalXp };
  }
  return { level: 1, title: 'Rookie', nextTargetXp: 300 };
}

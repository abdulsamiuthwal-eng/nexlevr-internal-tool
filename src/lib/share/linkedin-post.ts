export function buildLinkedInPostText({
  taskTitle,
  liveUrl,
  repoUrl,
}: {
  taskTitle: string;
  liveUrl: string;
  repoUrl: string;
}): string {
  return [
    `Just shipped ${taskTitle} as part of the AI-Native Full Stack Internship at @NEXLEVR.`,
    '',
    `Live Demo: ${liveUrl}`,
    `GitHub Repo: ${repoUrl}`,
    '',
    'Built with Next.js, TypeScript, Tailwind CSS, and Supabase.',
    '',
    '#NEXLEVR #FullStack #AI #BuildingInPublic #NextJS',
  ].join('\n');
}

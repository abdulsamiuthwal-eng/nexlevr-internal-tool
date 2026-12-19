import type { UserRole } from '@/types/database';

export interface NavItem {
  label: string;
  href: string;
}

const ROLE_NAV_LINKS: Record<UserRole, NavItem[]> = {
  intern: [{ label: 'My Quests', href: '/intern' }],
  reviewer: [{ label: 'Review Console', href: '/reviewer' }],
};

export function getNavLinksForRole(role: UserRole): NavItem[] {
  return ROLE_NAV_LINKS[role] ?? [];
}

import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function SignOutButton() {
  return (
    <form action="/auth/signout" method="post">
      <Button type="submit" variant="outline" size="sm">
        <LogOut className="h-4 w-4" />
        <span>Sign Out</span>
      </Button>
    </form>
  );
}

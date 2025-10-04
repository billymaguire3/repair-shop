import { HomeIcon, File, UsersRound, LogOut } from 'lucide-react';
import Link from 'next/link';

import { NavButton } from '@/src/components/NavButton';
import { ModeToggle } from '@/src/components/ModeToggle';
import { LogoutLink } from '@kinde-oss/kinde-auth-nextjs/components';

import { Button } from '@/src/components/ui/button';

export function Header() {
  return (
    <header className="bg-background h-12 p-2 border-b sticky top-0 z-20 animate-slide">
      <div className="flex h-8 items-center justify-between w-full">
        <div className="flex items-center gap-2">
          <NavButton icon={HomeIcon} href="/home" label="Home" />
          <Link href="/home" className="flex justify-center items-center gap-2 ml-0" title="Home">
            <h1 className="hidden md:block text-xl font-bold m-0 mt-1">Billy&apos;s Computer Repair Shop</h1>
          </Link>
        </div>
        <div className="flex items-center">
          <NavButton icon={File} href="/tickets" label="Tickets" />
          <NavButton icon={UsersRound} href="/customers" label="Customers" />
          <ModeToggle />
          <Button asChild className="rounded-full" variant="ghost" size="icon" aria-label="Logout" title="Logout">
            <LogoutLink>
              <LogOut />
            </LogoutLink>
          </Button>
        </div>
      </div>
    </header>
  );
}

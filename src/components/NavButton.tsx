import { LucideIcon } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import Link from 'next/link';

type Props = {
  icon: LucideIcon;
  href: string;
  label: string;
};

export function NavButton({ icon: Icon, href, label }: Props) {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label}
      title={label}
      className="rounded-full transition-all duration-200 hover:scale-110 hover:bg-accent"
      asChild
    >
      {href ? (
        <Link href={href} className="transition-transform duration-200 hover:rotate-12">
          <Icon />
        </Link>
      ) : (
        <Icon />
      )}
    </Button>
  );
}

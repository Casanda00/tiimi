'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-2xl font-bold text-primary">
              Tiimi
            </Link>
            
            <div className="hidden md:flex gap-6">
              <Link 
                href="/feed" 
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === '/feed' ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                Feed
              </Link>
              <Link 
                href="/marketplace" 
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === '/marketplace' ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                Marketplace
              </Link>
              <Link 
                href="/borrow" 
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === '/borrow' ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                Borrow
              </Link>
              <Link 
                href="/messages" 
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === '/messages' ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                Messages
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/register">Register</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

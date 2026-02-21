'use client';
import { Search, Bell } from 'lucide-react';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { placeholderImages } from '@/lib/placeholder-images';

export function AppHeader() {
  const userAvatar = placeholderImages['user-avatar'];

  return (
    <header className="flex h-20 items-center justify-between border-b bg-card px-4 sm:px-6 sticky top-0 z-10">
      <div className="flex items-center gap-2 sm:gap-4">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-xl font-semibold sm:text-2xl">Hello, Ayush</h1>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input type="search" placeholder="Search..." className="pl-8 sm:w-[200px] lg:w-[300px]" />
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Bell className="h-5 w-5" />
          <span className="sr-only">Notifications</span>
        </Button>
        <Avatar className='h-9 w-9'>
          {userAvatar && (
            <AvatarImage
              src={userAvatar.imageUrl}
              alt={userAvatar.description}
              data-ai-hint={userAvatar.imageHint}
            />
          )}
          <AvatarFallback>AY</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}

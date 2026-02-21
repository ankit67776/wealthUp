'use client';
import { usePathname } from 'next/navigation';
import { LayoutGrid, Briefcase, ArrowRightLeft, Wallet, Settings, HelpCircle, LogOut } from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutGrid },
  { href: '#', label: 'My Investments', icon: Briefcase },
  { href: '#', label: 'Transactions', icon: ArrowRightLeft },
  { href: '#', label: 'My Wallet', icon: Wallet },
  { href: '#', label: 'Settings', icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();
  
  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarHeader className="p-4">
        <h1 className="text-2xl font-bold text-primary group-data-[collapsible=icon]:hidden">WealthUp</h1>
        <h1 className="text-2xl font-bold text-primary hidden group-data-[collapsible=icon]:block">W</h1>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map(item => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label, side: 'right' }}
              >
                <a href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarMenu>
           <SidebarMenuItem>
            <SidebarMenuButton tooltip={{ children: 'Need Help?', side: 'right' }}>
              <HelpCircle />
              <span>Need Help?</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip={{ children: 'Log Out', side: 'right' }}>
              <LogOut />
              <span>Log Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

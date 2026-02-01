'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, MessageCircle, Settings, User, LogOut, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const sidebarItems = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: BarChart3,
    },
    {
        title: 'Chat Assistant',
        href: '/chat',
        icon: MessageCircle,
    },
    {
        title: 'Profile',
        href: '/profile',
        icon: User,
    },
    {
        title: 'Settings',
        href: '/settings',
        icon: Settings,
    },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden lg:flex flex-col w-64 border-r min-h-screen bg-card/30 backdrop-blur-xl sticky top-0">
            <div className="p-6">
                <Link href="/" className="flex items-center gap-2 mb-8">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Phone className="h-4 w-4" />
                    </div>
                    <h1 className="text-lg font-bold tracking-tight">Voice Agent</h1>
                </Link>

                <nav className="space-y-1">
                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link key={item.href} href={item.href}>
                                <div
                                    className={cn(
                                        'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors',
                                        isActive
                                            ? 'bg-primary text-primary-foreground font-semibold'
                                            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                    )}
                                >
                                    <item.icon className="h-4 w-4" />
                                    {item.title}
                                </div>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="mt-auto p-6 border-t border-border/50">
                <Link href="/api/logout">
                    <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10">
                        <LogOut className="h-5 w-5" />
                        Sign Out
                    </Button>
                </Link>
            </div>
        </aside>
    );
}

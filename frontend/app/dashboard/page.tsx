'use client';

import { CallReports } from '@/components/dashboard/CallReports';
import { QuickActions } from '@/components/dashboard/QuickActions';
import { StatsOverview } from '@/components/dashboard/StatsOverview';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { useCalls } from '@/hooks/dashboard/useCalls';
import { useTranscript } from '@/hooks/dashboard/useTranscript';
import { useAuthStatus } from '@/hooks/auth/useAuthStatus';
import { Button } from '@/components/ui/button';
import { MessageCircle, Phone, Calendar, User } from 'lucide-react';
import Link from 'next/link';

import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const router = useRouter();
  const { authenticated, loading, user } = useAuthStatus();
  const { calls, refreshCalls } = useCalls();
  const { selectedTranscript, isTranscriptOpen, handleViewTranscript, handleCloseTranscript, handleDownloadReport } =
    useTranscript();

  const handleQuickAction = (message: string) => {
    // Navigate to chat with the message as a query parameter
    router.push(`/chat?message=${encodeURIComponent(message)}`);
  };

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Don't render anything if not authenticated (will redirect)
  if (!authenticated) {
    return null;
  }

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-6 py-8 md:py-12 max-w-7xl">
          {/* Header Section */}
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Welcome back, <span className="text-primary">{user?.name?.split(' ')[0] || 'User'}</span>
              </h1>
              <p className="text-sm text-muted-foreground">Your AI voice assistant is ready.</p>
            </div>

            <div className="flex items-center gap-3">
              <Link href="/chat?new=true">
                <Button size="sm" className="rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  New Chat
                </Button>
              </Link>
            </div>
          </header>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">
            {/* Left Column - Main Reports */}
            <div className="xl:col-span-2 space-y-8">
              <section className="h-full">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold tracking-tight">Recent Activity</h2>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:bg-muted text-xs uppercase tracking-widest font-bold">View All Activity</Button>
                </div>
                <CallReports
                  calls={calls}
                  selectedTranscript={selectedTranscript}
                  isTranscriptOpen={isTranscriptOpen}
                  onViewTranscript={handleViewTranscript}
                  onDownloadReport={handleDownloadReport}
                  onCloseTranscript={handleCloseTranscript}
                />
              </section>
            </div>

            {/* Right Column - Actions */}
            <div className="space-y-8">
              <section className="h-full">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold tracking-tight">Quick Actions</h2>
                </div>
                <QuickActions onSetMessage={handleQuickAction} />
              </section>
            </div>
          </div>

          {/* Performance Stats - Full Width at Bottom */}
          <section className="mt-12 border-t pt-10">
            <h2 className="text-2xl font-bold tracking-tight mb-8 px-2">Performance Overview</h2>
            <StatsOverview />
          </section>
        </div>
      </main>
    </div>
  );
}


import { Navigation, MobileNav } from "@/components/Navigation";
import { StatusIndicator } from "@/components/StatusIndicator";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Navigation />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 border-b border-border flex items-center justify-between px-6 md:px-10 sticky top-0 bg-background/80 backdrop-blur-md z-40">
          <div className="md:hidden flex items-center gap-2">
             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="font-bold text-white text-xs">GW</span>
            </div>
            <span className="font-headline font-bold text-lg">GuardWise</span>
          </div>
          <div className="hidden md:block">
            <h2 className="text-sm font-medium text-muted-foreground">Security Center</h2>
          </div>
          <div className="flex items-center gap-4">
            <StatusIndicator />
            <div className="w-10 h-10 bg-muted rounded-full overflow-hidden border border-border">
              <img src="https://picsum.photos/seed/user1/100/100" alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>
        <main className="flex-1 p-6 md:p-10 pb-24 md:pb-10 overflow-auto">
          {children}
        </main>
      </div>
      <MobileNav />
    </div>
  );
}

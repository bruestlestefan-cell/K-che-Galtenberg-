import { Sidebar } from "@/components/sidebar";
import { Team } from "@/components/team";

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="lg:pl-64 pb-20 lg:pb-0">
        <div className="p-4 sm:p-6 lg:p-8">
          <Team />
        </div>
      </main>
    </div>
  );
}

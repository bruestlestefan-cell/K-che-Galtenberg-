import { Sidebar } from "@/components/sidebar";
import { Rezepte } from "@/components/rezepte";

export default function RezeptePage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="lg:pl-64 pb-20 lg:pb-0">
        <div className="p-4 sm:p-6 lg:p-8">
          <Rezepte />
        </div>
      </main>
    </div>
  );
}

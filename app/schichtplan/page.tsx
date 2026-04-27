import { Sidebar } from "@/components/sidebar";
import { Schichtplan } from "@/components/schichtplan";

export default function SchichtplanPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="lg:pl-64 pb-20 lg:pb-0">
        <div className="p-4 sm:p-6 lg:p-8">
          <Schichtplan />
        </div>
      </main>
    </div>
  );
}

import { Sidebar } from "@/components/sidebar";
import { News } from "@/components/news";

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="lg:pl-64 pb-20 lg:pb-0">
        <div className="p-4 sm:p-6 lg:p-8">
          <News />
        </div>
      </main>
    </div>
  );
}

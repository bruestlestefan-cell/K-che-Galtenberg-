import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Philosophy } from "@/components/philosophy";
import { Menu } from "@/components/menu";
import { Ambience } from "@/components/ambience";
import { Reservation } from "@/components/reservation";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <Menu />
        <Ambience />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import HousePage from "@/components/HousePage";
import FarmPage from "@/components/FarmPage";
import ThemesPage from "@/components/ThemesPage";
import QuizPage from "@/components/QuizPage";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HousePage />
        <FarmPage />
        <ThemesPage />
        <QuizPage />
      </main>
      <Footer />
    </>
  );
}

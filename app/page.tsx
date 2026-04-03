import HeroSection from "./components/HeroSection";
import StorySection from "./components/StorySection";
import MenuSection from "./components/MenuSection";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <StorySection />
      <MenuSection />
      <ContactSection />

      <footer className="py-10 px-6 sm:px-12 lg:px-24 border-t border-white/5 bg-coffee-dark">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display text-xl font-bold text-coffee-cream tracking-wide">
            Black Bean
          </span>
          <p className="text-coffee-cream-muted/50 text-xs tracking-wider uppercase">
            &copy; {new Date().getFullYear()} Black Bean Roastery. Все права защищены.
          </p>
          <p className="text-coffee-brown/60 text-xs">
            Авторский кофе, обжаренный с точностью до градуса.
          </p>
        </div>
      </footer>
    </main>
  );
}

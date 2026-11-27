import { Header, Footer, BackToTop } from "./ui";
import {
  About, BackendProjects, Contact, Availability, Experience, FeaturedProjects, Hero, TechStack,
} from "./sections";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-accent-ink"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <TechStack />
        <FeaturedProjects />
        <BackendProjects />
        <Experience />
        <Availability />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
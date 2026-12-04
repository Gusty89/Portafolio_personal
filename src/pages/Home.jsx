import Hero from "../components/Hero";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Certifications from "../components/Certifications";
import Contact from "../components/Contact";

function Home({ theme, onToggleTheme }) {
  return (
    <>
      <Hero theme={theme} onToggleTheme={onToggleTheme} />
    </>
  );
}

export default Home;
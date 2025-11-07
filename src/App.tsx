import NavBar from "./components/NavBar";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import Main from "./components/Main";
import AboutMe from "./components/AboutMe";
import Bests from "./components/Bests";
import Contacts from "./components/Contacts";
import Gallery from "./components/Gallery";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  return (
    <main>
      <NavBar />
      <Main />
      <AboutMe />
      <Bests />
      <Gallery />
      <Contacts />
    </main>
  );
};

export default App;

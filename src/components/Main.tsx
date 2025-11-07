import { useStore } from "@tanstack/react-store";
import { navbarStore } from "../store/navbar-height.store";

const Main = () => {
  const height = useStore(navbarStore, (state) => state.height);

  return (
    <section
      id="main"
      className="relative min-h-[calc(100vh-var(--navbar-height))] w-full pt-[calc(3rem+var(--navbar-height))] pr-8 pb-12 pl-8"
    >
      Main
    </section>
  );
};

export default Main;

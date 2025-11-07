import { useStore } from "@tanstack/react-store";
import { navbarStore } from "../store/navbar-height.store";

const Bests = () => {
  const height = useStore(navbarStore, (state) => state.height);

  return (
    <section
      id="bests"
      className="relative min-h-screen w-full pt-[calc(3rem+var(--navbar-height))] pr-8 pb-12 pl-8"
    >
      Bests
    </section>
  );
};

export default Bests;

import { navbarStore } from "../store/navbar-height.store";
import { useStore } from "@tanstack/react-store";

const Gallery = () => {
  const height = useStore(navbarStore, (state) => state.height);

  return (
    <section
      id="gallery"
      className="relative min-h-screen w-full pt-[calc(3rem+var(--navbar-height))] pr-8 pb-12 pl-8"
    >
      Gallery
    </section>
  );
};

export default Gallery;

import { useStore } from "@tanstack/react-store";
import { navbarStore } from "../store/navbar-height.store";

const Contacts = () => {
  const height = useStore(navbarStore, (state) => state.height);

  return (
    <section
      id="contacts"
      className="relative min-h-screen w-full pt-[calc(3rem+var(--navbar-height))] pr-8 pb-12 pl-8"
    >
      Contacts
    </section>
  );
};

export default Contacts;

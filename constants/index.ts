interface INavLink {
  name: string;
  url: string;
}

const navLinks: INavLink[] = [
  {
    name: "About",
    url: "#about",
  },
  {
    name: "Bests",
    url: "#bests",
  },
  {
    name: "Gallery",
    url: "#gallery",
  },
  {
    name: "Contacts",
    url: "#contacts",
  },
];

export { navLinks };

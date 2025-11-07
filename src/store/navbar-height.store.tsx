import { Store } from "@tanstack/store";

interface NavbarState {
  height: number;
}

export const navbarStore = new Store<NavbarState>({
  height: 0,
});

// optional helper to set height
export const setNavbarHeight = (h: number) => {
  navbarStore.setState({ height: h });
};

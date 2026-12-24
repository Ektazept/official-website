import { navigation } from "./site-data.json";

export const listingLinks = [
  navigation.servicesDropdown,
  navigation.productsDropdown,
  navigation.packagesDropdown,
].map(({ label, mainHref }) => ({ label, href: mainHref }));

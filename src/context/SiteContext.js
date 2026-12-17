import { createContext, useContext } from "react";

export const SiteContext = createContext({
  content: {},
  photos: [],
  setSiteData: () => {},
});

export function useSite() {
  return useContext(SiteContext);
}

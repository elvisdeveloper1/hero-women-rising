import { useCallback, useEffect, useMemo, useState } from "react";
import { launchPhotos } from "../data/backgrounds";
import { launchEvent } from "../data/events";
import { organization } from "../data/organization";
import { contentApi } from "../lib/api";
import { SiteContext } from "./SiteContext";

const defaultContent = {
  home: {
    eyebrow: `${organization.shortName} · ${organization.location}`,
    title: "Rise with her.",
    subtitle: "Change everything.",
    description: organization.intro,
  },
  about: {
    eyebrow: "Who we are",
    title: "Women-led. Women-focused. Community-rooted.",
    description:
      "A non-profit, women-led and women-focused organization established in Kigali, Rwanda on 12th March 2025.",
    intro: organization.intro,
  },
  organization: {
    mission: organization.mission,
    vision: organization.vision,
    intro: organization.intro,
    objective: organization.objective,
  },
  gallery: {
    eyebrow: "Launch gallery",
    title: "Five moments from the opening.",
    description:
      "Photographs supplied by HERO WOMEN RISING RWANDA from the Kigali launch and community activities.",
  },
};

const defaultPhotos = launchEvent.photos.map((photo, index) => ({
  id: index + 1,
  label: photo.label,
  caption: photo.caption,
  url: launchPhotos[index],
  position: index,
}));

function mergeContent(content) {
  return Object.fromEntries(
    Object.entries(defaultContent).map(([section, fields]) => [
      section,
      { ...fields, ...(content?.[section] || {}) },
    ]),
  );
}

export default function SiteProvider({ children }) {
  const [content, setContent] = useState(defaultContent);
  const [photos, setPhotos] = useState(defaultPhotos);

  useEffect(() => {
    let active = true;

    contentApi
      .getSite()
      .then((data) => {
        if (!active) return;
        if (data?.content) setContent(mergeContent(data.content));
        if (Array.isArray(data?.photos) && data.photos.length > 0) {
          setPhotos(data.photos);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const setSiteData = useCallback((data = {}) => {
    if (data.content) setContent(mergeContent(data.content));
    if (Array.isArray(data.photos)) setPhotos(data.photos);
  }, []);

  const value = useMemo(
    () => ({ content, photos, setSiteData }),
    [content, photos, setSiteData],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

"use client";

import { useEffect } from "react";

// Fragments never reach the server. Keep previously shared review links useful.
export function LegacyTeamLink() {
  useEffect(() => {
    const followTeamLink = () => {
      if (window.location.hash !== "#our_team") return;
      const destination = new URL(window.location.href);
      destination.pathname = destination.pathname.replace(/\/about-us\/?$/, "/our-team/");
      destination.hash = "";
      window.location.replace(destination);
    };
    followTeamLink();
    window.addEventListener("hashchange", followTeamLink);
    return () => window.removeEventListener("hashchange", followTeamLink);
  }, []);
  return null;
}

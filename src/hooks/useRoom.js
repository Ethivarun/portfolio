import { useEffect, useState } from "react";
import { profile } from "../data/profile";

// Each door leads to its own address: /services/<slug>
const read = () => {
  const slug = window.location.pathname.match(/^\/services\/([\w-]+)\/?$/)?.[1];
  return profile.services.some((s) => s.slug === slug) ? slug : null;
};
const notify = () => window.dispatchEvent(new PopStateEvent("popstate"));

export const roomPath = (slug) => `/services/${slug}`;

/** From the home page into a room. */
export function enterRoom(slug) {
  window.history.pushState({ fromHome: true }, "", roomPath(slug));
  notify();
}

/** From one room straight into another (Back still returns to the home page). */
export function switchRoom(slug) {
  window.history.replaceState(window.history.state, "", roomPath(slug));
  notify();
}

/** Back to the doors, or to another home section when one is given. */
export function leaveRoom(section) {
  if (!section && window.history.state?.fromHome) {
    window.history.back();
    return;
  }
  window.history.replaceState({ scrollTo: section || "services" }, "", section ? `/#${section}` : "/");
  notify();
}

/** Slug of the room in the address bar, or null on the home page. */
export default function useRoom() {
  const [room, setRoom] = useState(read);
  useEffect(() => {
    const onChange = () => setRoom(read());
    window.addEventListener("popstate", onChange);
    return () => window.removeEventListener("popstate", onChange);
  }, []);
  return room;
}

import type { Metadata } from "next";
import NotFoundView from "@/components/NotFoundView";

// Its own title (not the home page's), noindex (overriding the layout's "index, follow"), and no canonical
// or hreflang for a page that doesn't exist.
export const metadata: Metadata = {
  title: "404",
  robots: { index: false, follow: true },
  alternates: {},
};

export default function NotFound() {
  return <NotFoundView />;
}

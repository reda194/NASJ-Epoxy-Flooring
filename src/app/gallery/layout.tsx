import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Epoxy Flooring Portfolio & Gallery | Epoxy Designs, LLC",
  description:
    "Browse our floor coating gallery of completed epoxy flooring projects across New England. See our work in garages, salons & more. Get inspired today!",
  alternates: {
    canonical: "https://epoxydesigns.net/gallery",
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

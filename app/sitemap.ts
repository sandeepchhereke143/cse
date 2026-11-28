import type { MetadataRoute } from "next";
import { articles } from "@/content/blog";
import { albums } from "@/content/gallery";
import { rooms } from "@/content/rooms";
import { isIndexable, site } from "@/content/site";
import { spaces } from "@/content/venues";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexable()) return [];

  const paths = [
    "/",
    "/services/",
    "/lawns/",
    "/banquets/",
    "/rooms/",
    "/weddings-events/",
    "/weddings/",
    "/corporate-events/",
    "/social-events/",
    "/birthday-parties/",
    "/catering-services/",
    "/gallery1/",
    "/about/",
    "/contact/",
    "/blog/",
    "/ventures/",
    "/virtual-kitchen/",
    "/drive-in-cafe/",
    "/privacy-policy/",
    "/terms-of-use/",
    ...spaces.map((space) => space.href),
    ...rooms.map((room) => room.href),
    ...albums.map((album) => `/gallery/${album.slug}/`),
    ...articles.map((article) => article.href),
  ];

  return paths.map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}

import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
    const base = "https://wilsport-gamma.vercel.app";
    const routes = ["", "/projects", ...PROJECTS.map((p) => `/projects/${p.slug}`)];
    return routes.map((route) => ({
        url: `${base}${route}`,
        lastModified: new Date(),
    }));
}

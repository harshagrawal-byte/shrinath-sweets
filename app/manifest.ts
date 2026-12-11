import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shrinath Sweets & Farsan",
    short_name: "Shrinath",
    description: "Fresh farsan, namkeen and sweets in Govindnagar, Dahod.",
    start_url: "/",
    display: "standalone",
    background_color: "#FBF4E6",
    theme_color: "#7A1F2B",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}

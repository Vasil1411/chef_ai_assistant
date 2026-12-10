import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CHEF — Готви с наличното",
    short_name: "CHEF",
    description:
      "Умен готварски асистент с таймери и адаптивни стъпки според продуктите в хладилника.",
    start_url: "/",
    display: "standalone",
    background_color: "#EFECE6",
    theme_color: "#E85D04",
    orientation: "portrait",
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
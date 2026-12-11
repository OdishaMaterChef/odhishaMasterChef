// Served at /manifest.webmanifest (app name, colours and icon for "Add to Home screen")
export default function manifest() {
  return {
    name: "Odisha Master Chef 2026",
    short_name: "Odisha Master Chef",
    description: "Free audition on 15 December, 9 AM – 12 PM at Mandi Darbar 2.0, Bhubaneswar.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf5e9",
    theme_color: "#7d1518",
    icons: [{ src: "/icon.png", sizes: "256x256", type: "image/png" }],
  };
}

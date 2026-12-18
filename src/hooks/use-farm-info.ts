// shortcut: static data, swap for a fetch when there's a real backend.
const farm = {
  name: "MiBoTech Farm",
  tagline: "Mobile Development Farm",
  about:
    "MiBoTech builds fast, reliable cross-platform mobile apps for iOS and Android.",
  services: [
    "App Design",
    "iOS & Android Development",
    "Cloud Builds & OTA Updates",
    "Maintenance & Support",
  ],
};

export function useFarmInfo() {
  return farm;
}

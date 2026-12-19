const images = import.meta.glob("../../assets/**/*.{webp,jpg}", {
  eager: true,
  query: "?url",
  import: "default",
});

export function getImageSrc(url: string): string {
  return images[url] || "";
}

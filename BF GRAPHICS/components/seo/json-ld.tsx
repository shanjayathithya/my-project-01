export function JsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeAgency",
    name: "BlueFrame Graphics",
    slogan: "Design Beyond Dimensions",
    url: "https://blueframegraphics.com",
    email: "hello@blueframegraphics.com",
    description:
      "Creative company specializing in branding, print design, packaging, invitation systems, UI/UX experiences, and video editing.",
    areaServed: "Worldwide",
    serviceType: [
      "T-Shirt Printing Design",
      "Invitation Design",
      "Business Card Design",
      "Packaging Design",
      "UI/UX Design",
      "Video Editing",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

import Products from "../nopage/home/Products";
import CollectionJsonLd from "../nopage/components/CollectionJsonLd";

export const metadata = {
  title: "Gold, Silver & Diamond Rings for Women | Pilantys Jewel",
  description:
    "Discover elegant gold, silver, and diamond rings at Pilantys Jewel. Explore beautifully crafted designer rings perfect for everyday wear, engagements, and special occasions. Worldwide shipping available.",
  keywords: [
    "gold rings",
    "diamond rings",
    "silver rings",
    "rings for women",
    "designer rings",
    "luxury rings",
    "buy rings online",
    "engagement rings",
    "gold jewelry",
    "diamond jewelry",
    "silver jewelry",
    "Pilantys Jewel"
  ],

  openGraph: {
    title: "Luxury Gold, Silver & Diamond Rings | Pilantys Jewel",
    description:
      "Shop stunning gold, silver, and diamond rings at Pilantys Jewel. Elegant ring designs crafted for timeless beauty and modern style.",
    url: "https://pilantys-jewelry.example.com/rings",
    siteName: "Pilantys Jewel",
    images: [
      {
        url: "https://pilantys-jewelry.example.com/logo1.png",
        width: 1200,
        height: 630,
        alt: "Luxury Rings Collection by Pilantys Jewel",
      },
    ],
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Designer Gold, Silver & Diamond Rings | Pilantys Jewel",
    description:
      "Explore the premium ring collection at Pilantys Jewel. Shop elegant gold, silver, and diamond rings crafted for every occasion.",
    images: ["https://pilantys-jewelry.example.com/logo1.png"],
  },

  alternates: {
    canonical: "https://pilantys-jewelry.example.com/rings",
  },
};

export default function Home() {
  return (
    <>
      <CollectionJsonLd slug="rings" title="Rings" description={metadata.description} />
      <Products
        category="rings"
        title="Rings"
      />
    </>
  );
}
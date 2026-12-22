import Products from "../nopage/home/Products";
import CollectionJsonLd from "../nopage/components/CollectionJsonLd";

export const metadata = {
  title: "Gold, Silver & Diamond Necklaces for Women | Pilantys Jewel",
  description:
    "Explore elegant gold, silver, and diamond necklaces at Pilantys Jewel. Discover beautifully crafted luxury necklaces designed for modern women and timeless style. Worldwide shipping available.",
  keywords: [
    "gold necklaces",
    "diamond necklaces",
    "silver necklaces",
    "necklaces for women",
    "luxury necklaces",
    "designer necklaces",
    "buy necklaces online",
    "gold jewelry",
    "diamond jewelry",
    "silver jewelry",
    "Pilantys Jewel"
  ],

  openGraph: {
    title: "Luxury Gold, Silver & Diamond Necklaces | Pilantys Jewel",
    description:
      "Shop premium gold, silver, and diamond necklaces from Pilantys Jewel. Elegant jewelry crafted with precision for everyday style and special occasions.",
    url: "https://pilantys-jewelry.example.com/necklaces",
    siteName: "Pilantys Jewel",
    images: [
      {
        url: "https://pilantys-jewelry.example.com/logo1.png",
        width: 1200,
        height: 630,
        alt: "Luxury Necklace Collection by Pilantys Jewel",
      },
    ],
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Designer Gold, Silver & Diamond Necklaces | Pilantys Jewel",
    description:
      "Discover elegant necklaces at Pilantys Jewel. Shop stunning gold, silver, and diamond necklace designs crafted for timeless beauty.",
    images: ["https://pilantys-jewelry.example.com/logo1.png"],
  },

  alternates: {
    canonical: "https://pilantys-jewelry.example.com/necklaces",
  },
};

export default function Home() {
  return (
    <>
      <CollectionJsonLd slug="necklace" title="Necklace" description={metadata.description} />
      <Products category="necklace" title="Necklace" />
    </>
  );
}
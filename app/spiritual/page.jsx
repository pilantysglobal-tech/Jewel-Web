import Products from "../nopage/home/Products";
import CollectionJsonLd from "../nopage/components/CollectionJsonLd";

export const metadata = {
  title: "Gold, Silver & Diamond Chains for Men & Women | Pilantys Jewel",
  description:
    "Discover premium gold, silver, and diamond chains at Pilantys Jewel. Elegant chain designs crafted with precision for men and women. Luxury jewelry with worldwide shipping.",
  keywords: [
    "gold chains",
    "silver chains",
    "diamond chains",
    "chains for women",
    "chains for men",
    "luxury chains",
    "designer chains",
    "buy chains online",
    "gold jewelry",
    "diamond jewelry",
    "silver jewelry",
    "Pilantys Jewel",
  ],

  openGraph: {
    title: "Luxury Gold, Silver & Diamond Chains | Pilantys Jewel",
    description:
      "Shop elegant gold, silver, and diamond chains from Pilantys Jewel. Timeless jewelry designs crafted for everyday wear and special occasions.",
    url: "https://pilantys-jewelry.example.com/chains",
    siteName: "Pilantys Jewel",
    images: [
      {
        url: "https://pilantys-jewelry.example.com/logo1.png",
        width: 1200,
        height: 630,
        alt: "Luxury Chains Collection by Pilantys Jewel",
      },
    ],
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Designer Gold, Silver & Diamond Chains | Pilantys Jewel",
    description:
      "Explore the elegant chains collection by Pilantys Jewel. Shop premium gold, silver, and diamond chains designed for modern style.",
    images: ["https://pilantys-jewelry.example.com/logo1.png"],
  },

  alternates: {
    canonical: "https://pilantys-jewelry.example.com/chains",
  },
};

export default function Home() {
  return (
    <>
      <CollectionJsonLd slug="spiritual" title="Spiritual" description={metadata.description} />
      <Products category="spiritual" title="Spiritual" />
    </>
  );
}
import Products from "../nopage/home/Products";
import CollectionJsonLd from "../nopage/components/CollectionJsonLd";

export const metadata = {
  title: "Gold, Silver & Diamond Pendants for Women | Pilantys Jewel",
  description:
    "Shop elegant gold, silver, and diamond pendants at Pilantys Jewel. Discover stylish designer pendants crafted with precision to add timeless elegance to your jewelry collection. Worldwide shipping available.",
  keywords: [
    "gold pendants",
    "diamond pendants",
    "silver pendants",
    "pendants for women",
    "designer pendants",
    "luxury pendants",
    "buy pendants online",
    "gold jewelry",
    "diamond jewelry",
    "silver jewelry",
    "Pilantys Jewel"
  ],

  openGraph: {
    title: "Luxury Gold, Silver & Diamond Pendants | Pilantys Jewel",
    description:
      "Explore the premium pendant collection at Pilantys Jewel. Beautifully crafted gold, silver, and diamond pendants designed for everyday elegance and special occasions.",
    url: "https://pilantys-jewelry.example.com/pendants",
    siteName: "Pilantys Jewel",
    images: [
      {
        url: "https://pilantys-jewelry.example.com/logo1.png",
        width: 1200,
        height: 630,
        alt: "Luxury Pendant Collection by Pilantys Jewel",
      },
    ],
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Designer Gold, Silver & Diamond Pendants | Pilantys Jewel",
    description:
      "Discover elegant pendant designs at Pilantys Jewel. Shop stunning gold, silver, and diamond pendants crafted for modern style and timeless beauty.",
    images: ["https://pilantys-jewelry.example.com/logo1.png"],
  },

  alternates: {
    canonical: "https://pilantys-jewelry.example.com/pendants",
  },
};

export default function Home() {
  return (
    <>
      <CollectionJsonLd slug="pendents" title="Pendants" description={metadata.description} />
      <Products
        category="pendents"
        title="Pendants"
      />
    </>
  );
}
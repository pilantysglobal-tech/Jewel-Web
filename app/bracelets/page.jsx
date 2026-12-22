import Products from "../nopage/home/Products";
import CollectionJsonLd from "../nopage/components/CollectionJsonLd";

export const metadata = {
  title: "Gold, Silver & Diamond Bracelets for Women | Pilantys Jewel",
  description:
    "Explore elegant gold, silver, and diamond bracelets at Pilantys Jewel. Discover beautifully crafted luxury bracelets designed for modern style and timeless elegance. Worldwide shipping available.",
  keywords: [
    "gold bracelets",
    "diamond bracelets",
    "silver bracelets",
    "bracelets for women",
    "luxury bracelets",
    "designer bracelets",
    "buy bracelets online",
    "gold jewelry",
    "diamond jewelry",
    "silver jewelry",
    "Pilantys Jewel",
  ],

  openGraph: {
    title: "Luxury Gold, Silver & Diamond Bracelets | Pilantys Jewel",
    description:
      "Shop premium gold, silver, and diamond bracelets from Pilantys Jewel. Elegant designs crafted with precision and shipped worldwide.",
    url: "https://pilantys-jewelry.example.com/bracelets",
    siteName: "Pilantys Jewel",
    images: [
      {
        url: "https://pilantys-jewelry.example.com/logo1.png",
        width: 1200,
        height: 630,
        alt: "Luxury Bracelets Collection by Pilantys Jewel",
      },
    ],
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Designer Gold, Silver & Diamond Bracelets | Pilantys Jewel",
    description:
      "Discover the stunning bracelet collection at Pilantys Jewel. Shop elegant gold, silver, and diamond bracelets perfect for every occasion.",
    images: ["https://pilantys-jewelry.example.com/logo1.png"],
  },

  alternates: {
    canonical: "https://pilantys-jewelry.example.com/bracelets",
  },
};

export default function Home() {
  return (
    <>
      <CollectionJsonLd slug="bracelets" title="Bracelets" description={metadata.description} />
      <Products
        category="bracelets"
        title="Bracelets"
      />
    </>
  );
}
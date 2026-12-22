import Products from "../nopage/home/Products";
import CollectionJsonLd from "../nopage/components/CollectionJsonLd";

export const metadata = {
  title: "Gold, Silver & Diamond Earrings for Women | Pilantys Jewel",
  description:
    "Shop elegant gold, silver, and diamond earrings at Pilantys Jewel. Discover stylish stud, hoop, and designer earrings crafted for modern elegance. Luxury jewelry with worldwide shipping.",
  keywords: [
    "gold earrings",
    "diamond earrings",
    "silver earrings",
    "earrings for women",
    "stud earrings",
    "hoop earrings",
    "designer earrings",
    "buy earrings online",
    "gold jewelry",
    "diamond jewelry",
    "silver jewelry",
    "Pilantys Jewel",
  ],

  openGraph: {
    title: "Luxury Gold, Silver & Diamond Earrings | Pilantys Jewel",
    description:
      "Explore the stunning earrings collection at Pilantys Jewel. Premium gold, silver, and diamond earrings designed for timeless elegance.",
    url: "https://pilantys-jewelry.example.com/earrings",
    siteName: "Pilantys Jewel",
    images: [
      {
        url: "https://pilantys-jewelry.example.com/logo1.png",
        width: 1200,
        height: 630,
        alt: "Luxury Earrings Collection by Pilantys Jewel",
      },
    ],
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Designer Gold, Silver & Diamond Earrings | Pilantys Jewel",
    description:
      "Shop beautiful gold, silver, and diamond earrings at Pilantys Jewel. Elegant designs perfect for everyday wear and special occasions.",
    images: ["https://pilantys-jewelry.example.com/logo1.png"],
  },

  alternates: {
    canonical: "https://pilantys-jewelry.example.com/earrings",
  },
};

export default function Home() {
  return (
    <>
      <CollectionJsonLd slug="earrings" title="Earrings" description={metadata.description} />
      <Products
        category="earrings"
        title="Earrings"
      />
    </>
  );
}
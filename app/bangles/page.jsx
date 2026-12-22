import Products from "../nopage/home/Products";
import CollectionJsonLd from "../nopage/components/CollectionJsonLd";

export const metadata = {
  title: "Gold, Silver & Diamond Bangles for Women | Pilantys Jewel",
  description:
    "Shop elegant gold, silver, and diamond bangles at Pilantys Jewel. Discover handcrafted bangles designed for modern women. Luxury jewelry crafted with precision and shipped worldwide.",
  keywords: [
    "gold bangles",
    "diamond bangles",
    "silver bangles",
    "bangles for women",
    "luxury bangles",
    "designer bangles",
    "buy bangles online",
    "gold jewelry",
    "diamond jewelry",
    "silver jewelry",
    "Pilantys Jewel",
  ],

  openGraph: {
    title: "Luxury Gold, Silver & Diamond Bangles | Pilantys Jewel",
    description:
      "Discover stunning gold, silver, and diamond bangles at Pilantys Jewel. Elegant designs crafted for timeless beauty and global delivery.",
    url: "https://pilantys-jewelry.example.com/bangles",
    siteName: "Pilantys Jewel",
    images: [
      {
        url: "https://pilantys-jewelry.example.com/logo1.png",
        width: 1200,
        height: 630,
        alt: "Luxury Bangles Collection by Pilantys Jewel",
      },
    ],
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Designer Gold, Silver & Diamond Bangles | Pilantys Jewel",
    description:
      "Explore the luxury bangles collection by Pilantys Jewel. Shop elegant gold, silver, and diamond bangles crafted for every occasion.",
    images: ["https://pilantys-jewelry.example.com/logo1.png"],
  },

  alternates: {
    canonical: "https://pilantys-jewelry.example.com/bangles",
  },
};

export default function Home() {
  return (
    <>
      <CollectionJsonLd slug="bangles" title="Bangles" description={metadata.description} />
      <Products category="bangles" title="Bangles" />
    </>
  );
}
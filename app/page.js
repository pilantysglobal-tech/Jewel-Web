import dynamic from "next/dynamic";
import Home1 from "./nopage/home/home1";
import Home2 from "./nopage/home/home2";
import Home3 from "./nopage/home/home3";

const Home4 = dynamic(() => import("./nopage/home/home4"));
const Home5 = dynamic(() => import("./nopage/home/home5"));
const Home6 = dynamic(() => import("./nopage/home/home6"));
const Home7 = dynamic(() => import("./nopage/home/home7"));

export const metadata = {
  title: "Pilantys Jewel | Fine Gold, Lab-Grown Diamond & 925 Silver Jewelry",
  description:
    "Shop timeless fine jewelry at Pilantys Jewel. Explore 9K, 14K, 18K gold, lab-grown diamond, and 925 silver rings, bangles, bracelets, earrings, necklaces, and pendants.",
  alternates: {
    canonical: "https://pilantys-jewelry.example.com",
  },
  openGraph: {
    title: "Pilantys Jewel | Fine Gold, Lab-Grown Diamond & 925 Silver Jewelry",
    description:
      "Shop timeless fine jewelry at Pilantys Jewel — rings, bangles, bracelets, earrings, necklaces, and pendants.",
    url: "https://pilantys-jewelry.example.com",
    siteName: "Pilantys Jewel",
    images: [
      {
        url: "https://pilantys-jewelry.example.com/logo1.png",
        width: 1200,
        height: 630,
        alt: "Pilantys Jewel - Timeless Fine Jewelry",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pilantys Jewel | Fine Gold, Lab-Grown Diamond & 925 Silver Jewelry",
    description:
      "Shop timeless fine jewelry at Pilantys Jewel — gold, lab-grown diamond, and 925 silver jewelry.",
    images: ["https://pilantys-jewelry.example.com/logo1.png"],
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://pilantys-jewelry.example.com/#organization",
      name: "Pilantys Jewel",
      url: "https://pilantys-jewelry.example.com",
      logo: {
        "@type": "ImageObject",
        url: "https://pilantys-jewelry.example.com/logo1.png",
      },
      sameAs: [
        "https://www.instagram.com/pilantys",
        "https://www.facebook.com/profile.php?id=61573927306902",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://pilantys-jewelry.example.com/#website",
      url: "https://pilantys-jewelry.example.com",
      name: "Pilantys Jewel",
      publisher: { "@id": "https://pilantys-jewelry.example.com/#organization" },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://pilantys-jewelry.example.com/search/{search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <h1 className="sr-only">
        Pilantys Jewel — Fine Gold, Lab-Grown Diamond and 925 Silver Jewelry
      </h1>
      {/* <Sale /> */}
      <Home1 />
      <Home2 />
      <Home3 />
      <Home4 />
      <Home5 />
      <Home6 />
      <Home7 />
    </main>
  );
}

import { dbConnect } from "../../utils/mongoose";
import { cache } from "react";
import Product from "../../models/product";
import ProductPageClient from "./ProductPageClient";
import { CATEGORY_LABELS, SITE_URL, calcProductPriceINR } from "../../lib/seo";

const VIDEO_EXT = /\.(mp4|webm|mov|m4v|ogv|ogg)(\?.*)?(#.*)?$/i;

const getProductForSeo = cache(async (slug) => {
  if (!slug || !process.env.MONGODB_URI) return null;
  try {
    await dbConnect();
    const product = await Product.findById(slug).lean();
    if (!product || product.status !== "live") return null;
    return product;
  } catch {
    return null;
  }
});

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductForSeo(slug);
  const url = `${SITE_URL}/products/${slug}`;

  if (!product) {
    return {
      title: "Fine Jewelry Piece",
      description: "Explore handcrafted gold, diamond, and 925 silver jewelry at Pilantys Jewel.",
      alternates: { canonical: url },
    };
  }

  const title = `${product.productName}${product.purity ? ` (${product.purity})` : ""}`;
  const description =
    product.description?.slice(0, 155) ||
    `Shop ${product.productName} in ${product.purity || product.metal || "fine metal"} at Pilantys Jewel.`;
  const images = [product.img1, product.img2, product.img3, product.img4].filter(
    (img) => img && !VIDEO_EXT.test(img)
  );

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | Pilantys Jewel`,
      description,
      url,
      siteName: "Pilantys Jewel",
      type: "website",
      images: images.length > 0 ? [{ url: images[0], alt: product.productName }] : [{ url: `${SITE_URL}/logo1.png`, alt: "Pilantys Jewel" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Pilantys Jewel`,
      description,
      images: images.length > 0 ? [images[0]] : [`${SITE_URL}/logo1.png`],
    },
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await getProductForSeo(slug);

  let jsonLd = null;
  if (product) {
    const url = `${SITE_URL}/products/${slug}`;
    const priceINR = calcProductPriceINR(product);
    const images = [product.img1, product.img2, product.img3, product.img4].filter(
      (img) => img && !VIDEO_EXT.test(img)
    );
    const categorySlug = product.category || "rings";
    const categoryLabel = CATEGORY_LABELS[categorySlug] || categorySlug;
    const material = [product.purity, product.metal].filter(Boolean).join(" ");

    const productSchema = {
      "@type": "Product",
      "@id": `${url}#product`,
      name: product.productName,
      description: product.description,
      url,
      brand: { "@type": "Brand", name: "Pilantys Jewel" },
      ...(product.itemNo ? { sku: product.itemNo } : {}),
      ...(material ? { material } : {}),
      ...(images.length > 0 ? { image: images } : {}),
      ...(priceINR > 0
        ? {
            offers: {
              "@type": "Offer",
              url,
              priceCurrency: "INR",
              price: priceINR,
            },
          }
        : {}),
    };

    const breadcrumbSchema = {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: categoryLabel,
          item: `${SITE_URL}/${categorySlug}`,
        },
        { "@type": "ListItem", position: 3, name: product.productName, item: url },
      ],
    };

    jsonLd = {
      "@context": "https://schema.org",
      "@graph": [productSchema, breadcrumbSchema],
    };
  }

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ProductPageClient />
    </>
  );
}

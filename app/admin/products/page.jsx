import ProductEditor from "./ProductEditor";

export const metadata = {
  title: "Product Admin",
  robots: { index: false, follow: false },
};

export default function AdminProductsPage() {
  return <ProductEditor />;
}

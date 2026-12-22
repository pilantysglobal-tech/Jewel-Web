import Image from "next/image";

export const metadata = {
  title: "Jewelry Certificates & Authenticity",
  description:
    "View Pilantys Jewel's jewelry quality, hallmarking, and authenticity certificates.",
  alternates: {
    canonical: "https://pilantys-jewelry.example.com/certificates",
  },
};

export default function ScreenshotPage() {
  return (
    <main className="w-screen h-screen relative bg-back">
      <h1 className="sr-only">Pilantys Jewel Jewelry Certificates and Authenticity</h1>
      <Image
        src="/certificate.png"
        alt="Pilantys Jewel jewelry authenticity and quality certificate"
        fill
        priority
        className="object-contain"
      />
    </main>
  );
}
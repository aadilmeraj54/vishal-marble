import { Suspense } from "react";
import { listAllProductImages } from "@/lib/supabaseImages";
import BoringFittingsGallery from "@/components/BoringFittingsGallery";

async function GalleryLoader() {
  const images = await listAllProductImages();
  return <BoringFittingsGallery images={images} />;
}

export default function BoringFittingsPage() {
  return (
    <main className="min-h-screen bg-[#F9F8F6]">
      <div className="bg-[#223631] py-12 text-center text-white">
        <h1 className="text-3xl font-bold sm:text-4xl">
          Boring &amp; Plumbing Fittings
        </h1>
        <p className="mt-2 text-sm text-gray-200 sm:text-base">
          Pipes, CPVC/PVC Fittings, Valves &amp; Borewell Accessories
        </p>
      </div>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-center text-gray-600">
            Loading products...
          </div>
        }
      >
        <GalleryLoader />
      </Suspense>
    </main>
  );
}

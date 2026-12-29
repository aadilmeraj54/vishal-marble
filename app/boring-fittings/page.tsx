import { Suspense } from "react";
import { listAllProductImages, BORING_FITTINGS_BUCKET } from "@/lib/supabaseImages";
import BoringFittingsGallery from "@/components/BoringFittingsGallery";

async function GalleryLoader() {
  const images = await listAllProductImages(BORING_FITTINGS_BUCKET);
  return <BoringFittingsGallery images={images} />;
}

export default function BoringFittingsPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading boring fittings...</div>}>
      <GalleryLoader />
    </Suspense>
  );
}

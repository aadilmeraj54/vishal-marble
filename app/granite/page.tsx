import { listAllProductImages } from "@/lib/supabaseImages";
import GraniteAddToCart from "@/components/GraniteAddToCart";
import Link from "next/link";

export const dynamic = "force-dynamic";

const GRANITE_BUCKET = "granite-tiles";
const DEFAULT_RATE = 100; // ₹100 / sq. ft.

function formatTitle(filename: string) {
  return filename
    .replace(/\.[^/.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default async function GranitePage() {
  const images = await listAllProductImages(GRANITE_BUCKET);

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A]">
      <section className="bg-[#223631] text-white py-14 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs uppercase tracking-[0.2em] text-white/70 mb-2">
            Stone Collection
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold mb-3">
            Granite Collection ({images.length})
          </h1>
          <p className="text-white/80 max-w-2xl">
            Absolute Black, Black Galaxy, Flamed &amp; counter slabs at{" "}
            <strong>₹{DEFAULT_RATE} / sq. ft.</strong>
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-12">
        {images.length === 0 ? (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <h2 className="text-lg font-semibold mb-2">No granite photos found yet</h2>
            <p className="text-sm text-gray-600 mb-4">
              Upload your granite slab images to the{" "}
              <code className="bg-gray-100 px-1.5 py-0.5 rounded">{GRANITE_BUCKET}</code>{" "}
              bucket in Supabase Storage with public SELECT access.
            </p>
            <Link
              href="/catalog"
              className="inline-block bg-[#8C0A09] text-white text-sm font-medium px-5 py-2.5 rounded-lg"
            >
              Back to Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((item) => {
              const title = formatTitle(item.name);
              return (
                <div
                  key={item.name}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                    <img
                      src={item.url}
                      alt={title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-lg font-semibold">{title}</h3>
                      <p className="text-[#8C0A09] font-semibold mt-1">
                        ₹{DEFAULT_RATE} / sq. ft.
                      </p>
                    </div>
                    <GraniteAddToCart
                      name={title}
                      imageUrl={item.url}
                      ratePerSqFt={DEFAULT_RATE}
                      defaultSqFt={100}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

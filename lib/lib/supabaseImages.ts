import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://hfvopvodzisfgcrtvptl.supabase.co";
const BUCKET_NAME = "products";

export function getProductImageUrl(filename: string): string {
  return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET_NAME}/${encodeURIComponent(
    filename
  )}`;
}

// Paste your anon key in .env.local as NEXT_PUBLIC_SUPABASE_ANON_KEY to auto-list all 102 files
export async function listAllProductImages(): Promise<{ name: string; url: string }[]> {
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!anonKey) return [];

  const supabase = createClient(SUPABASE_URL, anonKey);
  const { data, error } = await supabase.storage.from(BUCKET_NAME).list("", {
    limit: 200,
    sortBy: { column: "name", order: "asc" },
  });

  if (error || !data) return [];

  return data
    .filter((file) => !file.name.startsWith(".") && file.id !== null)
    .map((file) => ({
      name: file.name,
      url: getProductImageUrl(file.name),
    }));
}
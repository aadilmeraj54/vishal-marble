export const SUPABASE_URL = "https://hfvopvodzisfgcrtvpti.supabase.co";
export const BORING_FITTINGS_BUCKET = "boring-fittings-v2";

export function getBoringFittingImageUrl(filePath: string): string {
  const cleanPath = filePath.replace(/^\/+/, "");
  return `${SUPABASE_URL}/storage/v1/object/public/${BORING_FITTINGS_BUCKET}/${cleanPath}`;
}

export async function listAllProductImages(bucket: string = BORING_FITTINGS_BUCKET) {
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (anonKey) {
    headers.apikey = anonKey;
    headers.Authorization = `Bearer ${anonKey}`;
  }

  try {
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/list/${bucket}`, {
      method: "POST",
      headers,
      body: JSON.stringify({ prefix: "", limit: 1000 }),
      cache: "no-store",
    });

    if (!res.ok) return [];
    const files: Array<{ name: string }> = await res.json();
    return files
      .filter((file) => file.name && !file.name.startsWith("."))
      .map((file) => ({
        name: file.name,
        url: `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${file.name}`,
      }));
  } catch {
    return [];
  }
}

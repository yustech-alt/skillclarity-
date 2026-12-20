export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
export const isSupabaseConfigured = supabaseUrl !== "" && supabaseKey !== "";

export const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "";
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@skillclarity.africa";

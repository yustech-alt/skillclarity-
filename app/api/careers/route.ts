import { getAllCareers, getCareerBySlug } from "@/lib/careers";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  
  if (slug) {
    // Return a specific career by slug
    const career = getCareerBySlug(slug);
    if (!career) {
      return NextResponse.json({ error: "Career not found" }, { status: 404 });
    }
    return NextResponse.json(career);
  }
  
  // Return all careers
  const careers = getAllCareers();
  return NextResponse.json(careers);
}
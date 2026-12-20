import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  
  try {
    const { sessionId, questionId, answer } = await request.json();
    
    // Save the response
    const { error } = await supabase
      .from("discovery_responses")
      .upsert({
        session_id: sessionId,
        question_key: questionId,
        answer: answer,
        skipped: false
      }, {
        onConflict: "session_id,question_key"
      });
      
    if (error) {
      console.error("Error saving discovery response:", error);
      return NextResponse.json({ error: "Failed to save response" }, { status: 500 });
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in discovery API:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
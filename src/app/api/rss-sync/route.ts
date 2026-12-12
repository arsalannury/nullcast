import { NextRequest, NextResponse } from "next/server";
import { syncEpisodes } from "@/lib/sync-episodes";

export async function POST(request: NextRequest) {
  const secret = process.env.RSS_SYNC_SECRET;
  const authorization = request.headers.get("authorization");

  if (!secret) {
    return NextResponse.json(
      { success: false, message: "Sync secret is not configured" },
      { status: 500 },
    );
  }

  if (authorization !== `Bearer ${secret}`) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  try {
    const result = await syncEpisodes();

    return NextResponse.json({
      success: true,
      message: "Episodes synced successfully",
      ...result,
    });
  } catch (error) {
    console.error("Episode sync error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to sync episodes",
      },
      { status: 500 },
    );
  }
}

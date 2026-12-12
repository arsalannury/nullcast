import { NextResponse } from "next/server";
import { fetchAndParseRssFeed } from "@/lib/rss-xml-parse";
import { mapRssEpisode } from "@/lib/episode-mapper";

export async function GET() {
  try {
    const feed = await fetchAndParseRssFeed();

    const mappedEpisodes = feed.episodes.map(mapRssEpisode);

    return NextResponse.json({
      success: true,
      podcastTitle: feed.title,
      totalEpisodes: mappedEpisodes.length,
      mappedEpisodes,
    });
  } catch (error) {
    console.error("RSS mapping error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to map RSS episodes",
      },
      { status: 500 },
    );
  }
}

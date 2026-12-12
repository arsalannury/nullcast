import { prisma } from "@/lib/prisma";
import { fetchAndParseRssFeed } from "@/lib/rss-xml-parse";
import { mapRssEpisode } from "@/lib/episode-mapper";

export async function syncEpisodes() {
  // 1. دریافت اطلاعات از RSS
  const feed = await fetchAndParseRssFeed();

  // 2. تبدیل تمام اپیزودها به ساختار دیتابیس
  const episodes = feed.episodes.map(mapRssEpisode);

  // 3. ذخیره یا به‌روزرسانی اپیزودها
  for (const episode of episodes) {
    await prisma.episode.upsert({
      where: {
        acastEpisodeId: episode.acastEpisodeId,
      },

      create: episode,

      update: {
        rssGuid: episode.rssGuid,
        title: episode.title,
        subtitle: episode.subtitle,
        description: episode.description,
        coverImage: episode.coverImage,
        audioUrl: episode.audioUrl,
        audioMimeType: episode.audioMimeType,
        audioFileSize: episode.audioFileSize,
        episodeUrl: episode.episodeUrl,
        duration: episode.duration,
        publishedAt: episode.publishedAt,
        season: episode.season,
        episodeNumber: episode.episodeNumber,
        episodeType: episode.episodeType,
        syncedAt: episode.syncedAt,
        embedUrl: episode.embedUrl,
      },
    });
  }

  return {
    podcastTitle: feed.title,
    syncedCount: episodes.length,
  };
}

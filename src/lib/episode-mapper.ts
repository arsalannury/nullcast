type RssItem = Record<string, any>;

function parseDuration(value?: string): number | null {
  if (!value) return null;

  const parts = value.split(":").map(Number);

  if (
    parts.length < 2 ||
    parts.length > 3 ||
    parts.some((part) => !Number.isFinite(part))
  ) {
    return null;
  }

  return parts.reduce((total, part) => total * 60 + part, 0);
}

function parseNumber(value?: string): number | null {
  if (!value) return null;

  const number = Number(value);

  return Number.isInteger(number) ? number : null;
}

export function mapRssEpisode(item: RssItem) {
  const acastEpisodeId = String(item["acast:episodeId"] ?? "");

  if (!acastEpisodeId) {
    throw new Error("Episode is missing its Acast ID");
  }

  const guid = item.guid;
  const rssGuid =
    typeof guid === "object" && guid !== null
      ? String(guid["#text"] ?? "")
      : String(guid ?? "");

  const description = item.description;
  const descriptionHtml =
    typeof description === "object" && description !== null
      ? description.__cdata
      : description;

  const image = item["itunes:image"];
  const enclosure = item.enclosure;

  const title = String(item.title ?? "");

  const publishedDate = item.pubDate ? new Date(item.pubDate) : null;

  const publishedAt =
    publishedDate && !Number.isNaN(publishedDate.getTime())
      ? publishedDate
      : null;
console.log(
  `https://embed.acast.com/${item["acast:showId"]}/${acastEpisodeId}`
);
  return {
    acastEpisodeId,
    rssGuid: rssGuid || null,
    title,
    subtitle: item["itunes:subtitle"] ?? null,
    description: descriptionHtml ?? null,

    coverImage: image?.["@_href"] ?? null,
    audioUrl: enclosure?.["@_url"] ?? null,
    audioMimeType: enclosure?.["@_type"] ?? null,
    audioFileSize: parseNumber(enclosure?.["@_length"]),
    episodeUrl: item.link ?? null,

    slug: `${title.trim().replace(/\s+/g, "-")}-${acastEpisodeId.slice(-6)}`,
    duration: parseDuration(item["itunes:duration"]),
    publishedAt,
    season: parseNumber(item["itunes:season"]),
    episodeNumber: parseNumber(item["itunes:episode"]),
    episodeType: item["itunes:episodeType"] ?? null,
    embedUrl: `https://embed.acast.com/${item["acast:showId"]}/${acastEpisodeId}`,

    isPublished: true,
    syncedAt: new Date(),
  };
}

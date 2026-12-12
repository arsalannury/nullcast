import { XMLParser } from "fast-xml-parser";

const RSS_URL = "https://feeds.acast.com/public/shows/6a5e7d6c19fcc7b0d03ede54";

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  cdataPropName: "__cdata",
  parseTagValue: false,
});

export async function fetchAndParseRssFeed() {
  const response = await fetch(RSS_URL, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`RSS request failed: ${response.status}`);
  }

  const xml = await response.text();

  const result = parser.parse(xml);

  const channel = result.rss?.channel;

  if (!channel) {
    throw new Error("Invalid RSS feed: channel not found");
  }

  const items = Array.isArray(channel.item)
    ? channel.item
    : channel.item
      ? [channel.item]
      : [];

  return {
    title: channel.title,
    description: channel.description,
    episodes: items,
  };
}

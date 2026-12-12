-- CreateTable
CREATE TABLE "Episode" (
    "id" TEXT NOT NULL,
    "acastEpisodeId" TEXT NOT NULL,
    "rssGuid" TEXT,
    "title" TEXT NOT NULL,
    "subtitle" TEXT,
    "description" TEXT,
    "coverImage" TEXT,
    "audioUrl" TEXT,
    "audioMimeType" TEXT,
    "audioFileSize" INTEGER,
    "episodeUrl" TEXT,
    "slug" TEXT NOT NULL,
    "duration" INTEGER,
    "publishedAt" TIMESTAMP(3),
    "season" INTEGER,
    "episodeNumber" INTEGER,
    "episodeType" TEXT,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "syncedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Episode_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Episode_acastEpisodeId_key" ON "Episode"("acastEpisodeId");

-- CreateIndex
CREATE UNIQUE INDEX "Episode_slug_key" ON "Episode"("slug");

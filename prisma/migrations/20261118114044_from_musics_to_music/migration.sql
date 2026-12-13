/*
  Warnings:

  - You are about to drop the `musics` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_ArtistToMusic" DROP CONSTRAINT "_ArtistToMusic_B_fkey";

-- DropForeignKey
ALTER TABLE "histories" DROP CONSTRAINT "histories_music_id_fkey";

-- DropForeignKey
ALTER TABLE "likes" DROP CONSTRAINT "likes_music_id_fkey";

-- DropForeignKey
ALTER TABLE "musics" DROP CONSTRAINT "musics_genre_id_fkey";

-- DropTable
DROP TABLE "musics";

-- CreateTable
CREATE TABLE "music" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "url_with_clip" TEXT,
    "duration" INTEGER NOT NULL,
    "auditionsCount" INTEGER NOT NULL DEFAULT 0,
    "likesCount" INTEGER NOT NULL DEFAULT 0,
    "preview_url" TEXT,
    "preview_x480_url" TEXT,
    "segment_map" INTEGER NOT NULL DEFAULT 0,
    "segments_count" INTEGER NOT NULL DEFAULT 0,
    "codec" TEXT NOT NULL DEFAULT 'mp3',
    "bitrates" INTEGER[] DEFAULT ARRAY[]::INTEGER[],
    "status" "MusicStatus" NOT NULL DEFAULT 'PENDING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "genre_id" INTEGER,

    CONSTRAINT "music_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "music_url_key" ON "music"("url");

-- AddForeignKey
ALTER TABLE "music" ADD CONSTRAINT "music_genre_id_fkey" FOREIGN KEY ("genre_id") REFERENCES "genres"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "likes" ADD CONSTRAINT "likes_music_id_fkey" FOREIGN KEY ("music_id") REFERENCES "music"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "histories" ADD CONSTRAINT "histories_music_id_fkey" FOREIGN KEY ("music_id") REFERENCES "music"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_ArtistToMusic" ADD CONSTRAINT "_ArtistToMusic_B_fkey" FOREIGN KEY ("B") REFERENCES "music"("id") ON DELETE CASCADE ON UPDATE CASCADE;

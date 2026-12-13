-- CreateEnum
CREATE TYPE "MusicStatus" AS ENUM ('PROCESSING', 'READY');

-- AlterTable
ALTER TABLE "musics" ADD COLUMN     "codec" TEXT NOT NULL DEFAULT 'mp3',
ADD COLUMN     "segment_map" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "status" "MusicStatus" NOT NULL DEFAULT 'PROCESSING';

/*
  Warnings:

  - You are about to drop the column `video_clip_url` on the `musics` table. All the data in the column will be lost.

*/
-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "MusicStatus" ADD VALUE 'PENDING';
ALTER TYPE "MusicStatus" ADD VALUE 'FAILED';

-- AlterTable
ALTER TABLE "musics" DROP COLUMN "video_clip_url",
ADD COLUMN     "preview_x480_url" TEXT,
ADD COLUMN     "url_with_clip" TEXT,
ALTER COLUMN "status" SET DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "token_version" INTEGER NOT NULL DEFAULT 0;

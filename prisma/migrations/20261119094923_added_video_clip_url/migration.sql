/*
  Warnings:

  - You are about to drop the column `url_with_clip` on the `music` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "music" DROP COLUMN "url_with_clip",
ADD COLUMN     "video_clip_url" TEXT;

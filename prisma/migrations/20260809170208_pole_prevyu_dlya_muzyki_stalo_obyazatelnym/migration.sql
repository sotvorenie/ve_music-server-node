/*
  Warnings:

  - Made the column `preview_url` on table `musics` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "musics" ALTER COLUMN "preview_url" SET NOT NULL;

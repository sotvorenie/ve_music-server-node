-- AlterTable
ALTER TABLE "musics" ADD COLUMN     "bitrates" INTEGER[] DEFAULT ARRAY[]::INTEGER[];

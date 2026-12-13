-- CreateEnum
CREATE TYPE "SearchType" AS ENUM ('MUSIC', 'ARTISTS');

-- AlterTable
ALTER TABLE "Search" ADD COLUMN     "type" "SearchType" NOT NULL DEFAULT 'MUSIC';

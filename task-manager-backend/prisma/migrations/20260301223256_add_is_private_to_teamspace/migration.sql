-- DropIndex
DROP INDEX "Teamspace_name_idx";

-- DropIndex
DROP INDEX "Teamspace_name_key";

-- AlterTable
ALTER TABLE "Teamspace" ADD COLUMN     "isPrivate" BOOLEAN NOT NULL DEFAULT false;

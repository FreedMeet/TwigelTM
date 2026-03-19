/*
  Warnings:

  - Made the column `managerId` on table `Project` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Project" ALTER COLUMN "managerId" SET NOT NULL;

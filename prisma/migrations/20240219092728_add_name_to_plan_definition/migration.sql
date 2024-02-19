/*
  Warnings:

  - Added the required column `name` to the `PlanDefinition` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "PlanDefinition" ADD COLUMN     "name" TEXT NOT NULL;

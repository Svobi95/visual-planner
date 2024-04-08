/*
  Warnings:

  - You are about to drop the `TransformationDefinitionAfterEndTask` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TransformationDefinitionBeforeStartTask` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TransformationDefinitionEachCycleTask` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `transformationDefinitionId` to the `TaskDefinition` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `TaskDefinition` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "TaskType" AS ENUM ('BeforeStart', 'EachCycle', 'AfterEnd');

-- DropForeignKey
ALTER TABLE "TransformationDefinitionAfterEndTask" DROP CONSTRAINT "TransformationDefinitionAfterEndTask_taskDefinitionId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationDefinitionAfterEndTask" DROP CONSTRAINT "TransformationDefinitionAfterEndTask_transformationDefinit_fkey";

-- DropForeignKey
ALTER TABLE "TransformationDefinitionBeforeStartTask" DROP CONSTRAINT "TransformationDefinitionBeforeStartTask_taskDefinitionId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationDefinitionBeforeStartTask" DROP CONSTRAINT "TransformationDefinitionBeforeStartTask_transformationDefi_fkey";

-- DropForeignKey
ALTER TABLE "TransformationDefinitionEachCycleTask" DROP CONSTRAINT "TransformationDefinitionEachCycleTask_taskDefinitionId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationDefinitionEachCycleTask" DROP CONSTRAINT "TransformationDefinitionEachCycleTask_transformationDefini_fkey";

-- AlterTable
ALTER TABLE "TaskDefinition" ADD COLUMN     "transformationDefinitionId" TEXT NOT NULL,
ADD COLUMN     "type" "TaskType" NOT NULL;

-- DropTable
DROP TABLE "TransformationDefinitionAfterEndTask";

-- DropTable
DROP TABLE "TransformationDefinitionBeforeStartTask";

-- DropTable
DROP TABLE "TransformationDefinitionEachCycleTask";

-- AddForeignKey
ALTER TABLE "TaskDefinition" ADD CONSTRAINT "TaskDefinition_transformationDefinitionId_fkey" FOREIGN KEY ("transformationDefinitionId") REFERENCES "TransformationDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

/*
  Warnings:

  - You are about to drop the column `planDefinitionUnassignedDigitalEntityId` on the `DigitalEntityFormField` table. All the data in the column will be lost.
  - You are about to drop the column `planDefinitionId` on the `TransformationTemplate` table. All the data in the column will be lost.
  - You are about to drop the column `stationId` on the `TransformationTemplate` table. All the data in the column will be lost.
  - You are about to drop the `PlanDefinitionUnassignedDigitalEntity` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TransformationTemplateAfterEndTask` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TransformationTemplateBeforeStartTask` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TransformationTemplateDigitalEntity` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TransformationTemplateEachCycleTask` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TransformationTemplateInput` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TransformationTemplateOutput` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TransformationTemplateProductionEntity` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "DigitalEntityFormField" DROP CONSTRAINT "DigitalEntityFormField_planDefinitionUnassignedDigitalEnti_fkey";

-- DropForeignKey
ALTER TABLE "PlanDefinitionUnassignedDigitalEntity" DROP CONSTRAINT "PlanDefinitionUnassignedDigitalEntity_planId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplate" DROP CONSTRAINT "TransformationTemplate_stationId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplateAfterEndTask" DROP CONSTRAINT "TransformationTemplateAfterEndTask_taskDefinitionId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplateAfterEndTask" DROP CONSTRAINT "TransformationTemplateAfterEndTask_transformationTemplateI_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplateBeforeStartTask" DROP CONSTRAINT "TransformationTemplateBeforeStartTask_taskDefinitionId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplateBeforeStartTask" DROP CONSTRAINT "TransformationTemplateBeforeStartTask_transformationTempla_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplateDigitalEntity" DROP CONSTRAINT "TransformationTemplateDigitalEntity_digitalEntityDefinitio_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplateDigitalEntity" DROP CONSTRAINT "TransformationTemplateDigitalEntity_templateInputId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplateDigitalEntity" DROP CONSTRAINT "TransformationTemplateDigitalEntity_templateOutputId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplateEachCycleTask" DROP CONSTRAINT "TransformationTemplateEachCycleTask_taskDefinitionId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplateEachCycleTask" DROP CONSTRAINT "TransformationTemplateEachCycleTask_transformationTemplate_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplateInput" DROP CONSTRAINT "TransformationTemplateInput_transformationTemplateId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplateOutput" DROP CONSTRAINT "TransformationTemplateOutput_transformationTemplateId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplateProductionEntity" DROP CONSTRAINT "TransformationTemplateProductionEntity_productionEntityDef_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplateProductionEntity" DROP CONSTRAINT "TransformationTemplateProductionEntity_templateInputId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationTemplateProductionEntity" DROP CONSTRAINT "TransformationTemplateProductionEntity_templateOutputId_fkey";

-- AlterTable
ALTER TABLE "DigitalEntityFormField" DROP COLUMN "planDefinitionUnassignedDigitalEntityId",
ADD COLUMN     "transformationTemplateDigitalEntityId" TEXT,
ADD COLUMN     "transformationTemplateUnassignedDigitalEntityId" TEXT,
ADD COLUMN     "unassignedDigitalEntityId" TEXT;

-- AlterTable
ALTER TABLE "TaskDefinition" ADD COLUMN     "transformationTemplateNodeId" TEXT;

-- AlterTable
ALTER TABLE "TransformationDefinition" ADD COLUMN     "transformationTemplateId" TEXT,
ALTER COLUMN "planDefinitionId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "TransformationTemplate" DROP COLUMN "planDefinitionId",
DROP COLUMN "stationId",
ADD COLUMN     "lastEditedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- DropTable
DROP TABLE "PlanDefinitionUnassignedDigitalEntity";

-- DropTable
DROP TABLE "TransformationTemplateAfterEndTask";

-- DropTable
DROP TABLE "TransformationTemplateBeforeStartTask";

-- DropTable
DROP TABLE "TransformationTemplateDigitalEntity";

-- DropTable
DROP TABLE "TransformationTemplateEachCycleTask";

-- DropTable
DROP TABLE "TransformationTemplateInput";

-- DropTable
DROP TABLE "TransformationTemplateOutput";

-- DropTable
DROP TABLE "TransformationTemplateProductionEntity";

-- CreateTable
CREATE TABLE "UnassignedDigitalEntity" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "planId" TEXT,
    "transformationTemplateId" TEXT,
    "fileDescription" TEXT,
    "fileTypes" TEXT,
    "type" "DigitalEntityType" NOT NULL,
    "xCoordinate" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "yCoordinate" DOUBLE PRECISION NOT NULL DEFAULT 0,

    CONSTRAINT "UnassignedDigitalEntity_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "UnassignedDigitalEntity" ADD CONSTRAINT "UnassignedDigitalEntity_planId_fkey" FOREIGN KEY ("planId") REFERENCES "PlanDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UnassignedDigitalEntity" ADD CONSTRAINT "UnassignedDigitalEntity_transformationTemplateId_fkey" FOREIGN KEY ("transformationTemplateId") REFERENCES "TransformationTemplate"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinition" ADD CONSTRAINT "TransformationDefinition_transformationTemplateId_fkey" FOREIGN KEY ("transformationTemplateId") REFERENCES "TransformationTemplate"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DigitalEntityFormField" ADD CONSTRAINT "DigitalEntityFormField_unassignedDigitalEntityId_fkey" FOREIGN KEY ("unassignedDigitalEntityId") REFERENCES "UnassignedDigitalEntity"("id") ON DELETE SET NULL ON UPDATE CASCADE;

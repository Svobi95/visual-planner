/*
  Warnings:

  - You are about to drop the column `definitionInputId` on the `TransformationDefinitionDigitalEntity` table. All the data in the column will be lost.
  - You are about to drop the column `definitionOutputId` on the `TransformationDefinitionDigitalEntity` table. All the data in the column will be lost.
  - You are about to drop the column `digitalEntityDefinitionId` on the `TransformationDefinitionDigitalEntity` table. All the data in the column will be lost.
  - You are about to drop the column `definitionInputId` on the `TransformationDefinitionProductionEntity` table. All the data in the column will be lost.
  - You are about to drop the column `definitionOutputId` on the `TransformationDefinitionProductionEntity` table. All the data in the column will be lost.
  - Added the required column `name` to the `TransformationDefinitionDigitalEntity` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `TransformationDefinitionDigitalEntity` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `TransformationDefinitionInput` table without a default value. This is not possible if the table is not empty.
  - Added the required column `type` to the `TransformationDefinitionOutput` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "FormInputType" AS ENUM ('Text', 'Description', 'Select');

-- CreateEnum
CREATE TYPE "DigitalEntityType" AS ENUM ('File', 'Form');

-- CreateEnum
CREATE TYPE "InputOutputType" AS ENUM ('Digital', 'Production');

-- DropForeignKey
ALTER TABLE "TransformationDefinition" DROP CONSTRAINT "TransformationDefinition_stationId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationDefinitionDigitalEntity" DROP CONSTRAINT "TransformationDefinitionDigitalEntity_definitionInputId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationDefinitionDigitalEntity" DROP CONSTRAINT "TransformationDefinitionDigitalEntity_definitionOutputId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationDefinitionDigitalEntity" DROP CONSTRAINT "TransformationDefinitionDigitalEntity_digitalEntityDefinit_fkey";

-- DropForeignKey
ALTER TABLE "TransformationDefinitionProductionEntity" DROP CONSTRAINT "TransformationDefinitionProductionEntity_definitionInputId_fkey";

-- DropForeignKey
ALTER TABLE "TransformationDefinitionProductionEntity" DROP CONSTRAINT "TransformationDefinitionProductionEntity_definitionOutputI_fkey";

-- AlterTable
ALTER TABLE "PlanDefinition" ADD COLUMN     "canvas" JSONB;

-- AlterTable
ALTER TABLE "TransformationDefinition" ADD COLUMN     "note" TEXT,
ADD COLUMN     "xCoordinate" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "yCoordinate" DOUBLE PRECISION NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "TransformationDefinitionDigitalEntity" DROP COLUMN "definitionInputId",
DROP COLUMN "definitionOutputId",
DROP COLUMN "digitalEntityDefinitionId",
ADD COLUMN     "fileDescription" TEXT,
ADD COLUMN     "fileTypes" TEXT,
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "type" "DigitalEntityType" NOT NULL,
ADD COLUMN     "xCoordinate" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "yCoordinate" DOUBLE PRECISION NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "TransformationDefinitionInput" ADD COLUMN     "transformationDefinitionDigitalEntityId" TEXT,
ADD COLUMN     "transformationDefinitionProductionEntityId" TEXT,
ADD COLUMN     "type" "InputOutputType" NOT NULL;

-- AlterTable
ALTER TABLE "TransformationDefinitionOutput" ADD COLUMN     "transformationDefinitionDigitalEntityId" TEXT,
ADD COLUMN     "transformationDefinitionProductionEntityId" TEXT,
ADD COLUMN     "type" "InputOutputType" NOT NULL;

-- AlterTable
ALTER TABLE "TransformationDefinitionProductionEntity" DROP COLUMN "definitionInputId",
DROP COLUMN "definitionOutputId",
ADD COLUMN     "xCoordinate" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "yCoordinate" DOUBLE PRECISION NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "PlanDefinitionUnassignedDigitalEntity" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "planId" TEXT NOT NULL,
    "fileDescription" TEXT,
    "fileTypes" TEXT,
    "type" "DigitalEntityType" NOT NULL,
    "xCoordinate" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "yCoordinate" DOUBLE PRECISION NOT NULL DEFAULT 0,

    CONSTRAINT "PlanDefinitionUnassignedDigitalEntity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DigitalEntityFormField" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "descriptionValue" TEXT,
    "type" "FormInputType" NOT NULL,
    "isMultipleSelect" BOOLEAN NOT NULL DEFAULT false,
    "options" JSONB,
    "planDefinitionUnassignedDigitalEntityId" TEXT,
    "transformationDefinitionDigitalEntityId" TEXT,

    CONSTRAINT "DigitalEntityFormField_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "PlanDefinitionUnassignedDigitalEntity" ADD CONSTRAINT "PlanDefinitionUnassignedDigitalEntity_planId_fkey" FOREIGN KEY ("planId") REFERENCES "PlanDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinition" ADD CONSTRAINT "TransformationDefinition_stationId_fkey" FOREIGN KEY ("stationId") REFERENCES "Station"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionInput" ADD CONSTRAINT "TransformationDefinitionInput_transformationDefinitionDigi_fkey" FOREIGN KEY ("transformationDefinitionDigitalEntityId") REFERENCES "TransformationDefinitionDigitalEntity"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionInput" ADD CONSTRAINT "TransformationDefinitionInput_transformationDefinitionProd_fkey" FOREIGN KEY ("transformationDefinitionProductionEntityId") REFERENCES "TransformationDefinitionProductionEntity"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionOutput" ADD CONSTRAINT "TransformationDefinitionOutput_transformationDefinitionDig_fkey" FOREIGN KEY ("transformationDefinitionDigitalEntityId") REFERENCES "TransformationDefinitionDigitalEntity"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionOutput" ADD CONSTRAINT "TransformationDefinitionOutput_transformationDefinitionPro_fkey" FOREIGN KEY ("transformationDefinitionProductionEntityId") REFERENCES "TransformationDefinitionProductionEntity"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DigitalEntityFormField" ADD CONSTRAINT "DigitalEntityFormField_transformationDefinitionDigitalEnti_fkey" FOREIGN KEY ("transformationDefinitionDigitalEntityId") REFERENCES "TransformationDefinitionDigitalEntity"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DigitalEntityFormField" ADD CONSTRAINT "DigitalEntityFormField_planDefinitionUnassignedDigitalEnti_fkey" FOREIGN KEY ("planDefinitionUnassignedDigitalEntityId") REFERENCES "PlanDefinitionUnassignedDigitalEntity"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- CreateEnum
CREATE TYPE "InventoryTrackingMethod" AS ENUM ('Serialized', 'Batch');

-- CreateEnum
CREATE TYPE "CustomPropertyType" AS ENUM ('String', 'Number', 'SingleSelect', 'MultiSelect');

-- CreateEnum
CREATE TYPE "UnitOfMeasure" AS ENUM ('Kilogram', 'Gram', 'Pound', 'Ton', 'Liter', 'Milliliter', 'CubicMeter', 'CubicFoot', 'Meter', 'Centimeter', 'Millimeter', 'Foot', 'Inch', 'SquareMeter', 'SquareFoot', 'Piece', 'Unit', 'Carton', 'Joule', 'Calorie');

-- CreateTable
CREATE TABLE "Account" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "providerAccountId" TEXT NOT NULL,
    "refresh_token" TEXT,
    "access_token" TEXT,
    "expires_at" INTEGER,
    "token_type" TEXT,
    "scope" TEXT,
    "id_token" TEXT,
    "session_state" TEXT,

    CONSTRAINT "Account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL,
    "sessionToken" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "password" TEXT NOT NULL,
    "email" TEXT,
    "emailVerified" TIMESTAMP(3),
    "image" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VerificationToken" (
    "identifier" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL
);

-- CreateTable
CREATE TABLE "Project" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PlanDefinition" (
    "id" TEXT NOT NULL,
    "externalId" TEXT,
    "projectId" TEXT NOT NULL,

    CONSTRAINT "PlanDefinition_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationDefinition" (
    "id" TEXT NOT NULL,
    "externalId" TEXT NOT NULL,
    "planDefinitionId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "stationId" TEXT,

    CONSTRAINT "TransformationDefinition_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationDefinitionInput" (
    "id" TEXT NOT NULL,
    "transformationDefinitionId" TEXT NOT NULL,

    CONSTRAINT "TransformationDefinitionInput_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationDefinitionOutput" (
    "id" TEXT NOT NULL,
    "transformationDefinitionId" TEXT NOT NULL,

    CONSTRAINT "TransformationDefinitionOutput_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationDefinitionDigitalEntity" (
    "id" TEXT NOT NULL,
    "definitionInputId" TEXT NOT NULL,
    "definitionOutputId" TEXT NOT NULL,
    "digitalEntityDefinitionId" TEXT NOT NULL,

    CONSTRAINT "TransformationDefinitionDigitalEntity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationDefinitionProductionEntity" (
    "id" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "definitionInputId" TEXT NOT NULL,
    "definitionOutputId" TEXT NOT NULL,
    "productionEntityDefinitionId" TEXT NOT NULL,

    CONSTRAINT "TransformationDefinitionProductionEntity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationTemplate" (
    "id" TEXT NOT NULL,
    "externalId" TEXT NOT NULL,
    "planDefinitionId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "stationId" TEXT,

    CONSTRAINT "TransformationTemplate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationTemplateInput" (
    "id" TEXT NOT NULL,
    "transformationTemplateId" TEXT NOT NULL,

    CONSTRAINT "TransformationTemplateInput_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationTemplateOutput" (
    "id" TEXT NOT NULL,
    "transformationTemplateId" TEXT NOT NULL,

    CONSTRAINT "TransformationTemplateOutput_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationTemplateDigitalEntity" (
    "id" TEXT NOT NULL,
    "templateInputId" TEXT NOT NULL,
    "templateOutputId" TEXT NOT NULL,
    "digitalEntityDefinitionId" TEXT NOT NULL,

    CONSTRAINT "TransformationTemplateDigitalEntity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationTemplateProductionEntity" (
    "id" TEXT NOT NULL,
    "quantity" INTEGER NOT NULL,
    "templateInputId" TEXT NOT NULL,
    "templateOutputId" TEXT NOT NULL,
    "productionEntityDefinitionId" TEXT NOT NULL,

    CONSTRAINT "TransformationTemplateProductionEntity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductionRun" (
    "id" TEXT NOT NULL,
    "planId" TEXT NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL,
    "finishedAt" TIMESTAMP(3) NOT NULL,
    "startedBy" TEXT NOT NULL,

    CONSTRAINT "ProductionRun_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Transformation" (
    "id" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "productionRunId" TEXT NOT NULL,
    "stationId" TEXT,
    "startedAt" TIMESTAMP(3) NOT NULL,
    "finishedAt" TIMESTAMP(3) NOT NULL,
    "finishedBy" TEXT,
    "cycleTimeInSeconds" INTEGER,
    "notes" TEXT,

    CONSTRAINT "Transformation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationInput" (
    "id" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "transformationId" TEXT NOT NULL,
    "inputBy" TEXT,
    "inputAt" TIMESTAMP(3),

    CONSTRAINT "TransformationInput_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationOutput" (
    "id" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "transformationId" TEXT NOT NULL,
    "confirmedBy" TEXT,
    "outputAt" TIMESTAMP(3),

    CONSTRAINT "TransformationOutput_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DigitalEntity" (
    "id" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "transformationInputId" TEXT NOT NULL,
    "transformationOutputId" TEXT NOT NULL,
    "digitalEntityDefinitionId" TEXT NOT NULL,
    "fileMetadataId" TEXT,

    CONSTRAINT "DigitalEntity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FileMetadata" (
    "id" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,

    CONSTRAINT "FileMetadata_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DigitalEntityDefinition" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" TEXT NOT NULL,

    CONSTRAINT "DigitalEntityDefinition_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductionEntity" (
    "id" TEXT NOT NULL,
    "quantity" INTEGER,
    "transformationInputId" TEXT NOT NULL,
    "transformationOutputId" TEXT NOT NULL,
    "productionEntityDefinitionId" TEXT NOT NULL,

    CONSTRAINT "ProductionEntity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductionEntityDefinition" (
    "id" TEXT NOT NULL,
    "externalId" TEXT,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "unitOfMeasure" "UnitOfMeasure" NOT NULL,
    "inventoryTracking" "InventoryTrackingMethod" NOT NULL,
    "supplierId" TEXT,

    CONSTRAINT "ProductionEntityDefinition_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductionEntitySubstitutions" (
    "productionEntityId" TEXT NOT NULL,
    "substitutionId" TEXT NOT NULL,

    CONSTRAINT "ProductionEntitySubstitutions_pkey" PRIMARY KEY ("productionEntityId","substitutionId")
);

-- CreateTable
CREATE TABLE "Station" (
    "id" TEXT NOT NULL,
    "externalId" TEXT,
    "name" TEXT NOT NULL,

    CONSTRAINT "Station_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Supplier" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "contactName" TEXT,
    "email" TEXT,
    "phone" TEXT,
    "address" TEXT,
    "city" TEXT,
    "postalCode" TEXT,
    "country" TEXT,

    CONSTRAINT "Supplier_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TaskDefinition" (
    "id" TEXT NOT NULL,
    "externalId" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "estimatedTimeInSeconds" INTEGER,

    CONSTRAINT "TaskDefinition_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TaskDependency" (
    "taskId" TEXT NOT NULL,
    "dependentTaskId" TEXT NOT NULL,

    CONSTRAINT "TaskDependency_pkey" PRIMARY KEY ("taskId","dependentTaskId")
);

-- CreateTable
CREATE TABLE "Task" (
    "id" TEXT NOT NULL,
    "isCompleted" BOOLEAN NOT NULL DEFAULT false,
    "taskDefinitionId" TEXT NOT NULL,
    "completedBy" TEXT,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "Task_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationEachCycleTask" (
    "transformationId" TEXT NOT NULL,
    "taskId" TEXT NOT NULL,

    CONSTRAINT "TransformationEachCycleTask_pkey" PRIMARY KEY ("transformationId","taskId")
);

-- CreateTable
CREATE TABLE "TransformationBeforeStartTask" (
    "transformationId" TEXT NOT NULL,
    "taskId" TEXT NOT NULL,

    CONSTRAINT "TransformationBeforeStartTask_pkey" PRIMARY KEY ("transformationId","taskId")
);

-- CreateTable
CREATE TABLE "TransformationAfterEndTask" (
    "transformationId" TEXT NOT NULL,
    "taskId" TEXT NOT NULL,

    CONSTRAINT "TransformationAfterEndTask_pkey" PRIMARY KEY ("transformationId","taskId")
);

-- CreateTable
CREATE TABLE "TransformationDefinitionEachCycleTask" (
    "transformationDefinitionId" TEXT NOT NULL,
    "taskDefinitionId" TEXT NOT NULL,

    CONSTRAINT "TransformationDefinitionEachCycleTask_pkey" PRIMARY KEY ("transformationDefinitionId","taskDefinitionId")
);

-- CreateTable
CREATE TABLE "TransformationDefinitionBeforeStartTask" (
    "transformationDefinitionId" TEXT NOT NULL,
    "taskDefinitionId" TEXT NOT NULL,

    CONSTRAINT "TransformationDefinitionBeforeStartTask_pkey" PRIMARY KEY ("transformationDefinitionId","taskDefinitionId")
);

-- CreateTable
CREATE TABLE "TransformationDefinitionAfterEndTask" (
    "transformationDefinitionId" TEXT NOT NULL,
    "taskDefinitionId" TEXT NOT NULL,

    CONSTRAINT "TransformationDefinitionAfterEndTask_pkey" PRIMARY KEY ("transformationDefinitionId","taskDefinitionId")
);

-- CreateTable
CREATE TABLE "TransformationTemplateEachCycleTask" (
    "transformationTemplateId" TEXT NOT NULL,
    "taskDefinitionId" TEXT NOT NULL,

    CONSTRAINT "TransformationTemplateEachCycleTask_pkey" PRIMARY KEY ("transformationTemplateId","taskDefinitionId")
);

-- CreateTable
CREATE TABLE "TransformationTemplateBeforeStartTask" (
    "transformationTemplateId" TEXT NOT NULL,
    "taskDefinitionId" TEXT NOT NULL,

    CONSTRAINT "TransformationTemplateBeforeStartTask_pkey" PRIMARY KEY ("transformationTemplateId","taskDefinitionId")
);

-- CreateTable
CREATE TABLE "TransformationTemplateAfterEndTask" (
    "transformationTemplateId" TEXT NOT NULL,
    "taskDefinitionId" TEXT NOT NULL,

    CONSTRAINT "TransformationTemplateAfterEndTask_pkey" PRIMARY KEY ("transformationTemplateId","taskDefinitionId")
);

-- CreateTable
CREATE TABLE "CustomProperty" (
    "id" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "customPropertyDefinitionId" TEXT NOT NULL,
    "productionEntityId" TEXT NOT NULL,

    CONSTRAINT "CustomProperty_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CustomPropertyDefinition" (
    "id" TEXT NOT NULL,
    "displayname" TEXT NOT NULL,
    "propertyType" "CustomPropertyType" NOT NULL,
    "productionEntityDefinitionId" TEXT NOT NULL,

    CONSTRAINT "CustomPropertyDefinition_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CustomPropertyListOption" (
    "id" TEXT NOT NULL,
    "displayName" TEXT NOT NULL,
    "customPropertyId" TEXT NOT NULL,

    CONSTRAINT "CustomPropertyListOption_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Account_provider_providerAccountId_key" ON "Account"("provider", "providerAccountId");

-- CreateIndex
CREATE UNIQUE INDEX "Session_sessionToken_key" ON "Session"("sessionToken");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "VerificationToken_token_key" ON "VerificationToken"("token");

-- CreateIndex
CREATE UNIQUE INDEX "VerificationToken_identifier_token_key" ON "VerificationToken"("identifier", "token");

-- CreateIndex
CREATE UNIQUE INDEX "Project_name_key" ON "Project"("name");

-- AddForeignKey
ALTER TABLE "Account" ADD CONSTRAINT "Account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PlanDefinition" ADD CONSTRAINT "PlanDefinition_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinition" ADD CONSTRAINT "TransformationDefinition_planDefinitionId_fkey" FOREIGN KEY ("planDefinitionId") REFERENCES "PlanDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinition" ADD CONSTRAINT "TransformationDefinition_stationId_fkey" FOREIGN KEY ("stationId") REFERENCES "Station"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionInput" ADD CONSTRAINT "TransformationDefinitionInput_transformationDefinitionId_fkey" FOREIGN KEY ("transformationDefinitionId") REFERENCES "TransformationDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionOutput" ADD CONSTRAINT "TransformationDefinitionOutput_transformationDefinitionId_fkey" FOREIGN KEY ("transformationDefinitionId") REFERENCES "TransformationDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionDigitalEntity" ADD CONSTRAINT "TransformationDefinitionDigitalEntity_definitionOutputId_fkey" FOREIGN KEY ("definitionOutputId") REFERENCES "TransformationDefinitionOutput"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionDigitalEntity" ADD CONSTRAINT "TransformationDefinitionDigitalEntity_definitionInputId_fkey" FOREIGN KEY ("definitionInputId") REFERENCES "TransformationDefinitionInput"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionDigitalEntity" ADD CONSTRAINT "TransformationDefinitionDigitalEntity_digitalEntityDefinit_fkey" FOREIGN KEY ("digitalEntityDefinitionId") REFERENCES "DigitalEntityDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionProductionEntity" ADD CONSTRAINT "TransformationDefinitionProductionEntity_definitionOutputI_fkey" FOREIGN KEY ("definitionOutputId") REFERENCES "TransformationDefinitionOutput"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionProductionEntity" ADD CONSTRAINT "TransformationDefinitionProductionEntity_definitionInputId_fkey" FOREIGN KEY ("definitionInputId") REFERENCES "TransformationDefinitionInput"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionProductionEntity" ADD CONSTRAINT "TransformationDefinitionProductionEntity_productionEntityD_fkey" FOREIGN KEY ("productionEntityDefinitionId") REFERENCES "ProductionEntityDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplate" ADD CONSTRAINT "TransformationTemplate_stationId_fkey" FOREIGN KEY ("stationId") REFERENCES "Station"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateInput" ADD CONSTRAINT "TransformationTemplateInput_transformationTemplateId_fkey" FOREIGN KEY ("transformationTemplateId") REFERENCES "TransformationTemplate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateOutput" ADD CONSTRAINT "TransformationTemplateOutput_transformationTemplateId_fkey" FOREIGN KEY ("transformationTemplateId") REFERENCES "TransformationTemplate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateDigitalEntity" ADD CONSTRAINT "TransformationTemplateDigitalEntity_templateOutputId_fkey" FOREIGN KEY ("templateOutputId") REFERENCES "TransformationTemplateOutput"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateDigitalEntity" ADD CONSTRAINT "TransformationTemplateDigitalEntity_templateInputId_fkey" FOREIGN KEY ("templateInputId") REFERENCES "TransformationTemplateInput"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateDigitalEntity" ADD CONSTRAINT "TransformationTemplateDigitalEntity_digitalEntityDefinitio_fkey" FOREIGN KEY ("digitalEntityDefinitionId") REFERENCES "DigitalEntityDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateProductionEntity" ADD CONSTRAINT "TransformationTemplateProductionEntity_templateOutputId_fkey" FOREIGN KEY ("templateOutputId") REFERENCES "TransformationTemplateOutput"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateProductionEntity" ADD CONSTRAINT "TransformationTemplateProductionEntity_templateInputId_fkey" FOREIGN KEY ("templateInputId") REFERENCES "TransformationTemplateInput"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateProductionEntity" ADD CONSTRAINT "TransformationTemplateProductionEntity_productionEntityDef_fkey" FOREIGN KEY ("productionEntityDefinitionId") REFERENCES "ProductionEntityDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductionRun" ADD CONSTRAINT "ProductionRun_startedBy_fkey" FOREIGN KEY ("startedBy") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductionRun" ADD CONSTRAINT "ProductionRun_planId_fkey" FOREIGN KEY ("planId") REFERENCES "PlanDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Transformation" ADD CONSTRAINT "Transformation_finishedBy_fkey" FOREIGN KEY ("finishedBy") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Transformation" ADD CONSTRAINT "Transformation_stationId_fkey" FOREIGN KEY ("stationId") REFERENCES "Station"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Transformation" ADD CONSTRAINT "Transformation_productionRunId_fkey" FOREIGN KEY ("productionRunId") REFERENCES "ProductionRun"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationInput" ADD CONSTRAINT "TransformationInput_inputBy_fkey" FOREIGN KEY ("inputBy") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationInput" ADD CONSTRAINT "TransformationInput_transformationId_fkey" FOREIGN KEY ("transformationId") REFERENCES "Transformation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationOutput" ADD CONSTRAINT "TransformationOutput_confirmedBy_fkey" FOREIGN KEY ("confirmedBy") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationOutput" ADD CONSTRAINT "TransformationOutput_transformationId_fkey" FOREIGN KEY ("transformationId") REFERENCES "Transformation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DigitalEntity" ADD CONSTRAINT "DigitalEntity_transformationInputId_fkey" FOREIGN KEY ("transformationInputId") REFERENCES "TransformationInput"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DigitalEntity" ADD CONSTRAINT "DigitalEntity_transformationOutputId_fkey" FOREIGN KEY ("transformationOutputId") REFERENCES "TransformationOutput"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DigitalEntity" ADD CONSTRAINT "DigitalEntity_digitalEntityDefinitionId_fkey" FOREIGN KEY ("digitalEntityDefinitionId") REFERENCES "DigitalEntityDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DigitalEntity" ADD CONSTRAINT "DigitalEntity_fileMetadataId_fkey" FOREIGN KEY ("fileMetadataId") REFERENCES "FileMetadata"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductionEntity" ADD CONSTRAINT "ProductionEntity_transformationInputId_fkey" FOREIGN KEY ("transformationInputId") REFERENCES "TransformationInput"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductionEntity" ADD CONSTRAINT "ProductionEntity_transformationOutputId_fkey" FOREIGN KEY ("transformationOutputId") REFERENCES "TransformationOutput"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductionEntity" ADD CONSTRAINT "ProductionEntity_productionEntityDefinitionId_fkey" FOREIGN KEY ("productionEntityDefinitionId") REFERENCES "ProductionEntityDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductionEntityDefinition" ADD CONSTRAINT "ProductionEntityDefinition_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "Supplier"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductionEntitySubstitutions" ADD CONSTRAINT "ProductionEntitySubstitutions_productionEntityId_fkey" FOREIGN KEY ("productionEntityId") REFERENCES "ProductionEntityDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductionEntitySubstitutions" ADD CONSTRAINT "ProductionEntitySubstitutions_substitutionId_fkey" FOREIGN KEY ("substitutionId") REFERENCES "ProductionEntityDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TaskDependency" ADD CONSTRAINT "TaskDependency_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "TaskDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TaskDependency" ADD CONSTRAINT "TaskDependency_dependentTaskId_fkey" FOREIGN KEY ("dependentTaskId") REFERENCES "TaskDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Task" ADD CONSTRAINT "Task_taskDefinitionId_fkey" FOREIGN KEY ("taskDefinitionId") REFERENCES "TaskDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Task" ADD CONSTRAINT "Task_completedBy_fkey" FOREIGN KEY ("completedBy") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationEachCycleTask" ADD CONSTRAINT "TransformationEachCycleTask_transformationId_fkey" FOREIGN KEY ("transformationId") REFERENCES "Transformation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationEachCycleTask" ADD CONSTRAINT "TransformationEachCycleTask_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationBeforeStartTask" ADD CONSTRAINT "TransformationBeforeStartTask_transformationId_fkey" FOREIGN KEY ("transformationId") REFERENCES "Transformation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationBeforeStartTask" ADD CONSTRAINT "TransformationBeforeStartTask_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationAfterEndTask" ADD CONSTRAINT "TransformationAfterEndTask_transformationId_fkey" FOREIGN KEY ("transformationId") REFERENCES "Transformation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationAfterEndTask" ADD CONSTRAINT "TransformationAfterEndTask_taskId_fkey" FOREIGN KEY ("taskId") REFERENCES "Task"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionEachCycleTask" ADD CONSTRAINT "TransformationDefinitionEachCycleTask_transformationDefini_fkey" FOREIGN KEY ("transformationDefinitionId") REFERENCES "TransformationDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionEachCycleTask" ADD CONSTRAINT "TransformationDefinitionEachCycleTask_taskDefinitionId_fkey" FOREIGN KEY ("taskDefinitionId") REFERENCES "TaskDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionBeforeStartTask" ADD CONSTRAINT "TransformationDefinitionBeforeStartTask_transformationDefi_fkey" FOREIGN KEY ("transformationDefinitionId") REFERENCES "TransformationDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionBeforeStartTask" ADD CONSTRAINT "TransformationDefinitionBeforeStartTask_taskDefinitionId_fkey" FOREIGN KEY ("taskDefinitionId") REFERENCES "TaskDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionAfterEndTask" ADD CONSTRAINT "TransformationDefinitionAfterEndTask_transformationDefinit_fkey" FOREIGN KEY ("transformationDefinitionId") REFERENCES "TransformationDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionAfterEndTask" ADD CONSTRAINT "TransformationDefinitionAfterEndTask_taskDefinitionId_fkey" FOREIGN KEY ("taskDefinitionId") REFERENCES "TaskDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateEachCycleTask" ADD CONSTRAINT "TransformationTemplateEachCycleTask_transformationTemplate_fkey" FOREIGN KEY ("transformationTemplateId") REFERENCES "TransformationTemplate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateEachCycleTask" ADD CONSTRAINT "TransformationTemplateEachCycleTask_taskDefinitionId_fkey" FOREIGN KEY ("taskDefinitionId") REFERENCES "TaskDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateBeforeStartTask" ADD CONSTRAINT "TransformationTemplateBeforeStartTask_transformationTempla_fkey" FOREIGN KEY ("transformationTemplateId") REFERENCES "TransformationTemplate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateBeforeStartTask" ADD CONSTRAINT "TransformationTemplateBeforeStartTask_taskDefinitionId_fkey" FOREIGN KEY ("taskDefinitionId") REFERENCES "TaskDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateAfterEndTask" ADD CONSTRAINT "TransformationTemplateAfterEndTask_transformationTemplateI_fkey" FOREIGN KEY ("transformationTemplateId") REFERENCES "TransformationTemplate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateAfterEndTask" ADD CONSTRAINT "TransformationTemplateAfterEndTask_taskDefinitionId_fkey" FOREIGN KEY ("taskDefinitionId") REFERENCES "TaskDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CustomProperty" ADD CONSTRAINT "CustomProperty_customPropertyDefinitionId_fkey" FOREIGN KEY ("customPropertyDefinitionId") REFERENCES "CustomPropertyDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CustomProperty" ADD CONSTRAINT "CustomProperty_productionEntityId_fkey" FOREIGN KEY ("productionEntityId") REFERENCES "ProductionEntity"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CustomPropertyDefinition" ADD CONSTRAINT "CustomPropertyDefinition_productionEntityDefinitionId_fkey" FOREIGN KEY ("productionEntityDefinitionId") REFERENCES "ProductionEntityDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CustomPropertyListOption" ADD CONSTRAINT "CustomPropertyListOption_customPropertyId_fkey" FOREIGN KEY ("customPropertyId") REFERENCES "CustomPropertyDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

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
    "planDefinitionId" TEXT NOT NULL,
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
    "type" TEXT NOT NULL,
    "definitionInputId" TEXT NOT NULL,
    "definitionOutputId" TEXT NOT NULL,

    CONSTRAINT "TransformationDefinitionDigitalEntity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationDefinitionProductionEntity" (
    "id" TEXT NOT NULL,
    "externalId" TEXT,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "unitOfMeasure" TEXT NOT NULL,
    "inventoryTracking" TEXT NOT NULL,
    "supplierId" TEXT,
    "definitionInputId" TEXT NOT NULL,
    "definitionOutputId" TEXT NOT NULL,

    CONSTRAINT "TransformationDefinitionProductionEntity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationTemplate" (
    "id" TEXT NOT NULL,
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
    "type" TEXT NOT NULL,
    "templateInputId" TEXT NOT NULL,
    "templateOutputId" TEXT NOT NULL,

    CONSTRAINT "TransformationTemplateDigitalEntity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationTemplateProductionEntity" (
    "id" TEXT NOT NULL,
    "externalId" TEXT,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "unitOfMeasure" TEXT NOT NULL,
    "inventoryTracking" TEXT NOT NULL,
    "supplierId" TEXT,
    "templateInputId" TEXT NOT NULL,
    "templateOutputId" TEXT NOT NULL,

    CONSTRAINT "TransformationTemplateProductionEntity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductionRun" (
    "id" TEXT NOT NULL,
    "planId" TEXT NOT NULL,

    CONSTRAINT "ProductionRun_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Transformation" (
    "id" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "productionRunId" TEXT NOT NULL,
    "stationId" TEXT,

    CONSTRAINT "Transformation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationInput" (
    "id" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "transformationId" TEXT NOT NULL,

    CONSTRAINT "TransformationInput_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransformationOutput" (
    "id" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "transformationId" TEXT NOT NULL,

    CONSTRAINT "TransformationOutput_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DigitalEntity" (
    "id" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "transformationInputId" TEXT NOT NULL,
    "transformationOutputId" TEXT NOT NULL,

    CONSTRAINT "DigitalEntity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductionEntity" (
    "id" TEXT NOT NULL,
    "externalId" TEXT,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "unitOfMeasure" TEXT NOT NULL,
    "inventoryTracking" TEXT NOT NULL,
    "supplierId" TEXT,
    "transformationInputId" TEXT NOT NULL,
    "transformationOutputId" TEXT NOT NULL,

    CONSTRAINT "ProductionEntity_pkey" PRIMARY KEY ("id")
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
ALTER TABLE "TransformationDefinitionProductionEntity" ADD CONSTRAINT "TransformationDefinitionProductionEntity_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "Supplier"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionProductionEntity" ADD CONSTRAINT "TransformationDefinitionProductionEntity_definitionOutputI_fkey" FOREIGN KEY ("definitionOutputId") REFERENCES "TransformationDefinitionOutput"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionProductionEntity" ADD CONSTRAINT "TransformationDefinitionProductionEntity_definitionInputId_fkey" FOREIGN KEY ("definitionInputId") REFERENCES "TransformationDefinitionInput"("id") ON DELETE CASCADE ON UPDATE CASCADE;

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
ALTER TABLE "TransformationTemplateProductionEntity" ADD CONSTRAINT "TransformationTemplateProductionEntity_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "Supplier"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateProductionEntity" ADD CONSTRAINT "TransformationTemplateProductionEntity_templateOutputId_fkey" FOREIGN KEY ("templateOutputId") REFERENCES "TransformationTemplateOutput"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationTemplateProductionEntity" ADD CONSTRAINT "TransformationTemplateProductionEntity_templateInputId_fkey" FOREIGN KEY ("templateInputId") REFERENCES "TransformationTemplateInput"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductionRun" ADD CONSTRAINT "ProductionRun_planId_fkey" FOREIGN KEY ("planId") REFERENCES "PlanDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Transformation" ADD CONSTRAINT "Transformation_stationId_fkey" FOREIGN KEY ("stationId") REFERENCES "Station"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Transformation" ADD CONSTRAINT "Transformation_productionRunId_fkey" FOREIGN KEY ("productionRunId") REFERENCES "ProductionRun"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationInput" ADD CONSTRAINT "TransformationInput_transformationId_fkey" FOREIGN KEY ("transformationId") REFERENCES "Transformation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationOutput" ADD CONSTRAINT "TransformationOutput_transformationId_fkey" FOREIGN KEY ("transformationId") REFERENCES "Transformation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DigitalEntity" ADD CONSTRAINT "DigitalEntity_transformationInputId_fkey" FOREIGN KEY ("transformationInputId") REFERENCES "TransformationInput"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DigitalEntity" ADD CONSTRAINT "DigitalEntity_transformationOutputId_fkey" FOREIGN KEY ("transformationOutputId") REFERENCES "TransformationOutput"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductionEntity" ADD CONSTRAINT "ProductionEntity_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "Supplier"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductionEntity" ADD CONSTRAINT "ProductionEntity_transformationInputId_fkey" FOREIGN KEY ("transformationInputId") REFERENCES "TransformationInput"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductionEntity" ADD CONSTRAINT "ProductionEntity_transformationOutputId_fkey" FOREIGN KEY ("transformationOutputId") REFERENCES "TransformationOutput"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

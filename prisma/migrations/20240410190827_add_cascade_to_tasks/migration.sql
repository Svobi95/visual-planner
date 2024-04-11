-- DropForeignKey
ALTER TABLE "TaskDefinition" DROP CONSTRAINT "TaskDefinition_transformationDefinitionId_fkey";

-- DropForeignKey
ALTER TABLE "TaskDefinitionOption" DROP CONSTRAINT "TaskDefinitionOption_taskDefinitionId_fkey";

-- AddForeignKey
ALTER TABLE "TaskDefinition" ADD CONSTRAINT "TaskDefinition_transformationDefinitionId_fkey" FOREIGN KEY ("transformationDefinitionId") REFERENCES "TransformationDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TaskDefinitionOption" ADD CONSTRAINT "TaskDefinitionOption_taskDefinitionId_fkey" FOREIGN KEY ("taskDefinitionId") REFERENCES "TaskDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

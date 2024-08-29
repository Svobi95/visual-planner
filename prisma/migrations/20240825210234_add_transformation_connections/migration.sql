-- AlterTable
ALTER TABLE "TransformationDefinitionInput" ADD COLUMN     "connectedTransformationDefinitionId" TEXT;

-- AlterTable
ALTER TABLE "TransformationDefinitionOutput" ADD COLUMN     "connectedTransformationDefinitionId" TEXT;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionInput" ADD CONSTRAINT "TransformationDefinitionInput_connectedTransformationDefin_fkey" FOREIGN KEY ("connectedTransformationDefinitionId") REFERENCES "TransformationDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransformationDefinitionOutput" ADD CONSTRAINT "TransformationDefinitionOutput_connectedTransformationDefi_fkey" FOREIGN KEY ("connectedTransformationDefinitionId") REFERENCES "TransformationDefinition"("id") ON DELETE CASCADE ON UPDATE CASCADE;

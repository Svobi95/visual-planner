-- AlterTable
ALTER TABLE "DigitalEntityFormField" ADD COLUMN     "transformationDefinitionId" TEXT;

-- AddForeignKey
ALTER TABLE "DigitalEntityFormField" ADD CONSTRAINT "DigitalEntityFormField_transformationDefinitionId_fkey" FOREIGN KEY ("transformationDefinitionId") REFERENCES "TransformationDefinition"("id") ON DELETE SET NULL ON UPDATE CASCADE;

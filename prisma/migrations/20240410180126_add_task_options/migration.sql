-- CreateTable
CREATE TABLE "TaskDefinitionOption" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "taskDefinitionId" TEXT NOT NULL,

    CONSTRAINT "TaskDefinitionOption_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "TaskDefinitionOption" ADD CONSTRAINT "TaskDefinitionOption_taskDefinitionId_fkey" FOREIGN KEY ("taskDefinitionId") REFERENCES "TaskDefinition"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

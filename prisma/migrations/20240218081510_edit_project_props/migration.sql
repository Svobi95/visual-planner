-- CreateEnum
CREATE TYPE "ProjectStatus" AS ENUM ('Draft', 'ToApprove', 'InProgress', 'Done');

-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "note" TEXT,
ADD COLUMN     "status" "ProjectStatus" NOT NULL DEFAULT 'Draft';

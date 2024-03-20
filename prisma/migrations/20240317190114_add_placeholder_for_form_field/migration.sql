-- AlterTable
ALTER TABLE "DigitalEntityFormField" ADD COLUMN     "placeholder" TEXT,
ALTER COLUMN "name" DROP NOT NULL;

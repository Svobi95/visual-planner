-- CreateTable
CREATE TABLE "SeedSnapshot" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "name" TEXT NOT NULL,
    "version" INTEGER NOT NULL,

    CONSTRAINT "SeedSnapshot_pkey" PRIMARY KEY ("id")
);

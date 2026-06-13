-- CreateTable
CREATE TABLE "caregiver_elder_links" (
    "id" TEXT NOT NULL,
    "caregiverId" TEXT NOT NULL,
    "elderId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "caregiver_elder_links_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "caregiver_elder_links_elderId_idx" ON "caregiver_elder_links"("elderId");

-- CreateIndex
CREATE UNIQUE INDEX "caregiver_elder_links_caregiverId_elderId_key" ON "caregiver_elder_links"("caregiverId", "elderId");

-- AddForeignKey
ALTER TABLE "caregiver_elder_links" ADD CONSTRAINT "caregiver_elder_links_caregiverId_fkey" FOREIGN KEY ("caregiverId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "caregiver_elder_links" ADD CONSTRAINT "caregiver_elder_links_elderId_fkey" FOREIGN KEY ("elderId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

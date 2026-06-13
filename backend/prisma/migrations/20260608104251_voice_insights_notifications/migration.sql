-- CreateTable
CREATE TABLE "wellness_insights" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "voiceSessionId" TEXT NOT NULL,
    "mood" TEXT NOT NULL,
    "energy" TEXT NOT NULL,
    "activityConcern" BOOLEAN NOT NULL DEFAULT false,
    "summary" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "wellness_insights_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "caregiver_notifications" (
    "id" TEXT NOT NULL,
    "caregiverId" TEXT NOT NULL,
    "elderId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "read" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "caregiver_notifications_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "wellness_insights_voiceSessionId_key" ON "wellness_insights"("voiceSessionId");

-- CreateIndex
CREATE INDEX "wellness_insights_userId_createdAt_idx" ON "wellness_insights"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "caregiver_notifications_caregiverId_createdAt_idx" ON "caregiver_notifications"("caregiverId", "createdAt");

-- CreateIndex
CREATE INDEX "caregiver_notifications_elderId_createdAt_idx" ON "caregiver_notifications"("elderId", "createdAt");

-- AddForeignKey
ALTER TABLE "wellness_insights" ADD CONSTRAINT "wellness_insights_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "wellness_insights" ADD CONSTRAINT "wellness_insights_voiceSessionId_fkey" FOREIGN KEY ("voiceSessionId") REFERENCES "voice_sessions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "caregiver_notifications" ADD CONSTRAINT "caregiver_notifications_caregiverId_fkey" FOREIGN KEY ("caregiverId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

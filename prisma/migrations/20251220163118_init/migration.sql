-- CreateTable
CREATE TABLE "Submission" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "fileName" TEXT NOT NULL,
    "fileSize" INTEGER NOT NULL,
    "fileType" TEXT NOT NULL,
    "uploadTimestamp" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" TEXT NOT NULL DEFAULT 'uploaded'
);

-- CreateIndex
CREATE INDEX "Submission_userId_projectId_idx" ON "Submission"("userId", "projectId");

-- CreateIndex
CREATE INDEX "Submission_uploadTimestamp_idx" ON "Submission"("uploadTimestamp");

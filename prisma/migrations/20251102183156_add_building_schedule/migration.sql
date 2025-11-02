-- AlterTable
ALTER TABLE "public"."Schedule" ADD COLUMN     "buildingId" TEXT,
ALTER COLUMN "lecturer_Id" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "Schedule_buildingId_idx" ON "public"."Schedule"("buildingId");

-- AddForeignKey
ALTER TABLE "public"."Schedule" ADD CONSTRAINT "Schedule_buildingId_fkey" FOREIGN KEY ("buildingId") REFERENCES "public"."Locations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

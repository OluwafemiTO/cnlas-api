/*
  Warnings:

  - A unique constraint covering the columns `[department]` on the table `Department` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[officeBuilding]` on the table `Locations` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[abbv]` on the table `Locations` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `abbv` to the `Locations` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Locations" ADD COLUMN     "abbv" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "public"."User" ALTER COLUMN "isEnabled" SET DEFAULT true;

-- CreateIndex
CREATE UNIQUE INDEX "Department_department_key" ON "public"."Department"("department");

-- CreateIndex
CREATE UNIQUE INDEX "Locations_officeBuilding_key" ON "public"."Locations"("officeBuilding");

-- CreateIndex
CREATE UNIQUE INDEX "Locations_abbv_key" ON "public"."Locations"("abbv");

/*
  Warnings:

  - A unique constraint covering the columns `[cnpj]` on the table `establishments` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `cnpj` to the `establishments` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "establishments_userId_key";

-- AlterTable
ALTER TABLE "establishments" ADD COLUMN     "cnpj" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "establishments_cnpj_key" ON "establishments"("cnpj");

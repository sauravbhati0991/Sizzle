/*
  Warnings:

  - You are about to drop the `ManagerRestaurant` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "ManagerRestaurant" DROP CONSTRAINT "ManagerRestaurant_restaurantId_fkey";

-- DropForeignKey
ALTER TABLE "ManagerRestaurant" DROP CONSTRAINT "ManagerRestaurant_userId_fkey";

-- AlterTable
ALTER TABLE "Restaurant" ADD COLUMN     "managers" INTEGER[] DEFAULT ARRAY[]::INTEGER[];

-- DropTable
DROP TABLE "ManagerRestaurant";

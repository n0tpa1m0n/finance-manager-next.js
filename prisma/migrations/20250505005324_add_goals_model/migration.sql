/*
  Warnings:

  - Added the required column `category` to the `Goal` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Goal` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX `Goal_deadline_idx` ON `goal`;

-- AlterTable
ALTER TABLE `goal` ADD COLUMN `autopopulate` JSON NULL,
    ADD COLUMN `category` ENUM('TRAVEL', 'EDUCATION', 'CAR', 'HOUSE', 'EMERGENCY', 'OTHER') NOT NULL,
    ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL;

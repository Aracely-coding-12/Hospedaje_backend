/*
  Warnings:

  - You are about to drop the `ObjetoPerdido` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Opinion` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Reclamo` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "ObjetoPerdido" DROP CONSTRAINT "ObjetoPerdido_idCliente_fkey";

-- DropForeignKey
ALTER TABLE "Opinion" DROP CONSTRAINT "Opinion_idCliente_fkey";

-- DropForeignKey
ALTER TABLE "Opinion" DROP CONSTRAINT "Opinion_idReserva_fkey";

-- DropForeignKey
ALTER TABLE "Reclamo" DROP CONSTRAINT "Reclamo_idCliente_fkey";

-- DropTable
DROP TABLE "ObjetoPerdido";

-- DropTable
DROP TABLE "Opinion";

-- DropTable
DROP TABLE "Reclamo";

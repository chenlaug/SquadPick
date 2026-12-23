-- AlterTable
-- Valeur par défaut temporaire pour remplir "updatedAt" sur les lignes existantes
ALTER TABLE "Game" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- Prisma gère ensuite "updatedAt" lui-même (@updatedAt)
ALTER TABLE "Game" ALTER COLUMN "updatedAt" DROP DEFAULT;

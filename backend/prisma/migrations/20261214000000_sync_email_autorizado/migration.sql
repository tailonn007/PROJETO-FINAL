-- Align the initial migration with the current Prisma schema.
ALTER TABLE `Aluno`
    ADD COLUMN `email` VARCHAR(191) NULL,
    ADD UNIQUE INDEX `Aluno_email_key`(`email`);

CREATE TABLE `EmailAutorizado` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(191) NOT NULL,
    `perfil` VARCHAR(191) NOT NULL DEFAULT 'ALUNO',
    `matricula` VARCHAR(191) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    UNIQUE INDEX `EmailAutorizado_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
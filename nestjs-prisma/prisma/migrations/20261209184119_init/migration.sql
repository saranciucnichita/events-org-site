-- CreateTable
CREATE TABLE `user_rating` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `reviewerId` INTEGER NOT NULL,
    `mark` INTEGER NULL,
    `comment` VARCHAR(255) NULL,

    INDEX `user_rating_reviewerId_idx`(`reviewerId`),
    UNIQUE INDEX `user_rating_userId_reviewerId_key`(`userId`, `reviewerId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `user_rating` ADD CONSTRAINT `user_rating_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `user_rating` ADD CONSTRAINT `user_rating_reviewerId_fkey` FOREIGN KEY (`reviewerId`) REFERENCES `user`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

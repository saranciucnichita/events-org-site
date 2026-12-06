-- AddForeignKey
ALTER TABLE `event` ADD CONSTRAINT `event_locationId_fkey` FOREIGN KEY (`locationId`) REFERENCES `location`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

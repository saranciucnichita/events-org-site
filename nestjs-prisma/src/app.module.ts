import { Module } from "@nestjs/common";
import { AppController } from "./app.controller.js";
import { PrismaService } from "./prisma.service.js";
import { UserService } from "./user.service.js";
import { AuthModule } from "./auth.module.js";
import { LocationService } from "./location.service.js";
import { EventService } from "./event.service.js";
import { Event_categoriesService } from "./event_categories.service.js";

@Module({
  imports: [AuthModule],
  controllers: [AppController],
  providers: [
    PrismaService,
    UserService,
    LocationService,
    EventService,
    Event_categoriesService,
  ],
})
export class AppModule {}

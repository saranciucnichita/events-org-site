import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Put,
  Delete,
  ParseIntPipe,
  Request, UnauthorizedException, UseGuards, HttpCode
} from "@nestjs/common";
import { UserService } from "./user.service.js";
import { User as UserModel } from "./generated/prisma/client.js";
import { Location as LocationModel } from "./generated/prisma/client.js";
import { AuthGuard } from "@nestjs/passport";
import { AuthService } from "./auth.service.js";
import { hash } from "bcrypt";
import { UpdateUserDto } from "./updateuser.dto.js";
import { UpdateEventDto } from "./updateevent.dto.js";
import { LocationService } from "./location.service.js";
import { CreateUserDto } from "./createuser.dto.js";
import { EventService } from "./event.service.js";
import { Event as EventModel } from "./generated/prisma/client.js";
import { Event_categoriesService } from "./event_categories.service.js";
import {
  Event_categoriesModel,
  UserCreateNestedOneWithoutClientEventsInput,
} from "./generated/prisma/models.js";
import { status_types } from "./generated/prisma/enums.js";
import { ApiTags } from "@nestjs/swagger";

@Controller()
export class AppController {
  constructor(
    private readonly UserService: UserService,
    private readonly AuthService: AuthService,
    private readonly LocationService: LocationService,
    private readonly EventService: EventService,
    private readonly Event_categoriesService: Event_categoriesService,
  ) {}

  // User
  @Get("user/:id")
  @ApiTags("User")
  async getUserById(@Param("id", ParseIntPipe) id: number): Promise<UserModel | null> {
    return this.UserService.user({ id });
  }

  @Get("users")
  @ApiTags("User")
  async getPublishedUsers(): Promise<UserModel[]> {
    return this.UserService.users({});
  }

  @Get("filtered-users/:searchString")
  @ApiTags("User")
  async getFilteredUsers(
    @Param("searchString") searchString: string,
  ): Promise<UserModel[]> {
    return this.UserService.users({
      where: {
        username: { contains: searchString },
      },
    });
  }

  @Get("company-members")
  @ApiTags("User")
  async getMembers(): Promise<UserModel[]> {
    return this.UserService.users({
      where: {
        role: { not: "" }, // not empty - has role in company
      },
      select: { id: true },
    });
  }

  @Delete("user/:id")
  @ApiTags("User")
  @HttpCode(204)
  async deleteUser(@Param("id", ParseIntPipe) id: number): Promise<void> {
    await this.UserService.deleteUser({ id });
  }

  @Post("auth/login")
  @ApiTags("User")
  async login(@Body() loginData: { username: string; pass: string }): Promise<{ access_token: string; }>{
    const user = await this.AuthService.validateUser(
      loginData.username,
      loginData.pass,
    );
    if (!user) {
      throw new UnauthorizedException("Auth data is invalid");
    }
    return this.AuthService.login(user);
  }

  @Post("user")
  @ApiTags("User")
  async signupUser(
    @Body()
    userData: CreateUserDto,
  ): Promise<any> {
    const saltRounds = 10;
    const hashedPassword = await hash(userData.password, saltRounds);
    const newUser = await this.UserService.createUser({
      ...userData,
      password: hashedPassword,
    });
    if (newUser) {
      return this.AuthService.login(newUser);
    }
  }

  @UseGuards(AuthGuard("jwt"))
  @Get("me")
  @ApiTags("User")
  async getProfile(@Request() req: any) {
    const userId = req.user.userId;

    const user = await this.UserService.user(
      { id: Number(userId) },
      { location: true /* returns `location: Location | null` */ },
    );
    if (user) {
      delete (user as any).password;
    }
    /* const location = await this.LocationService?.location({
      id: Number(user?.locationId),
    }); */
    return user;
  }

  @Put("update-user/:id")
  @ApiTags("User")
  async updateUser(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateUser: UpdateUserDto,
  ): Promise<UserModel> {
    const data = { ...updateUser };

    if (data.password) {
      data.password = await hash(data.password, 10);
    } else {
      delete data.password;
    }

    return this.UserService.updateUser({
      where: { id },
      data,
    });
  }
  // Location
  @Post("location")
  @ApiTags("Location")
  async signupLocation(@Body() location: { name: string }): Promise<any> {
    return this.LocationService.add(location);
  }

  @Get("locations")
  @ApiTags("Location")
  async getLocations(): Promise<LocationModel[]> {
    return this.LocationService.locations({});
  }

  @Get("location/:id")
  @ApiTags("Location")
  async getLocationNameByID(@Param("id", ParseIntPipe) id: number): Promise<LocationModel[]> {
    return this.LocationService.locations({
      where: {
        id: id,
      },
    });
  }

  // Event
  @Get("event/:id")
  @ApiTags("Event")
  async getEventById(@Param("id", ParseIntPipe) id: number): Promise<EventModel | null> {
    return this.EventService.event({ id });
  }

  @Get("events/user/:clientid")
  @ApiTags("Event")
  async getEventsByClient(
    @Param("clientid", ParseIntPipe) clientId: number,
  ): Promise<EventModel[]> {
    return this.EventService.events({
      where: {
        clientId: clientId,
      },
      include: {
        category: true,
        organizer: {
          select: {
            username: true,
          },
        },
        location: true,
      },
    });
  }

  @Post("event")
  @ApiTags("Event")
  async postEvent(
    @Body()
    data: {
      clientid: number;
      name: string;
      address: string;
      locationId?: number;
      startTime?: Date;
      duration?: number;
      status: status_types;
      estimatedBudget?: number;
      categoryId?: number;
      organizerId?: number;
      user: UserCreateNestedOneWithoutClientEventsInput;
    },
  ): Promise<EventModel> {
    return this.EventService.createEvent(data);
  }
  // Invoke-RestMethod -Uri "http://localhost:4000/event" -Method Post -Body '{"clientId": 2, "name": "TestEvent1", "address": "str. Puskin, 21", "locationId": 2, "duration": 76, "status": "cancelled", "estimatedBudget": 7000, "categoryId": 1, "organizerId": 4, "startTime": "2025-07-23T14:23:00Z"}' -ContentType "application/json" ISO-8601 DateTime

  @Delete("event/:id")
  @ApiTags("Event")
  @HttpCode(204)
  async deleteEvent(@Param("id", ParseIntPipe) id: number): Promise<EventModel> {
    return this.EventService.deleteEvent({ id });
  }

  @Put("update-event/:id")
  @ApiTags("Event")
  async updateEvent(
    @Param("id") id: string,
    @Body() updateEvent: UpdateEventDto,
  ): Promise<EventModel> {
    return this.EventService.updateEvent({
      where: { id: Number(id) },
      data: updateEvent,
    });
  }

  // Event categories
  @Get("categories")
  @ApiTags("Category")
  async getEventCategories(): Promise<Event_categoriesModel[]> {
    return this.Event_categoriesService.event_categories({});
  }

  @Delete("category/:id")
  @ApiTags("Category")
  @HttpCode(204)
  async deleteCategory(
    @Param("id", ParseIntPipe) id: number,
  ): Promise<Event_categoriesModel> {
    return this.Event_categoriesService.deleteCategory({ id });
  }

  @Post("category")
  @ApiTags("Category")
  async addCategory(
    @Body() data: { name: string },
  ): Promise<Event_categoriesModel> {
    return this.Event_categoriesService.addCategory(data);
  }

  // Statuses
  @Get("statuses")
  @ApiTags("Status")
  getEventStatuses(): status_types[] {
    return Object.values(status_types);
  }
}

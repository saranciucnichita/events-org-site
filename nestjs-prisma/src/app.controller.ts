import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Put,
  Delete,
} from '@nestjs/common';
import { UserService } from './user.service.js';
import { User as UserModel } from './generated/prisma/client.js';
import { Location as LocationModel } from './generated/prisma/client.js';
import { UseGuards } from '@nestjs/common';
import { Request, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service.js';
import { hash } from 'bcrypt';
import { UpdateUserDto } from './updateuser.dto.js';
import { LocationService } from './location.service.js';
import { CreateUserDto } from './createuser.dto.js';
import { EventService } from './event.service.js';
import { Event as EventModel } from './generated/prisma/client.js';
import { Event_categoriesService } from './event_categories.service.js';
import { Event_categoriesModel } from './generated/prisma/models.js';

@Controller()
export class AppController {
  constructor(
    private readonly UserService: UserService,
    private readonly AuthService: AuthService,
    private readonly LocationService: LocationService,
    private readonly EventService: EventService,
    private readonly Event_categoriesService: Event_categoriesService
  ) {}

  // User
  @Get('user/:id')
  async getUserById(@Param('id') id: string): Promise<UserModel | null> {
    return this.UserService.user({ id: Number(id) });
  }

  @Get('users')
  async getPublishedUsers(): Promise<UserModel[]> {
    return this.UserService.users({});
  }

  @Get('filtered-users/:searchString')
  async getFilteredUsers(
    @Param('searchString') searchString: string,
  ): Promise<UserModel[]> {
    return this.UserService.users({
      where: {
        username: { contains: searchString },
      },
    });
  }

  @Get('company-members')
  async getMembers(): Promise<UserModel[]> {
    return this.UserService.users({
      where: {
        role: { not: "" }, // not empty - has role in company
      },
      select: { id: true }
    });
  }

  @Delete('user/:id')
  async deleteUser(@Param('id') id: string): Promise<UserModel> {
    return this.UserService.deleteUser({ id: Number(id) });
  }

  @Post('auth/login')
  async login(@Body() loginData: { username: string; pass: string }) {
    const user = await this.AuthService.validateUser(
      loginData.username,
      loginData.pass,
    );
    if (!user) {
      throw new UnauthorizedException('Auth data is invalid');
    }
    return this.AuthService.login(user);
  }

  @Post('user')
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

  @UseGuards(AuthGuard('jwt'))
  @Get('me')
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

  @Put('update/:id')
  async updateUser(
    @Param('id') id: string,
    @Body() updateuser: UpdateUserDto,
  ): Promise<UserModel> {
    return this.UserService.updateUser({
      where: { id: Number(id) },
      data: updateuser,
    });
  }

  // Location
  @Post('location')
  async signupLocation(@Body() location: { name: string }): Promise<any> {
    return this.LocationService.add(location);
  }

  @Get('locations')
  async getLocations(): Promise<LocationModel[]> {
    return this.LocationService.locations({});
  }

  @Get('location/:id')
  async getLocationNameByID(@Param('id') id: number): Promise<LocationModel[]> {
    return this.LocationService.locations({
      where: {
        id: id,
      },
    });
  }

  // Event
  @Get('event/:id')
  async getEventById(@Param('id') id: string): Promise<EventModel | null> {
    return this.EventService.event({ id: Number(id) });
  }

  @Get('events/user/:clientid')
  async getEventsByClient(
    @Param('clientid') clientId: string,
  ): Promise<EventModel[]> {
    return this.EventService.events({
      where: {
        clientId: Number(clientId),
      },
      include: {
        category: true,
        organizer: {
        select: {
          username: true,
        },
      },
        location: true,
    }});
  }

  // Event categories
    @Get('event-categories')
  async getEventCategories(): Promise<Event_categoriesModel[]> {
    return this.Event_categoriesService.event_categories({});
  }
}

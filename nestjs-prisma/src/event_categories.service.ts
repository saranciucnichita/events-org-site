import { Injectable } from "@nestjs/common";
import { PrismaService } from "./prisma.service.js";
import { Event_categories, Prisma } from "./generated/prisma/client.js";

@Injectable()
export class Event_categoriesService {
  constructor(private prisma: PrismaService) {}

  async event_category(
    event_categoriesWhereUniqueInput: Prisma.Event_categoriesWhereUniqueInput,
  ): Promise<Event_categories | null> {
    return this.prisma.event_categories.findUnique({
      where: event_categoriesWhereUniqueInput,
    });
  }

  async event_categories(params: {
    skip?: number;
    take?: number;
    cursor?: Prisma.Event_categoriesWhereUniqueInput;
    where?: Prisma.Event_categoriesWhereInput;
    orderBy?: Prisma.Event_categoriesOrderByWithRelationInput;
  }): Promise<Event_categories[]> {
    const { skip, take, cursor, where, orderBy } = params;
    return this.prisma.event_categories.findMany({
      skip,
      take,
      cursor,
      where,
      orderBy,
    });
  }

  async addCategory(
    data: Prisma.Event_categoriesCreateInput,
  ): Promise<Event_categories> {
    return this.prisma.event_categories.create({
      data,
    });
  }

  async deleteCategory(
    where: Prisma.Event_categoriesWhereUniqueInput,
  ): Promise<Event_categories> {
    return this.prisma.event_categories.delete({
      where,
    });
  }
}

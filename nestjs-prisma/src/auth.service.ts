import { Injectable } from "@nestjs/common";
import { UserService } from "./user.service.js";
import { JwtService } from "@nestjs/jwt";
import { compare } from "bcrypt";

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async validateUser(username: string, pass: string): Promise<any> {
    try {
      const users = await this.userService.users({
        where: { username: username },
      });

      const user = users[0];

      if (user && (await compare(pass, user.password))) {
        const { password, ...result } = user;
        return result;
      }
    } catch (e) {
      throw e;
    }
    return null;
  }

  async login(user: any): Promise<{ access_token: string; }> {
    const payload = { username: user.username, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}

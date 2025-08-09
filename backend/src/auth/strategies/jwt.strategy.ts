import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { UsersService } from '@/users/users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly configService: ConfigService,
    private readonly usersService: UsersService,
  ) {
    super({
      // Extract JWT token from cookies instead of Authorization header
      jwtFromRequest: (req: Request) => {
        let token = null;
        if (req && req.cookies) {
          token = req.cookies['token']; // Extract from 'token' cookie
          console.log('🍪 Cookie token found:', token ? 'YES' : 'NO');
          console.log('🍪 All cookies:', req.cookies);
        } else {
          console.log('❌ No cookies found in request');
        }
        return token;
      },
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET'),
    });
  }

  /**
   * Validate the JWT payload and return user information
   * This method is called automatically after JWT verification
   */
  async validate(payload: any) {
    // Payload contains: { sub: userId, email, role, iat, exp }
    const user = await this.usersService.findById(payload.sub);
    
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // Return user object that will be attached to request.user
    return {
      id: user.id,
      email: user.email,
      full_name: user.fullName,
      role: user.role,
    };
  }
}

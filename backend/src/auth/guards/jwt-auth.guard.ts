import { Injectable, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  /**
   * Custom error handling for JWT authentication
   */
  handleRequest(err: any, user: any, _info: any, _context: ExecutionContext) {
    // If there's an error or no user, throw proper UnauthorizedException
    if (err || !user) {
      throw new UnauthorizedException('Invalid or missing authentication token');
    }
    return user;
  }
}

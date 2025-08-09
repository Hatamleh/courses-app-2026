import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * Custom decorator to extract the current user from the request
 * Usage: @GetUser() user: CurrentUser
 */
export const GetUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user; // User object populated by JWT strategy
  },
);

/**
 * Interface for the current authenticated user
 */
export interface CurrentUser {
  id: number;
  email: string;
  full_name: string;
  role: string;
}

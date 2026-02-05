import { Controller, Request, Post, UseGuards, Get, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { AuthGuard } from '@nestjs/passport';

@Controller('api/auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() req: any) {
    const user = await this.authService.validateUser(req.username, req.password);
    if (!user) {
      throw new UnauthorizedException();
    }
    return this.authService.login(user); // returns { access_token: ... }
  }

  @UseGuards(JwtAuthGuard) // Changed AuthGuard('jwt') to JwtAuthGuard and removed @Post('profile')
  @Get('profile')
  getProfile(@Request() req: any) { // Added : any to req
    return req.user;
  }
  
  // Optional: logout endpoint (client side just deletes token)
  @UseGuards(AuthGuard('jwt'))
  @Post('logout')
  logout() {
    return { message: 'Logged out successfully' };
  }
}

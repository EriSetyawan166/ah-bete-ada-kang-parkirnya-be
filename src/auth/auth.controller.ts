// src/auth/auth.controller.ts
import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { JwtService } from '@nestjs/jwt';

@Controller('auth')
export class AuthController {
  constructor(private readonly jwtService: JwtService) {}

  @Get('google')
  @UseGuards(AuthGuard('google'))
  async googleLogin() {
    // Redirects automatically to Google
  }

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  async googleCallback(@Req() req, @Res() res) {
    const user = req.user;
    
    // Generate JWT token dengan data user
    const payload = { 
      googleId: user.googleId, 
      email: user.email,
      sub: user.uuid 
    };
    const jwt = this.jwtService.sign(payload);
    
    res.redirect(`http://localhost:5173/login/success?token=${jwt}`);
  }

  @Get('verify')
  @UseGuards(AuthGuard('jwt'))
  async verifyToken(@Req() req) {
    // User sudah tersedia di req.user setelah JWT validation
    return {
      user: req.user,
      message: 'Token is valid'
    };
  }
}

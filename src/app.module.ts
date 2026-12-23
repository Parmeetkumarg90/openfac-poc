import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { IdentityModule } from './modules/identity/identity.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), IdentityModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

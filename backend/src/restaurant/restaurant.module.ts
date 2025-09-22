import { Module } from '@nestjs/common';
import { RestaurantResolver } from './restaurant.resolver';
import { RestaurantService } from './restaurant.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  providers: [RestaurantResolver, RestaurantService],
  imports: [PrismaModule],
})
export class RestaurantModule {}

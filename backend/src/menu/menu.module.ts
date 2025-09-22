import { Module } from '@nestjs/common';
import { MenuService } from './menu.service';
import { MenuResolver } from './menu.resolver';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  providers: [MenuService, MenuResolver],
  imports: [PrismaModule],
})
export class MenuModule {}

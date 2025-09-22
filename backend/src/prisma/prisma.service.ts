import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { mongo, postgres } from '../db/clients';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  mongo = mongo;
  postgres = postgres;

  async onModuleInit() {
    await this.mongo
      .$connect()
      .then(() => console.log('Mongo DataBase Connected'))
      .catch((err) => console.log(err));
    await this.postgres
      .$connect()
      .then(() => console.log('Postgres DataBase Connected'))
      .catch((err) => console.log(err));
  }

  async onModuleDestroy() {
    await this.mongo.$disconnect();
    await this.postgres.$disconnect();
  }
}

import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',

  host: 'localhost',

  port: 5432,

  username: 'postgres',

  password: 'Priya@1',

  database: 'ethernakey',

  autoLoadEntities: true,

  synchronize: true,
};
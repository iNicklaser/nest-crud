import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'tasks.db',
      autoLoadEntities: true, // 👈 CLAVE
      synchronize: true,
    }),
    TasksModule,
  ],
})
export class AppModule {}

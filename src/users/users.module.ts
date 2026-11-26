import { Module } from '@nestjs/common';
import { CommonModule } from 'src/common/common.module';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  imports: [CommonModule], // 공통 유틸리티 사용
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // PostsModule, CommentsModule에서 사용할 수 있도록 공개
})
export class UsersModule {}

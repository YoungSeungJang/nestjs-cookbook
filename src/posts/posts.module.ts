import { Module } from '@nestjs/common';
import { CommonModule } from 'src/common/common.module';
import { UsersModule } from 'src/users/users.module';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';

@Module({
  imports: [
    CommonModule, // 공통 유틸리티 사용
    UsersModule, // 작성자 정보 조회를 위해 UsersService 사용
  ],
  controllers: [PostsController],
  providers: [PostsService],
  exports: [PostsService], // CommentsModule에서 게시글 존재 여부 확인에 사용
})
export class PostsModule {}

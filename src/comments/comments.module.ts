import { Module } from '@nestjs/common';
import { CommonModule } from 'src/common/common.module';
import { PostsModule } from 'src/posts/posts.module';
import { UsersModule } from 'src/users/users.module';
import { CommentsController } from './comments.controller';
import { CommentsService } from './comments.service';

@Module({
  imports: [
    CommonModule, // 공통 유틸리티 사용
    UsersModule, // 댓글 작성자 정보 조회
    PostsModule, // 댓글이 달린 게시글 정보 조회
  ],
  controllers: [CommentsController],
  providers: [CommentsService],
})
export class CommentsModule {}

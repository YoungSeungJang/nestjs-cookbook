import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  Req,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import type { Request } from 'express';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { SimpleAuthGuard } from '../common/guards/simple-auth.guard';
import { Public } from '../common/decorators/public.decorator';

@Controller('posts')
@UseGuards(SimpleAuthGuard) // x-user-id 헤더로 인증, 통과하면 req.user에 사용자 정보가 담긴다
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  /** POST /posts - 게시글 작성 */
  @Post()
  create(@Body() createPostDto: CreatePostDto, @Req() req: Request) {
    // SimpleAuthGuard를 통과했으므로 req.user는 반드시 존재한다
    return this.postsService.create(createPostDto, req.user!.id);
  }

  /** GET /posts - 게시글 목록 (쿼리: page, limit, search) */
  @Public()
  @Get()
  findAll(@Query() query: PaginationQueryDto) {
    return this.postsService.findAll(query);
  }

  /** GET /posts/:id - 게시글 상세 */
  @Public()
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.postsService.findOne(id);
  }

  /** PATCH /posts/:id - 게시글 수정 (작성자만) */
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePostDto: UpdatePostDto,
    @Req() req: Request
  ) {
    return this.postsService.update(id, updatePostDto, req.user!.id);
  }

  /** DELETE /posts/:id - 게시글 삭제 (작성자만) */
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request): void {
    this.postsService.remove(id, req.user!.id);
  }
}

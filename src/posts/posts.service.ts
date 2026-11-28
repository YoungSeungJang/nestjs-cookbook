import { Injectable, NotFoundException } from '@nestjs/common';
import { CommonService } from '../common/common.service';
import { UsersService } from '../users/users.service';
import type { Post } from './interfaces/post.interface';
import type { CreatePostDto } from './dto/create-post.dto';
import type { UpdatePostDto } from './dto/update-post.dto';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';

@Injectable()
export class PostsService {
  private nextId = 1;
  private posts: Post[] = [];

  // UsersService와 CommonService를 모두 주입받는다
  constructor(
    private readonly usersService: UsersService,
    private readonly commonService: CommonService
  ) {}

  /** 게시글 작성 */
  create(dto: CreatePostDto): Post {
    // 작성자가 존재하는지 확인 (없으면 NotFoundException 발생)
    this.usersService.findOne(dto.authorId);

    const now = this.commonService.formatDate(new Date());
    const post: Post = {
      id: this.nextId++,
      title: dto.title,
      content: dto.content,
      authorId: dto.authorId,
      createdAt: now,
      updatedAt: now,
    };
    this.posts.push(post);
    return post;
  }

  /** 게시글 목록 조회 (검색, 페이지네이션) */
  findAll(query: PaginationQueryDto) {
    let result = this.posts;
    const { search, page = 1, limit = 10 } = query;

    if (search) {
      result = result.filter((post) => post.title.includes(search));
    }

    const start = (page - 1) * limit;
    const end = start + limit;

    return {
      data: result.slice(start, end),
      total: result.length,
      page: page,
      limit: limit,
    };
  }

  /** 게시글 상세 조회 */
  findOne(id: number): Post {
    const post = this.posts.find((p) => p.id === id);
    if (!post) {
      throw new NotFoundException(`게시글을 찾을 수 없습니다 (ID: ${id})`);
    }
    return post;
  }

  /** 게시글 수정 */
  update(id: number, dto: UpdatePostDto): Post {
    const post = this.findOne(id);
    const updated: Post = {
      ...post,
      ...dto,
      updatedAt: this.commonService.formatDate(new Date()),
    };
    this.posts = this.posts.map((p) => (p.id === id ? updated : p));
    return updated;
  }

  /** 게시글 삭제 */
  remove(id: number): void {
    this.findOne(id);
    this.posts = this.posts.filter((p) => p.id !== id);
  }
}

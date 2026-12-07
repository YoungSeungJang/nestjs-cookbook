import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
import { CommonService } from '../common/common.service';
import { UsersService } from '../users/users.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import type { Post } from './interfaces/post.interface';

@Injectable()
export class PostsService {
  private nextId = 1;
  private posts: Post[] = [];

  constructor(
    private readonly commonService: CommonService,
    private readonly usersService: UsersService
  ) {}

  findAll(query: PaginationQueryDto) {
    // page, limit은 선택 값이므로 기본값을 지정한다
    const { search, page = 1, limit = 10 } = query;
    let result = this.posts;

    if (search) {
      result = result.filter((post) => post.title.includes(search));
    }

    const start = (page - 1) * limit;
    const end = start + limit;

    return {
      data: result.slice(start, end),
      total: result.length,
      page,
      limit,
    };
  }

  findOne(id: number): Post {
    const post = this.posts.find((p) => p.id === id);

    if (!post) {
      // NotFoundException -> 404 응답
      throw new NotFoundException(`ID ${id}인 게시글을 찾을 수 없습니다`);
    }

    return post;
  }

  create(createPostDto: CreatePostDto, authorId: number): Post {
    // 같은 제목의 게시글이 있는지 확인
    const exists = this.posts.find((p) => p.title === createPostDto.title);

    if (exists) {
      // ConflictException -> 409 응답
      throw new ConflictException(
        `"${createPostDto.title}" 제목의 게시글이 이미 존재합니다`
      );
    }

    const now = this.commonService.formatDate(new Date());
    const newPost: Post = {
      id: this.nextId++,
      title: createPostDto.title,
      content: createPostDto.content,
      authorId,
      createdAt: now,
      updatedAt: now,
    };

    this.posts.push(newPost);
    return newPost;
  }

  update(id: number, updatePostDto: UpdatePostDto, userId: number): Post {
    const post = this.findOne(id); // 게시글이 없으면 NotFoundException

    // 작성자만 수정 가능
    if (post.authorId !== userId) {
      // ForbiddenException -> 403 응답
      throw new ForbiddenException('본인이 작성한 게시글만 수정할 수 있습니다');
    }

    Object.assign(post, updatePostDto, {
      updatedAt: this.commonService.formatDate(new Date()),
    });

    return post;
  }

  remove(id: number, userId: number): void {
    const post = this.findOne(id); // 게시글이 없으면 NotFoundException

    // 작성자만 삭제 가능
    if (post.authorId !== userId) {
      // ForbiddenException -> 403 응답
      throw new ForbiddenException('본인이 작성한 게시글만 삭제할 수 있습니다');
    }

    this.posts = this.posts.filter((p) => p.id !== id);
  }

  // forceRemove — 관리자 전용, 작성자 확인 없이 삭제
  forceRemove(id: number): void {
    this.findOne(id); // 게시글이 없으면 NotFoundException
    this.posts = this.posts.filter((p) => p.id !== id);
  }
}

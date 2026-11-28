import { PartialType } from '@nestjs/mapped-types';
import { CreatePostDto } from './create-post.dto';

export class UpdatePostDto extends PartialType(CreatePostDto) {}
// title?: string   (선택)
// content?: string (선택)
// authorId?: number (선택)
// 유효성 검사 데코레이터도 그대로 상속됨

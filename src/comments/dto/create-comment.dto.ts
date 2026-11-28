import { IsString, IsNotEmpty, MinLength, IsInt } from 'class-validator';

export class CreateCommentDto {
  @IsString()
  @IsNotEmpty({ message: '댓글 내용은 필수 입력 항목입니다.' })
  @MinLength(1, { message: '댓글은 최소 1자 이상이어야 합니다.' })
  content: string;

  @IsInt({ message: '작성자 ID는 정수여야 합니다.' })
  authorId: number;
}

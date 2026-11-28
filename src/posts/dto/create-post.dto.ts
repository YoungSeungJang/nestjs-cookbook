import {
  IsString,
  IsNotEmpty,
  MaxLength,
  MinLength,
  IsInt,
} from 'class-validator';

export class CreatePostDto {
  @IsString()
  @IsNotEmpty({ message: '제목은 필수 입력 항목입니다.' })
  @MaxLength(100, { message: '제목은 100자 이내로 작성해주세요.' })
  title: string;

  @IsString()
  @IsNotEmpty({ message: '내용은 필수 입력 항목입니다.' })
  @MinLength(10, { message: '내용은 최소 10자 이상이어야 합니다.' })
  content: string;

  @IsInt({ message: '작성자 ID는 정수여야 합니다.' })
  authorId: number;
}

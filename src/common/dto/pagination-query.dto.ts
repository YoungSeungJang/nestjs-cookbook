import { IsOptional, IsInt, Min, Max, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class PaginationQueryDto {
  @IsOptional()
  @IsInt({ message: 'page는 정수여야 합니다.' })
  @Min(1, { message: 'page는 1 이상이어야 합니다.' })
  @Type(() => Number) // 쿼리 문자열 "1" -> 숫자 1
  page?: number;

  @IsOptional()
  @IsInt({ message: 'limit는 정수여야 합니다.' })
  @Min(1, { message: 'limit는 1 이상이어야 합니다.' })
  @Max(100, { message: 'limit는 100 이하여야 합니다.' })
  @Type(() => Number) // 쿼리 문자열 "10" -> 숫자 10
  limit?: number;

  @IsOptional()
  @IsString()
  search?: string;
}

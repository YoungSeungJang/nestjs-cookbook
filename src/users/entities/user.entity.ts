import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
// import { Post } from '../../posts/entities/post.entity';
// import { Comment } from '../../comments/entities/comment.entity';

export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn() // 자동 증가 정수 ID
  id: number;

  @Column({ type: 'varchar', length: 100, unique: true })
  email: string;

  @Column({ type: 'varchar', length: 255, select: false })
  // select: false → find()로 조회할 때 비밀번호 자동 제외
  password: string;

  @Column({ type: 'varchar', length: 50 })
  name: string;

  @Column({ type: 'varchar', default: UserRole.USER })
  role: UserRole;

  @CreateDateColumn()
  createdAt: Date;

  //   // 관계: User 1 : N Post
  //   @OneToMany(() => Post, (post) => post.author)
  //   posts: Post[];

  //   // 관계: User 1 : N Comment
  //   @OneToMany(() => Comment, (comment) => comment.author)
  //   comments: Comment[];
}

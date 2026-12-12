/*import { Request, Response } from 'express';
import { PostInputDto } from '../../dto/post.input.dto';
import { HttpStatus } from '../../../core/types/http-statuses';
import { createErrorMessages } from '../../../core/utils/error.utils';
import { db } from '../../../db/in-memory.db';
import { validatePostInputDto } from '../../validation/post-input-dto.validation';
import { Post } from '../../types/post';

export function createPostHandler(
  req: Request<{}, {}, PostInputDto>,
  res: Response,
) {
  // Сначала валидируем тело запроса вручную.
  const errors = validatePostInputDto(req.body);

  if (errors.length > 0) {
    res.status(HttpStatus.BadRequest).send(createErrorMessages(errors));
    return;
  }

  const lastPost = db.posts[db.posts.length - 1];
  function getBlogNameById(id: number): string | undefined {
  const blog = db.blogs.find(b => b.id === id);
  return blog?.name;
}

  const newPost: Post = {
    // 1. Превращаем строку в число через Number(), прибавляем 1, превращаем обратно в string
    id: lastPost?.id ? (Number(lastPost.id) + 1) : 1, 
    title: req.body.title,
    shortDescription: req.body.shortDescription,
    content: req.body.content,
    blogId: +req.body.blogId,
    blogName: getBlogNameById(+req.body.blogId),
};

  db.posts.push(newPost);
  res.status(HttpStatus.Created).send(newPost);
}*/
import { Request, Response } from 'express';
import { PostInputDto } from '../../dto/post.input.dto';
import { HttpStatus } from '../../../core/types/http-statuses';
import { createErrorMessages } from '../../../core/utils/error.utils';
import { validatePostInputDto } from '../../validation/post-input-dto.validation';
import { blogsRepository } from '../../../blogs/repositories/blogs.repository';
import { postsRepository } from '../../repositories/posts.repository';

export function createPostHandler(
  req: Request<{}, {}, PostInputDto>,
  res: Response,
) {
  // 1. Валидация входных данных
  const errors = validatePostInputDto(req.body);
  if (errors.length > 0) {
    res.status(HttpStatus.BadRequest).send(createErrorMessages(errors));
    return;
  }

  // 2. Бизнес-валидация: ищем блог через репозиторий по строковому blogId
  const blog = blogsRepository.findById(req.body.blogId);

  if (!blog) {
    res
      .status(HttpStatus.BadRequest)
      .send(
        createErrorMessages([{ field: 'blogId', message: 'Blog not found' }]),
      );
    return;
  }

  // 3. Создание поста через репозиторий (он сам сгенерирует строковый id и добавит в db)
  const createdPost = postsRepository.create({
    title: req.body.title,
    shortDescription: req.body.shortDescription,
    content: req.body.content,
    blogId: blog.id,
    blogName: blog.name,
  });

  res.status(HttpStatus.Created).send(createdPost);
}
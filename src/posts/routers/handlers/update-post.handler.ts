import { Request, Response } from 'express';
import { PostInputDto } from '../../dto/post.input.dto';
import { HttpStatus } from '../../../core/types/http-statuses';
import { createErrorMessages } from '../../../core/utils/error.utils';
import { validatePostInputDto } from '../../validation/post-input-dto.validation';
import { blogsRepository } from '../../../blogs/repositories/blogs.repository';
import { postsRepository } from '../../repositories/posts.repository';

export function updatePostHandler(
  req: Request<{ id: string }, {}, PostInputDto>,
  res: Response,
) {
  // 1. Валидация входных данных
  const errors = validatePostInputDto(req.body);
  if (errors.length > 0) {
    res.status(HttpStatus.BadRequest).send(createErrorMessages(errors));
    return;
  }

  // 2. Проверяем, существует ли блог с переданным строковым blogId
  const blog = blogsRepository.findById(req.body.blogId);
  if (!blog) {
    res
      .status(HttpStatus.BadRequest)
      .send(
        createErrorMessages([{ field: 'blogId', message: 'Blog not found' }]),
      );
    return;
  }

  // 3. Обновляем пост через репозиторий по строковому req.params.id
  const isUpdated = postsRepository.update(req.params.id, {
    title: req.body.title,
    shortDescription: req.body.shortDescription,
    content: req.body.content,
    blogId: blog.id,
    blogName: blog.name,
  });

  if (!isUpdated) {
    res
      .status(HttpStatus.NotFound)
      .send(createErrorMessages([{ field: 'id', message: 'Post not found' }]));
    return;
  }

  res.sendStatus(HttpStatus.NoContent);
}
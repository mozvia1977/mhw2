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
import { db } from '../../../db/in-memory.db';
import { validatePostInputDto } from '../../validation/post-input-dto.validation';
import { Post } from '../../types/post';

// Выносим функцию наружу, чтобы она не пересоздавалась при каждом запросе
function getBlogNameById(id: number): string | undefined {
  const blog = db.blogs.find(b => b.id === id);
  return blog?.name;
}

export function createPostHandler(
  req: Request<{}, {}, PostInputDto>,
  res: Response,
) {
  // 1. Валидация входных данных (формат полей)
  const errors = validatePostInputDto(req.body);
  if (errors.length > 0) {
    res.status(HttpStatus.BadRequest).send(createErrorMessages(errors));
    return;
  }

  // 2. Бизнес-валидация: проверяем, существует ли блог
  const blogIdNum = +req.body.blogId;
  const blogName = getBlogNameById(blogIdNum);
  
  if (!blogName) {
    res.status(HttpStatus.BadRequest).send(
      createErrorMessages([{ field: 'blogId', message: 'Blog not found' }]) // Структура зависит от вашего класса ошибок
    );
    return;
  }

  // 3. Генерация ID (безопасно приводим к string)
  const lastPost = db.posts[db.posts.length - 1];
  const nextId = lastPost?.id ? (Number(lastPost.id) + 1).toString() : '1';

  // 4. Создание нового поста
  const newPost: Post = {
    id: +nextId, 
    title: req.body.title,
    shortDescription: req.body.shortDescription,
    content: req.body.content,
    blogId: blogIdNum,
    blogName: blogName, // Теперь тут гарантированно string
  };

  db.posts.push(newPost);
  
  res.status(HttpStatus.Created).send(newPost);
}
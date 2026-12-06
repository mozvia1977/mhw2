import { Request, Response } from 'express';
import { PostInputDto } from '../../dto/post.input.dto';
import { db } from '../../../db/in-memory.db';
import { HttpStatus } from '../../../core/types/http-statuses';
import { createErrorMessages } from '../../../core/utils/error.utils';
import { validatePostInputDto } from '../../validation/post-input-dto.validation';

export function updatePostHandler(
  req: Request<{ id: string }, {}, PostInputDto>,
  res: Response,
) {
  const index = db.posts.findIndex((d) => d.id === +req.params.id);

// 2. СРАЗУ проверяем: если не найден, выходим!
if (index === -1) {
  res
    .status(HttpStatus.NotFound)
    .send(createErrorMessages([{ field: 'id', message: 'Post not found' }]));
  return;
}

// 3. Валидируем DTO
const errors = validatePostInputDto(req.body);
if (errors.length > 0) {
  res.status(HttpStatus.BadRequest).send(createErrorMessages(errors));
  return;
}

// 4. Достаем существующий пост. 
// Благодаря проверке выше, TypeScript знает, что здесь точно НЕ undefined
const existingPost = db.posts[index]!; 

// 5. Безопасно обновляем объект в массиве
db.posts[index] = { 
  ...existingPost, 
  ...req.body,
  id: existingPost.id 
};

res.sendStatus(HttpStatus.NoContent);}

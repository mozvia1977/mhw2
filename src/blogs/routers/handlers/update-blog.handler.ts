import { Request, Response } from 'express';
import { BlogInputDto } from '../../dto/blog.input.dto';
import { db } from '../../../db/in-memory.db';
import { HttpStatus } from '../../../core/types/http-statuses';
import { createErrorMessages } from '../../../core/utils/error.utils';
// import { validateBlogInputDto } from '../../validation/blog-input-dto.validation';

export function updateBlogHandler(
  req: Request<{ id: string }, {}, BlogInputDto>,
  res: Response,
) {
  const index = db.blogs.findIndex((d) => d.id === +req.params.id);

// 2. СРАЗУ проверяем: если не найден, выходим!
if (index === -1) {
  res
    .status(HttpStatus.NotFound)
    .send(createErrorMessages([{ field: 'id', message: 'Blog not found' }]));
  return;
}

// 3. Валидируем DTO
// const errors = validateBlogInputDto(req.body);
// if (errors.length > 0) {
//   res.status(HttpStatus.BadRequest).send(createErrorMessages(errors));
//   return;
// }

// 4. Достаем существующий блог. 
// Благодаря проверке выше, TypeScript знает, что здесь точно НЕ undefined
const existingBlog = db.blogs[index]!; 

// 5. Безопасно обновляем объект в массиве
db.blogs[index] = { 
  ...existingBlog, 
  ...req.body,
  id: existingBlog.id 
};

res.sendStatus(HttpStatus.NoContent);}

import { Request, Response } from 'express';
import { BlogInputDto } from '../../dto/blog.input.dto';
import { HttpStatus } from '../../../core/types/http-statuses';
import { createErrorMessages } from '../../../core/utils/error.utils';
import { db } from '../../../db/in-memory.db';
// import { validateBlogInputDto } from '../../validation/blog-input-dto.validation';
import { Blog } from '../../types/blog';

export function createBlogHandler(
  req: Request<{}, {}, BlogInputDto>,
  res: Response,
) {
  // Сначала валидируем тело запроса вручную.
  // const errors = validateBlogInputDto(req.body);

  // if (errors.length > 0) {
  //   res.status(HttpStatus.BadRequest).send(createErrorMessages(errors));
  //   return;
  // }
  
  console.log('create')

  const lastBlog = db.blogs[db.blogs.length - 1];
  console.log('lastBlog:', lastBlog)

  const newBlog: Blog = {
    // 1. Превращаем строку в число через Number(), прибавляем 1, превращаем обратно в string
    id: lastBlog?.id ? (String((lastBlog.id) + 1)) : "1", 
    name: req.body.name,
    description: req.body.description,
    websiteUrl: req.body.websiteUrl,
  };
  console.log('newBlog:', newBlog)

  db.blogs.push(newBlog);
  console.log('db.blogs:', db.blogs)

  res.status(HttpStatus.Created).send(newBlog);
}
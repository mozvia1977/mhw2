import { Request, Response } from 'express';
import { BlogInputDto } from '../../dto/blog.input.dto';
import { HttpStatus } from '../../../core/types/http-statuses';
import { createErrorMessages } from '../../../core/utils/error.utils';
import { blogsRepository } from '../../repositories/blogs.repository';

export function updateBlogHandler(
  req: Request<{ id: string }, {}, BlogInputDto>,
  res: Response,
) {
  const isUpdated = blogsRepository.update(req.params.id, {
    name: req.body.name,
    description: req.body.description,
    websiteUrl: req.body.websiteUrl,
    // Если в типе Blog есть поле isMembership, проверь, нужно ли его передавать здесь 
    // (или убери его из требуемых в update в blogsRepository: Omit<Blog, 'id' | 'createdAt' | 'isMembership'>)
  });

  if (!isUpdated) {
    res
      .status(HttpStatus.NotFound)
      .send(createErrorMessages([{ field: 'id', message: 'Blog not found' }]));
    return;
  }

  res.sendStatus(HttpStatus.NoContent);
}
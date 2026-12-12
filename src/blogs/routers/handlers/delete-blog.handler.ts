import { Request, Response } from 'express';
import { HttpStatus } from '../../../core/types/http-statuses';
import { createErrorMessages } from '../../../core/utils/error.utils';
import { blogsRepository } from '../../repositories/blogs.repository';

export function deleteBlogHandler(
  req: Request<{ id: string }>,
  res: Response,
) {
  const isDeleted = blogsRepository.delete(req.params.id);

  if (!isDeleted) {
    res
      .status(HttpStatus.NotFound)
      .send(
        createErrorMessages([{ field: 'id', message: 'Blog not found' }]),
      );
    return;
  }

  res.sendStatus(HttpStatus.NoContent);
}
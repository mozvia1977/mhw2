import { Request, Response } from 'express';
import { db } from '../../../db/in-memory.db';
import { HttpStatus } from '../../../core/types/http-statuses';
import { createErrorMessages } from '../../../core/utils/error.utils';

export function getBlogHandler(req: Request<{ id: string }>, res: Response) {
  const blog = db.blogs.find((d) => d.id === +req.params.id);

  if (!blog) {
    res
      .status(HttpStatus.NotFound)
      .send(
        createErrorMessages([{ field: 'id', message: 'Blog not found' }]),
      );
    return;
  }

  res.status(HttpStatus.Ok).send(blog);
}
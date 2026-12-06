import { Request, Response } from 'express';
import { db } from '../../../db/in-memory.db';
import { HttpStatus } from '../../../core/types/http-statuses';
import { createErrorMessages } from '../../../core/utils/error.utils';

export function getPostHandler(req: Request<{ id: string }>, res: Response) {
  const post = db.posts.find((d) => d.id === +req.params.id);

  if (!post) {
    res
      .status(HttpStatus.NotFound)
      .send(
        createErrorMessages([{ field: 'id', message: 'Post not found' }]),
      );
    return;
  }

  res.status(HttpStatus.Ok).send(post);
}
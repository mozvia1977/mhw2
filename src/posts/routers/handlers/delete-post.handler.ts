import { Request, Response } from 'express';
import { db } from '../../../db/in-memory.db';
import { HttpStatus } from '../../../core/types/http-statuses';
import { createErrorMessages } from '../../../core/utils/error.utils';

export function deletePostHandler(
  req: Request<{ id: string }>,
  res: Response,
) {
  const index = db.posts.findIndex((d) => d.id === +req.params.id);

  if (index === -1) {
    res
      .status(HttpStatus.NotFound)
      .send(
        createErrorMessages([{ field: 'id', message: 'Post not found' }]),
      );
    return;
  }

  db.posts.splice(index, 1);
  res.sendStatus(HttpStatus.NoContent);
}
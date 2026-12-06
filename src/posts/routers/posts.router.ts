/*import { Router } from 'express';
import { getPostListHandler } from './handlers/get-post-list.handler';
import { getPostHandler } from './handlers/get-post.handler';
import { createPostHandler } from './handlers/create-post.handler';
import { updatePostHandler } from './handlers/update-post.handler';
import { deletePostHandler } from './handlers/delete-post.handler';
import { POSTS_ROUTES } from '../constants/posts.paths';

export const postsRouter = Router({});

// Пути маршрутов берём из констант модуля, а не из строковых литералов.
postsRouter
  .get(POSTS_ROUTES.ROOT, getPostListHandler)

  .get(POSTS_ROUTES.BY_ID, getPostHandler)

  .post(POSTS_ROUTES.ROOT, createPostHandler)

  .put(POSTS_ROUTES.BY_ID, updatePostHandler)

  .delete(POSTS_ROUTES.BY_ID, deletePostHandler);*/

  import { Router } from 'express';
  import { getPostListHandler } from './handlers/get-post-list.handler';
  import { getPostHandler } from './handlers/get-post.handler';
  import { createPostHandler } from './handlers/create-post.handler';
  import { updatePostHandler } from './handlers/update-post.handler';
  import { deletePostHandler } from './handlers/delete-post.handler';
  import { idValidation } from '../../core/middlewares/validation/params-id.validation.middleware';
  import { inputValidationResultMiddleware } from '../../core/middlewares/validation/input-validation-result.middleware';
  import { postInputDtoValidation } from '../validation/post.input-dto.validation-middleware';
  import { superAdminGuardMiddleware } from '../../auth/middlewares/super-admin.guard.middleware';
  import { POSTS_ROUTES } from '../constants/posts.paths';
  
  export const postsRouter = Router({});
  
  // Все эндпоинты posts доступны только супер-админу (Basic Auth).
  postsRouter.use(superAdminGuardMiddleware);
  
  // Каждая цепочка: валидация -> проверка её результата -> handler.
  // Пути маршрутов берём из констант модуля, а не из строковых литералов.
  postsRouter
    .get(POSTS_ROUTES.ROOT, getPostListHandler)
  
    .get(
      POSTS_ROUTES.BY_ID,
      idValidation,
      inputValidationResultMiddleware,
      getPostHandler,
      )
  
   .post(
    POSTS_ROUTES.ROOT,
    postInputDtoValidation,
    inputValidationResultMiddleware,
    createPostHandler,
  )
  
  .put(
    POSTS_ROUTES.BY_ID,
    idValidation,
    postInputDtoValidation,
    inputValidationResultMiddleware,
    updatePostHandler,
  )
     
  .delete(
    POSTS_ROUTES.BY_ID,
    idValidation,
    inputValidationResultMiddleware,
    deletePostHandler,
  )
   
    
  
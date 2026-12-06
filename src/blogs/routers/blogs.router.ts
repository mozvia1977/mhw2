/*import { Router } from 'express';
import { getBlogListHandler } from './handlers/get-blog-list.handler';
import { getBlogHandler } from './handlers/get-blog.handler';
import { createBlogHandler } from './handlers/create-blog.handler';
import { updateBlogHandler } from './handlers/update-blog.handler';
import { deleteBlogHandler } from './handlers/delete-blog.handler';
import { BLOGS_ROUTES } from '../constants/blogs.paths';

export const blogsRouter = Router({});

// Пути маршрутов берём из констант модуля, а не из строковых литералов.
blogsRouter
  .get(BLOGS_ROUTES.ROOT, getBlogListHandler)

  .get(BLOGS_ROUTES.BY_ID, getBlogHandler)

  .post(BLOGS_ROUTES.ROOT, createBlogHandler)

  .put(BLOGS_ROUTES.BY_ID, updateBlogHandler)

  .delete(BLOGS_ROUTES.BY_ID, deleteBlogHandler);*\
*/

import { Router } from 'express';
import { getBlogListHandler } from './handlers/get-blog-list.handler';
import { getBlogHandler } from './handlers/get-blog.handler';
import { createBlogHandler } from './handlers/create-blog.handler';
import { updateBlogHandler } from './handlers/update-blog.handler';
import { deleteBlogHandler } from './handlers/delete-blog.handler';
import { idValidation } from '../../core/middlewares/validation/params-id.validation.middleware';
import { inputValidationResultMiddleware } from '../../core/middlewares/validation/input-validation-result.middleware';
import { blogInputDtoValidation } from '../validation/blog.input-dto.validation-middlewares';
import { superAdminGuardMiddleware } from '../../auth/middlewares/super-admin.guard.middleware';
import { BLOGS_ROUTES } from '../constants/blogs.paths';

export const blogsRouter = Router({});

// Все эндпоинты блогов доступны только супер-админу (Basic Auth).
blogsRouter.use(superAdminGuardMiddleware);

// Каждая цепочка: валидация -> проверка её результата -> handler.
// Пути маршрутов берём из констант модуля, а не из строковых литералов.
blogsRouter
  .get(BLOGS_ROUTES.ROOT, getBlogListHandler)

  .get(
    BLOGS_ROUTES.BY_ID,
    idValidation,
    inputValidationResultMiddleware,
    getBlogHandler,
    )

 .post(
  BLOGS_ROUTES.ROOT,
  blogInputDtoValidation,
  inputValidationResultMiddleware,
  createBlogHandler,
)

.put(
  BLOGS_ROUTES.BY_ID,
  idValidation,
  blogInputDtoValidation,
  inputValidationResultMiddleware,
  updateBlogHandler,
)
   
.delete(
  BLOGS_ROUTES.BY_ID,
  idValidation,
  inputValidationResultMiddleware,
  deleteBlogHandler,
)
 
  

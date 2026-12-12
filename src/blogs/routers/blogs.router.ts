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

// Убрали глобальный blogsRouter.use(superAdminGuardMiddleware)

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
    superAdminGuardMiddleware, // Добавили сюда
    blogInputDtoValidation,
    inputValidationResultMiddleware,
    createBlogHandler,
  )

  .put(
    BLOGS_ROUTES.BY_ID,
    superAdminGuardMiddleware, // Добавили сюда
    idValidation,
    blogInputDtoValidation,
    inputValidationResultMiddleware,
    updateBlogHandler,
  )

  .delete(
    BLOGS_ROUTES.BY_ID,
    superAdminGuardMiddleware, // Добавили сюда
    idValidation,
    inputValidationResultMiddleware,
    deleteBlogHandler,
  );
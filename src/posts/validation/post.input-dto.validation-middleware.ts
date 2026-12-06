import { body } from 'express-validator';


const titleValidation = body('title')
  .isString()
  .withMessage('title should be string')
  .trim()
  .isLength({max: 30 })
  .withMessage('Length of title is not correct');

const shortDescriptionValidation = body('shortDescription')
  .isString()
  .withMessage('shortDescription should be string')
  .trim()
  .isLength({max: 100 })
  .withMessage('Length of shortDescription is not correct');

const contentValidation = body('content')
  .isString()
  .withMessage('content should be string')
  .trim()
  .isLength({ max: 100 })
  .withMessage('Length of content is not correct')

const blogIdValidation = body('blogId')
  .isString()
  .withMessage('blogId should be string')
  .trim();

// Набор middleware-валидаторов тела запроса на создание/обновление post.
export const postInputDtoValidation = [
  titleValidation,
  shortDescriptionValidation,
  contentValidation,
  blogIdValidation,
  ];
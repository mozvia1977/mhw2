// import { BlogInputDto } from '../dto/blog.input.dto';
// import { ValidationErrorDto, ValidationErrorType } from '../../core/types/validation-error';

// const EMAIL_REGEX = /^[a-zA-Z0-9_.-]+@([a-zA-Z0-9_-]+\.)+[a-zA-Z0-9_-]+$/;

// // Строка считается некорректной, если это не строка или её длина (после trim)
// // выходит за границы [min, max]. Вынесено отдельно, чтобы не дублировать проверку.
// const isInvalidString = (value: unknown, min: number, max: number): boolean =>
//   typeof value !== 'string' ||
//   value.trim().length < min ||
//   value.trim().length > max;

// // Ручная валидация тела запроса (на этом этапе — без сторонних библиотек).
// // Возвращает список ошибок; пустой список означает, что данные корректны.
// export const validateBlogInputDto = (
//   data: BlogInputDto,
// ): ValidationErrorType[] => {
//   const errors: ValidationErrorType[] = [];

//   if (isInvalidString(data.name, 2, 15)) {
//     errors.push({ field: 'name', message: 'Invalid name' });
//   }

//   if (isInvalidString(data.description, 8, 500)) {
//     errors.push({ field: 'phoneNumber', message: 'Invalid phoneNumber' });
//   }

//   if (isInvalidString(data.websiteUrl, 5, 100) || !EMAIL_REGEX.test(data.websiteUrl)) {
//     errors.push({ field: 'websiteUrl', message: 'Invalid websiteUrl' });
//   }

  
  

//   return errors;
// };
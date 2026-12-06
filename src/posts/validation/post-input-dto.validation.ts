import { PostInputDto } from '../dto/post.input.dto';
import { ValidationErrorType } from '../../core/types/validation-error';

const EMAIL_REGEX = /^[a-zA-Z0-9_.-]+@([a-zA-Z0-9_-]+\.)+[a-zA-Z0-9_-]+$/;

// Строка считается некорректной, если это не строка или её длина (после trim)
// выходит за границы [min, max]. Вынесено отдельно, чтобы не дублировать проверку.
const isInvalidString = (value: unknown, min: number, max: number): boolean =>
  typeof value !== 'string' ||
  value.trim().length < min ||
  value.trim().length > max;

// Ручная валидация тела запроса (на этом этапе — без сторонних библиотек).
// Возвращает список ошибок; пустой список означает, что данные корректны.
export const validatePostInputDto = (
  data: PostInputDto,
): ValidationErrorType[] => {
  const errors: ValidationErrorType[] = [];

  if (isInvalidString(data.title, 0, 30)) {
    errors.push({ field: 'title', message: 'Invalid title' });
  }

  if (isInvalidString(data.shortDescription, 0, 100)) {
    errors.push({ field: 'shortDescription', message: 'Invalid shortDescription' });
  }

  if (isInvalidString(data.content, 0, 1000)) {
    errors.push({ field: 'content', message: 'Invalid content' });
  }

  
  

  return errors;
};
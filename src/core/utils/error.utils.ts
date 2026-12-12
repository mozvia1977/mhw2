import { ValidationErrorType } from '../types/validation-error';

// Оборачивает список ошибок в единый формат ответа: { errorsMessages: [...] }.
export const createErrorMessages = (
  errors: ValidationErrorType[],
): { errorsMessages: ValidationErrorType[] } => {
  return { errorsMessages: errors };
};
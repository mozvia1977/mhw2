import { ValidationErrorType } from '../types/validation-error';

// Оборачивает список ошибок в единый формат ответа: { errorMessages: [...] }.
export const createErrorMessages = (
  errors: ValidationErrorType[],
): { errorMessages: ValidationErrorType[] } => {
  return { errorMessages: errors };
};
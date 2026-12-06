// Данные, которые клиент присылает при создании/обновлении блога
// (без служебных id  — его проставляет сервер).
export type BlogInputDto = 
{
  "name": "string",
  "description": "string",
  "websiteUrl": "string"
};
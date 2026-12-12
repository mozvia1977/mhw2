// Данные, которые клиент присылает при создании/обновлении поста
// (без служебных id  — его проставляет сервер).
export type PostInputDto = {
  title: string;
  shortDescription: string;
  content: string;
  blogId: string; // Исправлено с number на string
};
import { Blog } from '../types/blog';
import { db } from '../../db/in-memory.db';

// Репозиторий (DAL) отвечает ТОЛЬКО за доступ к данным в in-memory-хранилище.
// Он не знает про HTTP и не решает, что делать при "не найдено":
// операции изменения возвращают boolean, а решение о статусе ответа принимает handler.
export const blogsRepository = {
  findAll(): Blog[] {
    return db.blogs;
  },

  findById(id: string): Blog | null {
    // Если ничего не нашли, find вернёт undefined — приводим к null.
    return db.blogs.find((d) => d.id === id) ?? null;
  },

  // Принимает доменные поля без id (id генерируем здесь) и возвращает созданного водителя.
  //create(newBlog: Omit<Blog, 'id'>): Blog {
    //const lastBlog = db.blogs[db.blogs.length - 1];
    //const created: Blog = {
      //id: lastBlog ? lastBlog.id + 1 : 1,
      //...newBlog,
    //};

    //db.blogs.push(created);
    //return created;
  //},

  create(newBlog: Omit<Blog, 'id'>): Blog {
  const lastBlog = db.blogs[db.blogs.length - 1];
  
  // Конвертируем строку в число через Number(), увеличиваем на 1.
  // Если массив пустой, стартуем с 1.
  const nextId = lastBlog ? Number(lastBlog.id) + 1 : 1;

  const created: Blog = {
    id: String(nextId), // Превращаем обратно в строку, так как id в Blog — string
    ...newBlog,
  };

  db.blogs.push(created); 
  return created;
},

  // Принимает доменные поля (без служебных id/createdAt).
  // Возвращает true, если блог найден и обновлён, иначе false.
  /*update(id: number, blog: Omit<Blog, 'id' | 'createdAt'>): boolean {
    const index = db.blogs.findIndex((d) => d.id === id);

    if (index === -1) {
      return false;
    }

    // Обновляем поля, сохраняя служебные id и createdAt.
    db.blogs[index] = { ...db.blogs[index], ...blog };
    return true;
  },*/
update(id: string, blog: Omit<Blog, 'id' | 'createdAt'>): boolean {
  // Ищем сам объект блога
  const existingBlog = db.blogs.find((d) => d.id === id);

  // Если не нашли (existingBlog равен undefined), выходим
  if (!existingBlog) {
    return false;
  }

  // Теперь TypeScript на 100% уверен, что existingBlog существует
  const { id: originalId} = existingBlog;

  // Находим индекс только для перезаписи
  const index = db.blogs.indexOf(existingBlog);
  
  db.blogs[index] = { 
    ...existingBlog, 
    ...blog,
    id: originalId,
  };

  return true;
},


  // Возвращает true, если блог найден и удалён, иначе false.
  delete(id: string): boolean {
    const index = db.blogs.findIndex((d) => d.id === id);

    if (index === -1) {
      return false;
    }

    db.blogs.splice(index, 1);
    return true;
  },
};
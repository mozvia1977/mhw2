import { Post } from '../types/post';
import { db } from '../../db/in-memory.db';
import { postsRouter } from '../routers/posts.router';

// Репозиторий (DAL) отвечает ТОЛЬКО за доступ к данным в in-memory-хранилище.
// Он не знает про HTTP и не решает, что делать при "не найдено":
// операции изменения возвращают boolean, а решение о статусе ответа принимает handler.
export const postsRouterRepository = {
  findAll(): Post[] {
    return db.posts;
  },

  findById(id: number): Post | null {
    // Если ничего не нашли, find вернёт undefined — приводим к null.
    return db.posts.find((d) => d.id === id) ?? null;
  },

  
  create(newPost: Omit<Post, 'id'>): Post {
  const lastPost = db.posts[db.posts.length - 1];
  // Конвертируем строку в число через Number(), увеличиваем на 1. Если массив пустой, стартуем с 1.
  const nextId = lastPost ? Number(lastPost.id) + 1 : 1;

  const created: Post = {
    id: nextId, // Превращаем ID обратно в строку
    ...newPost,         // Автоматически разворачиваем все переданные поля (уникальное имя поста, контент, blogId и т.д.)
  };

  db.posts.push(created);
  return created;
},

  // Принимает доменные поля (без служебных id/createdAt).
  // Возвращает true, если пост найден и обновлён, иначе false.
  
update(id: number, post: Omit<Post, 'id'>): boolean {
  const index = db.posts.findIndex((d) => d.id === id);
  
  if (index === -1) {
    return false; // Пост не найден
  }

  db.posts[index] = {
    ...db.posts[index],
    ...post,
    id: id, 
  };

  return true;
},


  // Возвращает true, если блог найден и удалён, иначе false.
  delete(id: number): boolean {
    const index = db.posts.findIndex((d) => d.id === id);

    if (index === -1) {
      return false;
    }

    db.blogs.splice(index, 1);
    return true;
  },
};
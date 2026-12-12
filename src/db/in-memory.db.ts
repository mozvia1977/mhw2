import { Blog } from '../blogs/types/blog';
import {Post} from '../posts/types/post';

// Указываем тип прямо для свойства объекта:
export const db: { blogs: Blog[], posts: Post[] } = {
  blogs: [
    {
      id: "1",
      name: "Ivan Ivanov",
      description: "Ivanovs Blog",
      websiteUrl: "IvanIvanov.com",
    },
    {
      id: "2",
      name: 'Petr Petrov',
      description: 'Petrovs Blog',
      websiteUrl: 'PetrPetrov.com',
    },
    {
      id: "3",
      name: 'Dmitry Mendeleev',
      description: 'Mendeleevs Blog',
      websiteUrl: 'Mendeleev.com',
    },
  ],
  posts: [
    {
      id: "1",
      title: "my first post",
      shortDescription: "description of myfirst post",
      content: "11111111111",
      blogId: "1",
      blogName: "Ivan Ivanov",

    },
    {
      id: "2",
      title: 'my second post',
      shortDescription: 'desc of my second post',
      content: '2222222222',
      blogId: "1",
      blogName: 'Ivan Ivanov',
    },
    {
      id: "3",
      title: 'Mendeleevs first post',
      shortDescription: 'desc of the first Mendeleevs post',
      content:'MMMMMMMMMMM',
      blogId:"3",
      blogName:'Dmitry Mendeleev',
    },
  ]
};
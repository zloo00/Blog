import { Language } from './store';

export type Copy = {
  navBlogs: string;
  navProfile: string;
  navEditProfile: string;
  themeLabel: string;
  languageLabel: string;
  blogHero: string;
  blogSubtitle: string;
  readMore: string;
  back: string;
  profileTitle: string;
  profileSubtitle: string;
  editTitle: string;
  save: string;
  reset: string;
  firstName: string;
  lastName: string;
  avatar: string;
  birthDate: string;
  role: string;
  age: string;
};

const dictionary: Record<Language, Copy> = {
  en: {
    navBlogs: 'Blogs',
    navProfile: 'Profile',
    navEditProfile: 'Edit profile',
    themeLabel: 'Theme',
    languageLabel: 'Language',
    blogHero: 'Curated product & design stories',
    blogSubtitle: 'Five fresh posts about systems, remote teams, and writing.',
    readMore: 'Read',
    back: 'Back to blog list',
    profileTitle: 'Profile',
    profileSubtitle: 'Simple Zustand store with computed age.',
    editTitle: 'Edit profile',
    save: 'Save changes',
    reset: 'Reset to defaults',
    firstName: 'First name',
    lastName: 'Last name',
    avatar: 'Avatar URL',
    birthDate: 'Birth date',
    role: 'Role',
    age: 'Age'
  },
  ru: {
    navBlogs: 'Блоги',
    navProfile: 'Профиль',
    navEditProfile: 'Редактирование',
    themeLabel: 'Тема',
    languageLabel: 'Язык',
    blogHero: 'Подборка историй о продукте и дизайне',
    blogSubtitle: 'Пять свежих постов про системы, удалёнку и тексты.',
    readMore: 'Читать',
    back: 'Назад к списку',
    profileTitle: 'Профиль',
    profileSubtitle: 'Хранится в Zustand, возраст считается по дате.',
    editTitle: 'Редактировать профиль',
    save: 'Сохранить',
    reset: 'Сбросить по умолчанию',
    firstName: 'Имя',
    lastName: 'Фамилия',
    avatar: 'Ссылка на аватар',
    birthDate: 'Дата рождения',
    role: 'Роль',
    age: 'Возраст'
  }
};

export function getCopy(language: Language): Copy {
  return dictionary[language] ?? dictionary.en;
}

import type { ImageMetadata } from 'astro';
import battlePassCover from '../assets/cases/battle-pass/hero.png';
import { stories, storyHref } from './stories';

/*
 * Карточки на странице Cases. Кейс бывает двух видов:
 * - страница /cases/<slug> из блоков (src/data/stories) — карточка ведёт на неё;
 * - слайды поверх страницы, как на Behance (CaseOverlay) — карточка открывает оверлей по id.
 */
type Case = {
  title: string;
  description: string;
  /** Обложка в пропорциях 1400 × 740. Без неё — заглушка: серая плитка, полупрозрачная и некликабельная */
  cover?: ImageMetadata;
  /** Страница кейса */
  href?: string;
  /** Якорь оверлея: /cases#battle-pass открывает кейс сразу */
  id?: string;
};

export const cases: Case[] = [
  ...stories.map((story) => ({
    title: story.name,
    description: story.teaser,
    cover: story.cover,
    href: storyHref(story),
  })),
  {
    id: 'battle-pass',
    title: 'Battle Pass',
    description: 'Seasonal event in World of Tanks',
    cover: battlePassCover,
  },
  { title: 'New case', description: 'Coming soon' },
];

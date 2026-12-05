import { ambienty } from './ambienty';
import type { CaseStory } from './types';

/** Кейсы-страницы: каждый открывается по адресу /cases/<slug>. Новый кейс — новый файл рядом и строка здесь */
export const stories: CaseStory[] = [ambienty];

export const storyHref = (story: CaseStory) => `/cases/${story.slug}`;

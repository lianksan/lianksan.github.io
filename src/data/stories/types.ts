import type { ImageMetadata } from 'astro';

/*
 * Система кейсов-страниц (макет «Ambienty 2.0» в Figma).
 * Кейс — это данные: вступление и главы из блоков. Страница /cases/<slug> собирается
 * из них целиком (см. CaseStory.astro), оглавление слева строится по главам и подглавам.
 *
 * Сетка макета: текст — колонка 760 px, широкие картинки — 960 px.
 * Ссылки в текстах — как в подписях к шотам: `[текст](адрес)`.
 */

/**
 * Как выглядит картинка:
 * - tile — скриншот со скруглением 8 px (по умолчанию);
 * - card — схема на прозрачном фоне: белая карточка с рамкой и скруглением 20 px;
 * - screen — экран целиком (App Store), скругление 20 px;
 * - plain — у картинки своя форма (телефон, иконка): без фона и скругления.
 */
export type CaseImageStyle = 'tile' | 'card' | 'screen' | 'plain';

export type CaseImage = {
  src: ImageMetadata;
  alt: string;
  /** Сколько колонок галереи занимает картинка */
  span?: number;
  style?: CaseImageStyle;
};

/**
 * Заглушка на месте будущего материала: тёмно-серая плитка нужных пропорций, как в макете.
 * Когда материал готов — заменить на картинку
 */
export type CasePlaceholder = {
  placeholder: string;
  /** Пропорции из макета, например '960 / 972' */
  ratio: string;
  span?: number;
};

/** Абзац или маркированный список */
export type CaseParagraph = string | { list: string[] };

/** Зацикленное беззвучное видео (вместо GIF): играет, пока видно на экране */
export type CaseVideo = {
  src: string;
  alt: string;
  /** Пропорции кадра, например '1920 / 1080' */
  ratio: string;
  span?: number;
};

export type CaseBlock =
  | { type: 'text'; paragraphs: CaseParagraph[] }
  /** Таймлайн запусков Battle Pass (CaseTimeline.astro) */
  | { type: 'timeline' }
  | {
      type: 'videos';
      videos: CaseVideo[];
      columns?: number;
      width?: 'text' | 'wide';
    }
  | {
      type: 'gallery';
      images: (CaseImage | CasePlaceholder)[];
      /** Колонок в сетке; картинки переносятся на следующую строку сами */
      columns?: number;
      /** text — по колонке текста (760 px), wide — шире текста (960 px) */
      width?: 'text' | 'wide';
      /** Стиль для всех картинок галереи, если у картинки не задан свой */
      style?: CaseImageStyle;
    };

/** Подглава: заголовок H2 и блоки. Попадает в оглавление вложенным пунктом */
export type CaseStep = {
  id: string;
  title: string;
  blocks: CaseBlock[];
};

/** Глава: крупный заголовок H1, свои блоки (вводный текст) и подглавы */
export type CaseChapter = {
  id: string;
  title: string;
  blocks?: CaseBlock[];
  steps?: CaseStep[];
};

export type CaseStory = {
  slug: string;
  /** Название продукта, жирная часть заголовка */
  name: string;
  /** Продолжение заголовка после тире */
  tagline: string;
  /** Описание страницы для поисковиков и превью ссылок */
  description: string;
  /** Подпись под обложкой на странице Cases */
  teaser: string;
  /** Короткое описание кейса под заголовком; несколько абзацев — массивом */
  summary: string | string[];
  /** Превью во вступлении и обложка карточки на странице Cases (пропорции 1400 × 740) */
  cover: ImageMetadata;
  links?: { label: string; href: string }[];
  chapters: CaseChapter[];
};

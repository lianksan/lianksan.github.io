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
 * - plain — у картинки своя форма (телефон, иконка): без фона и скругления;
 * - frame — картинка на прозрачном фоне в карточке цвета страницы с рамкой и скруглением 20 px (тёмная тема).
 */
export type CaseImageStyle = 'tile' | 'card' | 'screen' | 'plain' | 'frame' | 'outline';

export type CaseImage = {
  src: ImageMetadata;
  alt: string;
  /** Сколько колонок галереи занимает картинка */
  span?: number;
  style?: CaseImageStyle;
  /** false — картинка не открывается на весь экран по клику (по умолчанию открывается) */
  fullscreen?: boolean;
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
  /** Видео в карточке с рамкой и скруглением 20 px (как заглушки), а не плитка со скруглением 8 px */
  frame?: boolean;
};

export type CaseBlock =
  | { type: 'text'; paragraphs: CaseParagraph[] }
  /** Две колонки с заголовками H2 в колонке текста (760 px) */
  | { type: 'columns'; columns: { title: string; text: string }[] }
  /** Картинки в ряд одной высоты, ширина по пропорциям. На весь экран не открываются */
  | {
      type: 'row';
      images: { src: ImageMetadata; alt: string }[];
      height: number;
      gap?: number;
      width?: 'text' | 'wide';
    }
  /** Бегущая строка из картинок в карточке с рамкой, зациклена. На весь экран не открывается */
  | {
      type: 'marquee';
      images: { src: ImageMetadata; alt: string }[];
      /** На сколько px поднять карточку к предыдущему блоку (отступ меньше обычного) */
      pullUp?: number;
    }
  /** Картинка с подложкой-свечением позади и декором поверх; декор выходит за колонку и на узких экранах скрыт */
  | {
      type: 'stage';
      image: CaseImage;
      /** Вторая картинка тех же размеров: по картинке бегает полоса, внутри неё видна вторая (зациклено) */
      swapImage?: ImageMetadata;
      width?: 'text' | 'wide';
      /** Вертикальные поля вокруг картинки */
      pad?: number;
      /** Подложка 1200 × 675 по центру блока; mask — SVG-маска из макета (полупрозрачное размытое пятно), если подложка не обрезана заранее */
      backdrop?: {
        src: ImageMetadata;
        mask?: ImageMetadata;
        /** Размер подложки (по умолчанию 1200 × 675), прозрачность и сдвиг центра по вертикали, px */
        width?: number;
        height?: number;
        opacity?: number;
        offsetY?: number;
        /** Параметры маски из макета: mask-size и mask-position */
        maskSize?: string;
        maskPosition?: string;
      };
      /** Декор: x, y, width, height — неповёрнутая картинка в px от левого верхнего угла блока, rotate — градусы */
      overlays?: { src: ImageMetadata; alt: string; x: number; y: number; width: number; height: number; rotate?: number }[];
    }
  /** Рукописные подписи со стрелками над двумя экранами (CaseNotes.astro) */
  | { type: 'notes'; left: string; right: string }
  | { type: 'divider' }
  | {
      type: 'videos';
      videos: CaseVideo[];
      columns?: number;
      width?: 'text' | 'wide';
    }
  | {
      type: 'gallery';
      images: (CaseImage | CaseVideo | CasePlaceholder)[];
      /** Колонок в сетке; картинки переносятся на следующую строку сами */
      columns?: number;
      /** text — по колонке текста (760 px), wide — шире текста (960 px) */
      width?: 'text' | 'wide';
      /** Стиль для всех картинок галереи, если у картинки не задан свой */
      style?: CaseImageStyle;
    };

/** Подглава: заголовок H2 и блоки. Попадает в оглавление вложенным пунктом */
export type CaseStep = {
  /** Подглава без заголовка — просто группа блоков (отступ 28 px между блоками, 48 px до соседней группы) */
  id?: string;
  title?: string;
  blocks: CaseBlock[];
};

/** Глава: крупный заголовок H1, свои блоки (вводный текст) и подглавы */
export type CaseChapter = {
  id: string;
  /** Без заголовка глава не попадает в оглавление и идёт без H1 */
  title?: string;
  blocks?: CaseBlock[];
  steps?: CaseStep[];
};

export type CaseStory = {
  slug: string;
  /** Тема страницы: dark — тёмный фон и светлый текст */
  theme?: 'light' | 'dark';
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
  /** Обложка карточки на странице Cases (пропорции 1400 × 740); и превью во вступлении, если нет своего */
  cover: ImageMetadata;
  /** Превью во вступлении (400 px в ширину), если оно не совпадает с обложкой */
  preview?: ImageMetadata;
  /** Заголовок вступления по строкам вместо «название — подзаголовок» */
  heading?: string[];
  links?: { label: string; href: string }[];
  chapters: CaseChapter[];
};

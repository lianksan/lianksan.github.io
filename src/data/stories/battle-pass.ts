import type { CaseStory } from './types';
import cover from '../../assets/cases/battle-pass/hero.webp';
import preview from '../../assets/cases/battle-pass/preview.webp';
import timeline from '../../assets/cases/battle-pass/timeline.webp';
import widgetStates from '../../assets/cases/battle-pass/widget-states.webp';
import collabShields from '../../assets/cases/battle-pass/collab-shields.webp';
import widget01 from '../../assets/cases/battle-pass/widget-01.webp';
import widget02 from '../../assets/cases/battle-pass/widget-02.webp';
import widget03 from '../../assets/cases/battle-pass/widget-03.webp';
import widget04 from '../../assets/cases/battle-pass/widget-04.webp';
import widget05 from '../../assets/cases/battle-pass/widget-05.webp';
import widget06 from '../../assets/cases/battle-pass/widget-06.webp';
import widget07 from '../../assets/cases/battle-pass/widget-07.webp';
import widget08 from '../../assets/cases/battle-pass/widget-08.webp';
import widget09 from '../../assets/cases/battle-pass/widget-09.webp';
import widget10 from '../../assets/cases/battle-pass/widget-10.webp';
import widget11 from '../../assets/cases/battle-pass/widget-11.webp';
import widget12 from '../../assets/cases/battle-pass/widget-12.webp';
import widget13 from '../../assets/cases/battle-pass/widget-13.webp';
import widget14 from '../../assets/cases/battle-pass/widget-14.webp';
import widget15 from '../../assets/cases/battle-pass/widget-15.webp';
import widget16 from '../../assets/cases/battle-pass/widget-16.webp';
import selector1 from '../../assets/cases/battle-pass/selector-1.webp';
import selector2 from '../../assets/cases/battle-pass/selector-2.webp';
import selector3 from '../../assets/cases/battle-pass/selector-3.webp';
import selector4 from '../../assets/cases/battle-pass/selector-4.webp';
import selector5 from '../../assets/cases/battle-pass/selector-5.webp';
import stages from '../../assets/cases/battle-pass/stages.webp';
import progression1 from '../../assets/cases/battle-pass/progression-1.webp';
import progression2 from '../../assets/cases/battle-pass/progression-2.webp';
import progression3 from '../../assets/cases/battle-pass/progression-3.webp';
import progression4 from '../../assets/cases/battle-pass/progression-4.webp';
import progression5 from '../../assets/cases/battle-pass/progression-5.webp';
import purchase1 from '../../assets/cases/battle-pass/purchase-1.webp';
import purchase2 from '../../assets/cases/battle-pass/purchase-2.webp';
import purchase3 from '../../assets/cases/battle-pass/purchase-3.webp';
import purchase4 from '../../assets/cases/battle-pass/purchase-4.webp';
import purchaseUi from '../../assets/cases/battle-pass/purchase-ui.webp';
import widgetShield from '../../assets/cases/battle-pass/widget-shield.mp4';
import progression from '../../assets/cases/battle-pass/progression.mp4';
import rewardsScreen from '../../assets/cases/battle-pass/rewards-screen.mp4';
import rewardsSelect from '../../assets/cases/battle-pass/rewards-select.jpg';
import rewardsSelectBg from '../../assets/cases/battle-pass/rewards-select-bg.webp';
import rewardsSelectStates from '../../assets/cases/battle-pass/rewards-select-states.webp';
import flags from '../../assets/cases/battle-pass/flags.webp';
import crew1 from '../../assets/cases/battle-pass/crew-1.mp4';
import crew2 from '../../assets/cases/battle-pass/crew-2.mp4';
import decal1 from '../../assets/cases/battle-pass/decal-1.webp';
import decal2 from '../../assets/cases/battle-pass/decal-2.webp';
import decal3 from '../../assets/cases/battle-pass/decal-3.webp';
import decal4 from '../../assets/cases/battle-pass/decal-4.webp';
import posterImg from '../../assets/cases/battle-pass/poster.webp';
import decalGasMask from '../../assets/cases/battle-pass/decal-gasmask.webp';
import purchaseUiOutlined from '../../assets/cases/battle-pass/purchase-ui-outlined.webp';
import maskPurchase from '../../assets/cases/battle-pass/mask-purchase.svg';
import purchaseBg from '../../assets/cases/battle-pass/purchase-bg.webp';
import maskRewards from '../../assets/cases/battle-pass/mask-rewards.svg';
import flow from '../../assets/cases/battle-pass/flow.webp';
import other from '../../assets/cases/battle-pass/other.webp';

/*
 * Кейс по тёмному макету «Battle Pass» (Figma, liankevich.com — Portfolio).
 * Заглушки (placeholder) стоят на месте материалов, которых ещё нет: экраны наград (два экрана под видео). Когда файл появится — заменить заглушку на картинку или видео.
 */
export const battlePass: CaseStory = {
  slug: 'battle-pass',
  theme: 'dark',
  name: 'Battle Pass',
  tagline: 'seasonal event in World of Tanks',
  heading: ['A short story about the Battle Pass', 'in the PC game World of Tanks'],
  description:
    'Battle Pass case study: how Paulik Liankevich designed and relaunched seasonal events and collaborations for the Battle Pass in World of Tanks.',
  teaser: 'Seasonal event in World of Tanks',
  summary:
    'I worked on the Battle Pass in World of Tanks for years, relaunching and improving many of its events, so I had a hand in everything shown here. This case couldn’t be published on the company’s Behance for legal reasons, so I used it for my site.',
  cover,
  preview,
  links: [{ label: 'World of Tanks', href: 'https://worldoftanks.com' }],
  chapters: [
    {
      id: 'about',
      steps: [
        {
          blocks: [
            {
              type: 'columns',
              columns: [
                {
                  title: 'The game',
                  text: 'World of Tanks is a multiplayer online game about 20th-century armoured combat, released in 2010. It’s free to play, with optional paid "premium" features.',
                },
                {
                  title: 'The feature',
                  text: 'Battle Pass is a seasonal event: you earn Points just by playing and progress through Stages, each with a free and an improved (paid) half. Completing Stages gets you vehicles, customization, boosters and other in-game content.',
                },
              ],
            },
            {
              type: 'gallery',
              width: 'wide',
              images: [
                { src: timeline, alt: 'Timeline of all Battle Pass launches from 2020 to 2025, with collaborations', style: 'plain', fullscreen: false },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'entry-point',
      title: 'Entry point',
      steps: [
        {
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'When the event starts, a widget appears on the main screen\nof the game. It leads to the Battle Pass interface and assembled from different assets, which are customizable as needed.',
              ],
            },
            {
              type: 'gallery',
              width: 'wide',
              images: [
                { src: widgetShield, alt: 'Battle Pass widget shield animating through stage numbers', ratio: '1200 / 540', frame: true },
                { src: widgetStates, alt: 'Widget assets: chapter icons, flags, bases and widget states in standard, mini and micro sizes', style: 'plain' },
                { src: collabShields, alt: 'Collaboration shields: Teenage Mutant Ninja Turtles, Vikings, Snatch, Dune: Part II and Terminator', style: 'outline' },
              ],
            },
            {
              type: 'marquee',
              pullUp: 16,
              images: [
                widget01, widget02, widget03, widget04, widget05, widget06, widget07, widget08,
                widget09, widget10, widget11, widget12, widget13, widget14, widget15, widget16,
              ].map((src) => ({ src, alt: 'Chapter shield of a Battle Pass season' })),
            },
          ],
        },
      ],
    },
    {
      id: 'chapters',
      title: 'Chapters',
      steps: [
        {
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'The base season of Battle Pass consists of 3 main chapters, to which an additional chapter may be added over time. All chapters, progress through them, and their major rewards are displayed on a chapter selection screen.',
              ],
            },
            {
              type: 'gallery',
              width: 'wide',
              columns: 2,
              images: [
                { src: selector1, alt: 'Chapter selection screen with three chapters, their rewards and progress', span: 2 },
                { src: selector2, alt: 'Chapter selection screen variant' },
                { src: selector3, alt: 'Chapter selection screen variant' },
                { src: selector4, alt: 'Chapter selection screen variant' },
                { src: selector5, alt: 'Chapter selection screen variant' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'progression',
      title: 'Progression',
      steps: [
        {
          blocks: [
            {
              type: 'text',
              paragraphs: ['The main screen of the chapter displays a progression with rewards, with the most valuable property at the end.'],
            },
          ],
        },
        {
          blocks: [
            {
              type: 'gallery',
              width: 'wide',
              columns: 6,
              images: [
                { src: progression, alt: 'Chapter progression screen in action', ratio: '1920 / 1080', span: 6 },
                { src: stages, alt: 'Progression stages: done, current and next, with claimable and rare stages annotated', style: 'frame', span: 6 },
                { src: progression1, alt: 'Progression screen of a chapter', span: 2 },
                { src: progression2, alt: 'Progression screen of a chapter', span: 2 },
                { src: progression3, alt: 'Progression screen of a chapter', span: 2 },
                { src: progression4, alt: 'Progression screen of a chapter', span: 3 },
                { src: progression5, alt: 'Progression screen of a chapter', span: 3 },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'purchase',
      title: 'Purchase confirmation',
      steps: [
        {
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'To unlock the bottom line of rewards in progression you need to buy the Improved Pass.\nOn the purchase confirmation screen we show the juicy art with the chapter shield and awards.',
              ],
            },
            {
              type: 'gallery',
              width: 'wide',
              images: [{ src: purchase1, alt: 'Purchase an Improved Pass screen of a default chapter' }],
            },
            { type: 'notes', left: 'Default chapter', right: 'Collaborative chapter' },
            {
              type: 'gallery',
              width: 'wide',
              columns: 2,
              images: [
                { src: purchase2, alt: 'Purchase an Improved Pass screen of a collaborative chapter with the Turtles', span: 2 },
                { src: purchase3, alt: 'Purchase screen of a collaborative chapter with Shredder' },
                { src: purchase4, alt: 'Purchase screen of a collaborative chapter with Krang' },
              ],
            },
            {
              type: 'stage',
              pad: 28,
              image: { src: purchaseUi, alt: 'The list of rewards: will be received and will be unlocked', style: 'plain', fullscreen: false },
              backdrop: {
                src: purchaseBg,
                mask: maskPurchase,
                width: 960,
                height: 540,
                opacity: 0.3,
                offsetY: -27.91,
                maskSize: '1160px 766px',
                maskPosition: '-100px -113px',
              },
              swapImage: purchaseUiOutlined,
              overlays: [{ src: posterImg, alt: 'Poster: Your protection comes first', x: 739.1, y: 144.7, width: 360, height: 270, rotate: 15.93 }],
            },
            { type: 'divider' },
          ],
        },
      ],
    },
    {
      id: 'rewards',
      title: 'Reward screens',
      steps: [
        {
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'When earning a valuable reward, purchasing an Enhanced BP or its stages,\nthe player receives a reward screen with a prioritized list of rewards.',
              ],
            },
            {
              type: 'gallery',
              width: 'wide',
              columns: 2,
              images: [
                {
                  src: rewardsScreen,
                  alt: 'Reward screen for the final stage of the Snatch the Diamond chapter',
                  ratio: '1200 / 676',
                  span: 2,
                },
                { placeholder: 'Reward screen', ratio: '474 / 266.6' },
                { placeholder: 'Reward screen', ratio: '474 / 266.6' },
              ],
            },
          ],
        },
        {
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'Another way to get the reward screen is to claim your "choice award".\nThe selecting interface opens from the flag on the top right and allows player to select a certain number of rewards received.',
              ],
            },
            {
              type: 'stage',
              width: 'wide',
              image: { src: rewardsSelect, alt: 'Select your reward screen with reward categories and items' },
              overlays: [{ src: flags, alt: 'Flags with crew members and claimable rewards', x: 834.5, y: -28.1, width: 297, height: 147.75, rotate: 10 }],
            },
            {
              type: 'stage',
              pad: 28,
              image: { src: rewardsSelectStates, alt: 'Reward card states: basic, chosen and limited, default and hover', style: 'plain', fullscreen: false },
              backdrop: { src: rewardsSelectBg, mask: maskRewards },
              overlays: [{ src: decalGasMask, alt: 'Poster: In the zone put on your gas mask', x: -341.2, y: 283, width: 360, height: 270, rotate: -15 }],
            },
            { type: 'divider' },
          ],
        },
      ],
    },
    {
      id: 'crew',
      title: 'Unique crew screen',
      steps: [
        {
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'For collaborative launches where crew members have their own unique voiceovers,\nwe make a separate screen so the player can listen in, look at all the characters and figure out how to get them.',
              ],
            },
            { type: 'videos', videos: [{ src: crew1, alt: 'Unique crew screen, first example', ratio: '1200 / 674' }] },
            { type: 'videos', videos: [{ src: crew2, alt: 'Unique crew screen, second example', ratio: '1200 / 674' }] },
          ],
        },
      ],
    },
    {
      id: 'other',
      title: 'And other stuff',
      steps: [
        {
          blocks: [
            {
              type: 'row',
              height: 140,
              images: [decal1, decal2, decal3, decal4].map((src) => ({ src, alt: 'Battle Pass decal' })),
            },
            {
              type: 'gallery',
              width: 'wide',
              style: 'frame',
              images: [{ src: flow, alt: 'Simplified architecture of Battle Pass screens crossed with the flow' }],
            },
            {
              type: 'gallery',
              width: 'wide',
              style: 'frame',
              images: [{ src: other, alt: 'And a bunch of other stuff: extra screens' }],
            },
          ],
        },
      ],
    },
  ],
};

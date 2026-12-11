import type { CaseStory } from './types';
import cover from '../../assets/cases/battle-pass/hero.webp';
import widgetShield from '../../assets/cases/battle-pass/widget-shield.mp4';
import widgetAssets from '../../assets/cases/battle-pass/widget-assets.webp';
import collabShields from '../../assets/cases/battle-pass/collab-shields.webp';
import shieldsRow from '../../assets/cases/battle-pass/shields-row.mp4';
import chapterSelection from '../../assets/cases/battle-pass/chapter-selection.mp4';
import chapters1 from '../../assets/cases/battle-pass/chapters-1.webp';
import chapters2 from '../../assets/cases/battle-pass/chapters-2.webp';
import chapters3 from '../../assets/cases/battle-pass/chapters-3.webp';
import chapters4 from '../../assets/cases/battle-pass/chapters-4.webp';
import progression from '../../assets/cases/battle-pass/progression.mp4';
import progressionStages from '../../assets/cases/battle-pass/progression-stages.webp';
import chaptersVariety from '../../assets/cases/battle-pass/chapters-variety.webp';
import purchasePanel from '../../assets/cases/battle-pass/purchase-panel.webp';
import purchaseCollab from '../../assets/cases/battle-pass/purchase-collab.webp';
import rewardsReceived from '../../assets/cases/battle-pass/rewards-received.mp4';
import rewards1 from '../../assets/cases/battle-pass/rewards-1.webp';
import rewards2 from '../../assets/cases/battle-pass/rewards-2.webp';
import choiceReward from '../../assets/cases/battle-pass/choice-reward.webp';
import choiceStates from '../../assets/cases/battle-pass/choice-states.webp';
import crew1 from '../../assets/cases/battle-pass/crew-1.mp4';
import crew2 from '../../assets/cases/battle-pass/crew-2.mp4';
import otherStuff from '../../assets/cases/battle-pass/other-stuff.webp';
import illBeBack from '../../assets/cases/battle-pass/ill-be-back.webp';

export const battlePass: CaseStory = {
  slug: 'battle-pass',
  name: 'Battle Pass',
  tagline: 'seasonal event in World of Tanks',
  description:
    'Battle Pass case study: how Paulik Liankevich designed and relaunched seasonal events and collaborations for the Battle Pass in World of Tanks.',
  teaser: 'Seasonal event in World of Tanks',
  summary: [
    'I made this case to put the Battle Pass feature of World of Tanks on Behance. I worked on it for years: relaunched and improved many events, so I had a hand in everything shown here.',
    'I wanted to credit every designer who took part, but for legal reasons that didn’t work out: the case shows collaboration events. So I’m sharing it here, on my own behalf and not the company’s.',
  ],
  cover,
  chapters: [
    {
      id: 'about',
      title: 'A short story about the Battle Pass',
      blocks: [
        {
          type: 'text',
          paragraphs: [
            'World of Tanks is an armoured warfare-themed multiplayer online game released in 2010. It’s featuring 20th century era combat vehicles and built upon a freemium business model where the game is free-to-play, but participants also have the option of paying a fee for use of "premium" features.',
            'Battle Pass in our game is a seasonal event during which you can earn Points just by playing and progress through Stages that consist of the basic (free) and improved (paid) halves.',
            'As you complete these Battle Pass Stages, you will get vehicles, customization, boosters and other in-game content.',
          ],
        },
        { type: 'timeline' },
      ],
    },
    {
      id: 'entry-point',
      title: 'Entry point, aka BP widget',
      blocks: [
        {
          type: 'text',
          paragraphs: [
            'When the event starts, a widget appears on the main screen of the game. It leads to the Battle Pass interface and assembled from different assets, which are customizable as needed.',
          ],
        },
        {
          type: 'videos',
          videos: [{ src: widgetShield, alt: 'Battle Pass widget shield animating through stage numbers', ratio: '1200 / 540' }],
        },
        {
          type: 'gallery',
          width: 'wide',
          images: [
            { src: widgetAssets, alt: 'Widget assets: chapter icons, flags, bases and widget states in standard and mini sizes' },
            { src: collabShields, alt: 'Collaboration shields: Teenage Mutant Ninja Turtles, Vikings, Snatch, Dune: Part II and Terminator' },
          ],
        },
        {
          type: 'videos',
          videos: [{ src: shieldsRow, alt: 'Row of chapter shields scrolling by', ratio: '1400 / 260' }],
        },
      ],
    },
    {
      id: 'chapter-selection',
      title: 'Chapter selection',
      blocks: [
        {
          type: 'videos',
          videos: [
            { src: chapterSelection, alt: 'Select chapter screen: three chapters with crew members, tanks and chapter shields', ratio: '1200 / 825' },
          ],
        },
        {
          type: 'gallery',
          width: 'wide',
          columns: 2,
          images: [
            { src: chapters1, alt: 'Select chapter screen of a collaborative season with Teenage Mutant Ninja Turtles' },
            { src: chapters2, alt: 'Select chapter screen variant' },
            { src: chapters3, alt: 'Select chapter screen variant' },
            { src: chapters4, alt: 'Select chapter screen variant' },
          ],
        },
      ],
    },
    {
      id: 'progression',
      title: 'Progression',
      blocks: [
        {
          type: 'text',
          paragraphs: ['The main screen of the chapter displays a progression with rewards, with the most valuable property at the end.'],
        },
        {
          type: 'videos',
          videos: [{ src: progression, alt: 'Chapter progression screen in action', ratio: '1920 / 1080' }],
        },
        {
          type: 'gallery',
          width: 'wide',
          images: [
            { src: progressionStages, alt: 'Progression stages: done, current and next, with claimable and rare stages annotated' },
            { src: chaptersVariety, alt: 'Progression screens of different chapters: Terminator, Snatch the Diamond, Tankfest, Dune and Dark Horizon' },
          ],
        },
      ],
    },
    {
      id: 'purchase-confirmation',
      title: 'Purchase confirmation',
      blocks: [
        {
          type: 'text',
          paragraphs: [
            'To unlock the bottom line of rewards in progression you need to buy the Improved Pass.',
            'On the purchase confirmation screen we show the juicy art with the chapter shield and awards.',
          ],
        },
        {
          type: 'gallery',
          width: 'wide',
          images: [
            { src: purchasePanel, alt: 'Purchase an Improved Pass screen for the chapter “Colette Bugeaud”' },
            { src: purchaseCollab, alt: 'Default and collaborative purchase screens with Shredder, the Turtles and Krang, and the list of all rewards' },
          ],
        },
      ],
    },
    {
      id: 'reward-screens',
      title: 'Reward screens',
      blocks: [
        {
          type: 'text',
          paragraphs: [
            'When earning a valuable reward, purchasing an Enhanced BP or its stages, the player receives a reward screen with a prioritized list of rewards.',
          ],
        },
        {
          type: 'videos',
          videos: [{ src: rewardsReceived, alt: 'Rewards received screen for the Snatch the Diamond chapter', ratio: '1200 / 675' }],
        },
        {
          type: 'gallery',
          width: 'wide',
          columns: 2,
          images: [
            { src: rewards1, alt: 'Reward screen variant' },
            { src: rewards2, alt: 'Reward screen variant' },
          ],
        },
        {
          type: 'gallery',
          width: 'wide',
          images: [
            { src: choiceReward, alt: 'Choice award: the Select your reward screen opened from the flag on the top right' },
            { src: choiceStates, alt: 'Reward card states: basic, chosen and limited, default and hover' },
          ],
        },
      ],
    },
    {
      id: 'crew-screen',
      title: 'Unique crew screen',
      blocks: [
        {
          type: 'text',
          paragraphs: [
            'For collaborative launches where crew members have their own unique voiceovers, we make a separate screen so the player can listen in, look at all the characters and figure out how to get them.',
          ],
        },
        {
          type: 'videos',
          videos: [
            { src: crew1, alt: 'Unique crew screen, first example', ratio: '1200 / 674' },
            { src: crew2, alt: 'Unique crew screen, second example', ratio: '1200 / 674' },
          ],
        },
      ],
    },
    {
      id: 'more',
      title: 'And a bunch of other stuff',
      blocks: [
        {
          type: 'gallery',
          width: 'wide',
          images: [
            { src: otherStuff, alt: 'Stickers, extra screens and a simplified architecture crossed with a flow' },
            { src: illBeBack, alt: 'I’ll be back' },
          ],
        },
      ],
    },
  ],
};

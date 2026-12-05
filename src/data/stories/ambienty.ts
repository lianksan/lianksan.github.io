import type { CaseStory } from './types';
import cover from '../../assets/cases/ambienty/cover.webp';
import idea from '../../assets/cases/ambienty/idea.webp';
import flow from '../../assets/cases/ambienty/flow.webp';
import round11 from '../../assets/cases/ambienty/round-1-1.webp';
import round12 from '../../assets/cases/ambienty/round-1-2.webp';
import round13 from '../../assets/cases/ambienty/round-1-3.webp';
import round2 from '../../assets/cases/ambienty/round-2.webp';
import round3 from '../../assets/cases/ambienty/round-3.webp';
import final1 from '../../assets/cases/ambienty/final-1.webp';
import final2 from '../../assets/cases/ambienty/final-2.webp';
import timer1 from '../../assets/cases/ambienty/timer-1.webp';
import timer2 from '../../assets/cases/ambienty/timer-2.webp';
import timer3 from '../../assets/cases/ambienty/timer-3.webp';
import shaders from '../../assets/cases/ambienty/shaders.webp';
import comfyui from '../../assets/cases/ambienty/comfyui.webp';
import audacity from '../../assets/cases/ambienty/audacity.webp';
import widget1 from '../../assets/cases/ambienty/widget-1.webp';
import widget2 from '../../assets/cases/ambienty/widget-2.webp';
import widget3 from '../../assets/cases/ambienty/widget-3.webp';
import widget4 from '../../assets/cases/ambienty/widget-4.webp';
import icon1 from '../../assets/cases/ambienty/icon-1.webp';
import icon2 from '../../assets/cases/ambienty/icon-2.webp';
import icon3 from '../../assets/cases/ambienty/icon-3.webp';
import store1 from '../../assets/cases/ambienty/store-1.webp';
import store2 from '../../assets/cases/ambienty/store-2.webp';
import store3 from '../../assets/cases/ambienty/store-3.webp';
import store4 from '../../assets/cases/ambienty/store-4.webp';

export const ambienty: CaseStory = {
  slug: 'ambienty',
  name: 'Ambienty',
  tagline: 'background sounds',
  description:
    'Ambienty case study: how Paulik Liankevich designed an ambient sounds iOS app in Figma, built it with Claude and shipped it to the App Store.',
  teaser: 'Ambient sounds iOS app, from idea to App Store',
  summary:
    'A side project: an iOS app for mixing ambient sounds to focus or fall asleep. I designed it in Figma, built it together with Claude, sourced and looped the sounds, and shipped it to the App Store.',
  cover,
  links: [
    { label: 'App Store', href: 'https://apps.apple.com/lt/app/mononoise/id6748365867' },
    { label: 'GitHub', href: 'https://github.com/lianksan/Ambienty' },
  ],
  chapters: [
    {
      id: 'idea',
      title: 'Idea',
      blocks: [
        {
          type: 'text',
          paragraphs: [
            'I got tired of opening YouTube every time I wanted some ambient sound in the background. So I decided to quickly build a simple app with offline sounds myself — with a little help from Claude, of course.',
            'The plan was simple:',
            {
              list: [
                'design a concept in Figma',
                'build the app with Claude',
                'find, generate and loop the sounds',
                'fall asleep to the sound of rain',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'definition',
      title: 'Definition',
      blocks: [
        {
          type: 'text',
          paragraphs: ['First, I jotted down the task and a few basic constraints, so I wouldn’t drift off course during development:'],
        },
        {
          type: 'gallery',
          width: 'wide',
          style: 'card',
          images: [
            {
              src: idea,
              alt: 'Task sketch: create an app that mixes ambient sounds, with a timer option, to help focus for work or chill for rest. Notes around: works offline, totally free, presets to save mixes, default and custom durations',
            },
          ],
        },
        {
          type: 'text',
          paragraphs: ['Then I sketched the main user flows that came to mind and that I definitely wanted to cover:'],
        },
        {
          type: 'gallery',
          width: 'wide',
          style: 'card',
          images: [{ src: flow, alt: 'User flows: play a mix, play a preset, edit sounds, edit and save a preset, set a timer, set up the app' }],
        },
      ],
    },
    {
      id: 'concepting',
      title: 'Concepting',
      steps: [
        {
          id: 'round-1',
          title: 'Round 1',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'I started by looking for a structure that would cover as many scenarios as possible in the simplest way.',
                'I settled on the third option: it lets you control the current preset at the bottom and switch presets on the right at the same time.',
              ],
            },
            {
              type: 'gallery',
              columns: 3,
              style: 'plain',
              images: [
                { src: round11, alt: 'First structure option: timer and presets on the start screen' },
                { src: round12, alt: 'Second structure option: All sounds, Presets and Timer as big buttons' },
                { src: round13, alt: 'Third structure option: Now playing with sound sliders' },
              ],
            },
          ],
        },
        {
          id: 'round-2',
          title: 'Round 2',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'Next, I mapped out a detailed prototype. The start screen let you choose between your saved presets and creating a new one, and from any preset you could jump straight to the others.',
              ],
            },
            {
              type: 'gallery',
              width: 'wide',
              style: 'card',
              images: [{ src: round2, alt: 'Detailed prototype map: start screen, presets list, preset screen and sound picker' }],
            },
            {
              type: 'text',
              paragraphs: [
                'It looked fine — until I checked the sketches against the original user flows and realized the start screen was redundant. Everything could be much simpler.',
              ],
            },
          ],
        },
        {
          id: 'round-3',
          title: 'Round 3',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'So in the next round I cut the structure — and the feature set along with it — to ship a basic version faster. What’s left is essentially a single screen: you switch presets from a popup at the top or by swiping horizontally.',
              ],
            },
            {
              type: 'gallery',
              columns: 3,
              style: 'card',
              images: [
                {
                  src: round3,
                  span: 2,
                  alt: 'Single-screen prototype: presets popup, menu, save as preset dialog, timer and sound picker',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'ui',
      title: 'UI design',
      blocks: [
        {
          type: 'text',
          paragraphs: [
            'Then I put together the main screens with properly set up auto layout, so the AI could read the mockups more easily and accurately.',
          ],
        },
        {
          type: 'gallery',
          columns: 2,
          style: 'plain',
          images: [
            { src: final1, alt: 'Main screen: Custom mix with white noise, light rain and melody sliders' },
            { src: final2, alt: 'All sounds screen: frequencies, binaural beats, colored noise and nature sounds' },
          ],
        },
        {
          type: 'text',
          paragraphs: [
            'I kept everything as native as possible and worked out all the ways to interact with the timer.',
            'In the first version I dropped every setting except the archive. Instead of annoying “Are you sure?” dialogs, it’s a separate page: unused mixes go there, and you can deliberately delete them later if you want.',
          ],
        },
        {
          type: 'gallery',
          width: 'wide',
          columns: 3,
          images: [
            { src: timer1, alt: 'Sleep timer: picking a duration' },
            { src: timer2, alt: 'Sleep timer running, with buttons to add time' },
            { src: timer3, alt: 'Timer counting down on the Deep sleep mix' },
          ],
        },
      ],
    },
    {
      id: 'developing',
      title: 'Developing',
      blocks: [
        {
          type: 'text',
          paragraphs: ['I handed the resulting set of five frames to Claude, and together we built a working iOS app.'],
        },
      ],
      steps: [
        {
          id: 'background',
          title: 'Background',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'The original idea was a live shader background reacting to the sounds. I tried a few options, but they either drained the phone or didn’t react to the sound in a lively and varied enough way.',
                'For now I’ve settled on a dark “space” background with vibrating lines for each sound. Not perfect, but it works.',
              ],
            },
            {
              type: 'gallery',
              columns: 3,
              images: [{ src: shaders, span: 2, alt: 'Eight shader background experiments' }],
            },
          ],
        },
        {
          id: 'sounds',
          title: 'Sounds',
          blocks: [
            {
              type: 'text',
              paragraphs: [
                'Monotone frequencies and noises are generated in code, and the rest are .wav files delivered as On-Demand Resources.',
                'I found some decent source sounds in free, openly licensed libraries and had to generate the rest. First I tried Stable Audio 3 in ComfyUI, but the results were pretty bad: 16 GB of RAM just isn’t enough for heavy AI models. So I moved to ElevenLabs and generated the missing sounds there in decent quality.',
              ],
            },
            {
              type: 'gallery',
              columns: 3,
              images: [{ src: comfyui, span: 2, alt: 'Generating sounds with Stable Audio 3 in ComfyUI' }],
            },
            {
              type: 'text',
              paragraphs: [
                'Naturally, every found or generated sound needed manual editing: removing noise, trimming and looping. I did it in Audacity as best I could. If you’d like to help make the sounds really juicy — [drop me a line](https://t.me/lianksan) :)',
              ],
            },
            {
              type: 'gallery',
              columns: 3,
              images: [{ src: audacity, span: 2, alt: 'Editing and looping a sound in Audacity' }],
            },
          ],
        },
        {
          id: 'widgets',
          title: 'Widgets',
          blocks: [
            {
              type: 'text',
              paragraphs: ['I added native widgets for iPhone and Mac. Basic and simple: they just turn your saved mixes on and off.'],
            },
            {
              type: 'gallery',
              columns: 3,
              images: [
                { src: widget1, span: 2, alt: 'iPhone Control Center widgets: Sleep mix playing, Custom mix paused' },
                { src: widget2, alt: 'Compact iPhone Control Center buttons for mixes' },
                { src: widget3, alt: 'Mac menu bar player with the sleep timer' },
                { src: widget4, span: 2, alt: 'Ambienty in the macOS Control Center' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'final',
      title: 'Final',
      blocks: [
        {
          type: 'text',
          paragraphs: [
            'Here’s a recording of the final app. As for what’s next, I’d like to:',
            {
              list: [
                'make the app lighter and faster — its vibe-coded origins still show in occasional lags;',
                'improve the sound quality and add more sounds;',
                'make the background shaders more interesting and alive;',
                'add much more sound customization: speed, intensity and so on.',
              ],
            },
          ],
        },
        // TODO: заглушки — заменить на запись приложения и скриншоты iPad и Mac
        {
          type: 'gallery',
          width: 'wide',
          images: [{ placeholder: 'Recording of the final app', ratio: '960 / 972' }],
        },
        {
          type: 'text',
          paragraphs: ['I adapted it for iPad and Mac in just a few prompts.'],
        },
        {
          type: 'gallery',
          width: 'wide',
          columns: 2,
          images: [
            { placeholder: 'Ambienty on iPad', ratio: '474 / 357' },
            { placeholder: 'Ambienty on Mac', ratio: '474 / 274' },
          ],
        },
      ],
    },
    {
      id: 'publishing',
      title: 'Publishing',
      blocks: [
        {
          type: 'text',
          paragraphs: ['For the App Store release I put together a simple icon and store screenshots.'],
        },
        {
          type: 'gallery',
          columns: 3,
          style: 'plain',
          images: [
            { src: icon1, alt: 'App icon sketch: outline' },
            { src: icon2, alt: 'App icon sketch: flat' },
            { src: icon3, alt: 'Final app icon: sound wave among clouds, notes and leaves' },
          ],
        },
        {
          type: 'gallery',
          columns: 4,
          style: 'screen',
          images: [
            { src: store1, alt: 'App Store screenshot: Summer forest mix in landscape' },
            { src: store2, alt: 'App Store screenshot: Save your favourite mixes' },
            { src: store3, alt: 'App Store screenshot: Choose your favourite sounds' },
            { src: store4, alt: 'App Store screenshot: Fullscreen mode with a living sky' },
          ],
        },
      ],
    },
  ],
};

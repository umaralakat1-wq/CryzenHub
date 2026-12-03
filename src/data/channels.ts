export interface StudioChannel {
  id: 'youtube' | 'discord' | 'instagram' | 'threads';
  name: string;
  handle: string;
  url: string;
}

export const STUDIO_CHANNELS: StudioChannel[] = [
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@cryzenplayz',
    url: 'https://youtube.com/@cryzenplayz?si=PjyW-68-ibNGLXQJ',
  },
  {
    id: 'discord',
    name: 'Discord',
    handle: 'discord.gg/938B7dABe',
    url: 'https://discord.gg/938B7dABe',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@cryz3nplayz',
    url: 'https://www.instagram.com/cryz3nplayz/',
  },
  {
    id: 'threads',
    name: 'Threads',
    handle: '@cryz3nplayz',
    url: 'https://www.threads.net/@cryz3nplayz',
  },
];

import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Life Series Mod",
  description: "Complete documentation for the Life Series Minecraft mod - a one-to-one recreation of Grian's Life Series",
  base: '/LifeSeries-docs/',

  head: [
    ['link', { rel: 'icon', href: '/LifeSeries-docs/favicon.ico' }],
    ['meta', { property: 'og:image', content: '/LifeSeries-docs/logo.png' }]
  ],

  themeConfig: {
    logo: '/logo.png',

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Wiki', link: '/guide/introduction' },
      { text: 'Download', link: 'https://modrinth.com/mod/life-series' }
    ],

    sidebar: [
      {
        text: 'Getting Started',
        collapsed: false,
        items: [
          { text: 'Introduction', link: '/guide/introduction' },
          { text: 'Selecting a Season', link: '/guide/selecting-season' },
          { text: 'Starting a Session', link: '/guide/starting-session' }
        ]
      },
      {
        text: 'Features',
        collapsed: false,
        items: [
          { text: 'Feature Overview', link: '/features/overview' },
          { text: 'Life System', link: '/features/life-system' },
          { text: 'Sessions', link: '/features/session' },
          { text: 'Watchers', link: '/features/watchers' },
          { text: 'Substitutions', link: '/features/substitutions' },
          { text: 'Blacklists', link: '/features/blacklists' },
          { text: 'Enchantment Clamping', link: '/features/enchantment-clamping' },
          { text: 'Custom Recipes', link: '/features/custom-recipes' },
          { text: 'Boogeyman', link: '/features/boogeyman' },
          { text: 'Secret Society', link: '/features/secret-society' },
          { text: 'Life Skins', link: '/features/lifeskins' }
        ]
      },
      {
        text: 'Commands',
        collapsed: false,
        items: [
          { text: 'Command Overview', link: '/commands/overview' },
          { text: 'Global Commands', link: '/commands/global' },
          { text: 'Season-Specific Commands', link: '/commands/season-specific' }
        ]
      },
      {
        text: 'Config',
        collapsed: false,
        items: [
          { text: 'Config Overview', link: '/config/overview' },

          { text: 'Secret Life Tasks', link: '/config/secret-life-tasks' },
          { text: 'Wild Life Trivia', link: '/config/wild-life-trivia' },
          { text: 'Wild Life Snail Skins', link: '/config/wild-life-snails' },
          { text: 'Nice Life Trivia', link: '/config/nice-life-trivia' },
          { text: 'Final Life Trivia', link: '/config/final-life-trivia' },
          { text: 'In-Between', link: '/config/inbetween' }
        ]
      },
      {
        text: 'Integration',
        collapsed: false,
        items: [
          { text: 'Datapack Support', link: '/integration/datapacks' }
        ]
      },
      {
        text: 'Life Series Seasons',
        collapsed: false,
        items: [
          { text: 'Overview', link: '/seasons/overview' },
          { text: 'Third Life', link: '/seasons/third-life' },
          { text: 'Last Life', link: '/seasons/last-life' },
          { text: 'Double Life', link: '/seasons/double-life' },
          { text: 'Limited Life', link: '/seasons/limited-life' },
          { text: 'Secret Life', link: '/seasons/secret-life' },
          { text: 'Wild Life', link: '/seasons/wild-life' },
          { text: 'Past Life', link: '/seasons/past-life' },
          { text: 'Nice Life', link: '/seasons/nice-life' },
          { text: 'Final Life', link: '/seasons/final-life' },
          { text: 'Real Life', link: '/seasons/real-life' },
          { text: 'Simple Life', link: '/seasons/simple-life' }
        ]
      },
      {
        text: 'Detailed Commands',
        collapsed: true,
        items: [
          { text: '/lifeseries', link: '/commands/detailed/lifeseries' },
          { text: '/session', link: '/commands/detailed/session' },
          { text: '/lives', link: '/commands/detailed/lives' },
          { text: '/claimkill', link: '/commands/detailed/claimkill' },
          { text: '/watcher', link: '/commands/detailed/watcher' },
          { text: '/subin', link: '/commands/detailed/subin' },
          { text: '/boogeyman', link: '/commands/detailed/boogeyman' },
          { text: '/givelife', link: '/commands/detailed/givelife' },
          { text: '/society', link: '/commands/detailed/society' },
          { text: '/lifeskins', link: '/commands/detailed/lifeskins' },

          { text: '/soulmate', link: '/commands/detailed/soulmate' },
          { text: '/task', link: '/commands/detailed/task' },
          { text: '/health', link: '/commands/detailed/health' },
          { text: '/gift', link: '/commands/detailed/gift' },
          { text: '/wildcard', link: '/commands/detailed/wildcard' },
          { text: '/superpower', link: '/commands/detailed/superpower' },
          { text: '/snail', link: '/commands/detailed/snail' },
          { text: '/hunger', link: '/commands/detailed/hunger' },
          { text: '/mobswap', link: '/commands/detailed/mobswap' },
          { text: '/trivia (wildlife)', link: '/commands/detailed/trivia-wildlife' },
          { text: '/zombie', link: '/commands/detailed/zombie' },
          { text: '/nicelife', link: '/commands/detailed/nicelife' },
          { text: '/trivia (nicelife)', link: '/commands/detailed/trivia-nicelife' },
          { text: '/vote', link: '/commands/detailed/vote' },
          { text: '/nicelist', link: '/commands/detailed/nicelist' },
          { text: '/naughtylist', link: '/commands/detailed/naughtylist' },
          { text: '/inbetween', link: '/commands/detailed/inbetween' },
          { text: '/ability', link: '/commands/detailed/ability' },
          { text: '/boogeyman (finallife)', link: '/commands/detailed/boogeyman-finallife' },
          { text: '/trivia (finallife)', link: '/commands/detailed/trivia-finallife' },

          { text: 'Developer Commands', link: '/commands/detailed/dev_commands' }
        ]
      },
      {
        text: 'Other',
        collapsed: false,
        items: [
          { text: 'Credits', link: '/other/credits' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Mat0u5/LifeSeries' },
      { icon: 'discord', link: 'https://discord.gg/QWJxfb4zQZ' }
    ],

    footer: {
      message: 'Documentation for the Life Series mod',
      copyright: 'Made by Mat0u5'
    },

    editLink: {
      pattern: 'https://github.com/Mat0u5/LifeSeries-docs/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },

    search: {
      provider: 'local'
    }
  }
})
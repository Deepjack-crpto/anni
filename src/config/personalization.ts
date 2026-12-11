import { Coffee, Flower2, HandHeart, Heart, HeartHandshake, MoonStar, Music2, Smile, Sparkles, Star, Sun, type LucideIcon } from 'lucide-react'

type LoveReason = { title: string; note: string; icon: LucideIcon }

const anniversaryDate = '2026-12-12T00:00:00'
const firstMeetingDate = '[Add your first meeting date]'

export const personalization = {
  myName: 'Deepak',
  herName: 'Manimala',
  anniversaryDate,
  anniversaryDateLabel: '12 December 2026',
  websiteTitle: 'Deepak ❤️ Manimala',
  tagline: 'Our Love, Our Story, Our Forever.',
  firstMeetingDate,
  anniversaryLabel: 'Our Day. Our Story. Our Forever.',
  heroPhoto: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=2400&q=88',
  musicSrc: '/music/anniversary-song.mp3',
  letter: `Dear Manimala,

I still catch myself smiling when I think about how lucky I am that our paths crossed. You have this way of making the ordinary feel like the part of the day I want to remember. The little things you do, the way you listen, the way you laugh before you can help it — I keep them all, like favourite photographs I can carry with me.

Thank you for being my safe place and my favourite adventure. Thank you for every conversation that ran late, every quiet moment that said more than words, and every time you made my world feel brighter just by being in it.

You have made my world more beautiful than I ever imagined. I want to keep choosing you — on the bright days, on the ordinary ones, and on every day in between. I want to keep learning your stories, making you laugh, and building a life full of little moments that belong only to us.

I cannot promise that every day will be perfect. I can promise that you will never have to wonder whether I am in your corner. You are my favourite person, my safest place, and the love I want to celebrate for the rest of my life.

Thank you for being you, Manimala. Whatever comes next, I want to meet it with your hand in mine.

With all my love,
Deepak`,
  secretMessage: 'If I could choose one place to be, in every lifetime, I would still find my way back to you. You are my once-in-a-lifetime kind of love, Manimala. ❤️',
  proposalHeading: 'Can I Keep Choosing You, Loving You, And Making Beautiful Memories With You... Forever?',
  proposalMessage: 'You have made my world more beautiful than I ever imagined.',
  finalMessage: 'Thank You For Being My Favourite Person, Manimala.',
  finalDateMessage: '12.12.2026 — A Date I Will Always Treasure.',
  timeline: [
    { title: 'The day we met', date: "11.12.2025", message: 'I had no idea that one ordinary day would become the beginning of my favourite story.', photo: '/images/day-met.jpeg', imageAlt: 'Two people sharing a quiet moment together', photoNote: 'where it all began' },
    { title: 'Our first Movie Date', date: '[date therla]', message: 'I remember thinking I could listen to you for hours. Turns out, I was right.', photo: '/images/first date.jpeg', imageAlt: 'A couple holding hands in a warm evening light', photoNote: 'one more thing to talk about' },
    { title: 'The beginning of something beautiful', date: '[date therla]', message: 'Somewhere between all the laughter and the little things, my heart quietly chose you.', photo: '/images/beg-of-some.jpeg', imageAlt: 'Friends laughing together outside', photoNote: 'the easiest kind of happiness' },
    { title: 'Our unforgettable memories', date: '[date therla]', message: 'The places matter less than the person I get to see them with. Every version of us is my favourite.', photo: '/images/un-mem.jpeg', imageAlt: 'A joyful couple close together in the sunshine', photoNote: 'a day I would live twice' },
    { title: '12.12.2026 — our special day', date: '12 December 2026', message: 'A date that will always belong to us. Our day, our story, our forever.', photo: '/images/sep.jpeg', imageAlt: 'A couple together at golden hour', photoNote: 'to be continued, always' },
  ],
  photos: [
    { src: '/images/soft-sun.jpeg', alt: 'Two people sharing a close moment', caption: 'The softest kind of Sunday', date: '[LOVE YOU ❤️]' },
    { src: '/images/han.jpeg', alt: 'A couple holding hands in warm light', caption: 'Hand in hand, as usual', date: '[LOVE YOU ❤️]' },
    { src: '/images/laugh.jpeg', alt: 'A smiling couple sharing a happy moment', caption: 'That laugh. This exact one.', date: '[LOVE YOU ❤️]' },
    { src: '/images/lit.jpeg', alt: 'Friends smiling together outside', caption: 'A little sunshine, a lot of us', date: '[LOVE YOU ❤️]' },
    { src: '/images/gold.jpeg', alt: 'A couple in the golden evening sun', caption: 'Golden hour found us', date: '[LOVE YOU ❤️]' },
    { src: '/images/rem.jpeg', alt: 'Soft pink flowers in gentle light', caption: 'A small reminder of you', date: '[LOVE YOU ❤️]' },
    { src: '/images/dance.jpeg', alt: 'A celebration filled with warm lights', caption: 'Dancing through the good bits', date: '[LOVE YOU ❤️]' },
    { src: '/images/fav.jpeg', alt: 'A couple close together in evening light', caption: 'My favourite view is us', date: '[LOVE YOU ❤️]' },
    { src: '/images/road.jpeg', alt: 'A couple walking together at sunset', caption: 'Every road, better with you', date: '[LOVE YOU ❤️]' },
    { src: '/images/dark.jpeg', alt: 'A romantic evening under glowing lights', caption: 'A little magic after dark', date: '[09.01.2025]' },
  ],
  reasons: [
    { title: 'Your beautiful smile', note: 'It makes even the busiest day feel like it has found its way home.', icon: Smile },
    { title: 'The way you care', note: 'You make people feel seen. I still feel lucky that I get to be one of them.', icon: HandHeart },
    { title: 'Your cute anger', note: 'Even your dramatic little sighs have somehow become one of my favourite things.', icon: Heart },
    { title: 'Your voice', note: 'One hello from you can turn the whole day around.', icon: Music2 },
    { title: 'Your presence', note: 'Nothing has to be happening. If you are there, it is enough.', icon: HeartHandshake },
    { title: 'The happiness you bring', note: 'You make joy feel easy, like something we can always find together.', icon: Sun },
    { title: 'The way you remember little things', note: 'You notice what matters to the people you love. I notice that about you.', icon: Star },
    { title: 'Our quiet moments', note: 'Silence feels like company when I am sitting beside you.', icon: MoonStar },
    { title: 'Your generous heart', note: 'You give warmth without asking for anything back.', icon: Flower2 },
    { title: 'Every ordinary coffee together', note: 'Somehow the smallest plans become my favourite memories.', icon: Coffee },
    { title: 'All the ways you are you', note: 'There is no version of you I would trade for anything.', icon: Sparkles },
  ] satisfies LoveReason[],
}
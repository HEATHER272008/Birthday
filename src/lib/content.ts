// =============================================================
// Shared content for "A Letter for Angela"
// -------------------------------------------------------------
// This is the single source of truth for any text/data that
// appears in BOTH the live website AND the printable book.
//
// ✦ Edit the arrays below and BOTH update automatically:
//   - the on-screen scene
//   - the downloadable PDF book
//
// (User-added content — wishes from the jar, songs uploaded in
// the soundtrack scene — already flow through automatically via
// localStorage / IndexedDB.)
// =============================================================

import m1 from "@/assets/memory-1.jpg";
import m2 from "@/assets/memory-2.jpg";
import m3 from "@/assets/memory-3.jpg";
import m4 from "@/assets/memory-4.jpg";
import m5 from "@/assets/memory-5.jpg";
import m6 from "@/assets/memory-6.jpg";

// --- Letter ---------------------------------------------------
export const LETTER = {
  greeting: "Dear Angela,",
  body: [
    "Hi twin,",
    "You’re not my little sister anymore. You’ve really grown up already but don’t forget I’m still taller blee.",
    "It honestly feels a bit unreal that you’re already 18. I’m really happy for you and proud of you. I’m lucky to have you as my friend and I’ll always be thankful for all the memories we’ve shared. From random moments to the ones we will never forget, everything means a lot to me.",
    "Also, thank you for always buying me food. You know that’s one of the reasons you’re my favorite. I really appreciate it.",
    "But seriously, stop being such a slow replier hahaha.",
    "And yes, I like your BFF. Your BFF is beautiful, not gonna lie. Can you reto me to her? Hehe",
    "Just remember, this is your twin brother who will always be here for you every day, every afternoon, and every night. No matter what happens, you’ve got me.",
    "I hope this new chapter of your life goes well. Stay kind, stay true to yourself, and enjoy every moment. You deserve all the happiness coming your way.",
    "Happy 18th birthday, Angela"
  ],
  signoff: "Your twin,",
  signature: "— Mark",
  date: "MAY 03 · 2026",
};

// --- About you / traits --------------------------------------
export const TRAITS = [
  { word: "kind", desc: "the soft kind, not the performative kind" },
  { word: "brilliant", desc: "you think faster than you give yourself credit for" },
  { word: "warm", desc: "the room temperature changes when you walk in" },
  { word: "loyal", desc: "your people stay, because you stay first" },
  { word: "funny", desc: "the dry-delivery kind that catches us off guard" },
  { word: "brave", desc: "even on the days you don't feel it" },
];

// --- Friend messages -----------------------------------------
// `color` is a tailwind gradient stop pair used by the on-site
// envelopes. The book ignores it and just uses the message text.
export type Friend = { name: string; color: string; message: string };

export const FRIENDS: Friend[] = [
  { name: "Ma'am Cindy", color: "from-pink-300 to-pink-500",
    message: "Happy 18th Birthday, Precious 🎉🎊🥳 I know that you just wanted to explore new things to know and understand yourself better. But as you step into this chapter of your Precious life, I hope that you will be much mature and braver not to let anyone ruin what you have built. Setting boundaries and choosing the right people to be part of your close circle are very important as they will lead you to the life full of hope and joy. Enjoy this new beginning and may you have more meaningful life experiences to share and keep as you move forward. Learn from your mistakes and live life with no regrets. Love, Ma'am Cindy ❣️" },
  { name: "Ma'am Eli", color: "from-purple-300 to-purple-500",
    message: "Happy 18th Birthday Angela! 🎉💖 Grabe, 18 ka na—finally legal! This is the age na matagal mo nang hinihintay, pero at the same time, ito rin yung stage where life starts to feel a little more real. Hindi na lang puro quizzes, recitations, at deadlines—kundi choices, responsibilities, at mga “ano ba talaga ang next?” moments. As your teacher, I’ve seen how much you’ve grown. Hindi lang sa academics, but also sa kung sino ka bilang tao. You’re part of this Gen Z generation—confident, expressive, at hindi takot magtanong at magpahayag ng sarili. And that’s something I truly admire. Keep that energy. Keep being you." },
  { name: "Sir Lance", color: "from-rose-300 to-rose-500",
    message: "Hi Angela! A blessed 18th birthday sayo, wishing you all the best! More birthdays to come and More candles to blow, Good luck and God bless on your new journey and I hope you'll be able to achieve your dreams on the near future. God Speed and enjoy your day! 🎉🎉" },
  { name: "Sir Andrew", color: "from-fuchsia-300 to-fuchsia-500",
    message: "Happiest birthday, Nakong Angela! From a very simple woman you turned now into a fine, elegant lady who is ready to conquer life. I just hope that you will live a life full of purpose and inspiration, and may you continue being humble, generous, and warm to everyone! Enjoy this day and praying for your success. Happy Birthday ulit! 🎉😊🎂" },
  { name: "Riza", color: "from-violet-300 to-violet-500",
    message: "Happy Legality, my Cherry! You’ve been there through my highs and lows, and I don’t say this enough but I’m really grateful for you. Turning 18 is a big step, and I know life is about to get even more real, but if there’s one thing I’m sure of, it’s that you can handle it. You’re strong, you’re kind, and you have this way of making people feel seen and understood. Never lose that, babe! Thank you for being my constant, my safe place, and my partner in everything — whether it’s happy moments or the times when everything feels heavy. I’ll always be here for you, just like you’ve always been there for me. I’m proud of the person you’re becoming and I’m excited to see everything you’ll achieve. Deserve mo lahat ng good things in life, sobra. I love you beyond what I can put into words, my Precious!" },
  { name: "Ejay", color: "from-amber-300 to-rose-400",
    message: "Happy Birthday, Angela! 🎉 Grabe, out of all the memories we have, pinaka tumatak talaga sa’kin yung Mr. and Ms. Intramurals. I still remember how nervous we were before going on stage, tapos ramdam mo talaga na hindi lahat gusto na tayo yung manalo. But despite all that, we still showed up, did our best, and in the end… tayo pa rin yung nanalo kahit halos mawalan na tayo ng boses eh HAHAHAHAHA. That moment wasn’t just about the title, it was about proving something—to ourselves and to everyone else. And honestly, that’s what I admire about you. You don’t back down, kahit alam mong hindi pabor sa’yo yung situation. You just stay real, keep going, and let your actions speak. I’m really glad I got to experience that with you. Hindi lang siya basta memory, it’s something I’ll always be proud of, kasi ikaw yung kasama ko doon. I hope this year brings you more wins, more happiness, and more moments where you get to shine the way you deserve. Stay the same, Angela—strong, genuine, and unstoppable. 💫" },
  { name: "Gian", color: "from-sky-300 to-indigo-400",
    message: "HI ANGELAA! Happiest birthday 🎉. Wishing you more birthdays to come hehe" },
  { name: "Noel", color: "from-orange-300 to-pink-400",
    message: "Happy 18th birthday! 🎉 Grabe, time flies parang kailan lang magkaklase pa tayo. I’m really happy to see how far you’ve come. As you step into adulthood, I hope you continue growing into the person you’re meant to be. Stay grounded, keep chasing your goals, and don’t forget to enjoy the little moments along the way. Wishing you genuine happiness, peace of mind, and success in everything you do." },
  { name: "Mariene", color: "from-cyan-300 to-blue-500",
    message: "To my beloved Gelai, thank you for being such a special part of my life. Alam ko na ang dami na nating napagdaanan—mga sakit, saya, ginhawa, at lahat ng in-between—but through it all, nandiyan ka pa rin. I just want you to know how much I love you. Hindi man ako ganoon ka-vocal pagdating sa mga ganitong bagay, pero siyempre, dahil 18th birthday mo, pagbibigyan kita hahaha. Pero totoo, sobrang thankful ako na ikaw ang best friend ko. I hope you have the happiest birthday today. As you enter this new chapter of your life, I wish you success not just in your college life, but in everything that you choose to pursue. Huwag mong isipin na mali lahat ng ginagawa mo just because some people didn’t choose you—kasi hindi ‘yon sukatan ng worth mo. You are more than enough, and you deserve all the good things coming your way. At tandaan mo, kahit ganito ako ka-cold minsan, I will always choose you. Lagi akong nandito para sa’yo, no matter what happens. You’re not just my best friend—you’re like my little sister, and mahal na mahal kita from the bottom of my heart. Happy 18th birthday, Gelai. I love you always." },
  { name: "Ara", color: "from-pink-200 to-rose-400",
    message: "Happy 18th Birthday,Gelatine ko!!!🎉🥰✨ You have such a kind heart and a brilliant mind. Stay humble and pretty. May your 18th year be filled with the same joy and light you bring to everyone around you. I am always proud of you and We are always here for you!!!Alam mo na yan,lagi kaming nandito ni Mariene para sa’yo!!May Godbless you always!!Mwuapss!!Iloveyousomuch,Gelatine koo!!! Enjoy your special day!!🎉💙🌼✨"},
  { name: "Chris", color: "from-teal-300 to-emerald-500",
    message: "hii angelaa, happy happyy birthdayy!! our friendship is unexpected, from immature reasons, to something we can both treasure. Me and Eula are so grateful for you, your random hi in the room and small chikahan in the hallway everytime na magkikita tayo. you are right, what people says about you doesnt define who you are. Happy happyy birthdayy Angelaa!" },
];

// --- Memory highlights ---------------------------------------
export const HIGHLIGHTS = [
  { img: m2, title: "the laugh",
    caption: "the one that fills a whole room. the one that made me realize what real friendship sounds like." },
  { img: m3, title: "the sparkler night",
    caption: "we said we'd remember this forever. turns out forever started that night." },
  { img: m6, title: "the quiet moment",
    caption: "you, golden hour, dandelions. proof that some people are softer than the world they live in." },
];

// --- Gallery (extended) --------------------------------------
export const GALLERY = [
  { src: m1, caption: "mirror moments, messy hair, passing time." },
  { src: m2, caption: "golden hour" },
  { src: m6, caption: "a quick hug in the sunlight." },
  { src: m3, caption: "graduation day, you made it." },
  { src: m5, caption: "sitting around and talking like usual." },
  { src: m4, caption: "flowers, medals, and a proud moment." },
];

// --- Wish jar (seed wishes) ----------------------------------
export const SEED_WISHES = [
  "soft mornings & long sunsets",
  "the courage to chase what scares you",
  "love that feels easy",
  "a year of becoming, not proving",
  "small joys, on repeat",
];

// --- Soundtrack (seed songs) ---------------------------------
export type SeedSong = { id: string; title: string; artist: string; note: string };

export const SEED_SONGS: SeedSong[] = [
  { id: "seed-1", title: "Golden Hour", artist: "JVKE", note: "for the late-night drives" },
  { id: "seed-2", title: "Sunsetz", artist: "Cigarettes After Sex", note: "soft, slow, you" },
  { id: "seed-3", title: "Lover", artist: "Taylor Swift", note: "the one you hum without thinking" },
  { id: "seed-4", title: "Pink + White", artist: "Frank Ocean", note: "for warm afternoons" },
  { id: "seed-5", title: "The Night We Met", artist: "Lord Huron", note: "for the bittersweet" },
];

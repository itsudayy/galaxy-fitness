import { IMAGES } from "../utils/images";

export const CATEGORIES = [
  { slug: "bodybuilding", label: "Bodybuilding" },
  { slug: "crossfit", label: "CrossFit" },
  { slug: "weightlifting", label: "Weightlifting" },
  { slug: "records", label: "Records" },
];

export const ARTICLES = [
  {
    slug: "lunsford-reclaims-olympia",
    category: "bodybuilding",
    title: "Derek Lunsford Reclaims the Mr. Olympia Crown in a Razor-Thin Decision",
    date: "2025-11-02",
    featured: true,
    image: IMAGES.newsLunsford,
    excerpt:
      "Derek Lunsford edged out defending storylines and a stacked field to win his second Men's Open Olympia title, capping a season that also included Arnold Classic and Pittsburgh Pro wins.",
    body: [
      "Derek Lunsford is Mr. Olympia again. In one of the closest Men's Open finals in recent memory, Lunsford narrowly outpointed Hadi Choopan to take home his second Sandow trophy, three years after his first Olympia win in 2023.",
      "The win capped what many are calling the best season of Lunsford's career. Earlier in the year he took the Arnold Classic and the Pittsburgh Pro, putting him one Olympia win away from a rare triple-crown season — a goal he closed out on the sport's biggest stage in Las Vegas.",
      "The scorecards were tight across nearly every callout, with judges weighing conditioning, stage presence, and overall package almost round for round. For a division that's seen plenty of turnover at the top in recent years, Lunsford's repeat title reinforces him as the man to beat heading into next season.",
    ],
    related: ["bumstead-steps-back", "blanquisco-reclaims-bikini"],
  },
  {
    slug: "bumstead-steps-back",
    category: "bodybuilding",
    title: "Chris Bumstead Steps Back as Ramon Rocha Queiroz Wins First Classic Physique Title",
    date: "2025-11-02",
    featured: false,
    image: IMAGES.newsClassic,
    excerpt:
      "After six consecutive Classic Physique Olympia titles, Chris Bumstead is stepping away from competition — opening the door for Ramon Rocha Queiroz to claim his first Sandow.",
    body: [
      "The Classic Physique division closes out an era. Chris Bumstead, who won six straight Olympia titles in the class and became one of the sport's most recognizable faces along the way, announced he's stepping back from competition after this season.",
      "With the division's longtime champion out of the running, Ramon Rocha Queiroz took the opportunity and ran with it, winning his first Classic Physique Olympia title in a field that suddenly looked wide open.",
      "Bumstead's run reshaped how Classic Physique is judged and marketed over the better part of a decade. Whoever holds the title next will be competing in the class he helped build into one of the most-watched divisions on the Olympia stage.",
    ],
    related: ["lunsford-reclaims-olympia", "blanquisco-reclaims-bikini"],
  },
  {
    slug: "blanquisco-reclaims-bikini",
    category: "bodybuilding",
    title: "Maureen Blanquisco Reclaims the Bikini Olympia Title",
    date: "2025-11-01",
    featured: false,
    image: IMAGES.newsBikini,
    excerpt:
      "Maureen Blanquisco is back on top of the Bikini division, taking the title back one year after Lauralie Chapados claimed it in 2024.",
    body: [
      "Bikini is one of the deepest, most competitive divisions on the Olympia stage, and this year's final callout was no exception. Maureen Blanquisco took the win, reclaiming the title she'd previously held before Lauralie Chapados won it in 2024.",
      "The division continues to draw some of the largest fields at the Olympia, with judges scrutinizing conditioning, symmetry, and stage presentation down to the smallest details across multiple rounds of callouts.",
      "With the trophy changing hands for two years running, Bikini remains one of the most closely watched — and hardest to predict — divisions heading into next season.",
    ],
    related: ["lunsford-reclaims-olympia", "bumstead-steps-back"],
  },
  {
    slug: "hopper-back-to-back",
    category: "crossfit",
    title: "Jayson Hopper Goes Back-to-Back as CrossFit's Fittest Man on Earth",
    date: "2025-08-03",
    featured: false,
    image: IMAGES.newsCrossfitMen,
    excerpt:
      "Jayson Hopper successfully defended his title at the 2025 CrossFit Games in Albany, New York, becoming the men's individual champion for the second year running.",
    body: [
      "The 2025 CrossFit Games wrapped up August 1–3 in Albany, New York, and once again it was Jayson Hopper standing atop the men's individual podium. His repeat win makes him the first back-to-back men's champion since the Fraser era, holding off a deep and physically punishing field across the multi-day event.",
      "The Games test a brutal range of general physical preparedness — Olympic lifting, gymnastics, endurance, and pure grit — often across events athletes don't see coming until they walk onto the competition floor. Repeating at the top of that field, rather than just reaching it once, is what separates a true era-defining champion from a single great season.",
      "Hopper's win sets up an interesting storyline heading into next year: can he make it three in a row in a sport where the field gets deeper and the programming gets harder every season?",
    ],
    related: ["toomey-eighth-title"],
  },
  {
    slug: "toomey-eighth-title",
    category: "crossfit",
    title: "Tia-Clair Toomey Makes History With a Record 8th CrossFit Games Title",
    date: "2025-08-03",
    featured: false,
    image: IMAGES.newsCrossfitWomen,
    excerpt:
      "Tia-Clair Toomey continues to redefine what's possible in the sport, winning her eighth individual CrossFit Games title and extending her own record.",
    body: [
      "There may never be another run like this one. Tia-Clair Toomey won her eighth individual CrossFit Games title in Albany this August, extending a championship record that was already the greatest in the sport's history.",
      "Toomey has been the standard-bearer for women's CrossFit since her first title back in 2017, adapting her training year after year as the competitive field has gotten younger, deeper, and more specialized. Winning once at the top is hard. Winning eight times, across nearly a decade of shifting competition formats, is close to unprecedented in any sport.",
      "With every passing season, the conversation around Toomey shifts less toward whether she's the greatest female CrossFit athlete of all time, and more toward how much higher that bar can go.",
    ],
    related: ["hopper-back-to-back"],
  },
  {
    slug: "reeves-77kg-gold",
    category: "weightlifting",
    title: "Team USA's Olivia Reeves Stuns the Field for 77kg Gold in Norway",
    date: "2025-10-05",
    featured: false,
    image: IMAGES.newsWeightliftingA,
    excerpt:
      "Olivia Reeves delivered one of the standout performances of the 2025 IWF World Weightlifting Championships, winning 77kg gold with a 278kg total in Førde, Norway.",
    body: [
      "The 2025 IWF World Weightlifting Championships ran October 2–11 in Førde, Norway, under a newly expanded 16-weight-class format — and Team USA's Olivia Reeves delivered one of the meet's biggest performances, winning the women's 77kg title with a 278kg total.",
      "Reeves' win adds to a breakout run that's put American weightlifting back in serious international medal contention, a program that's historically had to fight for attention against much larger lifting nations.",
      "Elsewhere at the same Championships, Norway's Solfrid Koanda claimed 86kg gold with 272kg in front of a home crowd that included King Harald V, while South Korea's Park Hyejeong closed out the meet by taking the +86kg title with a 283kg total.",
    ],
    related: ["lalayan-defends-title"],
  },
  {
    slug: "lalayan-defends-title",
    category: "weightlifting",
    title: "Armenia's Varazdat Lalayan Defends His Super-Heavyweight World Title",
    date: "2025-10-11",
    featured: false,
    image: IMAGES.newsWeightliftingB,
    excerpt:
      "Varazdat Lalayan successfully defended his men's +110kg world title on the final day of the 2025 World Weightlifting Championships in Førde, Norway.",
    body: [
      "The super-heavyweight class is always one of the most-watched sessions at any World Championships, and Armenia's Varazdat Lalayan delivered again, successfully defending his men's +110kg world title on the final day of competition in Førde.",
      "Also on the closing day, Thailand's Weeraphon Wichuma took the men's 71kg title with a 152kg snatch and 194kg clean & jerk, while China's Wang Hao and North Korea's Hang Hyon-gyong claimed the men's 60kg and women's 53kg titles respectively earlier in the meet.",
      "With a newly expanded weight-class structure adopted for this cycle, the 2025 Championships gave more nations a realistic shot at a world medal — and the results showed it, with titles spread across athletes from the US, Norway, South Korea, North Korea, China, Thailand, and Armenia.",
    ],
    related: ["reeves-77kg-gold"],
  },
  {
    slug: "muluh-squat-record",
    category: "records",
    title: "Sonita Muluh Breaks the Women's Raw Squat World Record",
    date: "2025-03-15",
    featured: false,
    image: IMAGES.newsRecordA,
    excerpt:
      "Sonita Muluh set a new women's raw squat world record at 318kg (701lb) at the EPF European Open in March 2025.",
    body: [
      "Powerlifting's record books got a rewrite in March when Sonita Muluh squatted 318kg (701lb) at the EPF European Open, setting a new women's raw squat world record.",
      "The lift is part of a broader wave of records falling in raw powerlifting this year, as training methodology, equipment standards, and competitive depth in the women's ranks continue to push numbers that would have looked unthinkable a decade ago.",
      "Later in the year, Tamara Walcott would go on to set the women's raw total world record at 759kg (1,674lb) — a reminder that the top end of women's raw powerlifting is currently one of the fastest-moving records in all of strength sport.",
    ],
    related: ["orhii-rewrites-records"],
  },
  {
    slug: "orhii-rewrites-records",
    category: "records",
    title: "Russel Orhii Rewrites the Record Books Twice in One Year",
    date: "2025-08-01",
    featured: false,
    image: IMAGES.newsRecordB,
    excerpt:
      "Russel Orhii broke his own squat and total world records in January, then moved up a weight class and broke the open record there too in July.",
    body: [
      "Few strength athletes had a year like Russel Orhii's 2025. In January, competing at the SBD Sheffield Powerlifting Championships, Orhii squatted 338kg to break his own world record and set a new total world record of 870.5kg.",
      "Rather than defend those numbers in the same weight class, Orhii moved up to 93kg in July and competed at the Pan-American Classic Powerlifting Championships — where he squatted 355.5kg and totaled 918kg for a new open world record in his new class.",
      "Breaking a world record once in a season is a career highlight for most lifters. Doing it in two different weight classes in the same year puts Orhii's 2025 in rare company.",
    ],
    related: ["muluh-squat-record"],
  },
];

export const TICKER = [
  "Derek Lunsford reclaims the Mr. Olympia title in a razor-thin decision over Hadi Choopan",
  "Tia-Clair Toomey wins a record 8th CrossFit Games title",
  "Jayson Hopper repeats as CrossFit's Fittest Man on Earth",
  "Team USA's Olivia Reeves stuns the field for 77kg gold in Norway",
  "Sonita Muluh breaks the women's raw squat world record at 318kg",
  "Chris Bumstead steps back after six straight Classic Physique Olympia titles",
  "Russel Orhii rewrites the record books twice in one year",
  "Varazdat Lalayan defends his super-heavyweight world title in Førde",
];

export function getArticleBySlug(slug) {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(article) {
  return (article.related || []).map((slug) => getArticleBySlug(slug)).filter(Boolean);
}

export function getFeaturedArticle() {
  return ARTICLES.find((a) => a.featured) || ARTICLES[0];
}

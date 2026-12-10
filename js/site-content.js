import { translate } from "./site-i18n.js?v=site-language-2026-12-10.1";

// Add artwork and workshop offerings here; no database or build step is needed.
export function getArtworkSlug(artwork) {
  return (artwork.slug || artwork.title || artwork.description || artwork.alt)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getArtworkCategoryName(category) {
  const labels = {
    calligraphy: "Calligraphy",
    quilling: "Quilling",
    "ink-art": "Ink art",
    painting: "Painting",
  };
  const label = labels[category] || category.replaceAll("-", " ");
  return translate(label);
}

export const artworks = [
  {
    category: "calligraphy",
    status: "sold",
    featured: true,
    image: "assets/artwork/arabic-calligraphy-turquoise-canvas.jpg",
    alt: "A turquoise and deep blue calligraphy canvas displayed outdoors.",
    title: "Turquoise Calligraphy",
  },
  {
    category: "calligraphy",
    status: "sold",
    image: "assets/artwork/arabic-calligraphy-names-of-allah.jpg",
    alt: "A colorful Arabic calligraphy painting featuring the names of Allah.",
    title: "The Names of Allah",
  },
  {
    category: "calligraphy",
    image: "assets/artwork/arabic-calligraphy-video-still.jpg",
    alt: "Framed Arabic calligraphy displayed against a turquoise background among green plants.",
    title: "Calligraphy in the Garden",
  },
  {
    category: "calligraphy",
    image: "assets/artwork/arabic-calligraphy-framed-turquoise.jpg",
    alt: "Framed Arabic calligraphy displayed beside flowers and a decorative glass bottle.",
    title: "A Framed Calligraphy Piece",
  },
  {
    category: "calligraphy",
    image: "assets/artwork/arabic-calligraphy-corner-of-peace.jpg",
    alt: "Black Arabic calligraphy on a warm orange background in a light-colored frame.",
    title: "Corner of Peace",
  },
  {
    category: "calligraphy",
    image: "assets/artwork/arabic-calligraphy-gold.jpg",
    alt: "Gold Arabic calligraphy displayed in a framed artwork among flowers.",
    title: "Golden Calligraphy",
  },
  {
    category: "calligraphy",
    status: "sold",
    image: "assets/artwork/arabic-calligraphy-remembrance.jpg",
    alt: "Three framed Arabic calligraphy pieces featuring the phrases Allah, Alhamdulillah, and Subhan Allah.",
    title: "Words of Remembrance",
  },
  {
    category: "calligraphy",
    image: "assets/artwork/arabic-calligraphy-bismillah.jpg",
    alt: "White Arabic Bismillah calligraphy on a textured blue background in a frame.",
    title: "Bismillah in Blue",
  },
  {
    category: "quilling",
    featured: true,
    image: "assets/artwork/quilling-with-painting-01.jpg",
    alt: "A framed quilled bouquet of yellow and white paper roses with green leaves.",
    title: "Paper Rose Bouquet",
  },
  {
    category: "quilling",
    image: "assets/artwork/quilling-IMG_5595.jpg",
    alt: "A framed quilled flower cart against a painted turquoise background.",
    title: "Flower Cart",
  },
  {
    category: "quilling",
    image: "assets/artwork/quilling-IMG_5599.jpg",
    alt: "A framed quilled arrangement of colorful flowers on a dark background.",
    title: "Colorful Quilled Flowers",
  },
  {
    category: "quilling",
    image: "assets/artwork/quilling-IMG_5608.jpg",
    alt: "A quilling and painting artwork showing colorful flower arrangements on shelves.",
    title: "Flowers on the Shelves",
  },
  {
    category: "quilling",
    status: "sold",
    image: "assets/artwork/quilling-IMG_5703.jpg",
    alt: "A framed painting of a domed building decorated with colorful quilled flowers.",
    title: "Quilled Floral Architecture",
  },
  {
    category: "quilling",
    image: "assets/artwork/quilling-IMG_1591-video.jpg",
    alt: "Quilled flowers arranged around a boat on a colorful painted seascape.",
    title: "A Quilled Seascape",
  },
  {
    category: "quilling",
    image: "assets/artwork/quilling-books-and-flowers.jpg",
    alt: "A framed stack of books decorated with colorful quilled flowers.",
    title: "Books in Bloom",
  },
  {
    category: "quilling",
    image: "assets/artwork/quilling-purple-garden.jpg",
    alt: "Purple quilled flowers rising from a painted green garden.",
    title: "Purple Garden",
  },
  {
    category: "quilling",
    image: "assets/artwork/quilling-teapot-garden.jpg",
    alt: "A colorful quilled teapot and flowers on a painted blue background.",
    title: "Teapot in a Garden",
  },
  {
    category: "quilling",
    image: "assets/artwork/quilling-butterfly.jpg",
    alt: "A blue and purple butterfly made from curled paper strips in a frame.",
    title: "Quilled Butterfly",
  },
  {
    category: "quilling",
    status: "sold",
    image: "assets/artwork/quilling-yellow-paper-bouquet.jpg",
    alt: "A dimensional bouquet of yellow and white quilled flowers tied with a ribbon.",
    title: "Yellow Paper Bouquet",
  },
  {
    category: "ink-art",
    featured: true,
    image: "assets/artwork/ink-art-bird.jpg",
    alt: "A colorful bird illustration over a flowing purple and blue alcohol ink background.",
    title: "Bird in Flowing Color",
  },
  {
    category: "ink-art",
    image: "assets/artwork/ink-art-turtle.jpg",
    alt: "A sea turtle painted over a blue and turquoise alcohol ink background.",
    title: "Turtle in Blue",
  },
  {
    category: "ink-art",
    status: "sold",
    image: "assets/artwork/ink-art-blue-abstract.jpg",
    alt: "Framed abstract alcohol ink art in bright blue, turquoise, pink, and yellow.",
    title: "Blue, Turquoise & Pink",
  },
  {
    category: "ink-art",
    status: "sold",
    image: "assets/artwork/ink-art-blue-ink.jpg",
    alt: "A small framed abstract alcohol ink painting in deep blue and turquoise.",
    title: "Deep Blue Flow",
  },
  {
    category: "ink-art",
    image: "assets/artwork/ink-art-orange-abstract.jpg",
    alt: "Framed orange and red alcohol ink art with dark details.",
    title: "Ember",
  },
  {
    category: "ink-art",
    image: "assets/artwork/ink-art-hope-and-love.jpg",
    alt: "Two framed alcohol ink artworks with the words Hope and Love.",
    title: "Hope & Love",
  },
  {
    category: "ink-art",
    image: "assets/artwork/ink-art-fish.jpg",
    alt: "A colorful alcohol ink painting of small fish beside a river.",
    title: "Fish by the River",
  },
  {
    category: "painting",
    featured: true,
    image: "assets/artwork/painting-floral-bouquet.jpg",
    alt: "A colorful painted bouquet of flowers in a dark vase against a pale background.",
    title: "Wildflower Bouquet",
  },
  {
    category: "painting",
    image: "assets/artwork/painting-daisies-blue.jpg",
    alt: "White daisies in a blue vase painted on a blue canvas.",
    title: "Daisies in Blue",
  },
  {
    category: "painting",
    image: "assets/artwork/painting-pink-roses.jpg",
    alt: "Pink roses painted on a blue canvas.",
    title: "Pink Roses",
  },
  {
    category: "painting",
    status: "sold",
    image: "assets/artwork/painting-evening-lights.jpg",
    alt: "A twilight sky painting with glowing string lights.",
    title: "Evening Lights",
  },
  {
    category: "painting",
    status: "sold",
    image: "assets/artwork/painting-floating-lanterns.jpg",
    alt: "A night-sky painting of glowing lanterns floating above a city.",
    title: "Floating Lanterns",
  },
];

export const workshops = [
  {
    slug: "arabic-calligraphy",
    title: "Arabic Calligraphy",
    image: "assets/workshops/arabic-calligraphy.jpg",
    alt: "Arabic calligraphy artwork displayed beside red flowers.",
    description: "Explore Arabic lettering through a guided creative experience.",
    galleryTitle: "Arabic calligraphy workshop moments",
    gallery: [
      {
        image: "assets/workshops/arabic-calligraphy/session-01.jpg",
        alt: "Participants practicing Arabic calligraphy around a workshop table.",
      },
      {
        image: "assets/workshops/arabic-calligraphy/session-02.jpg",
        alt: "Close-up of a participant practicing Arabic lettering with a calligraphy pen.",
      },
      {
        image: "assets/workshops/arabic-calligraphy/session-03.jpg",
        alt: "A participant practicing Arabic calligraphy beside letterform practice sheets.",
      },
      {
        image: "assets/workshops/arabic-calligraphy/session-04.jpg",
        alt: "Hands-on Arabic calligraphy practice at a workshop.",
      },
    ],
  },
  {
    slug: "alcohol-ink-art",
    title: "Alcohol Ink Art",
    image: "assets/workshops/alcohol-ink-art.jpg",
    alt: "Framed abstract alcohol ink artwork in blue, purple, and white.",
    description: "Experiment with fluid colours and create expressive abstract artwork.",
    gallery: [
      {
        image: "assets/workshops/alcohol-ink-art/wework-session-01.jpg",
        alt: "WeWork participants creating colourful alcohol ink art together around a table.",
      },
      {
        image: "assets/workshops/alcohol-ink-art/wework-session-02.jpg",
        alt: "Alcohol ink artworks displayed on easels at the WeWork workshop.",
      },
      {
        image: "assets/workshops/alcohol-ink-art/wework-session-03.jpg",
        alt: "WeWork participants experimenting with bright colours in their alcohol ink paintings.",
      },
      {
        image: "assets/workshops/alcohol-ink-art/wework-session-04.jpg",
        alt: "A participant applies alcohol ink to a colourful artwork during the workshop.",
      },
      {
        image: "assets/workshops/alcohol-ink-art/wework-session-05.jpg",
        alt: "A participant works on a vivid alcohol ink painting with workshop materials on the table.",
      },
      {
        image: "assets/workshops/alcohol-ink-art/wework-session-06.jpg",
        alt: "Close-up of a participant adding colour to an alcohol ink artwork at WeWork.",
      },
      {
        image: "assets/workshops/alcohol-ink-art/alcohol-ink-session-07.jpg",
        alt: "A colourful alcohol ink artwork taking shape on a clear panel.",
      },
      {
        image: "assets/workshops/alcohol-ink-art/alcohol-ink-session-08.jpg",
        alt: "Workshop participants creating alcohol ink art around a pink checkered table.",
      },
      {
        image: "assets/workshops/alcohol-ink-art/alcohol-ink-session-09.jpg",
        alt: "A participant experiments with orange alcohol ink at the workshop.",
      },
      {
        image: "assets/workshops/alcohol-ink-art/alcohol-ink-session-10.jpg",
        alt: "Alcohol ink bottles and painting tools ready for a workshop.",
      },
      {
        image: "assets/workshops/alcohol-ink-art/alcohol-ink-session-11.jpg",
        alt: "A participant adds details to a blue and turquoise alcohol ink painting.",
      },
      {
        image: "assets/workshops/alcohol-ink-art/alcohol-ink-session-12.jpg",
        alt: "A participant uses an air blower to spread colour across an alcohol ink painting.",
      },
      {
        image: "assets/workshops/alcohol-ink-art/alcohol-ink-session-13.jpg",
        alt: "A bright alcohol ink painting decorated with a hand-drawn ladybug.",
      },
    ],
  },
  {
    slug: "quilling-with-painting",
    title: "Quilling with Painting",
    image: "assets/workshops/quilling-with-painting.jpg",
    alt: "A colorful painted seascape decorated with raised paper-quilled flowers.",
    description: "Combine colourful paper quilling with painting techniques.",
    gallery: [
      {
        image: "assets/workshops/quilling-with-painting/quilling-workshop-display.jpg",
        alt: "Finished painted and quilled artworks displayed at a past workshop.",
      },
      {
        image: "assets/workshops/quilling-with-painting/quilling-workshop-sun.jpg",
        alt: "A participant adds quilled paper details to a bright sun painting.",
      },
      {
        image: "assets/workshops/quilling-with-painting/quilling-workshop-activity.jpg",
        alt: "Workshop participants work with colorful paper strips and quilling tools.",
      },
      {
        image: "assets/workshops/quilling-with-painting/quilling-workshop-painting.jpg",
        alt: "A participant paints a canvas during a quilling and painting workshop.",
      },
    ],
  },
  {
    slug: "3d-lemon-painting",
    title: "3D Lemon Painting",
    image: "assets/workshops/3d-lemon-painting.jpg",
    alt: "A textured painting of lemons on a blue checkered cloth.",
    description: "A playful, textured painting experience.",
    gallery: [],
  },
  {
    slug: "tote-bag-painting",
    title: "Tote Bag Painting",
    image: "assets/workshops/tote-bag-painting.svg",
    alt: "Illustration of a canvas tote decorated with painted flowers.",
    description: "Personalise a reusable tote with colour, patterns, and your own design.",
    gallery: [],
  },
  {
    slug: "candle-painting",
    title: "Candle Painting",
    image: "assets/workshops/candle-painting.svg",
    alt: "Illustration of a candle decorated with painted flowers.",
    description: "Add colour and personal details in a relaxed guided candle-painting session.",
    gallery: [],
  },
];

export const contact = {
  email: "gallerybyyusra@gmail.com",
  instagramUrl: "https://www.instagram.com/gallery.by.yusra/",
};

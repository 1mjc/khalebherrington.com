/* ==========================================================================
   Khaleb Herrington — content file
   This is the only file you need to edit to add or change pieces.
   Pieces are listed in the order they appear on the site.
   ========================================================================== */

const SITE = {
  // Leave any of these as '' and the link is hidden on the site.
  email: '',          // e.g. 'khaleb@khalebherrington.com'
  instagram: '',      // e.g. 'https://instagram.com/yourhandle'
  manifoldProfile: '',// e.g. 'https://manifold.xyz/@yourname'
  booking: '',        // e.g. 'Books open for February. Send placement, size and references.'

  // Print-on-demand shop (Printify Pop-Up Store). Printify handles checkout and shipping.
  shop: {
    url: 'https://khalebherrington.printify.me/',
    note: 'Printed on demand and shipped by Printify. Checkout happens on their site.',
    products: [
      {
        title: "PLAYTIME'S OVER!!!",
        price: '$33.30',
        url: 'https://khalebherrington.printify.me/product/37186418',
        image: '' // optional: 'images/playtimes-over-shirt.jpg'. Blank shows your starburst mark.
      }
    ]
  }
};

/* --------------------------------------------------------------------------
   HOW TO ADD A PIECE
   Copy any object in WORKS, change the fields, save.

   id         unique, lowercase, no spaces (used in the page link, e.g. #moth-reliquary)
   kind       'tattoo' or 'art'
   title      name of the piece
   collection a group name, e.g. 'Faces'. Used by the Collection sort.
   medium     e.g. 'Ink', 'Ink wash', 'Mixed media', 'Tattoo'. Used by the Medium sort.
   thumb      small version of the image for the grid (images/t/...). Optional.
   year       2026 (leave as '' if unknown and it is simply left off)
   image      path to the main photo, e.g. 'images/moth.jpg'
              Leave as null to show a generated ink placeholder.
   alt        short description for screen readers
   ratio      height / width of the image (1.25 = portrait, 1 = square, 0.75 = landscape)
   details    list of [label, value] pairs shown under the title
   thoughts   list of paragraphs
   process    list of steps: { title, text, image }  (image is optional)
   mint       optional. Only for pieces minted on Manifold:
                status:  'available' | 'soon' | 'sold'
                url:     the Manifold link for that piece
                price:   '0.04 ETH'
                edition: '1 of 1'
                chain:   'Ethereum'
                when:    'November 3' (only used when status is 'soon')
   -------------------------------------------------------------------------- */

const WORKS = [
  {
    id: "untitled-2022",
    kind: 'art',
    collection: "Landscapes",
    medium: "Ink wash",
    title: "Untitled",
    year: "2022",
    image: "images/untitled-2022.jpg",
    thumb: "images/t/untitled-2022.jpg",
    alt: "Black ink wash: a dark spiral sun dripping over a curved horizon, signed and dated 2022.",
    ratio: 1.385,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "untitled-sept-2022-b",
    kind: 'art',
    collection: "Faces",
    medium: "Mixed media",
    title: "Untitled",
    year: "2022",
    image: "images/untitled-sept-2022-b.jpg",
    thumb: "images/t/untitled-sept-2022-b.jpg",
    alt: "Ink face ringed by a crusted pale border, four dark eyes and a fringe of fine lines at the mouth.",
    ratio: 1.348,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "untitled-sept-2022-a",
    kind: 'art',
    collection: "Faces",
    medium: "Ink",
    title: "Untitled",
    year: "2022",
    image: "images/untitled-sept-2022-a.jpg",
    thumb: "images/t/untitled-sept-2022-a.jpg",
    alt: "Spattered black ink on white forming a mask-like face with three round eyes.",
    ratio: 1.333,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "untitled-oct-2021-b",
    kind: 'art',
    collection: "Faces",
    medium: "Mixed media",
    title: "Untitled",
    year: "2021",
    image: "images/untitled-oct-2021-b.jpg",
    thumb: "images/t/untitled-oct-2021-b.jpg",
    alt: "Dark, textured face in grey and black with a broken toothy mouth and streaks running from the eyes.",
    ratio: 1.333,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "untitled-oct-2021-a",
    kind: 'art',
    collection: "Faces",
    medium: "Mixed media",
    title: "Untitled",
    year: "2021",
    image: "images/untitled-oct-2021-a.jpg",
    thumb: "images/t/untitled-oct-2021-a.jpg",
    alt: "Peeling, layered grey face with a pale cracked eye and full dark lips.",
    ratio: 1.333,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "untitled-portrait",
    kind: 'art',
    collection: "Faces",
    medium: "Ink",
    title: "Untitled",
    year: "",
    image: "images/untitled-portrait.jpg",
    thumb: "images/t/untitled-portrait.jpg",
    alt: "Black ink portrait of a woman with a dark fringe and headband, against white.",
    ratio: 1.49,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "untitled-eye",
    kind: 'art',
    collection: "Faces",
    medium: "Ink wash",
    title: "Untitled",
    year: "",
    image: "images/untitled-eye.jpg",
    thumb: "images/t/untitled-eye.jpg",
    alt: "Charcoal-black eye above crumbling pale shapes.",
    ratio: 1.333,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "untitled-surveillance",
    kind: 'art',
    collection: "Textures",
    medium: "Ink",
    title: "Untitled",
    year: "",
    image: "images/untitled-surveillance.jpg",
    thumb: "images/t/untitled-surveillance.jpg",
    alt: "Loose ink drawing with scrawled words including \"Surveillance\" and \"Artistry\", black drips below.",
    ratio: 0.741,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "untitled-towers",
    kind: 'art',
    collection: "Architecture",
    medium: "Ink",
    title: "Untitled",
    year: "",
    image: "images/untitled-towers.jpg",
    thumb: "images/t/untitled-towers.jpg",
    alt: "Ink drawing of ornate towers and stacked buildings under heavy black drips.",
    ratio: 1.166,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "the-best-thing-i-ever-felt",
    kind: 'art',
    collection: "Landscapes",
    medium: "Ink wash",
    title: "The Best Thing I Ever Felt",
    year: "",
    image: "images/the-best-thing-i-ever-felt.jpg",
    thumb: "images/t/the-best-thing-i-ever-felt.jpg",
    alt: "A small dark sphere hanging on a thread above a larger sphere, in grey ink wash.",
    ratio: 1.377,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "love-you-rainbow-kid",
    kind: 'art',
    collection: "Architecture",
    medium: "Ink wash",
    title: "Love You Rainbow Kid",
    year: "",
    image: "images/love-you-rainbow-kid.jpg",
    thumb: "images/t/love-you-rainbow-kid.jpg",
    alt: "Ruined stone staircase and columns in black ink, deep shadow overhead.",
    ratio: 0.989,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "madamme-boujourdoi",
    kind: 'art',
    collection: "Landscapes",
    medium: "Ink wash",
    title: "Madamme Boujourdoi",
    year: "",
    image: "images/madamme-boujourdoi.jpg",
    thumb: "images/t/madamme-boujourdoi.jpg",
    alt: "Grey wash landscape with a gabled house and two dark figures at the edges.",
    ratio: 0.716,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "moon-duss-in-mensa",
    kind: 'art',
    collection: "Landscapes",
    medium: "Ink wash",
    title: "Moon Duss in Mensa",
    year: "",
    image: "images/moon-duss-in-mensa.jpg",
    thumb: "images/t/moon-duss-in-mensa.jpg",
    alt: "Tall black trees against a streaked sky, a ringed moon at upper left.",
    ratio: 1.393,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "playtimes-over",
    kind: 'art',
    collection: "Landscapes",
    medium: "Ink wash",
    title: "PLAYTIME'S OVER!!!",
    year: "",
    image: "images/playtimes-over.jpg",
    thumb: "images/t/playtimes-over.jpg",
    alt: "Dark horizon with pale, dripping totem shapes rising from the ground.",
    ratio: 1.402,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "purge-your-butts",
    kind: 'art',
    collection: "Landscapes",
    medium: "Ink wash",
    title: "Purge Your Butts",
    year: "",
    image: "images/purge-your-butts.jpg",
    thumb: "images/t/purge-your-butts.jpg",
    alt: "Black ink running down white paper from a dark dome, pooling into spiky shapes below.",
    ratio: 1.399,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "gtfo",
    kind: 'art',
    collection: "Figures",
    medium: "Ink wash",
    title: "GTFO",
    year: "",
    image: "images/gtfo.jpg",
    thumb: "images/t/gtfo.jpg",
    alt: "A figure with outstretched limbs above a framed room, flanked by black trees.",
    ratio: 1.363,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "can-we-please",
    kind: 'art',
    collection: "Figures",
    medium: "Ink wash",
    title: "Can We Please",
    year: "",
    image: "images/can-we-please.jpg",
    thumb: "images/t/can-we-please.jpg",
    alt: "Inverted figure in black and grey, two thin flowers rising from the dark ground.",
    ratio: 0.977,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "calgunivar-collection-spree",
    kind: 'art',
    collection: "Landscapes",
    medium: "Ink wash",
    title: "Calgunivar Collection Spree",
    year: "",
    image: "images/calgunivar-collection-spree.jpg",
    thumb: "images/t/calgunivar-collection-spree.jpg",
    alt: "Grey ink wash landscape with dark pines and ghostly figures in the sky.",
    ratio: 1.351,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "atonement",
    kind: 'art',
    collection: "Textures",
    medium: "Mixed media",
    title: "Atonement",
    year: "",
    image: "images/atonement.jpg",
    thumb: "images/t/atonement.jpg",
    alt: "Mixed-media sheet in brown and violet: a central dark orb, handwritten notes, pine silhouettes.",
    ratio: 1.554,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "arctic-circle",
    kind: 'art',
    collection: "Textures",
    medium: "Mixed media",
    title: "Arctic Circle",
    year: "",
    image: "images/arctic-circle.jpg",
    thumb: "images/t/arctic-circle.jpg",
    alt: "Ring of dark and pale blotted texture around a cracked central crater, one green mark at the bottom.",
    ratio: 1.403,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "breakthrough",
    kind: 'art',
    collection: "Textures",
    medium: "Mixed media",
    title: "Breakthrough",
    year: "",
    image: "images/breakthrough.jpg",
    thumb: "images/t/breakthrough.jpg",
    alt: "Cracked blue and red textured surface with white teeth and a signature along the bottom.",
    ratio: 0.597,
    details: [],
    thoughts: [],
    process: []
  },
  {
    id: "gentle-giant-meets-the-black-flame",
    kind: 'art',
    collection: "Textures",
    medium: "Mixed media",
    title: "Gentle Giant Meets the Black Flame",
    year: "",
    image: "images/gentle-giant-meets-the-black-flame.jpg",
    thumb: "images/t/gentle-giant-meets-the-black-flame.jpg",
    alt: "Layered collage of textured paper, concentric rings, a red flame mark and small labels along the base.",
    ratio: 0.669,
    details: [],
    thoughts: [],
    process: []
  }
];

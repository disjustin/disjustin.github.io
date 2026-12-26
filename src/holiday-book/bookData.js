/**
 * All the words and photos in the book. Image files live in ./photos and are
 * referenced here by filename.
 *
 * Photo:   { file, alt, caption, position? }
 *          `position` is a CSS object-position (e.g. 'top') for photos whose
 *          subject gets cropped on the page. The full-size view never crops.
 * Chapter: { id, title, date, location, story, photos }
 *          `id` becomes the link to that spread (/holiday-photo-book/#id).
 *          The first photo fills the left page; one to three photos fit best.
 */
export const book = {
  title: 'Home for the Holidays',
  subtitle: 'Winter 2025',
  note: 'A sample photo book',
  cover: {
    file: 'cover.jpg',
    alt: 'A piano in a dark room beside a glowing Christmas tree',
    position: '85% center',
  },
  closing: {
    title: 'Until next year',
    message: 'Leftovers in the fridge, needles in the carpet, and one more book for the shelf.',
  },
  chapters: [
    {
      id: 'trimming-the-tree',
      title: 'Trimming the tree',
      date: 'December 6',
      location: 'The living room',
      story:
        'The boxes came down from the attic, and every ornament came out with a story. It took all afternoon to hang them, mostly because of the stories.',
      photos: [
        {
          file: 'tree-ornament-hands.jpg',
          alt: 'A child in a white apron holding a white ornament with gold snowflakes',
          caption: 'The good ornament, held with both hands.',
        },
        {
          file: 'tree-red-baubles.jpg',
          alt: 'Red and gold baubles hanging from evergreen branches',
          caption: 'Red and gold, same as every year.',
        },
        {
          file: 'tree-door-wreath.jpg',
          alt: 'A green wreath with a red bow on a black front door',
          caption: 'The wreath went up last.',
        },
      ],
    },
    {
      id: 'baking-day',
      title: 'Baking day',
      date: 'December 14',
      location: 'The kitchen',
      story:
        'Three batches, one missing cookie cutter, and sprinkles in places we are still finding them. The first tray never made it to the tin.',
      photos: [
        {
          file: 'baking-cutting-cookies.jpg',
          alt: 'A hand scattering sprinkles over cut-out cookies on a baking tray',
          caption: 'Head of the sprinkles department.',
          position: '65% center',
        },
        {
          file: 'baking-star-cookies.jpg',
          alt: 'A stack of iced star-shaped cookies on a slate board',
          caption: 'Cinnamon stars, before the crowd arrived.',
        },
        {
          file: 'baking-hot-chocolate.jpg',
          alt: 'A mug of hot chocolate on a wooden tray with a plaid blanket',
          caption: 'Cocoa break on the porch.',
        },
      ],
    },
    {
      id: 'snow-days',
      title: 'Snow days',
      date: 'December 20',
      location: 'The cabin',
      story:
        'It started snowing on the drive up and did not stop until morning. We lost a mitten, built a very small snowman, and stayed out until the lights came on.',
      photos: [
        {
          file: 'snow-cabin-night.jpg',
          alt: 'A small lit cabin in a snowy clearing under a night sky',
          caption: 'Somebody left the lights on for us.',
          position: '58% center',
        },
        {
          file: 'snow-wooden-sled.jpg',
          alt: 'An empty wooden sled on a snowy slope',
          caption: 'Between runs.',
          position: '30% center',
        },
        {
          file: 'snow-tiny-snowman.jpg',
          alt: 'A tiny snowman with twig arms standing on a bank of snow',
          caption: 'Small, but very confident.',
        },
      ],
    },
    {
      id: 'christmas-day',
      title: 'Christmas Day',
      date: 'December 25',
      location: 'By the fire',
      story:
        'Everyone was up before the sun. By noon the paper was in the fire, the good chocolate was open, and nobody had changed out of their pajamas.',
      photos: [
        {
          file: 'christmas-fireplace.jpg',
          alt: 'Logs burning brightly in a brick fireplace',
          caption: 'First job of the morning.',
        },
        {
          file: 'christmas-gift.jpg',
          alt: 'A red snowflake-print present with a silver bow, beside silver tinsel',
          caption: 'Too nicely wrapped to open. Almost.',
          position: '75% center',
        },
        {
          file: 'christmas-fudge.jpg',
          alt: 'Pieces of chocolate fudge beside a red snowflake bauble',
          caption: 'Fudge counts as breakfast today.',
        },
      ],
    },
    {
      id: 'new-years-eve',
      title: 'New Year’s Eve',
      date: 'December 31',
      location: 'Down at the harbor',
      story:
        'We bundled up and walked down to the water for the countdown. Cold hands, warm company, and a sky full of light.',
      photos: [
        {
          file: 'newyear-fireworks.jpg',
          alt: 'Fireworks over the silhouettes of sailing boats at dusk',
          caption: 'The best seats were on the dock.',
        },
        {
          file: 'newyear-toast.jpg',
          alt: 'Two glasses of sparkling wine in front of a lit sparkler',
          caption: 'To the year we had.',
        },
        {
          file: 'newyear-sparkler.jpg',
          alt: 'A hand holding a burning sparkler in the dark',
          caption: 'And to the next one.',
        },
      ],
    },
  ],
}

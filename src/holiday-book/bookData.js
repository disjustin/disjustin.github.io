/**
 * All the words and photos in the book. Image files live in ./photos.
 *
 * Photo: { file, width, height, alt, label?, caption }
 *        `width` and `height` are the image's pixel size. The layout uses them
 *        to show each photo whole, without cropping.
 *        The filename, minus its number and extension, becomes the link to the
 *        page: 03-gelato.jpg is at /holiday-photo-book/#gelato.
 */
export const book = {
  title: 'A Year with Justin & Pauline — 2026',
  cover: {
    file: '00-cover-usmc-dress-blues.jpg',
    width: 1068,
    height: 1600,
    alt: 'Justin in a dark suit and Pauline in her Marine Corps Dress Blues, standing between the American and Marine Corps flags',
    caption:
      'From fuzzy pig rugs to Dress Blues and the skies, oh the places J&P went as the year zoomed on by!',
  },
  pages: [
    {
      file: '01-tufting-workshop.jpg',
      width: 1200,
      height: 1600,
      alt: 'Justin and Pauline holding up two large tufted guinea pig rugs at a tufting workshop',
      label: 'Tufting Workshop',
      caption:
        'We started the year with some yarn and a grin, tufting Hamilton and Hamlet right down to each chin!',
    },
    {
      file: '02-brazil-engagement.jpg',
      width: 1600,
      height: 1200,
      alt: 'Justin and Pauline laughing beside pink flowers, holding a newspaper that says Rute & Anthony are engaged',
      label: 'Engagement in Brazil',
      caption:
        "Then we flew to Brazil, our first South America flight, to cheer Rute and Anthony's engagement with pure delight!",
    },
    {
      file: '03-gelato.jpg',
      width: 1600,
      height: 1200,
      alt: 'Justin and Pauline holding up two cups of gelato with cartoon cows on them',
      label: 'Gelato',
      caption:
        'Still dressed in our best, we scooped up a treat—two little cow cups of gelato, so cold and so sweet!',
    },
    {
      file: '04-dim-sum.jpg',
      width: 1600,
      height: 900,
      alt: 'Justin and Pauline at a banquet hall table covered with dim sum baskets and tea',
      label: 'Dim Sum',
      caption:
        'Next came a table piled high with dim sum, with steam baskets, hot tea, and full bellies—yum, yum!',
    },
    {
      file: '05-tough-mudder.jpg',
      width: 1600,
      height: 1200,
      alt: 'Justin and Pauline in Tough Mudder 3X and 2X headbands in front of the inflatable entrance arch',
      label: 'Lake Elsinore Tough Mudder',
      caption:
        'At Lake Elsinore we laced up for a Tough Mudder run, with 3X and 2X headbands ready for mud and for fun!',
    },
    {
      file: '06-meps-ship-date.jpg',
      width: 1600,
      height: 1200,
      alt: 'Pauline holding a round United States Marine Corps plaque, standing beside Justin',
      label: "Pauline's MEPS Ship Date",
      caption:
        "Then came Pauline's big ship date at MEPS, proud and true—one big hug before boot camp and starting anew.",
    },
    {
      file: '07-oahu-garden-arch.jpg',
      width: 1200,
      height: 1600,
      alt: 'Pauline and Justin standing under a vine-covered garden arch with green hills behind them',
      label: 'Oahu',
      caption:
        "After boot camp we landed on Oahu's green shore, and paused 'neath a vine arch with blue skies galore!",
    },
    {
      file: '08-oahu-beach-lawn.jpg',
      width: 1200,
      height: 1600,
      alt: 'Pauline and Justin in hats and sunglasses on a lawn beside the ocean, with the sun behind them',
      label: 'Oahu',
      caption:
        'With shades on our faces and sun on our backs, we soaked up the ocean and learned to relax.',
    },
    {
      file: '09-oahu-sunset-overlook.jpg',
      width: 1600,
      height: 1200,
      alt: 'Justin and Pauline at an overlook with a low sun over green valleys and mountains',
      label: 'Oahu',
      caption:
        "We climbed to an overlook bathed in bright gold, watching Oahu's tall peaks as the sunset unrolled.",
    },
    {
      file: '10-home-dinner-leave.jpg',
      width: 1200,
      height: 1600,
      alt: 'Pauline and Justin at a small table at home with bowls of ramen, sashimi and kimchi',
      label: 'Home Dinner on Leave',
      caption:
        'Back home on short leave, just a rare night for two—simple ramen, sashimi, and joy through and through!',
    },
    {
      file: '11-pensacola-blue-angels.jpg',
      width: 1600,
      height: 1200,
      alt: 'Justin and Pauline on a museum balcony with Blue Angels jets hanging behind them',
      label: 'Pensacola',
      caption:
        'Next stop, Pensacola, where the Blue Angels fly—we smiled beneath jets hanging high in the sky!',
    },
    {
      file: '12-pensacola-beach.jpg',
      width: 1600,
      height: 1200,
      alt: 'Justin and Pauline in caps on a wide white sand beach',
      label: 'Pensacola',
      caption:
        'We strolled on the sand where the Gulf breezes blow, with white beaches stretching as far as they go.',
    },
    {
      file: '13-pensacola-ropes-course.jpg',
      width: 1200,
      height: 1600,
      alt: 'Justin in mirrored sunglasses and a harness, with Pauline waving from the ropes course behind him',
      label: 'Pensacola',
      caption:
        'Up high on the ropes course with harnesses tight, we balanced and waved from a sky-scraping height!',
    },
    {
      file: '14-back-for-holidays.jpg',
      width: 1200,
      height: 1600,
      alt: 'Pauline and Justin hugging and smiling at home',
      label: 'Back for the Holidays',
      caption:
        "And right as the year wrapped its very last bow, Pauline's back for the holidays—and we're celebrating now!",
    },
  ],
}

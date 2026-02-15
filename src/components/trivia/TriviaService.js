// Band Trivia Service - adapted from Journal's TipsService
export class TriviaService {
  constructor() {
    this.trivia = [
      // Band Facts
      { category: 'bandFact', text: 'Frozen Assets is a classic rock covers band based in Tokyo, Japan.' },
      { category: 'bandFact', text: 'The band plays regularly at venues across Tokyo including What The Dickens and Bauhaus.' },
      { category: 'bandFact', text: 'Frozen Assets brings the anthems that defined a generation to the stages of Japan.' },

      // Song Trivia
      { category: 'songTrivia', text: '"Smoke on the Water" by Deep Purple was inspired by a fire at a casino in Montreux, Switzerland.' },
      { category: 'songTrivia', text: '"Bohemian Rhapsody" took three weeks to record and was initially six minutes long.' },
      { category: 'songTrivia', text: '"Stairway to Heaven" is the most requested song on FM radio, yet was never released as a single.' },
      { category: 'songTrivia', text: '"Hotel California" by the Eagles features one of the most iconic guitar duets in rock history.' },
      { category: 'songTrivia', text: 'AC/DC\'s "Back in Black" is the second best-selling album of all time.' },
      { category: 'songTrivia', text: '"Sweet Child O\' Mine" by Guns N\' Roses started as a guitar warm-up exercise by Slash.' },
      { category: 'songTrivia', text: 'Led Zeppelin\'s "Whole Lotta Love" was partially based on a Muddy Waters song.' },
      { category: 'songTrivia', text: '"Layla" was written by Eric Clapton about George Harrison\'s wife Pattie Boyd.' },
      { category: 'songTrivia', text: '"Thunderstruck" by AC/DC was inspired by Angus Young getting struck by lightning on a plane.' },
      { category: 'songTrivia', text: 'The Rolling Stones\' "(I Can\'t Get No) Satisfaction" riff came to Keith Richards in a dream.' },

      // Venue Stories
      { category: 'venueStory', text: 'What The Dickens in Ebisu is one of Tokyo\'s longest-running live music pubs.' },
      { category: 'venueStory', text: 'Tokyo has over 3,000 live music venues, more than any other city in the world.' },
      { category: 'venueStory', text: 'Live houses in Japan have a unique "drink charge" system that supports the venues.' },
      { category: 'venueStory', text: 'Roppongi and Shibuya are hotspots for Tokyo\'s live rock scene.' },

      // Classic Rock Facts
      { category: 'classicRock', text: 'The term "classic rock" was first used by radio stations in the 1980s.' },
      { category: 'classicRock', text: 'The electric guitar was invented in 1931, forever changing music.' },
      { category: 'classicRock', text: 'Led Zeppelin never released a single from any of their albums.' },
      { category: 'classicRock', text: 'Pink Floyd\'s "The Dark Side of the Moon" spent 937 weeks on the Billboard 200.' },
      { category: 'classicRock', text: 'Jimi Hendrix was self-taught and played a right-handed guitar upside down.' },
      { category: 'classicRock', text: 'The Who holds the record for the loudest concert ever at 126 dB in 1976.' },
      { category: 'classicRock', text: 'Queen\'s Brian May built his guitar "Red Special" with his father from a fireplace mantle.' },
      { category: 'classicRock', text: 'Black Sabbath is widely considered the first heavy metal band.' },
      { category: 'classicRock', text: 'The Beatles\' "A Day in the Life" features a 40-piece orchestra.' },
      { category: 'classicRock', text: 'Aerosmith and Run-DMC\'s "Walk This Way" was one of the first rap-rock crossovers.' },

      // Tokyo Music Scene
      { category: 'tokyoMusic', text: 'Japan\'s music market is the second largest in the world.' },
      { category: 'tokyoMusic', text: 'Tokyo\'s Shinjuku district alone has hundreds of live music venues.' },
      { category: 'tokyoMusic', text: 'Japan has a thriving classic rock cover band scene, especially in Tokyo.' },
      { category: 'tokyoMusic', text: 'Vinyl\'s live house culture originated in the jazz kissaten (jazz cafes) of the 1960s.' },
      { category: 'tokyoMusic', text: 'Rock in Japan Festival is one of the country\'s largest outdoor music festivals.' },
    ];

    this.lastIndex = -1;
  }

  getRandomTrivia() {
    if (this.trivia.length <= 1) {
      return this.trivia[0] || { category: 'bandFact', text: 'Rock on!' };
    }

    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * this.trivia.length);
    } while (newIndex === this.lastIndex);

    this.lastIndex = newIndex;
    return this.trivia[newIndex];
  }

  addDynamicTrivia(stats) {
    if (!stats) return;

    if (stats.totalGigs > 0) {
      this.trivia.push({
        category: 'bandFact',
        text: `Frozen Assets has played ${stats.totalGigs} shows and counting!`,
      });
    }
    if (stats.totalSongs > 0) {
      this.trivia.push({
        category: 'bandFact',
        text: `The band has ${stats.totalSongs} songs in their repertoire.`,
      });
    }
    if (stats.topVenues?.length > 0) {
      const top = stats.topVenues[0];
      this.trivia.push({
        category: 'venueStory',
        text: `${top.venue} is the band's most-played venue with ${top.count} shows.`,
      });
    }
  }
}

export const triviaService = new TriviaService();

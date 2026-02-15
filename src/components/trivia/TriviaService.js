// Band Trivia Service - adapted from Journal's TipsService
export class TriviaService {
  constructor() {
    this.trivia = [
      // Band Facts
      { category: 'bandFact', text: 'Frozen Assets is a classic rock covers band based in Tokyo, Japan.' },
      { category: 'bandFact', text: 'The band plays regularly at venues across Tokyo including Dickens, Ruby Room, and Muddy\'s.' },
      { category: 'bandFact', text: 'Frozen Assets brings the anthems that defined a generation to the stages of Japan.' },

      // Song Trivia (songs the band actually plays)
      { category: 'songTrivia', text: '"Jump" was Van Halen\'s only #1 single and marked their shift to synthesizers — Eddie played the keyboard riff on an Oberheim OB-Xa.' },
      { category: 'songTrivia', text: '"Born To Be Wild" by Steppenwolf is credited with coining the term "heavy metal" in its lyrics.' },
      { category: 'songTrivia', text: '"Come Together" was originally written by John Lennon as a campaign song for Timothy Leary\'s run for Governor of California.' },
      { category: 'songTrivia', text: '"Roadhouse Blues" was recorded by The Doors in just a few takes — Jim Morrison wanted to capture raw, unpolished energy.' },
      { category: 'songTrivia', text: '"Sweet Emotion" by Aerosmith features a bass intro played through a talk box, one of rock\'s most recognizable openings.' },
      { category: 'songTrivia', text: '"Rebel Yell" was inspired by a bottle of bourbon of the same name that Billy Idol saw at a Rolling Stones party.' },
      { category: 'songTrivia', text: '"Hard To Handle" was originally by Otis Redding — The Black Crowes\' cover brought it back to rock radio in 1990.' },
      { category: 'songTrivia', text: '"Hair Of The Dog" by Nazareth is often mistakenly called "Son of a Bitch" due to its repeated chorus lyric.' },
      { category: 'songTrivia', text: '"Let\'s Go Crazy" by Prince opened his Purple Rain album and film — the spoken intro was delivered like a preacher\'s sermon.' },
      { category: 'songTrivia', text: '"Long Train Runnin\'" was a Doobie Brothers jam session that became one of the defining songs of 1970s rock.' },
      { category: 'songTrivia', text: '"Sharp Dressed Man" by ZZ Top features one of Billy Gibbons\' signature boogie riffs and became a staple of MTV\'s early years.' },
      { category: 'songTrivia', text: '"Centerfold" by J. Geils Band hit #1 in 1982 and stayed there for six weeks.' },
      { category: 'songTrivia', text: '"Desperado" was the title track of the Eagles\' 1973 concept album about Old West outlaws.' },
      { category: 'songTrivia', text: '"Hush" was originally a Joe South song — Deep Purple\'s 1968 version became their breakthrough hit.' },

      // Venue Stories
      { category: 'venueStory', text: 'Dickens in Ebisu is one of Tokyo\'s longest-running live music pubs.' },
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

  addSongTrivia(songs) {
    if (!songs || songs.length === 0) return;

    const played = songs.filter(s => s.artist !== 'Original' && s.artist !== 'Original Mashup');
    const artists = [...new Set(played.map(s => s.artist))];

    this.trivia.push({
      category: 'bandFact',
      text: `The Frozen Assets repertoire spans ${artists.length} different artists, from Aerosmith to ZZ Top.`,
    });

    // Longest song
    const longest = [...played].sort((a, b) => (b.duration || 0) - (a.duration || 0))[0];
    if (longest) {
      const mins = Math.floor(longest.duration / 60);
      const secs = longest.duration % 60;
      this.trivia.push({
        category: 'songTrivia',
        text: `"${longest.title}" by ${longest.artist} is the longest song in the set at ${mins}:${String(secs).padStart(2, '0')}.`,
      });
    }

    // Shortest song (excluding instrumentals/originals)
    const shortest = [...played].filter(s => s.duration > 60).sort((a, b) => a.duration - b.duration)[0];
    if (shortest) {
      const mins = Math.floor(shortest.duration / 60);
      const secs = shortest.duration % 60;
      this.trivia.push({
        category: 'songTrivia',
        text: `At just ${mins}:${String(secs).padStart(2, '0')}, "${shortest.title}" by ${shortest.artist} is the shortest song Frozen Assets plays.`,
      });
    }

    // Fastest BPM
    const fastest = [...played].filter(s => s.bpm).sort((a, b) => b.bpm - a.bpm)[0];
    if (fastest) {
      this.trivia.push({
        category: 'songTrivia',
        text: `"${fastest.title}" clocks in at ${fastest.bpm} BPM — the fastest song in the Frozen Assets set.`,
      });
    }

    // Slowest BPM
    const slowest = [...played].filter(s => s.bpm).sort((a, b) => a.bpm - b.bpm)[0];
    if (slowest) {
      this.trivia.push({
        category: 'songTrivia',
        text: `"${slowest.title}" by ${slowest.artist} at ${slowest.bpm} BPM is the slowest groove in the set.`,
      });
    }

    // Most played
    const mostPlayed = [...played].sort((a, b) => (b._count?.setlistSongs || 0) - (a._count?.setlistSongs || 0))[0];
    if (mostPlayed && mostPlayed._count?.setlistSongs > 0) {
      this.trivia.push({
        category: 'bandFact',
        text: `"${mostPlayed.title}" by ${mostPlayed.artist} is the most-played Frozen Assets song with ${mostPlayed._count.setlistSongs} performances.`,
      });
    }

    // Most represented artists (with 2+ songs)
    const artistCounts = {};
    played.forEach(s => { artistCounts[s.artist] = (artistCounts[s.artist] || 0) + 1; });
    const topArtists = Object.entries(artistCounts).filter(([, c]) => c >= 2).sort(([, a], [, b]) => b - a);
    if (topArtists.length > 0) {
      const [artist, count] = topArtists[0];
      this.trivia.push({
        category: 'songTrivia',
        text: `${artist} leads the setlist with ${count} songs in the Frozen Assets repertoire.`,
      });
    }

    // Key distribution fun fact
    const keys = {};
    played.filter(s => s.key).forEach(s => { keys[s.key] = (keys[s.key] || 0) + 1; });
    const topKey = Object.entries(keys).sort(([, a], [, b]) => b - a)[0];
    if (topKey) {
      this.trivia.push({
        category: 'songTrivia',
        text: `The key of ${topKey[0]} is the most popular in the setlist — ${topKey[1]} songs are in that key.`,
      });
    }
  }
}

export const triviaService = new TriviaService();

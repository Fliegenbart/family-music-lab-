import { SongExample } from '@/lib/types';

// ============================================
// SONG DATABASE
// Bekannte Songs mit ihren Akkordfolgen
// ============================================

export const songs: SongExample[] = [
  // ============ POP-LOOP: 1-5-6m-4 ============
  // Die berühmteste Akkordfolge der Welt!
  {
    id: 'let-it-be',
    title: 'Let It Be',
    artist: 'The Beatles',
    progression: '1-5-6m-4',
    spotifyUrl: 'https://open.spotify.com/track/7iN1s7xHE4ifF5povM6A48',
    youtubeUrl: 'https://www.youtube.com/watch?v=QDYfEBY9NM4',
    genre: 'classic',
    kidFriendly: true
  },
  {
    id: 'someone-like-you',
    title: 'Someone Like You',
    artist: 'Adele',
    progression: '1-5-6m-4',
    spotifyUrl: 'https://open.spotify.com/track/1zwMYTA5nlNjZxYrvBB2pV',
    youtubeUrl: 'https://www.youtube.com/watch?v=hLQl3WQQoQ0',
    genre: 'pop',
    kidFriendly: true
  },
  {
    id: 'perfect',
    title: 'Perfect',
    artist: 'Ed Sheeran',
    progression: '1-5-6m-4',
    spotifyUrl: 'https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v',
    youtubeUrl: 'https://www.youtube.com/watch?v=2Vv-BfVoq4g',
    genre: 'pop',
    kidFriendly: true
  },
  {
    id: 'no-woman-no-cry',
    title: 'No Woman No Cry',
    artist: 'Bob Marley',
    progression: '1-5-6m-4',
    spotifyUrl: 'https://open.spotify.com/track/3I17IQXCUPlPFBdLLhcYjM',
    youtubeUrl: 'https://www.youtube.com/watch?v=x59kS2AOrGM',
    genre: 'classic',
    kidFriendly: true
  },
  {
    id: 'let-it-go',
    title: 'Let It Go',
    artist: 'Idina Menzel (Frozen)',
    progression: '1-5-6m-4',
    spotifyUrl: 'https://open.spotify.com/track/0qcr5FMsEO85NAQjrlDRKo',
    youtubeUrl: 'https://www.youtube.com/watch?v=YVVTZgwYwVo',
    note: 'Refrain',
    genre: 'film',
    kidFriendly: true
  },
  {
    id: 'auf-uns',
    title: 'Auf uns',
    artist: 'Andreas Bourani',
    progression: '1-5-6m-4',
    spotifyUrl: 'https://open.spotify.com/track/4mJAxwnapBRhAjsKKoCLAk',
    youtubeUrl: 'https://www.youtube.com/watch?v=k9EYjn5f_nE',
    genre: 'german',
    kidFriendly: true
  },
  {
    id: 'when-i-was-your-man',
    title: 'When I Was Your Man',
    artist: 'Bruno Mars',
    progression: '1-5-6m-4',
    spotifyUrl: 'https://open.spotify.com/track/0nJW01T7XtvILxQgC5J7Wh',
    youtubeUrl: 'https://www.youtube.com/watch?v=ekzHIouo8Q4',
    genre: 'pop',
    kidFriendly: true
  },
  {
    id: 'counting-stars',
    title: 'Counting Stars',
    artist: 'OneRepublic',
    progression: '1-5-6m-4',
    spotifyUrl: 'https://open.spotify.com/track/2tpWsVSb9UEmDRxAl1zhX1',
    youtubeUrl: 'https://www.youtube.com/watch?v=hT_nvWreIhg',
    genre: 'pop',
    kidFriendly: true
  },

  // ============ VARIANTE: 1-4-6m-5 ============
  {
    id: 'despacito',
    title: 'Despacito',
    artist: 'Luis Fonsi',
    progression: '1-4-6m-5',
    spotifyUrl: 'https://open.spotify.com/track/6habFhsOp2NvshLv26DqMb',
    youtubeUrl: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
    genre: 'pop',
    kidFriendly: true
  },
  {
    id: 'photograph',
    title: 'Photograph',
    artist: 'Ed Sheeran',
    progression: '1-4-6m-5',
    spotifyUrl: 'https://open.spotify.com/track/1HNkqx9Ahdgi1Ixy2xkKkL',
    youtubeUrl: 'https://www.youtube.com/watch?v=nSDgHBxUbVQ',
    genre: 'pop',
    kidFriendly: true
  },

  // ============ VARIANTE: 6m-4-1-5 ============
  {
    id: 'shape-of-you',
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    progression: '6m-4-1-5',
    spotifyUrl: 'https://open.spotify.com/track/7qiZfU4dY1lWllzX7mPBI3',
    youtubeUrl: 'https://www.youtube.com/watch?v=JGwWNGJdvx8',
    genre: 'pop',
    kidFriendly: true
  },
  {
    id: 'atemlos',
    title: 'Atemlos durch die Nacht',
    artist: 'Helene Fischer',
    progression: '6m-4-1-5',
    spotifyUrl: 'https://open.spotify.com/track/2E2UVZXhGgKKLRvNvIYp3K',
    youtubeUrl: 'https://www.youtube.com/watch?v=haECT-SerHk',
    genre: 'german',
    kidFriendly: true
  },
  {
    id: 'cheerleader',
    title: 'Cheerleader',
    artist: 'OMI',
    progression: '6m-4-1-5',
    spotifyUrl: 'https://open.spotify.com/track/27PmvZoffODNFW2p7ehxTZ',
    youtubeUrl: 'https://www.youtube.com/watch?v=jGflUbPQfW8',
    genre: 'pop',
    kidFriendly: true
  },

  // ============ BALLADEN-LOOP: 1-6m-4-5 ============
  {
    id: 'stand-by-me',
    title: 'Stand By Me',
    artist: 'Ben E. King',
    progression: '1-6m-4-5',
    spotifyUrl: 'https://open.spotify.com/track/3SdTKo2uVsxFblQjpScoHy',
    youtubeUrl: 'https://www.youtube.com/watch?v=hwZNL7QVJjE',
    genre: 'classic',
    kidFriendly: true
  },
  {
    id: 'last-christmas',
    title: 'Last Christmas',
    artist: 'Wham!',
    progression: '1-6m-4-5',
    spotifyUrl: 'https://open.spotify.com/track/2FRnf9qhLbvw8fu4IBXx78',
    youtubeUrl: 'https://www.youtube.com/watch?v=E8gmARGvPlI',
    genre: 'pop',
    kidFriendly: true
  },
  {
    id: 'beautiful-girls',
    title: 'Beautiful Girls',
    artist: 'Sean Kingston',
    progression: '1-6m-4-5',
    spotifyUrl: 'https://open.spotify.com/track/7s25THrKz86DM225dOYwnr',
    youtubeUrl: 'https://www.youtube.com/watch?v=MrTz5xjmso4',
    genre: 'pop',
    kidFriendly: true
  },

  // ============ BASIS: 1-4-5-1 ============
  {
    id: 'twist-and-shout',
    title: 'Twist and Shout',
    artist: 'The Beatles',
    progression: '1-4-5-1',
    spotifyUrl: 'https://open.spotify.com/track/5ZBeML7Lf3FMEVviTyvi8l',
    youtubeUrl: 'https://www.youtube.com/watch?v=2RicaUqd9Hg',
    genre: 'classic',
    kidFriendly: true
  },
  {
    id: 'la-bamba',
    title: 'La Bamba',
    artist: 'Ritchie Valens',
    progression: '1-4-5-1',
    spotifyUrl: 'https://open.spotify.com/track/5bPGqwmhLJGMIonqPXEq0e',
    youtubeUrl: 'https://www.youtube.com/watch?v=Jp6j5HJ-Cok',
    genre: 'classic',
    kidFriendly: true
  },
  {
    id: 'wild-thing',
    title: 'Wild Thing',
    artist: 'The Troggs',
    progression: '1-4-5-4',
    spotifyUrl: 'https://open.spotify.com/track/5W4CY1FmTBeLmXPXzLUxSS',
    youtubeUrl: 'https://www.youtube.com/watch?v=4qHX493bB3U',
    genre: 'classic',
    kidFriendly: true
  },

  // ============ KINDERLIEDER ============
  {
    id: 'alle-meine-entchen',
    title: 'Alle meine Entchen',
    artist: 'Kinderlied',
    progression: '1-5-1',
    youtubeUrl: 'https://www.youtube.com/watch?v=sGnD9bx7KpI',
    genre: 'kids',
    kidFriendly: true
  },
  {
    id: 'bruder-jakob',
    title: 'Bruder Jakob',
    artist: 'Kinderlied',
    progression: '1-5-1',
    youtubeUrl: 'https://www.youtube.com/watch?v=Myi09_0sEwk',
    note: 'Kanon möglich!',
    genre: 'kids',
    kidFriendly: true
  },
  {
    id: 'haenschen-klein',
    title: 'Hänschen klein',
    artist: 'Kinderlied',
    progression: '1-5-1',
    youtubeUrl: 'https://www.youtube.com/watch?v=Hq_EeZlXQ4k',
    genre: 'kids',
    kidFriendly: true
  },
  {
    id: 'die-affen-rasen',
    title: 'Die Affen rasen durch den Wald',
    artist: 'Kinderlied',
    progression: '1-4-5-1',
    youtubeUrl: 'https://www.youtube.com/watch?v=0bJzLLjxOo4',
    genre: 'kids',
    kidFriendly: true
  },
  {
    id: 'ein-maennlein',
    title: 'Ein Männlein steht im Walde',
    artist: 'Kinderlied',
    progression: '1-4-5-1',
    youtubeUrl: 'https://www.youtube.com/watch?v=9l1yEQ7P0jY',
    genre: 'kids',
    kidFriendly: true
  },
  {
    id: 'backe-backe-kuchen',
    title: 'Backe, backe Kuchen',
    artist: 'Kinderlied',
    progression: '1-5-1',
    youtubeUrl: 'https://www.youtube.com/watch?v=5rFg9aOQ4SY',
    genre: 'kids',
    kidFriendly: true
  },
  {
    id: 'happy-birthday',
    title: 'Happy Birthday',
    artist: 'Traditional',
    progression: '1-5-1-4',
    youtubeUrl: 'https://www.youtube.com/watch?v=inS9gAgSENE',
    note: 'Jeder kennt es!',
    genre: 'kids',
    kidFriendly: true
  },

  // ============ FILM-MUSIK ============
  {
    id: 'hakuna-matata',
    title: 'Hakuna Matata',
    artist: 'Der König der Löwen',
    progression: '1-4-5-1',
    spotifyUrl: 'https://open.spotify.com/track/4e6rwloBOxXLZpWMI1Xr8Q',
    youtubeUrl: 'https://www.youtube.com/watch?v=nbY_aP-alkw',
    genre: 'film',
    kidFriendly: true
  },
  {
    id: 'can-you-feel-the-love',
    title: 'Can You Feel the Love Tonight',
    artist: 'Der König der Löwen',
    progression: '1-4-1-5',
    spotifyUrl: 'https://open.spotify.com/track/2SWCbLvf9GR5IbX3ufBMsz',
    youtubeUrl: 'https://www.youtube.com/watch?v=25QyCxVkXwQ',
    genre: 'film',
    kidFriendly: true
  },
  {
    id: 'how-far-ill-go',
    title: 'How Far I\'ll Go',
    artist: 'Vaiana (Moana)',
    progression: '1-5-6m-4',
    spotifyUrl: 'https://open.spotify.com/track/62mKGZD5q7StCeFAw07aQV',
    youtubeUrl: 'https://www.youtube.com/watch?v=cPAbx5kgCmo',
    genre: 'film',
    kidFriendly: true
  },
  {
    id: 'into-the-unknown',
    title: 'Into the Unknown',
    artist: 'Frozen 2',
    progression: '6m-4-1-5',
    spotifyUrl: 'https://open.spotify.com/track/3Z0oQ8r78OUaHvGPiDBR3W',
    youtubeUrl: 'https://www.youtube.com/watch?v=gIOyB9ZXn8s',
    genre: 'film',
    kidFriendly: true
  },
  {
    id: 'shallow',
    title: 'Shallow',
    artist: 'Lady Gaga & Bradley Cooper',
    progression: '1-5-6m-4',
    spotifyUrl: 'https://open.spotify.com/track/2VxeLyX666F8uXCJ0dZF8B',
    youtubeUrl: 'https://www.youtube.com/watch?v=bo_efYhYU2A',
    note: 'A Star Is Born',
    genre: 'film',
    kidFriendly: true
  },

  // ============ DEUTSCHE HITS ============
  {
    id: '99-luftballons',
    title: '99 Luftballons',
    artist: 'Nena',
    progression: '6m-4-1-5',
    spotifyUrl: 'https://open.spotify.com/track/2wXjQGFCjyWQfJhLMXXwmO',
    youtubeUrl: 'https://www.youtube.com/watch?v=La4Dcd1aUcE',
    genre: 'german',
    kidFriendly: true
  },
  {
    id: 'durch-den-monsun',
    title: 'Durch den Monsun',
    artist: 'Tokio Hotel',
    progression: '6m-4-1-5',
    spotifyUrl: 'https://open.spotify.com/track/0bZT3CJpuqv8C81Z4vVQum',
    youtubeUrl: 'https://www.youtube.com/watch?v=6JvDUvDxdLQ',
    genre: 'german',
    kidFriendly: true
  },
  {
    id: 'an-tagen-wie-diesen',
    title: 'An Tagen wie diesen',
    artist: 'Die Toten Hosen',
    progression: '1-5-6m-4',
    spotifyUrl: 'https://open.spotify.com/track/4hmvGjYZ2FZN2y4CYL2wAm',
    youtubeUrl: 'https://www.youtube.com/watch?v=j9BlEuw0UZU',
    genre: 'german',
    kidFriendly: true
  },

  // ============ AKTUELLE HITS ============
  {
    id: 'drivers-license',
    title: 'Drivers License',
    artist: 'Olivia Rodrigo',
    progression: '1-5-6m-4',
    spotifyUrl: 'https://open.spotify.com/track/7lPN2DXiMsVn7XUKtOW1CS',
    youtubeUrl: 'https://www.youtube.com/watch?v=ZmDBbnmKpqQ',
    genre: 'pop',
    kidFriendly: true
  },
  {
    id: 'anti-hero',
    title: 'Anti-Hero',
    artist: 'Taylor Swift',
    progression: '1-5-6m-4',
    spotifyUrl: 'https://open.spotify.com/track/0V3wPSX9ygBnCm8psDIegu',
    youtubeUrl: 'https://www.youtube.com/watch?v=b1kbLwvqugk',
    note: 'Refrain',
    genre: 'pop',
    kidFriendly: true
  },
  {
    id: 'blinding-lights',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    progression: '1-5-6m-4',
    spotifyUrl: 'https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b',
    youtubeUrl: 'https://www.youtube.com/watch?v=4NRXx6U8ABQ',
    genre: 'pop',
    kidFriendly: true
  },
  {
    id: 'flowers',
    title: 'Flowers',
    artist: 'Miley Cyrus',
    progression: '6m-4-1-5',
    spotifyUrl: 'https://open.spotify.com/track/0yLdNVWF3Srea0uzk55zFn',
    youtubeUrl: 'https://www.youtube.com/watch?v=G7KNmW9a75Y',
    genre: 'pop',
    kidFriendly: true
  },
  {
    id: 'dance-monkey',
    title: 'Dance Monkey',
    artist: 'Tones and I',
    progression: '6m-4-1-5',
    spotifyUrl: 'https://open.spotify.com/track/2XU0oxnq2qxCpomAAuJY8K',
    youtubeUrl: 'https://www.youtube.com/watch?v=q0hyYWKXF0Q',
    genre: 'pop',
    kidFriendly: true
  }
];

// ============================================
// HELPER FUNCTIONS
// ============================================

export function getSongById(id: string): SongExample | undefined {
  return songs.find(s => s.id === id);
}

export function getSongsByProgression(progression: string): SongExample[] {
  return songs.filter(s => s.progression === progression);
}

export function getSongsByGenre(genre: SongExample['genre']): SongExample[] {
  return songs.filter(s => s.genre === genre);
}

export function getKidFriendlySongs(): SongExample[] {
  return songs.filter(s => s.kidFriendly);
}

export function searchSongs(query: string): SongExample[] {
  const q = query.toLowerCase();
  return songs.filter(s =>
    s.title.toLowerCase().includes(q) ||
    s.artist.toLowerCase().includes(q)
  );
}

// Get unique progressions from all songs
export function getUniqueProgressions(): string[] {
  return [...new Set(songs.map(s => s.progression))].sort();
}

// Get random songs for a progression (for showing in exercises)
export function getRandomSongsForProgression(progression: string, count: number = 3): SongExample[] {
  const matching = getSongsByProgression(progression);
  const shuffled = [...matching].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

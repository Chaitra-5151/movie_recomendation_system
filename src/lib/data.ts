import type { Movie } from './types';

const movies: Movie[] = [
  {
    id: '1',
    title: 'The Matrix',
    description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    releaseYear: 1999,
    genres: ['Action', 'Sci-Fi'],
    rating: 8.7,
    director: 'Lana Wachowski, Lilly Wachowski',
    trailerUrl: 'https://www.youtube.com/embed/vKQi3bBA1y8',
    imageId: 'movie-1',
    cast: [
      { name: 'Keanu Reeves', role: 'Neo', avatarId: 'cast-1' },
      { name: 'Laurence Fishburne', role: 'Morpheus', avatarId: 'cast-2' },
      { name: 'Carrie-Anne Moss', role: 'Trinity', avatarId: 'cast-3' },
    ],
    reviews: [
      { author: 'User123', text: 'A mind-bending masterpiece that redefined the action genre.', rating: 5 },
      { author: 'CinemaFan', text: 'Visually stunning with a thought-provoking story. A must-see!', rating: 5 },
      { author: 'Critic_X', text: 'A bit dated now, but its influence is undeniable.', rating: 4 },
    ],
  },
  {
    id: '2',
    title: 'Inception',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    releaseYear: 2010,
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    rating: 8.8,
    director: 'Christopher Nolan',
    trailerUrl: 'https://www.youtube.com/embed/YoHD9XEInc0',
    imageId: 'movie-2',
    cast: [
      { name: 'Leonardo DiCaprio', role: 'Cobb', avatarId: 'cast-4' },
      { name: 'Joseph Gordon-Levitt', role: 'Arthur', avatarId: 'cast-5' },
      { name: 'Elliot Page', role: 'Ariadne', avatarId: 'cast-6' },
    ],
    reviews: [
      { author: 'Dreamer', text: 'Complex, intelligent, and visually spectacular. Nolan\'s best work.', rating: 5 },
      { author: 'MovieBuff', text: 'I had to watch it twice to understand everything, and I loved every minute.', rating: 5 },
    ],
  },
  {
    id: '3',
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    releaseYear: 2008,
    genres: ['Action', 'Crime', 'Drama'],
    rating: 9.0,
    director: 'Christopher Nolan',
    trailerUrl: 'https://www.youtube.com/embed/EXeTwQWrcwY',
    imageId: 'movie-3',
    cast: [
      { name: 'Christian Bale', role: 'Bruce Wayne', avatarId: 'cast-7' },
      { name: 'Heath Ledger', role: 'Joker', avatarId: 'cast-8' },
      { name: 'Aaron Eckhart', role: 'Harvey Dent', avatarId: 'cast-9' },
    ],
    reviews: [
        { author: 'Gothamite', text: 'Heath Ledger\'s performance as the Joker is legendary. A true masterpiece of the superhero genre.', rating: 5 },
        { author: 'FilmNoirFan', text: 'More than a comic book movie, it\'s a gripping crime thriller.', rating: 5 },
    ],
  },
  {
    id: '4',
    title: 'Pulp Fiction',
    description: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    releaseYear: 1994,
    genres: ['Crime', 'Drama'],
    rating: 8.9,
    director: 'Quentin Tarantino',
    trailerUrl: 'https://www.youtube.com/embed/s7EdQ4FqbhY',
    imageId: 'movie-4',
    cast: [
      { name: 'John Travolta', role: 'Vincent Vega', avatarId: 'cast-10' },
      { name: 'Uma Thurman', role: 'Mia Wallace', avatarId: 'cast-11' },
      { name: 'Samuel L. Jackson', role: 'Jules Winnfield', avatarId: 'cast-12' },
    ],
    reviews: [
        { author: 'TarantinoFan', text: 'The non-linear narrative is brilliant. Every scene is iconic.', rating: 5 },
        { author: 'IndieLover', text: 'Changed the landscape of independent cinema. A cultural phenomenon.', rating: 5 },
    ],
  },
  {
    id: '5',
    title: 'Forrest Gump',
    description: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart.',
    releaseYear: 1994,
    genres: ['Drama', 'Romance'],
    rating: 8.8,
    director: 'Robert Zemeckis',
    trailerUrl: 'https://www.youtube.com/embed/bLvqoHBptjg',
    imageId: 'movie-5',
    cast: [
      { name: 'Tom Hanks', role: 'Forrest Gump', avatarId: 'cast-13' },
      { name: 'Robin Wright', role: 'Jenny Curran', avatarId: 'cast-14' },
      { name: 'Gary Sinise', role: 'Lieutenant Dan Taylor', avatarId: 'cast-15' },
    ],
    reviews: [
        { author: 'HistoryBuff', text: 'A heartwarming journey through American history. Tom Hanks is phenomenal.', rating: 5 },
        { author: 'FeelGoodWatcher', text: 'My go-to movie when I need a good cry and a good laugh. Life is like a box of chocolates.', rating: 5 },
    ],
  },
   {
    id: '6',
    title: 'The Shawshank Redemption',
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    releaseYear: 1994,
    genres: ['Drama'],
    rating: 9.3,
    director: 'Frank Darabont',
    trailerUrl: 'https://www.youtube.com/embed/6hB3S9bIaco',
    imageId: 'movie-6',
    cast: [
      { name: 'Tim Robbins', role: 'Andy Dufresne', avatarId: 'cast-16' },
      { name: 'Morgan Freeman', role: 'Ellis "Red" Redding', avatarId: 'cast-17' },
    ],
    reviews: [
        { author: 'HopefulSoul', text: 'The most powerful story about hope and friendship I have ever seen.', rating: 5 },
        { author: 'ClassicFan', text: 'Considered one of the best films ever made, and for good reason. It\'s flawless.', rating: 5 },
    ],
  },
  {
    id: '7',
    title: 'Fight Club',
    description: 'An insomniac office worker looking for a way to change his life crosses paths with a devil-may-care soap maker and they form an underground fight club that evolves into something much, much more.',
    releaseYear: 1999,
    genres: ['Drama'],
    rating: 8.8,
    director: 'David Fincher',
    trailerUrl: 'https://www.youtube.com/embed/qt5f_1s2S-g',
    imageId: 'movie-7',
    cast: [
      { name: 'Brad Pitt', role: 'Tyler Durden', avatarId: 'cast-18' },
      { name: 'Edward Norton', role: 'The Narrator', avatarId: 'cast-19' },
    ],
    reviews: [
        { author: 'RuleBreaker', text: 'The first rule of Fight Club is: you do not talk about Fight Club. But this movie is too good not to talk about.', rating: 5 },
        { author: 'TwistSeeker', text: 'The twist at the end blew my mind. A commentary on consumerism that is still relevant.', rating: 5 },
    ],
  },
  {
    id: '8',
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    releaseYear: 2014,
    genres: ['Adventure', 'Drama', 'Sci-Fi'],
    rating: 8.6,
    director: 'Christopher Nolan',
    trailerUrl: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    imageId: 'movie-8',
    cast: [
      { name: 'Matthew McConaughey', role: 'Cooper', avatarId: 'cast-20' },
      { name: 'Anne Hathaway', role: 'Brand', avatarId: 'cast-21' },
      { name: 'Jessica Chastain', role: 'Murph', avatarId: 'cast-22' },
    ],
    reviews: [
        { author: 'SpaceExplorer', text: 'An emotional and epic sci-fi journey. The visuals are breathtaking and the score is unforgettable.', rating: 5 },
        { author: 'ScienceNerd', text: 'Loved the scientific concepts it explored. It\'s both a blockbuster and a work of art.', rating: 4 },
    ],
  },
  {
    id: '9',
    title: 'The Godfather',
    description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    releaseYear: 1972,
    genres: ['Crime', 'Drama'],
    rating: 9.2,
    director: 'Francis Ford Coppola',
    trailerUrl: 'https://www.youtube.com/embed/sY1S34973zA',
    imageId: 'movie-9',
    cast: [
      { name: 'Marlon Brando', role: 'Don Vito Corleone', avatarId: 'cast-23' },
      { name: 'Al Pacino', role: 'Michael Corleone', avatarId: 'cast-24' },
    ],
    reviews: [
        { author: 'FilmMaker', text: 'The pinnacle of filmmaking. Perfect in every way - acting, directing, screenplay.', rating: 5 },
        { author: 'MafiaStories', text: 'An offer you can\'t refuse. The best gangster movie ever made.', rating: 5 },
    ],
  },
   {
    id: '10',
    title: 'The Lord of the Rings: The Fellowship of the Ring',
    description: 'A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.',
    releaseYear: 2001,
    genres: ['Action', 'Adventure', 'Drama'],
    rating: 8.8,
    director: 'Peter Jackson',
    trailerUrl: 'https://www.youtube.com/embed/V75dMMIW2B4',
    imageId: 'movie-10',
    cast: [
      { name: 'Elijah Wood', role: 'Frodo Baggins', avatarId: 'cast-25' },
      { name: 'Ian McKellen', role: 'Gandalf', avatarId: 'cast-26' },
    ],
    reviews: [
        { author: 'FantasyFanatic', text: 'A breathtaking start to the greatest fantasy trilogy of all time. Pure magic.', rating: 5 },
        { author: 'BookReader', text: 'A faithful and epic adaptation of Tolkien\'s work. The casting is perfect.', rating: 5 },
    ],
  },
  {
    id: '11',
    title: 'Parasite',
    description: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.',
    releaseYear: 2019,
    genres: ['Comedy', 'Drama', 'Thriller'],
    rating: 8.6,
    director: 'Bong Joon Ho',
    trailerUrl: 'https://www.youtube.com/embed/5xH0HfJHsaY',
    imageId: 'movie-11',
    cast: [
      { name: 'Song Kang-ho', role: 'Ki Taek', avatarId: 'cast-27' },
      { name: 'Lee Sun-kyun', role: 'Mr. Park', avatarId: 'cast-2' },
    ],
    reviews: [
        { author: 'OscarWatcher', text: 'A deserving Best Picture winner. A thrilling, hilarious, and tragic masterpiece.', rating: 5 },
        { author: 'ForeignFilmFan', text: 'Bong Joon Ho is a genius. This film is a rollercoaster of emotions and genres.', rating: 5 },
    ],
  },
  {
    id: '12',
    title: 'Everything Everywhere All at Once',
    description: 'An aging Chinese immigrant is swept up in an insane adventure, where she alone can save the world by exploring other universes connecting with the lives she could have led.',
    releaseYear: 2022,
    genres: ['Action', 'Adventure', 'Comedy'],
    rating: 8.0,
    director: 'Daniel Kwan, Daniel Scheinert',
    trailerUrl: 'https://www.youtube.com/embed/wayvRmvL1vA',
    imageId: 'movie-12',
    cast: [
      { name: 'Michelle Yeoh', role: 'Evelyn Wang', avatarId: 'cast-28' },
      { name: 'Ke Huy Quan', role: 'Waymond Wang', avatarId: 'cast-1' },
    ],
    reviews: [
        { author: 'MultiverseManiac', text: 'Wildly imaginative and deeply moving. One of the most original films in years.', rating: 5 },
        { author: 'ActionJunkie', text: 'The action sequences are incredible, but the family story is what makes it a classic.', rating: 5 },
    ],
  },
  {
    id: '13',
    title: 'Dune: Part Two',
    description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    releaseYear: 2024,
    genres: ['Action', 'Adventure', 'Drama'],
    rating: 8.9,
    director: 'Denis Villeneuve',
    trailerUrl: 'https://www.youtube.com/embed/U2Qp5pL3ovA',
    imageId: 'movie-13',
    cast: [
      { name: 'Timothée Chalamet', role: 'Paul Atreides', avatarId: 'cast-29' },
      { name: 'Zendaya', role: 'Chani', avatarId: 'cast-30' },
    ],
    reviews: [
        { author: 'SciFiEpic', text: 'A cinematic achievement. The scale is immense and every shot is a work of art.', rating: 5 },
        { author: 'BookPurist', text: 'Even better than Part One. A powerful and visually stunning adaptation.', rating: 5 },
    ],
  },
  {
    id: '14',
    title: 'Blade Runner 2049',
    description: 'Young Blade Runner K\'s discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who\'s been missing for thirty years.',
    releaseYear: 2017,
    genres: ['Action', 'Drama', 'Mystery'],
    rating: 8.0,
    director: 'Denis Villeneuve',
    trailerUrl: 'https://www.youtube.com/embed/gCcx85zbxz4',
    imageId: 'movie-14',
    cast: [
      { name: 'Ryan Gosling', role: 'K', avatarId: 'cast-31' },
      { name: 'Harrison Ford', role: 'Rick Deckard', avatarId: 'cast-32' },
    ],
    reviews: [
        { author: 'Cyberpunk', text: 'A worthy successor to the original. Visually one of the most beautiful films ever made.', rating: 5 },
        { author: 'ThinkingMan', text: 'A slow-burn, philosophical sci-fi that stays with you long after it ends.', rating: 4 },
    ],
  },
  {
    id: '15',
    title: 'Spirited Away',
    description: 'During her family\'s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.',
    releaseYear: 2001,
    genres: ['Animation', 'Adventure', 'Family'],
    rating: 8.6,
    director: 'Hayao Miyazaki',
    trailerUrl: 'https://www.youtube.com/embed/ByXuk9QqQkk',
    imageId: 'movie-15',
    cast: [
      { name: 'Rumi Hiiragi', role: 'Chihiro (voice)', avatarId: 'cast-33' },
      { name: 'Miyu Irino', role: 'Haku (voice)', avatarId: 'cast-5' },
    ],
    reviews: [
        { author: 'GhibliGeek', text: 'Miyazaki\'s magnum opus. A whimsical, beautiful, and sometimes terrifying animated fairy tale.', rating: 5 },
        { author: 'AnimationAppreciator', text: 'The animation is breathtaking. A story that resonates with all ages.', rating: 5 },
    ],
  }
];

export function getMovies(): Movie[] {
  return movies;
}

export function getMovieById(id: string): Movie | undefined {
  return movies.find(movie => movie.id === id);
}

export function getMovieByTitle(title: string): Movie | undefined {
  return movies.find(movie => movie.title.toLowerCase() === title.toLowerCase());
}

export function getMoviesByGenre(genre: string): Movie[] {
    return movies.filter(movie => movie.genres.includes(genre));
}

import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface Drama {
  id: number;
  title: string;
  originalTitle: string;
  englishTitle: string;
  genre: string[];
  year: number;
  episodes: number;
  status: 'ongoing' | 'completed' | 'upcoming';
  rating: number;
  poster: string;
  banner: string;
  description: string;
  cast: string[];
  director: string;
  writer: string;
  network: string;
  airDate: string;
  endDate?: string;
  duration: string;
  country: string;
  language: string;
  subtitles: string[];
  trailer?: string;
  reviews: Review[];
  averageRating: number;
  totalReviews: number;
  watchlistCount: number;
}

export interface Review {
  id: number;
  userId: number;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  likes: number;
  spoiler: boolean;
}

export interface Episode {
  id: number;
  dramaId: number;
  episodeNumber: number;
  title: string;
  description: string;
  duration: string;
  airDate: string;
  thumbnail: string;
  videoUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class DramaService {
  private dramas: Drama[] = [
    {
      id: 1,
      title: 'Goblin',
      originalTitle: '도깨비',
      englishTitle: 'Guardian: The Lonely and Great God',
      genre: ['Fantasy', 'Romance', 'Drama'],
      year: 2016,
      episodes: 16,
      status: 'completed',
      rating: 4.8,
      poster: 'https://via.placeholder.com/300x450/FF6B6B/FFFFFF?text=Goblin',
      banner: 'https://via.placeholder.com/1200x400/FF6B6B/FFFFFF?text=Goblin+Banner',
      description: 'A modern-day goblin seeks to end his cursed immortal life and needs a human bride to do so. A working girl happens to have the ability to see ghosts and is hired to help the goblin.',
      cast: ['Gong Yoo', 'Kim Go-eun', 'Lee Dong-wook', 'Yoo In-na'],
      director: 'Lee Eung-bok',
      writer: 'Kim Eun-sook',
      network: 'tvN',
      airDate: '2016-12-02',
      endDate: '2017-01-21',
      duration: '60 min',
      country: 'South Korea',
      language: 'Korean',
      subtitles: ['English', 'Spanish', 'French', 'Chinese'],
      trailer: 'https://www.youtube.com/watch?v=8AcNEVUzV8o',
      reviews: [],
      averageRating: 4.8,
      totalReviews: 1250,
      watchlistCount: 8900
    },
    {
      id: 2,
      title: 'Crash Landing on You',
      originalTitle: '사랑의 불시착',
      englishTitle: 'Crash Landing on You',
      genre: ['Romance', 'Comedy', 'Drama'],
      year: 2019,
      episodes: 16,
      status: 'completed',
      rating: 4.9,
      poster: 'https://via.placeholder.com/300x450/4ECDC4/FFFFFF?text=CLOY',
      banner: 'https://via.placeholder.com/1200x400/4ECDC4/FFFFFF?text=CLOY+Banner',
      description: 'A South Korean heiress accidentally crash-lands in North Korea and meets a North Korean army officer who decides to help her hide.',
      cast: ['Hyun Bin', 'Son Ye-jin', 'Seo Ji-hye', 'Kim Jung-hyun'],
      director: 'Lee Jung-hyo',
      writer: 'Park Ji-eun',
      network: 'tvN',
      airDate: '2019-12-14',
      endDate: '2020-02-16',
      duration: '70 min',
      country: 'South Korea',
      language: 'Korean',
      subtitles: ['English', 'Spanish', 'French', 'Chinese', 'Japanese'],
      trailer: 'https://www.youtube.com/watch?v=eXEjTKHwqWc',
      reviews: [],
      averageRating: 4.9,
      totalReviews: 2100,
      watchlistCount: 15600
    },
    {
      id: 3,
      title: 'Squid Game',
      originalTitle: '오징어 게임',
      englishTitle: 'Squid Game',
      genre: ['Thriller', 'Drama', 'Action'],
      year: 2021,
      episodes: 9,
      status: 'completed',
      rating: 4.7,
      poster: 'https://via.placeholder.com/300x450/45B7D1/FFFFFF?text=Squid+Game',
      banner: 'https://via.placeholder.com/1200x400/45B7D1/FFFFFF?text=Squid+Game+Banner',
      description: 'Hundreds of cash-strapped players accept a strange invitation to compete in children\'s games. Inside, a tempting prize awaits with deadly high stakes.',
      cast: ['Lee Jung-jae', 'Park Hae-soo', 'Wi Ha-joon', 'Jung Ho-yeon'],
      director: 'Hwang Dong-hyuk',
      writer: 'Hwang Dong-hyuk',
      network: 'Netflix',
      airDate: '2021-09-17',
      duration: '50 min',
      country: 'South Korea',
      language: 'Korean',
      subtitles: ['English', 'Spanish', 'French', 'German', 'Italian'],
      trailer: 'https://www.youtube.com/watch?v=oqxAJKy0ii4',
      reviews: [],
      averageRating: 4.7,
      totalReviews: 8900,
      watchlistCount: 23400
    },
    {
      id: 4,
      title: 'Itaewon Class',
      originalTitle: '이태원 클라쓰',
      englishTitle: 'Itaewon Class',
      genre: ['Drama', 'Business', 'Romance'],
      year: 2020,
      episodes: 16,
      status: 'completed',
      rating: 4.6,
      poster: 'https://via.placeholder.com/300x450/96CEB4/FFFFFF?text=Itaewon+Class',
      banner: 'https://via.placeholder.com/1200x400/96CEB4/FFFFFF?text=Itaewon+Class+Banner',
      description: 'An ex-con and his friends fight to make their ambitious dreams for their street bar a reality.',
      cast: ['Park Seo-joon', 'Kim Da-mi', 'Yoo Jae-myung', 'Kwon Nara'],
      director: 'Kim Sung-yoon',
      writer: 'Kwang Jin',
      network: 'JTBC',
      airDate: '2020-01-31',
      endDate: '2020-03-21',
      duration: '60 min',
      country: 'South Korea',
      language: 'Korean',
      subtitles: ['English', 'Spanish', 'French', 'Chinese'],
      trailer: 'https://www.youtube.com/watch?v=NeaHNQJ1kCo',
      reviews: [],
      averageRating: 4.6,
      totalReviews: 3400,
      watchlistCount: 12300
    },
    {
      id: 5,
      title: 'Vincenzo',
      originalTitle: '빈센조',
      englishTitle: 'Vincenzo',
      genre: ['Crime', 'Drama', 'Comedy'],
      year: 2021,
      episodes: 20,
      status: 'completed',
      rating: 4.8,
      poster: 'https://via.placeholder.com/300x450/FFEAA7/FFFFFF?text=Vincenzo',
      banner: 'https://via.placeholder.com/1200x400/FFEAA7/FFFFFF?text=Vincenzo+Banner',
      description: 'A Korean-Italian mafia lawyer gives an unrivaled conglomerate a taste of its own medicine with a side of justice.',
      cast: ['Song Joong-ki', 'Jeon Yeo-been', 'Ok Taec-yeon', 'Kim Yeo-jin'],
      director: 'Kim Hee-won',
      writer: 'Park Jae-bum',
      network: 'tvN',
      airDate: '2021-02-20',
      endDate: '2021-05-02',
      duration: '80 min',
      country: 'South Korea',
      language: 'Korean',
      subtitles: ['English', 'Spanish', 'French', 'Chinese', 'Japanese'],
      trailer: 'https://www.youtube.com/watch?v=S12-4mXCNjI',
      reviews: [],
      averageRating: 4.8,
      totalReviews: 5600,
      watchlistCount: 18900
    },
    {
      id: 6,
      title: 'Extraordinary Attorney Woo',
      originalTitle: '이상한 변호사 우영우',
      englishTitle: 'Extraordinary Attorney Woo',
      genre: ['Legal', 'Drama', 'Slice of Life'],
      year: 2022,
      episodes: 16,
      status: 'completed',
      rating: 4.9,
      poster: 'https://via.placeholder.com/300x450/DDA0DD/FFFFFF?text=Attorney+Woo',
      banner: 'https://via.placeholder.com/1200x400/DDA0DD/FFFFFF?text=Attorney+Woo+Banner',
      description: 'About a brilliant lawyer with autism spectrum disorder who becomes a lawyer at a major law firm.',
      cast: ['Park Eun-bin', 'Kang Tae-oh', 'Kang Ki-young', 'Jeon Bae-soo'],
      director: 'Yoon In-shik',
      writer: 'Moon Ji-won',
      network: 'ENA',
      airDate: '2022-06-29',
      endDate: '2022-08-18',
      duration: '60 min',
      country: 'South Korea',
      language: 'Korean',
      subtitles: ['English', 'Spanish', 'French', 'Chinese'],
      trailer: 'https://www.youtube.com/watch?v=Qc7_zRjH808',
      reviews: [],
      averageRating: 4.9,
      totalReviews: 7800,
      watchlistCount: 25600
    }
  ];

  constructor() {
    // Add some mock reviews
    this.dramas.forEach(drama => {
      drama.reviews = this.generateMockReviews(drama.id);
    });
  }

  getDramas(): Observable<Drama[]> {
    return of(this.dramas).pipe(delay(500));
  }

  getDramaById(id: number): Observable<Drama | undefined> {
    const drama = this.dramas.find(d => d.id === id);
    return of(drama).pipe(delay(300));
  }

  searchDramas(query: string): Observable<Drama[]> {
    const filtered = this.dramas.filter(drama =>
      drama.title.toLowerCase().includes(query.toLowerCase()) ||
      drama.englishTitle.toLowerCase().includes(query.toLowerCase()) ||
      drama.genre.some(g => g.toLowerCase().includes(query.toLowerCase()))
    );
    return of(filtered).pipe(delay(300));
  }

  getDramasByGenre(genre: string): Observable<Drama[]> {
    const filtered = this.dramas.filter(drama =>
      drama.genre.some(g => g.toLowerCase() === genre.toLowerCase())
    );
    return of(filtered).pipe(delay(300));
  }

  getTopRatedDramas(limit: number = 10): Observable<Drama[]> {
    const sorted = [...this.dramas].sort((a, b) => b.averageRating - a.averageRating);
    return of(sorted.slice(0, limit)).pipe(delay(300));
  }

  getLatestDramas(limit: number = 10): Observable<Drama[]> {
    const sorted = [...this.dramas].sort((a, b) => b.year - a.year);
    return of(sorted.slice(0, limit)).pipe(delay(300));
  }

  addToWatchlist(dramaId: number, userId: number): Observable<boolean> {
    const drama = this.dramas.find(d => d.id === dramaId);
    if (drama) {
      drama.watchlistCount++;
    }
    return of(true).pipe(delay(200));
  }

  removeFromWatchlist(dramaId: number, userId: number): Observable<boolean> {
    const drama = this.dramas.find(d => d.id === dramaId);
    if (drama && drama.watchlistCount > 0) {
      drama.watchlistCount--;
    }
    return of(true).pipe(delay(200));
  }

  addReview(dramaId: number, review: Omit<Review, 'id' | 'date' | 'likes'>): Observable<Review> {
    const drama = this.dramas.find(d => d.id === dramaId);
    if (!drama) {
      throw new Error('Drama not found');
    }

    const newReview: Review = {
      ...review,
      id: Date.now(),
      date: new Date().toISOString(),
      likes: 0
    };

    drama.reviews.push(newReview);
    
    // Recalculate average rating
    const totalRating = drama.reviews.reduce((sum, r) => sum + r.rating, 0);
    drama.averageRating = totalRating / drama.reviews.length;
    drama.totalReviews = drama.reviews.length;

    return of(newReview).pipe(delay(500));
  }

  private generateMockReviews(dramaId: number): Review[] {
    const mockUsers = [
      { id: 1, name: 'K-Drama Fan', avatar: 'https://via.placeholder.com/40/FF6B6B/FFFFFF?text=F' },
      { id: 2, name: 'Drama Lover', avatar: 'https://via.placeholder.com/40/4ECDC4/FFFFFF?text=D' },
      { id: 3, name: 'Korean Culture Enthusiast', avatar: 'https://via.placeholder.com/40/45B7D1/FFFFFF?text=K' },
      { id: 4, name: 'Binge Watcher', avatar: 'https://via.placeholder.com/40/96CEB4/FFFFFF?text=B' },
      { id: 5, name: 'Romance Seeker', avatar: 'https://via.placeholder.com/40/FFEAA7/FFFFFF?text=R' }
    ];

    const mockComments = [
      'Absolutely loved this drama! The chemistry between the leads was amazing.',
      'Great storyline and amazing acting. Highly recommended!',
      'One of the best K-dramas I\'ve ever watched. The plot twists were incredible.',
      'Beautiful cinematography and emotional depth. A must-watch!',
      'The OST is perfect and the character development is outstanding.',
      'This drama exceeded all my expectations. Pure perfection!',
      'The writing is brilliant and the performances are top-notch.',
      'I couldn\'t stop watching! The pacing was perfect.',
      'A masterpiece that will stay with me forever.',
      'The best drama of the year! Everything was perfectly executed.'
    ];

    return Array.from({ length: Math.floor(Math.random() * 5) + 3 }, (_, i) => {
      const user = mockUsers[Math.floor(Math.random() * mockUsers.length)];
      return {
        id: dramaId * 100 + i,
        userId: user.id,
        userName: user.name,
        userAvatar: user.avatar,
        rating: Math.floor(Math.random() * 2) + 4, // 4-5 stars
        comment: mockComments[Math.floor(Math.random() * mockComments.length)],
        date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        likes: Math.floor(Math.random() * 50),
        spoiler: Math.random() > 0.8
      };
    });
  }
} 
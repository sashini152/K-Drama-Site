import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, ActivatedRoute, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService, User } from '../services/auth.service';
import { DramaService, Drama } from '../services/drama.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  featuredDramas: Drama[] = [];
  trendingDramas: Drama[] = [];
  latestDramas: Drama[] = [];
  recommendedDramas: Drama[] = [];
  userWatchlist: Drama[] = [];
  isLoading = false;
  currentSection = 'home';

  constructor(
    private authService: AuthService,
    private dramaService: DramaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    
    // Listen to route changes
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.determineCurrentSection();
      this.loadDramas();
    });

    // Initial setup
    this.determineCurrentSection();
    this.loadDramas();
  }

  determineCurrentSection(): void {
    const url = this.router.url;
    if (url.includes('/home')) {
      this.currentSection = 'home';
    } else if (url.includes('/watchlist')) {
      this.currentSection = 'watchlist';
    } else if (url.includes('/profile')) {
      this.currentSection = 'profile';
    } else if (url.includes('/drama/')) {
      this.currentSection = 'drama-detail';
    }
  }

  loadDramas(): void {
    this.isLoading = true;
    
    if (this.currentSection === 'home') {
      // Load featured dramas (top rated)
      this.dramaService.getTopRatedDramas(4).subscribe(dramas => {
        this.featuredDramas = dramas;
      });

      // Load trending dramas (most watched)
      this.dramaService.getDramas().subscribe(dramas => {
        this.trendingDramas = dramas.sort((a, b) => b.watchlistCount - a.watchlistCount).slice(0, 6);
      });

      // Load latest dramas
      this.dramaService.getLatestDramas(6).subscribe(dramas => {
        this.latestDramas = dramas;
      });

      // Load recommended dramas based on user preferences
      if (this.currentUser?.favoriteGenres?.length) {
        this.dramaService.getDramas().subscribe(dramas => {
          this.recommendedDramas = dramas
            .filter(drama => 
              drama.genre.some(genre => 
                this.currentUser?.favoriteGenres?.includes(genre)
              )
            )
            .slice(0, 6);
        });
      }
    } else if (this.currentSection === 'watchlist') {
      // Load user's watchlist
      if (this.currentUser?.watchlist?.length) {
        this.dramaService.getDramas().subscribe(dramas => {
          this.userWatchlist = dramas.filter(drama => 
            this.currentUser?.watchlist?.includes(drama.id)
          );
        });
      }
    }

    this.isLoading = false;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  navigateToDrama(dramaId: number): void {
    this.router.navigate(['/drama', dramaId]);
  }

  navigateToDramas(): void {
    this.router.navigate(['/dramas']);
  }

  navigateToWatchlist(): void {
    this.router.navigate(['/watchlist']);
  }

  navigateToProfile(): void {
    this.router.navigate(['/profile']);
  }

  navigateToAdmin(): void {
    this.router.navigate(['/admin/users']);
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'ongoing': return 'status-ongoing';
      case 'completed': return 'status-completed';
      case 'upcoming': return 'status-upcoming';
      default: return '';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'ongoing': return 'Ongoing';
      case 'completed': return 'Completed';
      case 'upcoming': return 'Upcoming';
      default: return status;
    }
  }

  formatRating(rating: number): string {
    return rating.toFixed(1);
  }

  getGenreText(genres: string[]): string {
    return genres.slice(0, 2).join(', ');
  }

  getSectionTitle(): string {
    switch (this.currentSection) {
      case 'home': return '🏠 Welcome to K-Drama Hub';
      case 'watchlist': return '❤️ My Watchlist';
      case 'profile': return '👤 My Profile';
      case 'drama-detail': return '📺 Drama Details';
      default: return '🎭 K-Drama Hub';
    }
  }

  getSectionDescription(): string {
    switch (this.currentSection) {
      case 'home': return 'Discover amazing Korean dramas';
      case 'watchlist': return 'Your saved dramas';
      case 'profile': return 'Manage your account and preferences';
      case 'drama-detail': return 'Drama information and reviews';
      default: return 'Your ultimate destination for Korean dramas';
    }
  }
} 
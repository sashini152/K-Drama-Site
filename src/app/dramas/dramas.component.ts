import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService, User } from '../services/auth.service';
import { DramaService, Drama } from '../services/drama.service';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterModule],
  selector: 'app-dramas',
  templateUrl: './dramas.component.html',
  styleUrls: ['./dramas.component.css']
})
export class DramasComponent implements OnInit {
  currentUser: User | null = null;
  dramas: Drama[] = [];
  filteredDramas: Drama[] = [];
  searchForm: FormGroup;
  selectedGenre = '';
  selectedStatus = '';
  isLoading = false;
  genres = ['All', 'Romance', 'Thriller', 'Comedy', 'Drama', 'Fantasy', 'Historical', 'Legal', 'Crime', 'Slice of Life'];
  statuses = ['All', 'ongoing', 'completed', 'upcoming'];

  constructor(
    private authService: AuthService,
    private dramaService: DramaService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.searchForm = this.fb.group({
      search: ['']
    });
  }

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }
    
    this.loadDramas();
    this.setupSearchListener();
  }

  loadDramas(): void {
    this.isLoading = true;
    this.dramaService.getDramas().subscribe({
      next: (dramas) => {
        this.dramas = dramas;
        this.filteredDramas = dramas;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading dramas:', error);
        this.isLoading = false;
      }
    });
  }

  setupSearchListener(): void {
    this.searchForm.get('search')?.valueChanges.subscribe(searchTerm => {
      this.filterDramas();
    });
  }

  filterDramas(): void {
    let filtered = [...this.dramas];
    const searchTerm = this.searchForm.get('search')?.value?.toLowerCase() || '';

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(drama =>
        drama.title.toLowerCase().includes(searchTerm) ||
        drama.englishTitle.toLowerCase().includes(searchTerm) ||
        drama.genre.some(g => g.toLowerCase().includes(searchTerm)) ||
        drama.cast.some(c => c.toLowerCase().includes(searchTerm))
      );
    }

    // Filter by genre
    if (this.selectedGenre && this.selectedGenre !== 'All') {
      filtered = filtered.filter(drama =>
        drama.genre.some(g => g.toLowerCase() === this.selectedGenre.toLowerCase())
      );
    }

    // Filter by status
    if (this.selectedStatus && this.selectedStatus !== 'All') {
      filtered = filtered.filter(drama => drama.status === this.selectedStatus);
    }

    this.filteredDramas = filtered;
  }

  onGenreChange(): void {
    this.filterDramas();
  }

  onStatusChange(): void {
    this.filterDramas();
  }

  clearFilters(): void {
    this.searchForm.patchValue({ search: '' });
    this.selectedGenre = '';
    this.selectedStatus = '';
    this.filterDramas();
  }

  navigateToDrama(dramaId: number): void {
    this.router.navigate(['/drama', dramaId]);
  }

  navigateToHome(): void {
    this.router.navigate(['/home']);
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

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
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
    return genres.join(', ');
  }

  addToWatchlist(dramaId: number): void {
    if (this.currentUser) {
      this.dramaService.addToWatchlist(dramaId, this.currentUser.id).subscribe({
        next: () => {
          // Update the drama's watchlist count
          const drama = this.dramas.find(d => d.id === dramaId);
          if (drama) {
            drama.watchlistCount++;
          }
        },
        error: (error) => {
          console.error('Error adding to watchlist:', error);
        }
      });
    }
  }
} 
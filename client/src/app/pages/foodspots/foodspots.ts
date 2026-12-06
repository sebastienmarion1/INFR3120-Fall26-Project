import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import {CommonModule} from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

interface FoodSpot {
  _id: string;
  name: string;
  location: string;
  foodType: string;
  priceRange: string;
  rating: number;
}

@Component({
  selector: 'app-foodspots',
  imports: [CommonModule, FormsModule],
  templateUrl: './foodspots.html',
  styleUrls: ['./foodspots.css']
})
export class FoodSpots implements OnInit {
  foodSpots: FoodSpot[] = [];

  loading = true;

  editingFoodSpot: FoodSpot | null = null;
  newFoodSpot = {
    name: '',
    location: '',
    foodType: '',
    priceRange: '',
    rating: 1
  };
  


  apiUrl = 'https://campus-food-guide-backend.onrender.com/foodspots/api';

  constructor(
    private http: HttpClient,
    public auth: AuthService,
    private changeDetector: ChangeDetectorRef
  ) {}

  getAuthHeaders(): HttpHeaders {
    const token = this.auth.getToken();
    return new HttpHeaders({
      Authorization: 'Bearer ' + (token || '')
    });
  }

  ngOnInit(): void {
    this.getFoodSpots();
  }

  getFoodSpots(): void {
    this.loading = true;
    this.http.get<FoodSpot[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.foodSpots = data;
        this.changeDetector.markForCheck();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching food spots:', error);
        this.loading = false;
      }
    });
  }

  addFoodSpot(): void {
    this.http.post<FoodSpot>(this.apiUrl, 
      this.newFoodSpot,
      {
        headers: this.getAuthHeaders()
      }
    ).subscribe({
      next: () => {
        this.getFoodSpots();

        this.newFoodSpot = {
          name: '',
          location: '',
          foodType: '',
          priceRange: '',
          rating: 1
        };
      },
      error: (error) => {
        console.error('Error adding food spot:', error);
      }
    });
  }
  startEdit(foodSpot: FoodSpot): void {
    this.editingFoodSpot = { ...foodSpot };
  }

  saveEdit(): void {
    if (!this.editingFoodSpot) {
      return;
    }

    const id = this.editingFoodSpot._id;

    this.http.put<FoodSpot>(`${this.apiUrl}/${id}`,
      this.editingFoodSpot,
      { headers: this.getAuthHeaders() }
    ).subscribe({
      next: () => {
        this.getFoodSpots();

        this.editingFoodSpot = null;
      },
      error: (error) => {
        console.error('Error updating food spot:', error);
      }
    });
  }
  deleteFoodSpot(foodSpot: FoodSpot): void {
    const confirmed = confirm(`Are you sure you want to delete ${foodSpot.name}?`);

    if (!confirmed) {
      return;
    }

    this.http.delete(`${this.apiUrl}/${foodSpot._id}`, {
      headers: this.getAuthHeaders() }
    ).subscribe({
      next: () => {
        this.getFoodSpots();
      },
      error: (error) => {
        console.error('Error deleting food spot:', error);
      }
    });
  }
}
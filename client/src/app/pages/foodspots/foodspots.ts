import { Component, OnInit } from '@angular/core';
import {CommonModule} from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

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
  newFoodSpot = {
    name: '',
    location: '',
    foodType: '',
    priceRange: '',
    rating: 1
  };
  


  apiUrl = 'http://localhost:3000/foodspots/api';

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    this.getFoodSpots();
  }

  getFoodSpots(): void {
    this.http.get<FoodSpot[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.foodSpots = data;
      },
      error: (error) => {
        console.error('Error fetching food spots:', error);
      }
    });
  }

  addFoodSpot(): void {
    this.http.post<FoodSpot>(this.apiUrl, this.newFoodSpot).subscribe({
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
}
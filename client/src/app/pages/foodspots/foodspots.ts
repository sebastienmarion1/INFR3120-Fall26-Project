import { Component, OnInit } from '@angular/core';
import {CommonModule} from '@angular/common';
import { HttpClient } from '@angular/common/http';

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
  imports: [CommonModule],
  templateUrl: './foodspots.html',
  styleUrls: ['./foodspots.css']
})
export class FoodSpots implements OnInit {
  foodSpots: FoodSpot[] = [];
  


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
}
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-available-rooms',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './available-rooms.html',
  styleUrl: './available-rooms.css'
})
export class AvailableRooms {

  hotelId: number = 0;
  checkIn: string = '';
  checkOut: string = '';
  rooms: any[] = [];

  constructor(private http: HttpClient) {}

  getAvailableRooms() {

    if (!this.hotelId || !this.checkIn || !this.checkOut) {
      alert('Enter HotelId, Check-In and Check-Out dates');
      return;
    }

    const url = `http://localhost:5003/api/rooms/hotel/${this.hotelId}/available?checkIn=${this.checkIn}&checkOut=${this.checkOut}`;

    console.log(url);

    this.http.get<any>(url)
      .subscribe({
        next: (res) => {
          console.log(res);
          this.rooms = res.data;
        },
        error: (err) => {
          console.log(err);
          alert('Failed to load available rooms');
        }
      });
  }
}
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-rooms-by-hotel',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './rooms-by-hotel.html',
  styleUrl: './rooms-by-hotel.css'
})
export class RoomsByHotel {

  hotelId: number = 0;
  rooms: any[] = [];

  constructor(private http: HttpClient) {}

  getRooms() {
    if (!this.hotelId) {
      alert('Please enter Hotel ID');
      return;
    }

    this.http.get<any>(`http://localhost:5003/api/rooms/hotel/${this.hotelId}`)
      .subscribe({
        next: (res) => {
          console.log(res);
          this.rooms = res.data;
        },
        error: (err) => {
          console.log(err);
          alert('Failed to load rooms');
        }
      });
  }
}

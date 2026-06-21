import { Routes } from '@angular/router';
import { Hotels } from './HotelComponents/hotels/hotels';
import { HotelSearch } from './HotelComponents/hotel-search/hotel-search';
import { HotelAmenities } from './HotelComponents/hotel-amenities/hotel-amenities';
import { UpdateHotel } from './HotelComponents/update-hotel/update-hotel';
import { CreateAmenity } from './HotelComponents/create-amenity/create-amenity';
import { UpdateAmenity } from './HotelComponents/update-amenity/update-amenity';
import { DeleteHotel } from './HotelComponents/delete-hotel/delete-hotel';
import { DeleteAmenity } from './HotelComponents/delete-amenity/delete-amenity';
import { CreateHotel } from './HotelComponents/create-hotel/create-hotel';
import { DashboardComponent } from './AuthComponents/dashboard/dashboard/dashboard';
import { LoginComponent } from './AuthComponents/login/login/login';
import { RegisterComponent } from './AuthComponents/register/register/register';
import { RoomsByHotel } from './RoomComponents/rooms-by-hotel/rooms-by-hotel';
import { AvailableRooms } from './RoomComponents/available-rooms/available-rooms';
import { SearchRooms } from './RoomComponents/search-rooms/search-rooms';


export const routes: Routes = [
    {path:'hotels',component:Hotels},
    {path:'hotel-search',component:HotelSearch},
    {path:'create-hotel',component:CreateHotel},
    {path:'update-hotel',component:UpdateHotel},
    {path:'delete-hotel',component:DeleteHotel},
    {path:'hotel-amenities',component:HotelAmenities},
    {path:'create-amenity',component:CreateAmenity},
    {path:'update-amenity',component:UpdateAmenity},
    {path:'delete-amenity',component:DeleteAmenity},
    {path:'dashboard',component:DashboardComponent},
    {path:'',component:LoginComponent},
    {path:'register',component:RegisterComponent},  
    {path:'rooms-by-hotel',component:RoomsByHotel},
    {path:'available-rooms',component:AvailableRooms},
    {path:'search-rooms',component:SearchRooms}
];

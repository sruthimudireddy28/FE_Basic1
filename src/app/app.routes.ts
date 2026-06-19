import { Routes } from '@angular/router';
import { Hotels } from './hotels/hotels';
import { HotelSearch } from './hotel-search/hotel-search';
import { HotelAmenities } from './hotel-amenities/hotel-amenities';
import { UpdateHotel } from './update-hotel/update-hotel';
import { CreateAmenity } from './create-amenity/create-amenity';
import { UpdateAmenity } from './update-amenity/update-amenity';
import { DeleteHotel } from './delete-hotel/delete-hotel';
import { DeleteAmenity } from './delete-amenity/delete-amenity';
import { CreateHotel } from './create-hotel/create-hotel';


export const routes: Routes = [
    {path:'hotels',component:Hotels},
    {path:'hotel-search',component:HotelSearch},
    {path:'create-hotel',component:CreateHotel},
    {path:'update-hotel',component:UpdateHotel},
    {path:'delete-hotel',component:DeleteHotel},
    {path:'hotel-amenities',component:HotelAmenities},
    {path:'create-amenity',component:CreateAmenity},
    {path:'update-amenity',component:UpdateAmenity},
    {path:'delete-amenity',component:DeleteAmenity}   
];

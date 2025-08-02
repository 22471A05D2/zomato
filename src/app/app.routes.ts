import { Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { FoodComponent } from './food/food.component';
import { OrdersComponent } from './orders/orders.component';
import { SignupComponent } from './signup/signup.component';
import { OffersComponent } from './offers/offers.component';
import { VegComponent } from './veg/veg.component';
import { NonVegComponent } from './non-veg/non-veg.component';
import { BreakfastComponent } from './breakfast/breakfast.component';
import { DessertsComponent } from './desserts/desserts.component';



export const routes: Routes = [
    {
        'path':'home',
        component:HomeComponent
    },
    {
        'path':'food',
        component:FoodComponent
    },
    {
        'path':'orders',
        component:OrdersComponent

    },
    {
        'path':'signup',
        component:SignupComponent
    },
    {
        'path':'offers',
        component:OffersComponent
    },
    {
        'path':'veg',
        component:VegComponent
    },
    {
        'path':'non-veg',
        component:NonVegComponent
    },
    {
        'path':'breakfast',
        component:BreakfastComponent
    },
    {
        'path':'desserts',
        component:DessertsComponent
    }
];

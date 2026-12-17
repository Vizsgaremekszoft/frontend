import { Routes } from '@angular/router';
import { ServiceComponent } from './user/service-component/service-component';
import { PriceComponent } from './user/price-component/price-component';
import { AboutComponent } from './user/about-component/about-component';
import { ReviewComponent } from './user/review-component/review-component';
import { ReserveComponent } from './user/reserve-component/reserve-component';
import { HomeComponent } from './user/home-component/home-component';


export const routes: Routes = [
    {path:'',loadComponent:()=>
        import('./user/home-layout-component/home-layout-component')
        .then(m => m.HomeLayoutComponent
        ),
    children:[
    { path:'',redirectTo:'home',pathMatch:'full' },
    { path:'home',component:HomeComponent},
    { path: 'service', component: ServiceComponent },
    { path: 'price', component: PriceComponent },
    { path: 'about', component: AboutComponent },
    { path: 'review', component: ReviewComponent },
    { path: 'reserve', component: ReserveComponent }
    ]
    },
    
];

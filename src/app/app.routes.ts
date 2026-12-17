import { Routes } from '@angular/router';
import { ServiceComponent } from './user/service-component/service-component';
import { PriceComponent } from './user/price-component/price-component';
import { AboutComponent } from './user/about-component/about-component';
import { ReviewComponent } from './user/review-component/review-component';
import { ReserveComponent } from './user/reserve-component/reserve-component';
import { HomeComponent } from './user/home-component/home-component';
import { LoginComponent } from './user/login-component/login-component';
import { AdminHomeComponent } from './admin/admin-home-component/admin-home-component';
import { AdminPriceComponent } from './admin/admin-price-component/admin-price-component';
import { AdminGalleryComponent } from './admin/admin-gallery-component/admin-gallery-component';
import { AdminReserveComponent } from './admin/admin-reserve-component/admin-reserve-component';
import { AdminReviewComponent } from './admin/admin-review-component/admin-review-component';
import { GalleryComponent } from './user/gallery-component/gallery-component';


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
    { path: 'reserve', component: ReserveComponent },
    { path: 'login', component: LoginComponent},
    { path: 'gallery', component:GalleryComponent}
    ]
    },
    {path:'admin',loadComponent:()=>
        import('./admin/admin-layout-component/admin-layout-component')
        .then(m => m.AdminLayoutComponent            
        ),
    children:[
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:AdminHomeComponent},
    {path:'price',component:AdminPriceComponent},
    {path:'gallery',component:AdminGalleryComponent},
    {path:'review',component:AdminReviewComponent},
    {path:'reserve',component:AdminReserveComponent}
    ]
    }

];

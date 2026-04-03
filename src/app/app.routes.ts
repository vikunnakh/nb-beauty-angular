import { Routes } from '@angular/router';
import { MainComponent } from './pages/main/main.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { BlogComponent } from './pages/blog/blog.component';
import { EpilationComponent } from './pages/services/epilation/epilation.component';
import { EyebrownComponent } from './pages/services/eyebrown/eyebrown.component';
import { HairComponent } from './pages/services/hair/hair.component';
import { MakeupComponent } from './pages/services/makeup/makeup.component';
import { NailComponent } from './pages/services/nail/nail.component';
import { HairCareComponent } from './pages/blog/hair-care/hair-care.component';
import { HomeCareComponent } from './pages/blog/home-care/home-care.component';
import { NailCareComponent } from './pages/blog/nail-care/nail-care.component';
import { RegistrationComponent } from './pages/registration/registration.component';
import { AuthComponent } from './pages/auth/auth.component';
import { ProfileComponent } from './pages/profile/profile.component';

export const routes: Routes = [
    { path: '', component: MainComponent }, 
    { path: 'about', component: AboutComponent},
    { path: 'contact', component: ContactComponent},
    { path: 'blog', component: BlogComponent},
    { path: 'services/hair', component: HairComponent},
    { path: 'services/nail', component: NailComponent},
    { path: 'services/eyebrown', component: EyebrownComponent},
    { path: 'services/epilation', component: EpilationComponent},
    { path: 'services/makeup', component: MakeupComponent},
    { path: 'blog/hair-care', component: HairCareComponent},
    { path: 'blog/home-care', component: HomeCareComponent},
    { path: 'blog/nail-care', component: NailCareComponent},
    { path: 'admin', loadChildren: () =>import('./admin/admin.module').then(m => m.AdminModule)},
    { path: 'registration', component: RegistrationComponent},
    { path: 'login', component: AuthComponent},
    { path: 'profile', component: ProfileComponent}

    
];

import { Routes } from '@angular/router';
import { HomeComponent } from './portfolio/home/home.component';
import { ListComponent } from './blog/list/list.component';

export const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'blog', component: ListComponent}
];

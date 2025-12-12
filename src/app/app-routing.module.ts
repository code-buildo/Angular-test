import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DashboardLayoutComponent } from '@shared/components/dashboard-layout/dashboard-layout.component';

const routes: Routes = [
  { path: '', redirectTo: '/entrance', pathMatch: 'full' },
  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    loadChildren: (): any => import('@modules/dashboard/dashboard.module')
      .then((m: typeof import('@modules/dashboard/dashboard.module')) => m.DashboardModule),
  },
  {
    path: 'entrance',
    loadChildren: (): any => import('@modules/entrance/entrance.module')
      .then((m: typeof import('@modules/entrance/entrance.module')) => m.EntranceModule),
  },
  { path: '**', redirectTo: '/' },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {
}

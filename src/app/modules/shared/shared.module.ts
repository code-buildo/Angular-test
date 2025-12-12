import { OverlayModule } from '@angular/cdk/overlay';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { DashboardLayoutComponent } from './components/dashboard-layout/dashboard-layout.component';
import { HeaderComponent } from './components/header/header.component';
import { IncludePipe } from './pipes/include.pipe';

@NgModule({
  declarations: [
    HeaderComponent,
    IncludePipe,
    DashboardLayoutComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule,
    OverlayModule,
  ],
  exports: [
    HeaderComponent,
    IncludePipe,
  ],
})
export class SharedModule {
}

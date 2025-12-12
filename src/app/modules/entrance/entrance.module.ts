import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { EntranceRoutingModule } from './entrance-routing.module';
import { EntranceComponent } from './entrance.component';

@NgModule({
  declarations: [EntranceComponent],
  imports: [
    CommonModule,
    EntranceRoutingModule,
    RouterModule,
  ],
})
export class EntranceModule {
}

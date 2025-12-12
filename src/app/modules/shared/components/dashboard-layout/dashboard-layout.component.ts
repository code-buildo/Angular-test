import { Component, OnInit } from '@angular/core';
import { DashboardService } from '@app/services/dashboard.service';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-dashboard-layout',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.scss'],
})
export class DashboardLayoutComponent implements OnInit {
  public title: string = '';

  constructor(public dashboardService: DashboardService) { }

  public get length(): BehaviorSubject<number> {
    return this.dashboardService.length;
  }

  public ngOnInit(): void { }
}

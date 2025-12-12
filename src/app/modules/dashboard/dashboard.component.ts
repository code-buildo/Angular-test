import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';

import { validateAllFormFields } from '@app/helpers/form-validation.util';
import { DashboardService } from '@app/services/dashboard.service';
import { DashboardLayoutComponent } from '@shared/components/dashboard-layout/dashboard-layout.component';

@Component({
  selector: 'dashboard-modify',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  public form: FormGroup = new FormGroup({
    appointments: new FormArray([
      new FormGroup({
        date: new FormControl(null, Validators.required),
      }),
    ]),
  });

  get appointments(): FormArray {
    return this.form.controls.appointments as FormArray;
  }

  get appointmentsControls(): FormGroup[] {
    return (this.form.controls.appointments as FormArray).controls as FormGroup[];
  }

  constructor(
    public dashboardLayout: DashboardLayoutComponent,
    public dashboardService: DashboardService,
  ) {
    dashboardLayout.title = 'Dashboard';
  }

  public ngOnInit(): void {
  }

  public drop(event: CdkDragDrop<string[]>): void {
    moveItemInArray(this.appointmentsControls, event.previousIndex, event.currentIndex);
  }

  public createAppointment(): void {
    validateAllFormFields(this.form);

    const appointment = new FormGroup({
      date: new FormControl(null, Validators.required),
    });

    this.dashboardService.add();
    this.appointments.push(appointment);
  }

  public deleteAppointment(index: number): void {
    this.dashboardService.remove();
    this.appointments.removeAt(index);
  }
}

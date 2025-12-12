import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class DashboardService {

  private currentLength: BehaviorSubject<number>   = new BehaviorSubject<number>(1);

  get length(): BehaviorSubject<number> {
    return this.currentLength;
  }

  constructor() {
  }

  public add(): void {
    this.currentLength.next(this.length.value + 1);
  }

  public remove(): void {
    this.currentLength.next(this.length.value - 1);
  }

}

import { Component, Input, OnChanges, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit, OnChanges {
  @Input() public title: string = '';
  @Input() public count: number | null = 1;

  constructor() { }

  public ngOnChanges(): void {
  }

  public ngOnInit(): void {
  }
}

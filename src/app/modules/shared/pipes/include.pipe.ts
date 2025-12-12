import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'include' })
export class IncludePipe implements PipeTransform {

  public transform(array: (number | string)[] = [], key: string | number = ''): boolean {
    return array.includes(key);
  }

}

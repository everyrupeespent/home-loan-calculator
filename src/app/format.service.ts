import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FormatService {
  private formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  });

  currency(value: number): string {
    return this.formatter.format(Math.round(value));
  }

  monthName(calendarMonth: number): string {
    const names = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return names[calendarMonth] ?? '';
  }
}

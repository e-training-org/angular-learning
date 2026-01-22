import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'phonePipe',
})
export class PhonePipe implements PipeTransform {
  transform(value: string, ...args: unknown[]): unknown {
    if (!value) return null;

    const numbers = value.replace(/\D/g, '');

    // Format: (123) 456-7890
    if (numbers.length === 10) {
      return `
      (${numbers.substring(0, 3)}) 
      ${numbers.substring(3, 6)}-${numbers.substring(6)}`;
    }

    return value;
  }
}

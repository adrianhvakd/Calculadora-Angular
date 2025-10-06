import { Component, signal } from '@angular/core';
import { Keypad } from './keypad/keypad';
import { Display } from './display/display';

@Component({
  selector: 'app-root',
  imports: [Keypad,Display],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Calculadora');
  public displayv = signal('0');
  public result(value: string): void {
    this.displayv.set(value);
  }
}

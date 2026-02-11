import { Component } from '@angular/core';
import { AccordionComponent } from './components/accordion/accordion.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AccordionComponent],
  template: `
    <h1 style="text-align:center">Accordion in Angular</h1>
    <app-accordion></app-accordion>
  `
})
export class AppComponent {}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface AccordionItem {
  id: string;
  title: string;
  content: string;
  expanded: boolean;
}

@Component({
  selector: 'app-accordion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './accordion.component.html',
  styleUrls: ['./accordion.component.scss']
})
export class AccordionComponent {

  accordionItems: AccordionItem[] = [
    {
      id: 'panel-1',
      title: 'What is Angular?',
      content: 'Angular is a TypeScript-based web framework.',
      expanded: false
    },
    {
      id: 'panel-2',
      title: 'What is Accessibility?',
      content: 'Making applications usable for all users.',
      expanded: false
    },
    {
      id: 'panel-3',
      title: 'Why ARIA?',
      content: 'ARIA helps screen readers understand UI.',
      expanded: false
    }
  ];

  toggle(index: number) {
    this.accordionItems[index].expanded =
      !this.accordionItems[index].expanded;
  }

  closeAllExcept(index: number) {
    this.accordionItems.forEach((item, i) => {
      if (i !== index) item.expanded = false;
    });
  }

  onKeydown(event: KeyboardEvent, index: number) {
    const total = this.accordionItems.length;

    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault();
        this.toggle(index);
        break;

      case 'Escape':
        this.accordionItems[index].expanded = false;
        break;

      case 'ArrowDown':
        event.preventDefault();
        const next = (index + 1) % total;
        document.getElementById(`accordion-btn-${next}`)?.focus();
        break;

      case 'ArrowUp':
        event.preventDefault();
        const prev = (index - 1 + total) % total;
        document.getElementById(`accordion-btn-${prev}`)?.focus();
        break;
    }
  }
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-missing-list',
  standalone: true,
  template: `
    <ul>
      @for (item of items; track item.name) {
        <li>{{ item.name }} — {{ item.category }} — {{ item.priority }}</li>
      }
    </ul>
  `,
})
export class MissingListComponent {
  items = [
    { name: 'حليب المراعي 1 لتر', category: 'الألبان والبيض', priority: 'حرج' },
    { name: 'أرز 5 كجم', category: 'البقالة الجافة', priority: 'عادي' },
    { name: 'سكر 1 كجم', category: 'البقالة الجافة', priority: 'عادي' },
    { name: 'شوفان دوبيلا', category: 'البقالة الجافة', priority: 'عادي' }
  ];
}

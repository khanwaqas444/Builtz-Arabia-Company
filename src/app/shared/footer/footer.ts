import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <div class="footer">
      © 2026 Fintech
    </div>
  `,
  styles: [`
    .footer {
      background: #1e3a5f;
      color: white;
      text-align: center;
      padding: 20px;
    }
  `]
})
export class FooterComponent {}

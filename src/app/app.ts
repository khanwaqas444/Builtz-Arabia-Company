import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,   // 🔥 YE ADD KARO (MOST IMPORTANT)
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']   // 🔥 (plural hona chahiye)
})
export class App {
  protected readonly title = signal('fintech-website');
}

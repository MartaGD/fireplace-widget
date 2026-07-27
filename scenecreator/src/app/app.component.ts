import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Cozy Cabin Scene Creator';

  readonly layers = [
    { name: 'Background', visible: true },
    { name: 'Fireplace', visible: true },
    { name: 'Flames', visible: true },
    { name: 'Decor', visible: true },
    { name: 'Smoke', visible: true }
  ];

  readonly presets = [
    { name: 'Golden Glow', mood: 'Warm and inviting' },
    { name: 'Moonlit Calm', mood: 'Soft and peaceful' },
    { name: 'Holiday Cheer', mood: 'Festive and bright' }
  ];
}

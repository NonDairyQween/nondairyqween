import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.html',
  styleUrl: './main-page.scss',
})
export class MainPageComponent {
  protected readonly rosyPalette = signal(false);

  protected togglePalette(): void {
    this.rosyPalette.update((isRosy) => !isRosy);
  }
}

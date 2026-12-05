import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should render the personal landing page', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-main-page')).toBeTruthy();
    expect(compiled.querySelector('h1')?.textContent).toContain('NonDairyQween');
    expect(compiled.querySelector('nav a[href="#about"]')?.textContent).toContain('About');
  });

  it('should switch between the two color palettes', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const page = compiled.querySelector('.page');
    const toggle = compiled.querySelector('.palette-toggle') as HTMLButtonElement;

    expect(page?.getAttribute('data-palette')).toBe('earthy');
    expect(toggle.getAttribute('aria-pressed')).toBe('false');

    toggle.click();
    fixture.detectChanges();
    expect(page?.getAttribute('data-palette')).toBe('rosy');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');

    toggle.click();
    fixture.detectChanges();
    expect(page?.getAttribute('data-palette')).toBe('earthy');
  });
});

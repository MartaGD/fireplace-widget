import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'Cozy Cabin Scene Creator' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Cozy Cabin Scene Creator');
  });

  it('should render the scene creator heading', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Cozy Cabin Scene Creator');
  });

  it('should render fireplace assets in the preview', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const imageSources = Array.from(compiled.querySelectorAll('img')).map((img) => img.getAttribute('src') || '');

    expect(imageSources.some((src) => src.includes('background.png'))).toBeTrue();
    expect(imageSources.some((src) => src.includes('fireplace.png'))).toBeTrue();
    expect(imageSources.some((src) => src.includes('fire-front.png'))).toBeTrue();
  });
});

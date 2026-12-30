import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the portfolio hero and section navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Suresh Panuganti');
    expect(compiled.querySelector('a[href="#projects"]')?.textContent).toContain('Projects');
    expect(compiled.querySelector('#home .hero-aside')?.textContent).not.toContain('About me');
    expect(compiled.querySelector('#home .hero-portrait img')).toBeTruthy();
    expect(compiled.querySelector('#about .about-photo')).toBeNull();
    expect(compiled.querySelector('#about .about-details')?.textContent).toContain('MPART Technologies');
    expect(compiled.querySelector('a[href="/resume.pdf"]')).toBeTruthy();
    expect(compiled.querySelector('#contact a[href^="mailto:"]')?.getAttribute('href')).toBe(
      'mailto:panugantisuresh09@gmail.com',
    );
    expect(compiled.querySelector('#contact a[href^="tel:"]')?.getAttribute('href')).toBe(
      'tel:9515144754',
    );
    expect(compiled.querySelector('a[aria-label="LinkedIn"]')?.getAttribute('href')).toBe(
      'https://linkedin.com/in/suresh-panuganti-271898229',
    );
  });

  it('should open the mobile navigation and close it after selection', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const menuButton = compiled.querySelector<HTMLButtonElement>('.menu-toggle');

    menuButton?.click();
    fixture.detectChanges();
    expect(menuButton?.getAttribute('aria-expanded')).toBe('true');
    expect(compiled.querySelector('.site-nav')?.classList.contains('nav-open')).toBe(true);

    compiled.querySelector<HTMLAnchorElement>('.site-nav a[href="#projects"]')?.click();
    fixture.detectChanges();
    expect(menuButton?.getAttribute('aria-expanded')).toBe('false');
  });
});

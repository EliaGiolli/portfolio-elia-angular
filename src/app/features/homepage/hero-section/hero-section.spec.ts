import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HeroSection } from './hero-section';

describe('HeroSection', () => {
  let component: HeroSection;
  let fixture: ComponentFixture<HeroSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroSection],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroSection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the title, subtitle, bio paragraph, and code-snippet background image', () => {
    const el = fixture.nativeElement as HTMLElement;
    const bgImg = el.querySelector('.hero-bg');

    expect(el.querySelector('h1')?.textContent).toContain('Elia Giolli');
    expect(el.querySelector('.hero-subtitle')?.textContent).toContain('Angular Front-End Developer');
    expect(el.querySelector('.hero-description')?.textContent?.trim().length).toBeGreaterThan(0);
    expect(bgImg?.getAttribute('src')).toBe('/assets/images/code-snippet.jpg');
    expect(bgImg?.getAttribute('aria-hidden')).toBe('true');
  });

  it('renders links to projects and CV PDF download', () => {
    const links = Array.from(fixture.nativeElement.querySelectorAll('a')) as HTMLAnchorElement[];
    const projectsLink = links.find((a) => a.getAttribute('href') === '/projects');
    const cvLink = links.find((a) => a.hasAttribute('download'));

    expect(projectsLink).toBeTruthy();
    expect(cvLink?.getAttribute('href')).toBe('/Elia_Giolli_CV_Angular_Developer.pdf');
  });
});

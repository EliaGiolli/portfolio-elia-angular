import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { LinkedinCta } from './linkedin-cta';

describe('LinkedinCta', () => {
  let component: LinkedinCta;
  let fixture: ComponentFixture<LinkedinCta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LinkedinCta],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(LinkedinCta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders a button linking to LinkedIn and a button linking to /contacts', () => {
    const hrefs = Array.from(fixture.nativeElement.querySelectorAll('a')).map((a) =>
      (a as HTMLAnchorElement).getAttribute('href'),
    );

    expect(hrefs).toContain('https://linkedin.com/in/eliagiolli');
    expect(hrefs).toContain('/contacts');
  });
});

import { Component, inject } from '@angular/core';
import { SeoService } from '../../core/services/seo.service';
import { CodingSkills } from './coding-skills/coding-skills';
import { HeroSection } from './hero-section/hero-section';
import { LinkedinCta } from './linkedin-cta/linkedin-cta';
import { ProjectsPreview } from './projects-preview/projects-preview';

@Component({
  selector: 'app-homepage',
  imports: [
    HeroSection,
    CodingSkills,
    ProjectsPreview,
    LinkedinCta,
  ],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage {
  private seo = inject(SeoService);

  constructor() {
    this.seo.update({
      title: 'Elia Giolli — Angular Front-End Developer',
      description:
        'Portfolio of Elia Giolli: Angular front-end projects built with Signals, TypeScript, SSR, and accessible UI architecture.',
      path: '/'
    });
  }
}

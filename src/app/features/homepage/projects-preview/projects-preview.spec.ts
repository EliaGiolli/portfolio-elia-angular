import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ProjectsPreview } from './projects-preview';

describe('ProjectsPreview', () => {
  let component: ProjectsPreview;
  let fixture: ComponentFixture<ProjectsPreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectsPreview],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectsPreview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('filters and renders the 3 Angular projects (Shelfspot, Zenith Dashboard, and Portfolio)', () => {
    const names = component.angularProjects().map((p) => p.project_name);

    expect(names).toHaveLength(3);
    expect(names).toEqual(
      expect.arrayContaining(['Shelfspot', 'Zenith Dashboard', 'Portfolio — Angular 21']),
    );
  });

  it('links each project card to its detail route in ProjectsComponent', () => {
    const detailLinks = Array.from(
      fixture.nativeElement.querySelectorAll('app-card-grid a'),
    ).map((a) => (a as HTMLAnchorElement).getAttribute('href'));

    expect(detailLinks).toHaveLength(3);
    for (const project of component.angularProjects()) {
      expect(detailLinks).toContain(`/projects/${project.tech_stack.toLowerCase()}/${project.id}`);
    }
  });
});

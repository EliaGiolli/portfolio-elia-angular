import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CodingSkills } from './coding-skills';

describe('CodingSkills', () => {
  let component: CodingSkills;
  let fixture: ComponentFixture<CodingSkills>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CodingSkills],
    }).compileComponents();

    fixture = TestBed.createComponent(CodingSkills);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders only front-end engineering skills', () => {
    const labels = Array.from(
      fixture.nativeElement.querySelectorAll('.skill-label'),
    ).map((el) => (el as HTMLElement).textContent?.trim());

    expect(labels).toContain('Angular');
    expect(labels).toContain('TypeScript');
    expect(labels).toContain('RxJS');
    expect(labels).not.toContain('Node.js');
    expect(labels).not.toContain('NestJS');
    expect(labels).not.toContain('PostgreSQL');
    expect(labels).not.toContain('MongoDB');
  });
});

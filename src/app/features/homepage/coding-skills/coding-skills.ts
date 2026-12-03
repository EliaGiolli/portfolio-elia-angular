import { Component } from '@angular/core';
import { TooltipDirective } from '../../../core/directives/tooltip.directive';
import { IconComponent } from '../../../shared/components/icon/icon';
import { techLabel } from '../../../shared/types/techMeta';

interface SkillItem {
  slug: string;
  label: string;
}

const FRONTEND_SKILLS: readonly SkillItem[] = [
  'angular',
  'typescript',
  'reactivex',
  'javascript',
  'html5',
  'css',
  'react',
  'nextdotjs',
  'tailwindcss',
  'zod',
].map((slug) => ({ slug, label: techLabel(slug) }));

@Component({
  selector: 'app-coding-skills',
  imports: [IconComponent, TooltipDirective],
  templateUrl: './coding-skills.html',
  styleUrl: './coding-skills.css',
})
export class CodingSkills {
  protected readonly skills = FRONTEND_SKILLS;
}

import { Component, computed, inject } from '@angular/core';
import { ProjectService } from '../../../core/services/project-service.service';
import { TooltipDirective } from '../../../core/directives/tooltip.directive';
import { Button } from '../../../shared/components/button/button';
import { Card } from '../../../shared/components/card/card';
import { CardGrid } from '../../../shared/components/card-grid/card-grid';
import { IconComponent } from '../../../shared/components/icon/icon';
import { techLabel } from '../../../shared/types/techMeta';

@Component({
  selector: 'app-projects-preview',
  imports: [Button, Card, CardGrid, IconComponent, TooltipDirective],
  templateUrl: './projects-preview.html',
  styleUrl: './projects-preview.css',
})
export class ProjectsPreview {
  private projectService = inject(ProjectService);

  protected label = techLabel;

  /** Three Angular projects filtered from ProjectService (Zenith Dashboard, Shelfspot, Portfolio). */
  angularProjects = computed(() =>
    this.projectService.filterProjects({ tech: ['angular'] }).slice(0, 3),
  );
}

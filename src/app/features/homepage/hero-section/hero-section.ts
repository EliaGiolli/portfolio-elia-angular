import { Component } from '@angular/core';
import { Button } from '../../../shared/components/button/button';
import { IconComponent } from '../../../shared/components/icon/icon';

@Component({
  selector: 'app-hero-section',
  imports: [Button, IconComponent],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection {}

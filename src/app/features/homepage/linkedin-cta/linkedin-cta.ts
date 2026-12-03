import { Component } from '@angular/core';
import { Button } from '../../../shared/components/button/button';
import { Card } from '../../../shared/components/card/card';
import { IconComponent } from '../../../shared/components/icon/icon';

@Component({
  selector: 'app-linkedin-cta',
  imports: [Button, Card, IconComponent],
  templateUrl: './linkedin-cta.html',
  styleUrl: './linkedin-cta.css',
})
export class LinkedinCta {}

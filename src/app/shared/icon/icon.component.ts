import { Component, Input } from '@angular/core';

export type IconName =
  | 'leaf'
  | 'sun'
  | 'droplet'
  | 'sprout'
  | 'map-pin'
  | 'clock'
  | 'instagram'
  | 'facebook'
  | 'star'
  | 'google'
  | 'search'
  | 'menu'
  | 'close'
  | 'arrow-right'
  | 'check'
  | 'camera'
  | 'external-link'
  | 'phone'
  | 'message'
  | 'chevron-left'
  | 'chevron-right'
  | 'heart';

@Component({
  selector: 'app-icon',
  standalone: true,
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss',
})
export class IconComponent {
  @Input({ required: true }) name!: IconName;
  @Input() size = 18;
}

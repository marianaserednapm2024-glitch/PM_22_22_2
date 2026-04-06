import { Component, Input } from '@angular/core';
import { Header, Profile } from './header/header';
import { Resume, EducationItem, ExperienceItem } from './resume/resume';

@Component({
  selector: 'app-left-side',
  imports: [Header, Resume],
  templateUrl: './left-side.html',
  styleUrl: './left-side.scss',
})
export class LeftSide {
  @Input() profile!: Profile;
  @Input() education: EducationItem[] = [];
  @Input() experience: ExperienceItem[] = [];
}

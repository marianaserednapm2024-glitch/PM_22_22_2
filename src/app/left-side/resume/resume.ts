import { Component, Input } from '@angular/core';

export interface EducationItem {
  institution: string;
  period: string;
  degree: string;
  description: string;
}

export interface ExperienceItem {
  company: string;
  location: string;
  period: string;
  position: string;
  description: string;
}

@Component({
  selector: 'app-resume',
  imports: [],
  templateUrl: './resume.html',
  styleUrl: './resume.scss',
})
export class Resume {
  @Input() education: EducationItem[] = [];
  @Input() experience: ExperienceItem[] = [];

  public openedSections: Record<string, boolean> = {
    education: true,
    experience: true
  };

  toggleSection(section: string) {
    this.openedSections[section] = !this.openedSections[section];
  }
}

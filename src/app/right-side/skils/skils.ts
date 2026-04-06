import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface SkillItem {
  name: string;
  value: number;
}

export interface LanguageItem {
  name: string;
  value: number;
}

@Component({
  selector: 'app-skils',
  imports: [CommonModule],
  templateUrl: './skils.html',
  styleUrl: './skils.scss',
})
export class Skils {
  @Input() skills: SkillItem[] = [];
  @Input() hobbies: SkillItem[] = [];
  @Input() languages: LanguageItem[] = [];

  getSliderStyle(value: number) {
    return {
      'background': `linear-gradient(to right, #d32f2f ${value}%, #ddd ${value}%)`
    };
  }

  getCircleOffset(value: number) {
    const circumference = 326.7;
    return circumference - (circumference * value) / 100;
  }
}

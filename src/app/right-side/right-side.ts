import { Component, Input } from '@angular/core';
import { References, ReferenceItem } from './references/references';
import { Skils, SkillItem, LanguageItem } from './skils/skils';

@Component({
  selector: 'app-right-side',
  imports: [References, Skils],
  templateUrl: './right-side.html',
  styleUrl: './right-side.scss',
})
export class RightSide {
  @Input() references: ReferenceItem[] = [];
  @Input() profilePhoto: string = 'assets/img.png';
  @Input() skills: SkillItem[] = [];
  @Input() hobbies: SkillItem[] = [];
  @Input() languages: LanguageItem[] = [];
}

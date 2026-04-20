import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LeftSide } from '../left-side/left-side';
import { RightSide } from '../right-side/right-side';
import {AuthService} from '../auth/auth.service';
import { EducationItem, ExperienceItem, ReferenceItem, SkillItem, LanguageItem } from '../model/cv.model';

@Component({
  selector: 'app-cv',
  standalone: true,
  imports: [CommonModule, LeftSide, RightSide],
  templateUrl: './cv.html',
  styleUrl: './cv.scss'
})
export class CvComponent {
  constructor(private auth: AuthService, private router: Router) {}

  logout() {
    this.auth.logout().subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => {
        // навіть якщо сервер не відповів — все одно виходимо
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        this.router.navigate(['/login']);
      }
    });
  }

  education: EducationItem[] = [
    {
      institution: 'Harvard University',
      period: '2015 – 2019',
      degree: 'Bachelor of Design',
      description: 'Studied graphic design, typography and web technologies.'
    },
    {
      institution: 'MIT Online',
      period: '2019 – 2021',
      degree: 'Master of Web Development',
      description: 'Focused on frontend architecture and UX design.'
    }
  ];

  experience: ExperienceItem[] = [
    {
      company: 'Google',
      location: 'New York, USA',
      period: '2021 – Present',
      position: 'Senior UI Designer',
      description: 'Leading design system development and cross-team collaboration.'
    },
    {
      company: 'Freelance',
      location: 'Remote',
      period: '2019 – 2021',
      position: 'Web Designer',
      description: 'Designed and developed websites for various clients worldwide.'
    }
  ];

  references: ReferenceItem[] = [
    {
      name: 'John Smith',
      position: 'Art Director at Google',
      address: '123 Main St, New York',
      tel: '+1-234-567-8900',
      email: 'john.smith@google.com'
    },
    {
      name: 'Sarah Johnson',
      position: 'CEO at DesignCo',
      address: '456 Park Ave, Boston',
      tel: '+1-987-654-3210',
      email: 'sarah@designco.com'
    }
  ];

  skills: SkillItem[] = [
    { name: 'Figma',      value: 90 },
    { name: 'Photoshop',  value: 85 },
    { name: 'Angular',    value: 75 },
    { name: 'CSS / SCSS', value: 80 }
  ];

  hobbies: SkillItem[] = [
    { name: 'Photography', value: 70 },
    { name: 'Traveling',   value: 90 },
    { name: 'Music',       value: 60 }
  ];

  languages: LanguageItem[] = [
    { name: 'English',   value: 95 },
    { name: 'Ukrainian', value: 100 },
    { name: 'German',    value: 40 }
  ];

  profilePhoto = 'assets/img.png';
}

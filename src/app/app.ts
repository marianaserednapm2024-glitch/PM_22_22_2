import { Component, signal } from '@angular/core';
import {LeftSide} from './left-side/left-side';
import {RightSide} from './right-side/right-side';

@Component({
  selector: 'app-root',
  imports: [
    LeftSide,
    RightSide
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  profile = {
    firstName: 'KEVIN C.',
    lastName: 'SILVA',
    address: '769 Prudence Street Lincoln Park, MI 48146',
    phone: '+1-718-310-5588',
    website: 'www.yourwebsite.com'
  };

  education = [
    {
      institution: 'Stanford University',
      period: '2011-2023',
      degree: 'MASTER DEGREE GRADUATE',
      description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."
    },
    {
      institution: 'Chicago University',
      period: '2007-2010',
      degree: 'BACHELOR DEGREE',
      description: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."
    }
  ];

  experience = [
    {
      company: 'Creative Agency',
      location: 'Chicago',
      period: '2020-Present',
      position: 'SENIOR WEB DESIGNER',
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
    },
    {
      company: 'Creative Market',
      location: 'United Kingdom',
      period: '2015-2020',
      position: 'GRAPHIC DESIGNER',
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
    },
    {
      company: 'Marketing Agency',
      location: 'United Kingdom',
      period: '2013-2015',
      position: 'MARKETING MANAGER',
      description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
    }
  ];

  references = [
    {
      name: 'Darwin B. Magana',
      address: '2813 Shobe Lane Mancos, CO.',
      tel: '+1-970-533-3393',
      email: 'www.yourwebsite.com'
    },
    {
      name: 'Robert J. Belvin',
      address: '2119 Fairfax Drive Newark, NJ.',
      tel: '+1-908-987-5103',
      email: 'www.yourwebsite.com'
    }
  ];

  profilePhoto = 'assets/img.png';

  skills = [
    { name: 'Adobe Photoshop', value: 85 },
    { name: 'Adobe Illustrator', value: 75 },
    { name: 'Microsoft Word', value: 90 },
    { name: 'Microsoft PowerPoint', value: 80 },
    { name: 'HTML-5/CSS-3', value: 95 }
  ];

  hobbies = [
    { name: 'Book Reading', value: 70 },
    { name: 'Travelling', value: 85 },
    { name: 'Playing Chess', value: 60 },
    { name: 'Painting', value: 75 },
    { name: 'Graphic Design', value: 80 }
  ];

  languages = [
    { name: 'ENGLISH', value: 95 },
    { name: 'GERMAN', value: 60 },
    { name: 'SPANISH', value: 45 }
  ];
}

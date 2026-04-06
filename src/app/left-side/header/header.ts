import { Component, Input } from '@angular/core';

export interface Profile {
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  website: string;
}

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  @Input() profile!: Profile;

  public isAboutOpen = true;

  toggleAbout() {
    this.isAboutOpen = !this.isAboutOpen;
  }
}

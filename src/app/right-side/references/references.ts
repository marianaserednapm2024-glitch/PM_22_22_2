import { Component, Input } from '@angular/core';

export interface ReferenceItem {
  name: string;
  address: string;
  tel: string;
  email: string;
}

@Component({
  selector: 'app-references',
  imports: [],
  templateUrl: './references.html',
  styleUrl: './references.scss',
})
export class References {
  @Input() references: ReferenceItem[] = [];
  @Input() profilePhoto: string = 'assets/img.png';

  public isReferencesOpen = true;

  toggleReferences() {
    this.isReferencesOpen = !this.isReferencesOpen;
  }
}

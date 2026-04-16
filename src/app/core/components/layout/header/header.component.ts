import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css' // This links to your header-specific CSS
})
export class HeaderComponent {
  // Move it here! 
  // Syntax: @Input() propertyName: type = 'default value';
  @Input() applicationName: string = 'My App'; 
}
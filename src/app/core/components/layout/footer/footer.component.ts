import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  // Allows you to pass the name from a parent component if needed
  @Input() applicationName: string = 'User Management System'; 

  // Adds the current date so the footer can show the year/month
  currentDate: Date = new Date();
}
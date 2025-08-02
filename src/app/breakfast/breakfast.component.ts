import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';



@Component({
  selector: 'app-breakfast',
  standalone: true,
  imports: [MatButtonModule,MatCardModule],
  templateUrl: './breakfast.component.html',
  styleUrl: './breakfast.component.css'
})
export class BreakfastComponent {

}

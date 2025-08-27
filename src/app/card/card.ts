import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../models/user.interface';

@Component({
  selector: 'app-card',
  imports: [FormsModule],
  templateUrl: './card.html',
  styleUrl: './card.css'
})
export class Card {
  user:User = {
    image : "/assets/toto.jpg",
    title:"John",
    age: 6,
    quote: ""
  }


  onButtonClick():void{
    alert(`Bonjour ${this.user.title}, tu as ${this.user.age} ans !`);
  }
}

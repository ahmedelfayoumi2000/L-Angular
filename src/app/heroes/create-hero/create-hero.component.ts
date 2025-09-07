import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { heroModel } from '../../models/heroModel';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
 imports: [FormsModule ,
    CommonModule,

  ],
  selector: 'app-create-hero',
  templateUrl: './create-hero.component.html',
  styleUrls: ['./create-hero.component.css']
})
export class CreateHeroComponent implements OnInit {
    @Output() heroAdded = new EventEmitter<heroModel>();

   name : string = '';
   age :number= 0;
   heroesList: heroModel[] = [];
   gender = 'male';

  constructor() { }

  ngOnInit() {
  }



    onAddNewHero() {
   const hero: heroModel = {
    heroName : this.name,
    heroAge : this.age,
    heroGender : this.gender
   }
   this.heroAdded.emit(hero);


    // this.heroesList.push({
    //   heroName : this.name,
    //   heroAge : this.age,
    //   heroGender : this.gender

    // })
    this.name = '';
    this.age = 0;
  }
}

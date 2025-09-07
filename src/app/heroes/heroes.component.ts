import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { heroModel } from '../models/heroModel';
import { HeroItemComponent } from './hero-item/hero-item.component';
import { CreateHeroComponent } from './create-hero/create-hero.component';

@Component({
  selector: 'app-heroes',
  standalone: true,
  imports: [FormsModule ,
    CommonModule,
    HeroItemComponent,
    CreateHeroComponent
  ],
  templateUrl: './heroes.component.html',
  styleUrl: './heroes.component.css'
})
export class HeroesComponent implements OnInit {

 name : string = '';
 age :number= 0;
 heroesList: heroModel[] = [];
 gender = 'male';

  constructor() {
  }

  ngOnInit() {

    // this.heroesList.push({heroName: 'superMan' , heroAge: 10 })
  }


  onHeroAdded(heroObj: heroModel ){
    this.heroesList.push(heroObj)
  }
  giveMeName() {
    return this.name
  }

  addHero() {
   this.name = 'Ali',
   this.age = 24

  }


  onAddNewHero() {

    this.heroesList.push({
      heroName : this.name,
      heroAge : this.age,
      heroGender : this.gender

    })
    this.name = '';
    this.age = 0;
  }

  getAgeColor() {
    if(this.age > 18) {
      return 'green'
    }
    else {
      return 'red'
    }
}

}

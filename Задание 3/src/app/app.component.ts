import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  form: FormGroup;
  result: any = null;

  constructor(private fb: FormBuilder) {
    this.form = this.makeForm();
  }

  makeForm() {
    return this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      agree: [false, Validators.requiredTrue],
      hobbies: this.fb.array([])
    });
  }

  get hobbies() {
    return this.form.get('hobbies') as FormArray;
  }

  addHobby() {
    this.hobbies.push(new FormControl(''));
  }

  removeHobby(i: number) {
    this.hobbies.removeAt(i);
  }

  send() {
    this.result = this.form.value;
    console.log(this.result);
    this.form = this.makeForm();
  }
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  email = '';
  password = '';
  result: any = null;

  send() {
    this.result = {
      email: this.email,
      password: this.password
    };
    console.log(this.result);
  }
}

import { Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  email = new FormControl('', [Validators.required, Validators.email]);
  password = new FormControl('', [Validators.required, Validators.minLength(6)]);

  result: any = null;

  send() {
    if (this.email.valid && this.password.valid) {
      this.result = {
        email: this.email.value,
        password: this.password.value
      };
      console.log(this.result);
    }
  }
}

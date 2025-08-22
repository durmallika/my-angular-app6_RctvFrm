import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'my-angular-app6_RctvFrm';


// Create the form group
myForm = new FormGroup({
  name: new FormControl('', [Validators.required]),
  email: new FormControl('', [Validators.required, Validators.email]),
  age: new FormControl('', [Validators.min(18)]),
});


// Submit handler
onSubmit() {
  if (this.myForm.valid) {
    console.log('Form Submitted:', this.myForm.value);
  } else {
    console.log('Form Invalid');
  }
}








}

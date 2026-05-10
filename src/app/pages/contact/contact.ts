import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class ContactComponent {

  contactData = {
    name: '',
    email: '',
    message: ''
  };

  onSubmit() {

    console.log(this.contactData);

    alert('Message Sent Successfully!');

    // reset form
    this.contactData = {
      name: '',
      email: '',
      message: ''
    };

  }

}

import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-auth-form',
  templateUrl: './auth-form.component.html',
  styleUrls: ['./auth-form.component.css']
})
export class AuthFormComponent {
  @Input() title: string = '';
  @Output() userCreated = new EventEmitter<any>();

  name: string = '';
  email: string = '';

  saveUser() {
    const data = {
      name: this.name,
      email: this.email
    };

    this.userCreated.emit(data);

    this.name = '';
    this.email = '';
  }
}

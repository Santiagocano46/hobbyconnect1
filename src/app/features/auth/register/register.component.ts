import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common'; // ✅ Agregado

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule, CommonModule], // ✅ Agregado CommonModule
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  username = '';
  email = '';
  password = '';
  error = '';

  register() {
    if (!this.username || !this.email || !this.password) {
      this.error = 'Por favor completa todos los campos';
      return;
    }
    // Aquí iría la lógica de registro
    console.log('Registro con', this.username, this.email, this.password);
  }
}





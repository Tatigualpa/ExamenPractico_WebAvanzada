import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <div style="padding: 2rem; background-color: #f0f9ff; border-radius: 10px; border: 1px solid #bae6fd;">
      <h2 style="color: #0369a1;">🏠 Bienvenido a Home</h2>
      <p style="color: #334155;">Esta es la página principal de tu aplicación Angular.</p>
      <p>¡Si ves esto, el enrutamiento funciona!</p>
    </div>
  `
})
export class HomeComponent {}
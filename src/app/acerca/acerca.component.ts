import { Component } from '@angular/core';

@Component({
  selector: 'app-acerca',
  standalone: true,
  template: `
    <div style="padding: 2rem; background-color: #f0fdf4; border-radius: 10px; border: 1px solid #bbf7d0;">
      <h2 style="color: #15803d;">ℹ️ Acerca de Nosotros</h2>
      <p style="color: #334155;">Somos un equipo aprendiendo a desarrollar SPAs con Angular.</p>
      <p>Este componente se carga dinámicamente.</p>
    </div>
  `
})
export class AcercaComponent {}
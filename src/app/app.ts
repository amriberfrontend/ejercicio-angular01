import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ValidadorEnvio } from './validador-envio';
import { EnvioFactory } from './envio-factory';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ejercicio-angular01');
  validador = inject(ValidadorEnvio);
  envioFactory = inject(EnvioFactory);

}

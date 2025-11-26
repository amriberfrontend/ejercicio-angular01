import { inject, Injectable } from '@angular/core';
import { Envio } from './envio';
import { ValidadorEnvio } from './validador-envio';

@Injectable({
  providedIn: 'root',
})
export class EnvioFactory {
  getNewEnvio(id: string, numero: bigint, precio: number, recibido: boolean): Envio {
    const envio = inject(Envio);
    envio.id = id;
    envio.numero = numero;
    envio.precio = precio;
    envio.recibido = recibido;
    return envio;

  }
}

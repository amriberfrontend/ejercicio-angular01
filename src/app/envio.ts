import { Inject, inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Envio {
  id: string = '';
  numero: bigint = BigInt(0);
  precio: number = 0.0;
  recibido: boolean = false;
  calcularIva(): number {
    return this.precio * 1.21;
  }
}

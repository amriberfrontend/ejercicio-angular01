import { Injectable } from '@angular/core';
import { Validador } from './validador';

@Injectable({
  providedIn: 'root',
})
export class ValidadorEnvio implements Validador {
  private condicion: RegExp = /[A-H]{2}[0-9]{2}[I-Z]{2}/;
  valor: string = '';
  validar(): boolean {
    return this.condicion.test(this.valor);
  }

}

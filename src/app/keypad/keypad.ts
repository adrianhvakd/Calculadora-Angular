import { Component, output } from '@angular/core';

@Component({
  selector: 'app-keypad',
  imports: [],
  templateUrl: './keypad.html',
  styleUrl: './keypad.css'
})
export class Keypad {
  
  public resultChange = output<string>();
  private valorActual = '0';
  private valorAnterior = '0';
  private operacion = '';
  private debeResetear = false;
  private ultimoNumero = '0';
  private repitiendo = false;

  public ingresarNumero(numero: string): void {
    if(this.repitiendo){
      this.valorActual = '0';
      this.valorAnterior = '0';
      this.repitiendo = false;
      this.operacion = '';
    }

    if (this.debeResetear) {
      this.valorActual = numero;
      this.debeResetear = false;
      this.ultimoNumero = '0';
    } else {
      if (this.valorActual === '0') {
        this.valorActual = numero;
      } else {
        this.valorActual += numero;
      }
    }
    this.resultChange.emit(this.valorActual);
  }

  public establecerOperacion(op: string): void {
    if (this.repitiendo) {
      this.repitiendo = false;
      this.ultimoNumero = '0';
    }
    
    if (this.operacion && !this.debeResetear) {
      this.calcular();
    }
    
    this.operacion = op;
    this.valorAnterior = this.valorActual;
    this.debeResetear = true;
    this.ultimoNumero = '0';
  }

  public obtenerResultado(): void {
    if (!this.operacion) return;
    
    if (this.ultimoNumero !== '0') {
      this.valorAnterior = this.valorActual;
      this.valorActual = this.ultimoNumero;
    } else {
      this.ultimoNumero = this.valorActual;
    }
    
    this.calcular();
    this.repitiendo = true;
  }

  private calcular(): void {
    const anterior = parseFloat(this.valorAnterior);
    const actual = parseFloat(this.valorActual);
    let resultado = 0;
    
    switch (this.operacion) {
      case '+':
        resultado = anterior + actual;
        break;
      case '-':
        resultado = anterior - actual;
        break;
      case 'x':
        resultado = anterior * actual;
        break;
      case '/':
        if (actual === 0) {
          this.limpiar();
          alert('No se puede dividir entre 0');
          return;
        }
        resultado = anterior / actual;
        break;
      default:
        return;
    }

    this.valorActual = this.formatearResultado(resultado);
    this.valorAnterior = this.valorActual;
    this.debeResetear = true;

    this.resultChange.emit(this.valorActual);
  }

  public ingresarDecimal(): void {
    if (this.debeResetear) {
      this.valorActual = '0.';
      this.debeResetear = false;
      this.ultimoNumero = '0';
      this.resultChange.emit(this.valorActual);
      return;
    }

    if (!this.valorActual.includes('.')) {
      this.valorActual += '.';
      this.resultChange.emit(this.valorActual);
    }
  }

  public borrarUltimoDigito(): void {
    if (this.valorActual.length > 1) {
      this.valorActual = this.valorActual.slice(0, -1);
    } else {
      this.valorActual = '0';
    }
    this.resultChange.emit(this.valorActual);
  }

  public limpiar(): void {
    this.valorActual = '0';
    this.valorAnterior = '0';
    this.operacion = '';
    this.debeResetear = false;
    this.ultimoNumero = '0';
    this.repitiendo = false;
    this.resultChange.emit(this.valorActual);
  }

  private formatearResultado(valor: number): string {
    if (Number.isInteger(valor)) {
      return valor.toString();
    }
    return parseFloat(valor.toFixed(8)).toString();
  }
}
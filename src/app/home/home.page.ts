import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistoryModalComponent } from './history-modal.component';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  ToastController,
  ModalController,
} from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [CommonModule,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton]
})
export class HomePage {

  display: string = '0';
  previousValue: string = '';

  firstOperand: number | null = null;
  operator: string | null = null;
  waitingForSecondOperand: boolean = false;

  history: string[] = [];

  constructor(
    private toastController: ToastController,
    private modalController: ModalController
  ) {}

  appendDigit(digit: string) {
    if (this.waitingForSecondOperand) {
      this.display = digit;
      this.waitingForSecondOperand = false;
      return;
    }

    this.display = this.display === '0' ? digit : this.display + digit;
  }

  appendDecimal() {
    if (this.waitingForSecondOperand) {
      this.display = '0.';
      this.waitingForSecondOperand = false;
      return;
    }

    if (!this.display.includes('.')) {
      this.display += '.';
    }
  }

  chooseOperator(operator: string) {
    const inputValue = parseFloat(this.display);

    if (this.firstOperand === null) {
      this.firstOperand = inputValue;
    } else if (this.operator && !this.waitingForSecondOperand) {
      const result = this.performCalculation(
        this.firstOperand,
        inputValue,
        this.operator
      );

      if (result === null) {
        return;
      }

      this.display = String(result);
      this.firstOperand = result;
    }

    this.operator = operator;
    this.waitingForSecondOperand = true;
    this.previousValue = `${this.display} ${this.getOperatorSymbol(operator)}`;
  }

  calculate() {
    if (this.firstOperand === null || this.operator === null) {
      return;
    }

    const secondOperand = parseFloat(this.display);
    const firstOperand = this.firstOperand;
    const operator = this.operator;

    const result = this.performCalculation(
      firstOperand,
      secondOperand,
      operator
    );

    if (result === null) {
      return;
    }

    const expression = `${firstOperand} ${this.getOperatorSymbol(operator)} ${secondOperand} = ${result}`;

    this.display = String(result);
    this.previousValue = expression;
    this.history.unshift(expression);

    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecondOperand = true;
  }

  performCalculation(a: number, b: number, operator: string): number | null {
    let result: number;

    switch (operator) {
      case '+':
        result = a + b;
        break;

      case '-':
        result = a - b;
        break;

      case '*':
        result = a * b;
        break;

      case '/':
        if (b === 0) {
          this.showToast('No se puede dividir entre cero.');
          return null;
        }
        result = a / b;
        break;

      case '^':
        result = Math.pow(a, b);
        break;

      default:
        return null;
    }

    if (!Number.isFinite(result)) {
      this.showToast('El resultado no es válido.');
      return null;
    }

    return Number.parseFloat(result.toPrecision(12));
  }

  squareRoot() {
    const value = parseFloat(this.display);

    if (value < 0) {
      this.showToast('No se puede calcular la raíz de un número negativo.');
      return;
    }

    const result = Math.sqrt(value);
    const expression = `√${value} = ${result}`;

    this.display = String(Number.parseFloat(result.toPrecision(12)));
    this.previousValue = expression;
    this.history.unshift(expression);

    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecondOperand = true;
  }

  clear() {
    this.display = '0';
    this.previousValue = '';
    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecondOperand = false;
  }

  deleteDigit() {
    if (this.waitingForSecondOperand) {
      return;
    }

    if (this.display.length > 1) {
      this.display = this.display.slice(0, -1);
    } else {
      this.display = '0';
    }

    if (this.display === '-') {
      this.display = '0';
    }
  }

  getOperatorSymbol(operator: string): string {
    switch (operator) {
      case '+': return '+';
      case '-': return '−';
      case '*': return '×';
      case '/': return '÷';
      case '^': return '^';
      default: return operator;
    }
  }

  async showToast(message: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 2500,
      position: 'bottom'
    });

    await toast.present();
  }

  async showHistory() {
    if (this.history.length === 0) {
    await this.showToast('Todavía no hay operaciones en el historial.');
    return;
  }

  const modal = await this.modalController.create({
    component: HistoryModalComponent,
    componentProps: {
      history: this.history
    },
    breakpoints: [0, 0.5, 0.85],
    initialBreakpoint: 0.85
  });

  await modal.present();
  }
}


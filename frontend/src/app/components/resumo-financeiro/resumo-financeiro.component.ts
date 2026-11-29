import { Component, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ResumoFinanceiro } from '../../models/movimentacao.model';

// Componente filho que exibe os totais de receitas, despesas e saldo
@Component({
  selector: 'app-resumo-financeiro',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <section class="resumo-grid">
      <div class="card card-receita">
        <span class="label">Total de Receitas</span>
        <strong class="valor">{{ resumo().totalReceitas | currency : 'BRL' }}</strong>
      </div>

      <div class="card card-despesa">
        <span class="label">Total de Despesas</span>
        <strong class="valor">{{ resumo().totalDespesas | currency : 'BRL' }}</strong>
      </div>

      <!-- Muda a cor do saldo dependendo se é positivo ou negativo -->
      <div
        class="card"
        [class.card-saldo-positivo]="resumo().saldo >= 0"
        [class.card-saldo-negativo]="resumo().saldo < 0"
      >
        <span class="label">Saldo Atual</span>
        <strong class="valor">{{ resumo().saldo | currency : 'BRL' }}</strong>
      </div>
    </section>
  `,
  styles: `
    .resumo-grid {
      display: flex;
      gap: 12px;
      margin-bottom: 16px;
    }

    .card {
      flex: 1;
      border: 1px solid #999;
      padding: 8px;
    }

    .label {
      display: block;
      font-size: 13px;
    }

    .card-receita .valor { color: green; }
    .card-despesa .valor { color: red; }
    .card-saldo-positivo .valor { color: blue; }
    .card-saldo-negativo .valor { color: darkred; }
  `,
})
export class ResumoFinanceiroComponent {
  // Recebe o objeto de resumo enviado pelo componente App
  readonly resumo = input.required<ResumoFinanceiro>();
}

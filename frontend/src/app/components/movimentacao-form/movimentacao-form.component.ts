import { Component, effect, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CATEGORIAS, Movimentacao, TipoMovimentacao } from '../../models/movimentacao.model';

// Componente filho responsável pelo formulário de cadastro e edição
@Component({
  selector: 'app-movimentacao-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="panel">
      <h2>{{ movimentacaoEdicao() ? 'Editar Movimentação' : 'Nova Movimentação' }}</h2>

      <form (ngSubmit)="onSubmit()" #formRef="ngForm" class="form-grid">
        <div class="field">
          <label for="descricao">Descrição</label>
          <input
            id="descricao"
            name="descricao"
            type="text"
            required
            maxlength="120"
            placeholder="Ex.: Salário mensal, Supermercado..."
            [(ngModel)]="descricao"
          />
        </div>

        <div class="field">
          <label for="tipo">Tipo</label>
          <select id="tipo" name="tipo" required [(ngModel)]="tipo">
            <option value="receita">Receita (Entrada)</option>
            <option value="despesa">Despesa (Saída)</option>
          </select>
        </div>

        <div class="field">
          <label for="categoria">Categoria</label>
          <select id="categoria" name="categoria" required [(ngModel)]="categoria">
            @for (cat of categorias; track cat.nome) {
              <option [value]="cat.nome">{{ cat.nome }}</option>
            }
          </select>
        </div>

        <div class="field">
          <label for="valor">Valor (R$)</label>
          <input
            id="valor"
            name="valor"
            type="number"
            step="0.01"
            min="0.01"
            required
            placeholder="0,00"
            [(ngModel)]="valor"
          />
        </div>

        <div class="field">
          <label for="data">Data</label>
          <input id="data" name="data" type="date" required [(ngModel)]="data" />
        </div>

        <div class="actions">
          <button type="submit" [disabled]="formRef.invalid">
            {{ movimentacaoEdicao() ? 'Salvar Alterações' : 'Registrar Movimentação' }}
          </button>

          @if (movimentacaoEdicao()) {
            <button type="button" (click)="onCancelar()">Cancelar</button>
          }
        </div>
      </form>
    </section>
  `,
  styles: `
    .panel {
      border: 1px solid #999;
      padding: 12px;
    }

    .field {
      margin-bottom: 8px;
    }

    label {
      display: block;
    }

    .actions {
      display: flex;
      gap: 8px;
    }
  `,
})
export class MovimentacaoFormComponent {
  // Recebe uma movimentação do App quando o usuário clica em "Editar"
  readonly movimentacaoEdicao = input<Movimentacao | null>(null);

  // Envia os dados preenchidos de volta para o App salvar na API
  readonly salvar = output<Omit<Movimentacao, '_id'>>();
  readonly cancelarEdicao = output<void>();

  readonly categorias = CATEGORIAS;

  // Campos ligados aos inputs do formulário via [(ngModel)]
  descricao = '';
  tipo: TipoMovimentacao = 'despesa';
  categoria = 'Alimentação';
  valor: number | null = null;
  data = this.obterDataHoje();

  constructor() {
    // Sempre que movimentacaoEdicao mudar, preenche ou limpa os campos
    effect(() => {
      const edicao = this.movimentacaoEdicao();

      if (edicao) {
        this.descricao = edicao.descricao;
        this.tipo = edicao.tipo;
        this.categoria = edicao.categoria;
        this.valor = edicao.valor;
        this.data = edicao.data ? edicao.data.slice(0, 10) : this.obterDataHoje();
      } else {
        this.resetarFormulario();
      }
    });
  }

  // Valida os campos e envia o objeto pronto para o componente App
  onSubmit(): void {
    if (!this.descricao.trim() || !this.valor || this.valor <= 0 || !this.data) {
      return;
    }

    this.salvar.emit({
      descricao: this.descricao.trim(),
      tipo: this.tipo,
      categoria: this.categoria,
      valor: Number(this.valor),
      data: `${this.data}T12:00:00.000Z`,
    });

    // Se for um novo cadastro, limpa o formulário para o próximo registro
    if (!this.movimentacaoEdicao()) {
      this.resetarFormulario();
    }
  }

  onCancelar(): void {
    this.resetarFormulario();
    this.cancelarEdicao.emit();
  }

  // Volta o formulário para os valores iniciais
  private resetarFormulario(): void {
    this.descricao = '';
    this.tipo = 'despesa';
    this.categoria = 'Alimentação';
    this.valor = null;
    this.data = this.obterDataHoje();
  }

  // Retorna a data atual no formato AAAA-MM-DD (esperado pelo input type="date")
  private obterDataHoje(): string {
    return new Date().toISOString().slice(0, 10);
  }
}

import { Component, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CATEGORIAS, Movimentacao, obterConfigCategoria } from '../../models/movimentacao.model';

@Component({
  selector: 'app-movimentacao-lista',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, FormsModule],
  template: `
    <section class="panel">
      <div class="header-lista">
        <h2>Movimentações</h2>

        <div class="filtros">
          <select
            aria-label="Filtrar por tipo"
            [ngModel]="filtroTipo()"
            (ngModelChange)="alterarFiltroTipo.emit($event)"
          >
            <option value="">Todos os tipos</option>
            <option value="receita">Apenas Receitas</option>
            <option value="despesa">Apenas Despesas</option>
          </select>

          <select
            aria-label="Filtrar por categoria"
            [ngModel]="filtroCategoria()"
            (ngModelChange)="alterarFiltroCategoria.emit($event)"
          >
            <option value="">Todas as categorias</option>
            @for (cat of categorias; track cat.nome) {
              <option [value]="cat.nome">{{ cat.nome }}</option>
            }
          </select>
        </div>
      </div>

      @if (movimentacoes().length === 0) {
        <p class="vazio">Nenhuma movimentação encontrada para os filtros selecionados.</p>
      } @else {
        <div class="lista">
          @for (item of movimentacoes(); track item._id) {
            @let catConfig = obterCategoria(item.categoria);
            <article class="item" [style.border-left-color]="catConfig.cor">
              <div class="item-info">
                <div class="item-topo">
                  <strong class="descricao">{{ item.descricao }}</strong>
                  <span
                    class="badge"
                    [style.color]="catConfig.cor"
                    [style.background-color]="catConfig.corFundo"
                  >
                    {{ item.categoria }}
                  </span>
                </div>
                <span class="meta">
                  {{ item.data | date : 'dd/MM/yyyy' }} •
                  {{ item.tipo === 'receita' ? 'Entrada' : 'Saída' }}
                </span>
              </div>

              <div class="item-acoes">
                <span
                  class="valor"
                  [class.valor-receita]="item.tipo === 'receita'"
                  [class.valor-despesa]="item.tipo === 'despesa'"
                >
                  {{ item.tipo === 'receita' ? '+' : '-' }}
                  {{ item.valor | currency : 'BRL' }}
                </span>

                <div class="botoes">
                  <button type="button" class="btn-editar" (click)="editar.emit(item)">
                    Editar
                  </button>
                  <button type="button" class="btn-excluir" (click)="excluir.emit(item._id!)">
                    Excluir
                  </button>
                </div>
              </div>
            </article>
          }
        </div>
      }
    </section>
  `,
  styles: `
    .panel {
      border: 1px solid #999;
      padding: 12px;
    }

    .filtros {
      display: flex;
      gap: 8px;
      margin-bottom: 12px;
    }

    .item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border: 1px solid #ccc;
      border-left: 5px solid #666;
      padding: 8px;
      margin-bottom: 8px;
    }

    .badge {
      font-size: 12px;
      padding: 2px 6px;
      margin-left: 6px;
    }

    .meta {
      display: block;
      font-size: 12px;
      color: #555;
    }

    .item-acoes {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .valor-receita { color: green; font-weight: bold; }
    .valor-despesa { color: red; font-weight: bold; }
  `,
})
export class MovimentacaoListaComponent {
  readonly movimentacoes = input.required<Movimentacao[]>();
  readonly filtroCategoria = input<string>('');
  readonly filtroTipo = input<string>('');

  readonly alterarFiltroCategoria = output<string>();
  readonly alterarFiltroTipo = output<string>();
  readonly editar = output<Movimentacao>();
  readonly excluir = output<string>();

  readonly categorias = CATEGORIAS;

  obterCategoria(nome: string) {
    return obterConfigCategoria(nome);
  }
}

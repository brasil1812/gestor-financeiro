import {
  Component,
  ElementRef,
  OnDestroy,
  effect,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import Chart from 'chart.js/auto';
import { Movimentacao, obterConfigCategoria } from '../../models/movimentacao.model';

// Componente bônus: desenha um gráfico de pizza agrupando os valores por categoria
@Component({
  selector: 'app-grafico-categorias',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="panel">
      <h2>Gráfico por Categoria</h2>

      <!-- Permite escolher se o gráfico mostra despesas, receitas ou todas -->
      <select
        aria-label="Tipo exibido no gráfico"
        [ngModel]="tipoGrafico()"
        (ngModelChange)="tipoGrafico.set($event)"
      >
        <option value="despesa">Despesas</option>
        <option value="receita">Receitas</option>
        <option value="todos">Todas</option>
      </select>

      @if (!possuiDados()) {
        <p>Cadastre movimentações para visualizar o gráfico de pizza.</p>
      }

      <!-- Elemento HTML onde o Chart.js desenha o gráfico -->
      <canvas #chartCanvas [class.oculto]="!possuiDados()"></canvas>
    </section>
  `,
  styles: `
    .panel {
      border: 1px solid #999;
      padding: 12px;
    }

    canvas {
      max-height: 240px;
    }

    .oculto {
      display: none;
    }
  `,
})
export class GraficoCategoriasComponent implements OnDestroy {
  // Lista completa de movimentações recebida do componente App
  readonly movimentacoes = input.required<Movimentacao[]>();

  // Filtro interno do gráfico (padrão: despesas)
  readonly tipoGrafico = signal<'despesa' | 'receita' | 'todos'>('despesa');
  readonly possuiDados = signal(false);

  // Referência ao <canvas #chartCanvas> no HTML
  private readonly chartCanvas = viewChild<ElementRef<HTMLCanvasElement>>('chartCanvas');
  private chartInstance: Chart | null = null;

  constructor() {
    // Reexecuta automaticamente quando a lista ou o filtro do gráfico muda
    effect(() => {
      const lista = this.movimentacoes();
      const tipo = this.tipoGrafico();
      const canvasRef = this.chartCanvas();

      if (!canvasRef) {
        return;
      }

      // Filtra por despesa, receita ou mantém tudo
      const filtradas =
        tipo === 'todos' ? lista : lista.filter((item) => item.tipo === tipo);

      // Soma o valor total de cada categoria
      const totaisPorCategoria = new Map<string, number>();
      for (const item of filtradas) {
        const valorAtual = totaisPorCategoria.get(item.categoria) ?? 0;
        totaisPorCategoria.set(item.categoria, valorAtual + item.valor);
      }

      const labels = Array.from(totaisPorCategoria.keys());
      const valores = Array.from(totaisPorCategoria.values());
      const cores = labels.map((cat) => obterConfigCategoria(cat).cor);

      this.possuiDados.set(labels.length > 0);
      this.atualizarGrafico(canvasRef.nativeElement, labels, valores, cores);
    });
  }

  // Destrói o gráfico antigo (se existir) e cria um novo com os dados atualizados
  private atualizarGrafico(
    canvas: HTMLCanvasElement,
    labels: string[],
    valores: number[],
    cores: string[]
  ): void {
    if (this.chartInstance) {
      this.chartInstance.destroy();
      this.chartInstance = null;
    }

    if (labels.length === 0) {
      return;
    }

    this.chartInstance = new Chart(canvas, {
      type: 'pie',
      data: {
        labels,
        datasets: [
          {
            data: valores,
            backgroundColor: cores,
            borderColor: '#ffffff',
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
          },
        },
      },
    });
  }

  // Libera o gráfico da memória ao destruir o componente
  ngOnDestroy(): void {
    this.chartInstance?.destroy();
  }
}

import { Component, OnInit, inject, signal } from '@angular/core';
import { Movimentacao, ResumoFinanceiro } from './models/movimentacao.model';
import { MovimentacaoService } from './services/movimentacao.service';
import { ResumoFinanceiroComponent } from './components/resumo-financeiro/resumo-financeiro.component';
import { MovimentacaoFormComponent } from './components/movimentacao-form/movimentacao-form.component';
import { MovimentacaoListaComponent } from './components/movimentacao-lista/movimentacao-lista.component';
import { GraficoCategoriasComponent } from './components/grafico-categorias/grafico-categorias.component';

// Componente principal (Pai): centraliza o estado e a comunicação com a API
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ResumoFinanceiroComponent,
    MovimentacaoFormComponent,
    MovimentacaoListaComponent,
    GraficoCategoriasComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  // Injeta o serviço que conversa com a API Node.js
  private readonly movimentacaoService = inject(MovimentacaoService);

  // Estados reativos (signals): quando mudam, a tela atualiza sozinha
  readonly movimentacoes = signal<Movimentacao[]>([]); // lista exibida (pode estar filtrada)
  readonly todasMovimentacoes = signal<Movimentacao[]>([]); // lista completa usada no gráfico
  readonly resumo = signal<ResumoFinanceiro>({
    totalReceitas: 0,
    totalDespesas: 0,
    saldo: 0,
  });

  // Filtros selecionados pelo usuário
  readonly filtroCategoria = signal<string>('');
  readonly filtroTipo = signal<string>('');

  // Guarda o item que está sendo editado (ou null quando é um novo cadastro)
  readonly movimentacaoEdicao = signal<Movimentacao | null>(null);

  // Mensagem de erro caso a API esteja fora do ar
  readonly erro = signal<string | null>(null);

  // Executado automaticamente quando a tela carrega
  ngOnInit(): void {
    this.carregarDados();
  }

  // Busca lista filtrada, lista completa (para o gráfico) e o resumo de saldo na API
  carregarDados(): void {
    this.erro.set(null);

    this.movimentacaoService
      .listar(this.filtroCategoria(), this.filtroTipo())
      .subscribe({
        next: (dados) => this.movimentacoes.set(dados),
        error: () =>
          this.erro.set(
            'Não foi possível conectar à API. Verifique se o backend Node.js está rodando na porta 3000.'
          ),
      });

    this.movimentacaoService.listar().subscribe({
      next: (dados) => this.todasMovimentacoes.set(dados),
    });

    this.movimentacaoService.obterResumo().subscribe({
      next: (resumo) => this.resumo.set(resumo),
    });
  }

  // Atualiza o filtro de categoria e recarrega a lista da API
  aoAlterarFiltroCategoria(categoria: string): void {
    this.filtroCategoria.set(categoria);
    this.carregarDados();
  }

  // Atualiza o filtro de tipo (receita/despesa) e recarrega a lista da API
  aoAlterarFiltroTipo(tipo: string): void {
    this.filtroTipo.set(tipo);
    this.carregarDados();
  }

  // Recebe os dados do formulário e decide entre atualizar (PUT) ou criar (POST)
  aoSalvarMovimentacao(dados: Omit<Movimentacao, '_id'>): void {
    const edicao = this.movimentacaoEdicao();

    if (edicao?._id) {
      // Modo edição -> chama PUT /api/movimentacoes/:id
      this.movimentacaoService.atualizar(edicao._id, dados).subscribe({
        next: () => {
          this.movimentacaoEdicao.set(null);
          this.carregarDados();
        },
        error: () => this.erro.set('Erro ao atualizar a movimentação.'),
      });
    } else {
      // Modo cadastro -> chama POST /api/movimentacoes
      this.movimentacaoService.criar(dados).subscribe({
        next: () => this.carregarDados(),
        error: () => this.erro.set('Erro ao cadastrar a movimentação.'),
      });
    }
  }

  // Coloca o item selecionado no modo edição para preencher o formulário
  aoEditar(movimentacao: Movimentacao): void {
    this.movimentacaoEdicao.set(movimentacao);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Sai do modo edição e limpa o formulário
  aoCancelarEdicao(): void {
    this.movimentacaoEdicao.set(null);
  }

  // Confirma com o usuário e chama DELETE /api/movimentacoes/:id
  aoExcluir(id: string): void {
    if (!confirm('Deseja realmente excluir esta movimentação?')) {
      return;
    }

    this.movimentacaoService.remover(id).subscribe({
      next: () => {
        if (this.movimentacaoEdicao()?._id === id) {
          this.movimentacaoEdicao.set(null);
        }
        this.carregarDados();
      },
      error: () => this.erro.set('Erro ao excluir a movimentação.'),
    });
  }
}

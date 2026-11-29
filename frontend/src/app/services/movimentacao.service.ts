import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Movimentacao, ResumoFinanceiro } from '../models/movimentacao.model';

// Serviço responsável por fazer todas as requisições HTTP para a API Node.js
@Injectable({
  providedIn: 'root',
})
export class MovimentacaoService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api/movimentacoes';

  // GET /api/movimentacoes -> busca a lista (com filtros opcionais na URL)
  listar(categoria?: string, tipo?: string): Observable<Movimentacao[]> {
    let params = new HttpParams();

    if (categoria) {
      params = params.set('categoria', categoria);
    }
    if (tipo) {
      params = params.set('tipo', tipo);
    }

    return this.http.get<Movimentacao[]>(this.apiUrl, { params });
  }

  // GET /api/movimentacoes/resumo -> busca total de receitas, despesas e saldo
  obterResumo(): Observable<ResumoFinanceiro> {
    return this.http.get<ResumoFinanceiro>(`${this.apiUrl}/resumo`);
  }

  // POST /api/movimentacoes -> envia uma nova movimentação para salvar no banco
  criar(movimentacao: Omit<Movimentacao, '_id'>): Observable<Movimentacao> {
    return this.http.post<Movimentacao>(this.apiUrl, movimentacao);
  }

  // PUT /api/movimentacoes/:id -> atualiza uma movimentação existente pelo ID
  atualizar(id: string, movimentacao: Omit<Movimentacao, '_id'>): Observable<Movimentacao> {
    return this.http.put<Movimentacao>(`${this.apiUrl}/${id}`, movimentacao);
  }

  // DELETE /api/movimentacoes/:id -> remove uma movimentação pelo ID
  remover(id: string): Observable<{ mensagem: string; id: string }> {
    return this.http.delete<{ mensagem: string; id: string }>(`${this.apiUrl}/${id}`);
  }
}

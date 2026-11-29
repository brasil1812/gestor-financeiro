import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';

// Registra o formato brasileiro para moedas (R$) e datas (dd/MM/yyyy)
registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Habilita o HttpClient para o serviço consumir a API Node.js
    provideHttpClient(),
    // Define o idioma padrão do Angular como português do Brasil
    { provide: LOCALE_ID, useValue: 'pt-BR' },
  ],
};

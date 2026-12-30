import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // withComponentInputBinding() : les paramètres de route (ex. :id) arrivent
    // directement dans les input() du composant (remplace ActivatedRoute)
    provideRouter(routes, withComponentInputBinding()),
    // Ch6 : rend HttpClient disponible pour l'injection (withFetch = API fetch du navigateur)
    provideHttpClient(withFetch())
  ]
};

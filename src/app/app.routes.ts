import { Routes } from '@angular/router';
import { MisProyectos } from './features/mis-proyectos/mis-proyectos';
import { SobreMi } from './features/sobre-mi/sobre-mi';
import { HomeComponent } from './features/home/home';


export const routes: Routes = [
{path: 'proyectos', component: MisProyectos  },
{path: 'sobremi', component: SobreMi },
{path: 'datos', component: SobreMi },
{path: '**', component: HomeComponent  },
];

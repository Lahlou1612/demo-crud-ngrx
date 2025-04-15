import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ClientComponent} from "./client/client.component";
import {ClientNgrxComponent} from "./client-ngrx/client-ngrx.component";

const routes: Routes = [
  { path: 'client-ngrx', component: ClientNgrxComponent },
  { path: 'client', component: ClientComponent },
  { path: '', redirectTo: '', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

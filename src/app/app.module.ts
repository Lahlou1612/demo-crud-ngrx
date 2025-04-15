import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ClientComponent } from './client/client.component';
import {HttpClientModule} from "@angular/common/http";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import { ClientNgrxComponent } from './client-ngrx/client-ngrx.component';
import { StoreModule } from '@ngrx/store';
import {clientReducer} from "./store/client.reducer";
import {ClientEffects} from "./store/client.effects";
import { EffectsModule } from '@ngrx/effects';
import {StoreDevtoolsModule} from "@ngrx/store-devtools";



@NgModule({
  declarations: [
    AppComponent,
    ClientComponent,
    ClientNgrxComponent
  ],
  imports: [
    CommonModule,
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    StoreModule.forRoot({ client: clientReducer }),
    EffectsModule.forRoot([ClientEffects]),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

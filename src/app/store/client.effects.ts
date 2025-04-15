import {Injectable} from "@angular/core";
import {ClientService} from "../service/client.service";
import {Actions, createEffect, ofType} from "@ngrx/effects";
import {catchError, map, mergeMap, of} from 'rxjs';
import * as ClientActions from './client.action';


@Injectable()
export class ClientEffects {

  constructor(private actions$: Actions, private clientService: ClientService) {
  }

  loadClients$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ClientActions.loadClients),
      mergeMap(() =>
        this.clientService.getAllClients().pipe(
          map(clients => ClientActions.loadClientsSuccess({clients})),
          catchError(error => of(ClientActions.loadClientsFailure({error})))
        )
      )
    )
  );

  createClient$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ClientActions.createClient),
      mergeMap(action =>
        this.clientService.createClient(action.client).pipe(
          map(client => ClientActions.createClientSuccess({client})),
          catchError(error => of(ClientActions.createClientFailure({error})))
        )
      )
    )
  );

  updateClient$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ClientActions.updateClient),
      mergeMap(action =>
        this.clientService.updateClient(action.client).pipe(
          map(() => ClientActions.updateClientSuccess({client: action.client})),
          catchError(error => of(ClientActions.updateClientFailure({error})))
        )
      )
    )
  );

  deleteClient$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ClientActions.deleteClient),
      mergeMap(action =>
        this.clientService.deleteClient(action.id).pipe(
          map(() => ClientActions.deleteClientSuccess({id: action.id})),
          catchError(error => of(ClientActions.deleteClientFailure({error})))
        )
      )
    )
  );
}

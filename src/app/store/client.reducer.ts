import {Client} from "../model/client";
import {createReducer, on} from "@ngrx/store";
import * as ClientActions from './client.action';


export interface ClientState {
  clients: Client[];
  loading: boolean;
  error: any;
}

export const initialState: ClientState = {
  clients: [],
  loading: false,
  error: null
};

export const clientReducer = createReducer(
  initialState,

  // Load Clients
  on(ClientActions.loadClients, (state) => ({ ...state, loading: true })),
  on(ClientActions.loadClientsSuccess, (state, { clients }) => ({ ...state, clients, loading: false })),
  on(ClientActions.loadClientsFailure, (state, { error }) => ({ ...state, error, loading: false })),

  // Create Client
  on(ClientActions.createClientSuccess, (state, { client }) => ({ ...state, clients: [...state.clients, client] })),

  // Update Client
  on(ClientActions.updateClientSuccess, (state, { client }) => ({
    ...state,
    clients: state.clients.map(c => c.id === client.id ? client : c)
  })),

  // Delete Client
  on(ClientActions.deleteClientSuccess, (state, { id }) => ({
    ...state,
    clients: state.clients.filter(c => c.id !== id)
  }))
);

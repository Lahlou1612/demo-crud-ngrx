import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {selectAllClients} from "../store/client.selectors";
import {Store} from "@ngrx/store";
import * as ClientActions from "../store/client.action";
import {Client} from "../model/client";

@Component({
  selector: 'app-client-ngrx',
  templateUrl: './client-ngrx.component.html',
  styleUrls: ['./client-ngrx.component.css']
})
export class ClientNgrxComponent implements OnInit {
  clients$ = this.store.select(selectAllClients);
  displayedClients: Client[] = [];
  clientForm: FormGroup;
  isEditMode = false;
  currentClientId?: number;
  searchId: number | null = null;

  public readonly controlsNames = {
    firstname: 'firstname',
    lastname: 'lastname',
    email: 'email',
    adresse: 'adresse'
  };

  constructor(private store: Store, private fb: FormBuilder) {
    this.clientForm = this.fb.group({
      firstname: ['', Validators.required],
      lastname: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      adresse: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.store.dispatch(ClientActions.loadClients());

    this.clients$.subscribe(clients => {
      this.displayedClients = clients;
    });
  }

  saveClient(): void {
    const clientData = this.clientForm.value;

    if (this.isEditMode && this.currentClientId != null) {
      const updatedClient: Client = {
        id: this.currentClientId,
        ...clientData
      };
      this.store.dispatch(ClientActions.updateClient({client: updatedClient}));
    } else {
      this.store.dispatch(ClientActions.createClient({client: clientData}));
    }

    this.resetForm();
  }

  editClient(client: Client): void {
    this.clientForm.patchValue(client);
    this.isEditMode = true;
    this.currentClientId = client.id;
  }

  deleteClient(id: number): void {
    this.store.dispatch(ClientActions.deleteClient({id}));
  }

  filterClientsById(): void {
    if (this.searchId != null) {
      this.clients$.subscribe(clients => {
        const client = clients.find(c => c.id === this.searchId);
        this.displayedClients = client ? [client] : [];
      });
    } else {
      this.clients$.subscribe(clients => {
        this.displayedClients = clients;
      });
    }
  }

  clearSearch(): void {
    this.searchId = null;
    this.clients$.subscribe(clients => {
      this.displayedClients = clients;
    });
  }

  resetForm(): void {
    this.clientForm.reset();
    this.isEditMode = false;
    this.currentClientId = undefined;
  }
}

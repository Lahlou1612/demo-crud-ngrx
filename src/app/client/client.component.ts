import {Component, OnDestroy, OnInit} from '@angular/core';
import {ClientService} from "../service/client.service";
import {Client} from "../model/client";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Subject} from "rxjs";
import Swal from 'sweetalert2';

@Component({
  selector: 'app-client',
  templateUrl: './client.component.html',
  styleUrls: ['./client.component.css']
})
export class ClientComponent implements OnInit, OnDestroy {
  private readonly destroy$: Subject<void> = new Subject<void>();

  clients: Client[] = [];
  filteredClients: Client[] = [];
  clientForm!: FormGroup;
  isEditMode = false;
  currentClientId?: number;
  searchId: number | null = null;
  lignes: any[] = [];

  public readonly controlsNames = {
    firstname: 'firstname',
    lastname: 'lastname',
    email: 'email',
    adresse: 'adresse'
  };

  constructor(private clientService: ClientService, private readonly fb: FormBuilder) {
  }

  ngOnInit(): void {
    this.initForm();
    this.loadClients();
    this.clientService.lireJson().subscribe(data => {
      this.lignes = data;
    });
  }

  private initForm(): void {
    this.clientForm = this.fb.group({
      [this.controlsNames?.firstname]: ['', Validators.required],
      [this.controlsNames?.lastname]: ['', Validators.required],
      [this.controlsNames?.email]: ['', [Validators.required, Validators.email]],
      [this.controlsNames?.adresse]: ['', Validators.required],
    });
  }

  loadClients(): void {
    this.clientService.getAllClients().subscribe(data => {
      this.clients = data;
      this.filteredClients = [...this.clients];
    });
  }

  saveClient(): void {
    const clientData = this.clientForm.value;

    if (this.isEditMode && this.currentClientId != null) {
      const updatedClient: Client = {
        id: this.currentClientId,
        ...clientData
      };
      this.clientService.updateClient(updatedClient).subscribe(() => {
        this.loadClients();
        this.resetForm();
        Swal.fire({
          icon: 'success',
          title: 'Client modifié',
          text: '✅ Le client a été modifié avec succès.',
          confirmButtonColor: '#3085d6'
        });
      });
    } else {
      this.clientService.createClient(clientData).subscribe(() => {
        this.loadClients();
        this.resetForm();
        Swal.fire({
          icon: 'success',
          title: 'Client ajouté',
          text: '✅ Le client a été ajouté avec succès.',
          confirmButtonColor: '#3085d6'
        });
      });
    }
  }

  editClient(client: Client): void {
    this.clientForm.patchValue(client);
    this.isEditMode = true;
    this.currentClientId = client.id;
  }

  deleteClient(id: number): void {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: "⚠️ Cette action est irréversible.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer!',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.clientService.deleteClient(id).subscribe(() => {
          this.loadClients();
          Swal.fire({
            icon: 'success',
            title: 'Supprimé',
            text: '🗑️ Le client a été supprimé avec succès.',
            confirmButtonColor: '#3085d6'
          });
        });
      }
    });
  }

  resetForm(): void {
    this.clientForm.reset();
    this.isEditMode = false;
    this.currentClientId = undefined;
  }

  filterClientsById(): void {
    if (this.searchId != null) {
      this.clientService.getClientById(this.searchId).subscribe(client => {
        this.filteredClients = client ? [client] : [];
      });
    } else {
      this.filteredClients = [...this.clients];
    }
  }

  clearSearch(): void {
    this.searchId = null;
    this.filteredClients = [...this.clients];
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}

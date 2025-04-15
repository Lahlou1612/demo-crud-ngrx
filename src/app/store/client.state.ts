import {Client} from "../model/client";

export const ClientKey = 'client';

export type ClientState = Client | null

export const InitialClientState: ClientState = null;

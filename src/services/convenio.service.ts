

import { Convenio } from "../../types";

const API_BASE_URL = 'https://localhost:7105/api';

export const convenioService = {
    async getAll(): Promise<Convenio[]> {
        const response = await fetch(`${API_BASE_URL}/convenios`);
        if (!response.ok) {
            throw new Error('Error al obtener los convenios');
        }
        return response.json();
    },

    async getById(id: string): Promise<Convenio> {
        const ac = new AbortController();
        const response = await fetch(`${API_BASE_URL}/convenios/${id}`);
        if (!response.ok) {
            throw new Error(`Error al obtener el convenio con ID ${id}`);
        }
        return response.json();
    }
};

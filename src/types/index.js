export interface Cliente {
  id?: number;
  name: string;
  cpf: string;
  telefone: string;
}

export interface Veiculo {
  id: number;
  placa: string;
  modelo: string;
  marca: string;
  status: 'DISPONIVEL' | 'ALUGADO' | 'MANUTENCAO';
  tipoVeiculoId: number;
}

export interface Aluguel {
  id?: number;
  clienteId: number;
  veiculoId: number;
  dataInicio: string; // Formato dd/MM/yyyy como no seu DTO
  taxaFixa: number;
  status?: string;
}
export class CreatePokemonDto {
  readonly id: number;
  readonly name: string;
  readonly captured?: boolean; // opcional, default falso
}
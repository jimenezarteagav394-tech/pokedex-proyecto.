import { Controller, Get, Post, Patch, Body, Param } from '@nestjs/common';
import { PokemonService } from './pokemon.service';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { Pokemon } from './entities/pokemon.entity';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}


  @Post('bulk')
async bulkCreate(@Body() pokemons: CreatePokemonDto[]) {
  return this.pokemonService.createMany(pokemons);
}

  // Crear un Pokémon
  @Post()
  async create(@Body() createPokemonDto: CreatePokemonDto): Promise<Pokemon> {
    return this.pokemonService.create(createPokemonDto);
  }

  // Listar todos los Pokémon
  @Get()
  async findAll(): Promise<Pokemon[]> {
    return this.pokemonService.findAll();
  }

  // Listar solo los capturados
  @Get('captured')
  async findCaptured(): Promise<Pokemon[]> {
    return this.pokemonService.findCaptured();
  }

  // Capturar un Pokémon
  @Patch('capture/:id')
  async capture(@Param('id') id: string): Promise<Pokemon | null> {
    return this.pokemonService.capture(Number(id));
  }

  // Liberar un Pokémon
  @Patch('release/:id')
  async release(@Param('id') id: string): Promise<Pokemon | null> {
    return this.pokemonService.release(Number(id));
  }
}
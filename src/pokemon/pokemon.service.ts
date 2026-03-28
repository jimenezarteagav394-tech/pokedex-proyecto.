import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Pokemon, PokemonDocument } from './entities/pokemon.entity';
import { CreatePokemonDto } from './dto/create-pokemon.dto';

@Injectable()
export class PokemonService {
  constructor(
    @InjectModel(Pokemon.name) private readonly pokemonModel: Model<PokemonDocument>,
  ) {}

  async createMany(pokemons: CreatePokemonDto[]) {
  return await this.pokemonModel.insertMany(pokemons);
}

  async create(createPokemonDto: CreatePokemonDto): Promise<Pokemon> {
    return await this.pokemonModel.create(createPokemonDto);
  }

  async findAll(): Promise<Pokemon[]> {
    return await this.pokemonModel.find().exec();
  }

  async findCaptured(): Promise<Pokemon[]> {
    return await this.pokemonModel.find({ captured: true }).exec();
  }

  async capture(id: number): Promise<Pokemon | null> {
    return await this.pokemonModel.findOneAndUpdate(
      { id },
      { captured: true },
      { new: true },
    );
  }

  async release(id: number): Promise<Pokemon | null> {
    return await this.pokemonModel.findOneAndUpdate(
      { id },
      { captured: false },
      { new: true },
    );
  }
}
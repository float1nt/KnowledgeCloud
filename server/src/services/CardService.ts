import { AppError } from "../errors/AppError.js";
import type { CardRepository } from "../models/repositories/CardRepository.js";

export class CardService {
  constructor(private readonly repository: CardRepository) {}

  list() {
    return this.repository.findAll();
  }

  async getById(id: string) {
    const card = await this.repository.findById(id);
    if (!card) {
      throw new AppError("CARD_NOT_FOUND", "Knowledge card not found", 404);
    }
    return card;
  }
}

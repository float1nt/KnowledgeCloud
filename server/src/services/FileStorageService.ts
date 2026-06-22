import { readFile } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { AppError } from "../errors/AppError.js";

export class FileStorageService {
  private readonly root: string;

  constructor(storageRoot: string) {
    this.root = resolve(storageRoot);
  }

  resolveMetadataPath(metadataPath: string) {
    const relative = metadataPath.replace(/^storage[\\/]/, "");
    return this.safeResolve(relative);
  }

  safeResolve(relativePath: string) {
    const target = resolve(this.root, relativePath);
    if (target !== this.root && !target.startsWith(`${this.root}${sep}`)) {
      throw new AppError("INVALID_STORAGE_PATH", "Invalid storage path", 400);
    }
    return target;
  }

  async readText(path: string) {
    try {
      return await readFile(path, "utf8");
    } catch (error) {
      throw new AppError("HTML_FILE_NOT_FOUND", "Document content not found", 404, error);
    }
  }

  async readBuffer(path: string) {
    try {
      return await readFile(path);
    } catch (error) {
      throw new AppError("ASSET_NOT_FOUND", "Document asset not found", 404, error);
    }
  }
}

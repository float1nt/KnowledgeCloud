type LogLevel = "info" | "warn" | "error";

export class LogService {
  write(level: LogLevel, event: string, payload: Record<string, unknown> = {}) {
    const line = JSON.stringify({
      level,
      event,
      timestamp: new Date().toISOString(),
      ...payload
    });
    const stream = level === "error" ? process.stderr : process.stdout;
    stream.write(`${line}\n`);
  }

  info(event: string, payload?: Record<string, unknown>) {
    this.write("info", event, payload);
  }

  warn(event: string, payload?: Record<string, unknown>) {
    this.write("warn", event, payload);
  }

  error(event: string, payload?: Record<string, unknown>) {
    this.write("error", event, payload);
  }
}

import { Socket } from "net";

export class Response {
  private socket: Socket;
  private statusCode: number = 200;
  private headers: Record<string, string> = { Connection: "close" };

  constructor(socket: Socket) {
    this.socket = socket;
  }

  public status(code: number) {
    this.statusCode = code;
    return this; // Returning 'this enables chaining
  }

  // To add custom headers (like cookies or cache)
  public setHeader(key: string, value: string) {
    this.headers[key] = value;
    return this; // Returning 'this enables chaining
  }

  public send(body: string = "") {
    this.setHeader("Content-Length", Buffer.byteLength(body).toString());

    let rawResponse = `HTTP/1.1 ${this.statusCode} OK\r\n`;

    for (const [key, value] of Object.entries(this.headers)) {
      rawResponse += `${key}: ${value}\r\n`;
    }

    rawResponse += `\r\n${body}`;

    // Send the information back and close the connection
    this.socket.write(rawResponse);
    this.socket.end();
  }

  public json(data: any) {
    this.setHeader("Content-Type", "application/json");
    this.send(JSON.stringify(data));
  }
}

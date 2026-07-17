export class Request {
  public method: string;
  public path: string;
  public headers: Record<string, string> = {};
  public body: string;

  constructor(rawRequestString: string) {
    // Splits headers from the body
    const [headerPart, bodyPart] = rawRequestString.split("\r\n\r\n");

    // Parse the first line
    const lines = headerPart.split("\r\n");
    const [method, path] = lines[0].split(" ");
    this.method = method;

    // Separate the path from query variables (if there are any)
    this.path = path.split("?")[0];

    this.body = bodyPart || "";

    // Save all the headers
    for (let i = 1; i < headerPart.length; i++) {
      const [key, ...rest] = lines[i].split(":");
      if (key) {
        this.headers[key.toLowerCase()] = rest.join(": ");
      }
    }
  }
}

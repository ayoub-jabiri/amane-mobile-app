import { parseApiUrl } from "./constants";

describe("parseApiUrl", () => {
  it("accepts https and drops trailing and duplicate slashes", () => {
    expect(parseApiUrl(" https://api.example.ma//api/v1/ ", false)).toBe("https://api.example.ma/api/v1");
  });

  it("refuses plain http outside local development", () => {
    expect(parseApiUrl("http://api.example.ma/api/v1", true)).toBeNull();
    expect(parseApiUrl("http://192.168.1.20:8000/api/v1", false)).toBeNull();
  });

  it("allows plain http to a local host in development", () => {
    expect(parseApiUrl("http://10.0.2.2:8000/api/v1", true)).toBe("http://10.0.2.2:8000/api/v1");
    expect(parseApiUrl("http://localhost:8000/api/v1", true)).toBe("http://localhost:8000/api/v1");
  });

  it("refuses empty values, credentials, query strings and garbage", () => {
    expect(parseApiUrl(undefined, true)).toBeNull();
    expect(parseApiUrl("  ", true)).toBeNull();
    expect(parseApiUrl("https://user:pass@api.example.ma", false)).toBeNull();
    expect(parseApiUrl("https://api.example.ma/api?x=1", false)).toBeNull();
    expect(parseApiUrl("not a url", false)).toBeNull();
  });
});

import { GET } from "@/app/api/profile/route";

describe("GET /api/profile", () => {
  it("returns a JSON response with name and age", async () => {
    const response = await GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toHaveProperty("name");
    expect(data).toHaveProperty("age");
  });

  it("returns the correct name value", async () => {
    const response = await GET();
    const data = await response.json();
    expect(data.name).toBe("Roman");
  });

  it("returns the correct age value", async () => {
    const response = await GET();
    const data = await response.json();
    expect(data.age).toBe(35);
  });
});

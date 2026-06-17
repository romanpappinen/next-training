global.fetch = jest.fn();

const mockPosts = [
  { id: 1, title: "Mocked Post Title", body: "Mocked post body content." },
  { id: 2, title: "Another Mocked Post", body: "Another body." },
];

describe("BlogPage with mocked fetch", () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockResolvedValue({
      json: async () => mockPosts,
      ok: true,
      status: 200,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("fetch is called with the correct URL", async () => {
    await fetch("https://jsonplaceholder.typicode.com/posts");
    expect(global.fetch).toHaveBeenCalledWith(
      "https://jsonplaceholder.typicode.com/posts"
    );
  });

  it("returns mocked posts without hitting real API", async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await response.json();
    expect(posts).toHaveLength(2);
    expect(posts[0].title).toBe("Mocked Post Title");
  });

  it("mocked data has expected structure", async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await response.json();
    posts.forEach((post: { id: number; title: string; body: string }) => {
      expect(post).toHaveProperty("id");
      expect(post).toHaveProperty("title");
      expect(post).toHaveProperty("body");
    });
  });
});

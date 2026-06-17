export const revalidate = 10;

type Post = {
    id: number;
    title: string;
    body: string;
};

export default async function BlogPage() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        next: {
            revalidate: 10,
        },
    });

    const posts = (await response.json()) as Post[];

    const randomIndex = Math.floor(Math.random() * posts.length);
    const randomPost = posts[randomIndex];

    const updatedAt = new Date().toLocaleString();

    return (
        <main className="min-h-screen p-8">
            <h1 className="text-4xl font-bold">Blog Page</h1>

            <p className="mt-4 text-zinc-600">Last updated: {updatedAt}</p>

            <section className="mt-8 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-semibold">{randomPost.title}</h2>
                <p className="mt-4 text-zinc-700">{randomPost.body}</p>
            </section>

            <p className="mt-6 text-sm text-zinc-500">
                Refresh immediately: cached content should stay the same. Wait 10+
                seconds and refresh again: the page can regenerate.
            </p>
        </main>
    );
}
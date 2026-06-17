type Post = {
    id: number;
    title: string;
};

export default async function PagesPage() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        next: {
            revalidate: 60,
        },
    });

    const posts = (await response.json()) as Post[];

    return (
        <main className="min-h-screen p-8">
            <h1 className="text-4xl font-bold">Posts</h1>

            <ul className="mt-6 list-disc space-y-2 pl-6">
                {posts.slice(0, 10).map((post) => (
                    <li key={post.id} className="text-lg">
                        {post.title}
                    </li>
                ))}
            </ul>
        </main>
    );
}
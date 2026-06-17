export const revalidate = 30;

type Post = {
    id: number;
    title: string;
};

type User = {
    id: number;
    name: string;
    email: string;
};

async function getStaticPosts() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
        next: {
            revalidate: 30,
        },
    });

    return (await response.json()) as Post[];
}

async function getDynamicUser() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1", {
        cache: "no-store",
    });

    return (await response.json()) as User;
}

export default async function HybridPage() {
    const posts = await getStaticPosts();
    const user = await getDynamicUser();

    const dynamicRenderedAt = new Date().toLocaleString();

    return (
        <main className="min-h-screen p-8">
            <h1 className="text-4xl font-bold">Hybrid Page</h1>

            <section className="mt-8 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-semibold">Static / ISR Section</h2>
                <p className="mt-2 text-zinc-600">
                    This section uses cached fetch with revalidate.
                </p>

                <ul className="mt-4 list-disc space-y-2 pl-6">
                    {posts.slice(0, 5).map((post) => (
                        <li key={post.id}>{post.title}</li>
                    ))}
                </ul>
            </section>

            <section className="mt-8 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-semibold">Dynamic / SSR Section</h2>
                <p className="mt-2 text-zinc-600">
                    This section uses <code>cache: "no-store"</code>.
                </p>

                <div className="mt-4">
                    <p className="font-medium">User Dashboard</p>
                    <p>Name: {user.name}</p>
                    <p>Email: {user.email}</p>
                    <p className="mt-3 text-sm text-zinc-500">
                        Dynamic rendered at: {dynamicRenderedAt}
                    </p>
                </div>
            </section>
        </main>
    );
}
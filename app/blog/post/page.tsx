export default function BlogPostPage() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-8">
            <h1 className="text-4xl font-bold">My First Blog Post</h1>
            <p className="max-w-xl text-center text-lg text-zinc-600">
                This is custom content from a nested route in the Next.js app directory.
            </p>
        </main>
    );
}
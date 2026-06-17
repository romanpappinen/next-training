import Link from "next/link";

export default function Navigation() {
    return (
        <nav className="w-full border-b border-zinc-200 bg-white px-8 py-4 dark:border-zinc-800 dark:bg-black">
            <ul className="flex gap-6 text-sm font-medium">
                <li>
                    <Link href="/" className="hover:underline">
                        Home
                    </Link>
                </li>

                <li>
                    <Link href="/about" className="hover:underline">
                        About
                    </Link>
                </li>

                <li>
                    <Link href="/blog/post" className="hover:underline">
                        Blog Post
                    </Link>
                </li>
            </ul>
        </nav>
    );
}
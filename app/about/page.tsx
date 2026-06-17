export default function AboutPage() {
    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
                <h1>About this course</h1>
                <p>You can write anything you want here</p>
                <a
                    className="flex h-12 w-full text-center mt-3 items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
                    href="/"
                >
                    Go to Main page
                </a>
        </div>
    );
}

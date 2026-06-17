import Image from "next/image";
import styles from "./final.module.css";

const views = [
    {
        num: 1,
        title: "Home",
        route: "/final",
        desc: "Course overview and project description. A static server component with no data fetching.",
    },
    {
        num: 2,
        title: "Calculator",
        route: "/final/calculator",
        desc: 'Client component using useState to manage display value, pending operator, and operand. Supports +, −, ×, ÷.',
    },
    {
        num: 3,
        title: "Text editor",
        route: "/final/editor",
        desc: "Controlled textarea with transformation buttons. Live word, character, and line counts update on every keystroke via onChange.",
    },
    {
        num: 4,
        title: "Quiz",
        route: "/final/quiz",
        desc: "Three multiple-choice questions in a static array. Answers held in state, evaluated on submit with per-question feedback.",
    },
];

export default function FinalHome() {
    return (
        <main className={styles.page}>
            <h1 className={styles.h1}>Next.js Course — Final Project</h1>
            <p className={styles.muted}>
                This project demonstrates key concepts from the course: React components, client-side state
                management, App Router, API routes, ISR/SSR/SSG rendering strategies, CSS Modules, Tailwind,
                and testing with Jest and Playwright.
            </p>

            <Image
                src="/next.svg"
                alt="Next.js logo"
                width={80}
                height={80}
                className={styles.logo}
            />

            <div className={styles.viewList}>
                {views.map(({ num, title, route, desc }) => (
                    <div key={num} className={styles.viewCard}>
                        <div className={styles.viewNum}>{num}</div>
                        <div>
                            <h2 className={styles.h2}>
                                {title}
                                <span className={styles.viewRoute}>{route}</span>
                            </h2>
                            <p className={styles.viewDesc}>{desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}
import styles from "./AppLayout.module.css";

type AppLayoutProps = {
    children: React.ReactNode;
};

export default function AppLayout({ children }: AppLayoutProps) {
    return (
        <div className={styles.container}>
            <div className={styles.content}>{children}</div>
        </div>
    );
}
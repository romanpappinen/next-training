import styles from "./ProfileCard.module.css";
import { useTheme } from "../contexts/ThemeContext";

type ProfileCardProps = {
    name: string;
    role: string;
    bio: string;
    avatarColor: string;
};

export default function ProfileCard({
                                        name,
                                        role,
                                        bio,
                                        avatarColor,
                                    }: ProfileCardProps) {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const initials = name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .toUpperCase();

    return (
        <article
            className={`${styles.card} ${
                isDark
                    ? "bg-black text-white border-white"
                    : "bg-white text-black border-black"
            }`}
        >
            <div className={styles.header}>
                <div
                    className={`${styles.avatar} ${
                        isDark ? "text-black" : "text-white"
                    }`}
                    style={{ backgroundColor: avatarColor }}
                >
                    {initials}
                </div>

                <div>
                    <h2 className={styles.name}>{name}</h2>
                    <p className={isDark ? "text-white" : "text-black"}>{role}</p>
                </div>
            </div>

            <p className={isDark ? "mt-4 text-white" : "mt-4 text-black"}>{bio}</p>
        </article>
    );
}
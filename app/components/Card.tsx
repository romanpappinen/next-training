type CardProps = {
    title: string;
    description: string;
    backgroundColor: string;
};

export default function Card({
                                 title,
                                 description,
                                 backgroundColor,
                             }: CardProps) {
    const isDark = backgroundColor === "#000000";

    return (
        <div
            style={{ backgroundColor }}
            className={`rounded-xl border p-6 shadow-md ${
                isDark ? "border-white text-white" : "border-black text-black"
            }`}
        >
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="mt-2">{description}</p>
        </div>
    );
}
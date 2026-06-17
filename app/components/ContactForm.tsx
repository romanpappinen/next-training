"use client";

import { FormEvent, useState } from "react";
import { useTheme } from "../contexts/ThemeContext";

type ApiResponse = {
    success?: boolean;
    message?: string;
    error?: string;
};

export default function ContactForm() {
    const { theme } = useTheme();
    const isDark = theme === "dark";

    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [responseMessage, setResponseMessage] = useState("");
    const [isError, setIsError] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setIsLoading(true);
        setResponseMessage("");
        setIsError(false);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    message,
                }),
            });

            const data = (await response.json()) as ApiResponse;

            if (!response.ok) {
                setIsError(true);
                setResponseMessage(data.error || "Something went wrong.");
                return;
            }

            setIsError(false);
            setResponseMessage(data.message || "Message sent successfully.");
            setName("");
            setMessage("");
        } catch {
            setIsError(true);
            setResponseMessage("Failed to send message.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className={`flex max-w-md flex-col gap-4 rounded-xl border p-6 shadow-md ${
                isDark
                    ? "border-white bg-black text-white"
                    : "border-black bg-white text-black"
            }`}
        >
            <h2 className="text-2xl font-bold">Contact Form</h2>

            <label className="flex flex-col gap-2">
                <span className="font-medium">Name</span>
                <input
                    className={`rounded-md border px-3 py-2 ${
                        isDark
                            ? "border-white bg-black text-white placeholder:text-white"
                            : "border-black bg-white text-black placeholder:text-black"
                    }`}
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Enter your name"
                />
            </label>

            <label className="flex flex-col gap-2">
                <span className="font-medium">Message</span>
                <textarea
                    className={`min-h-28 rounded-md border px-3 py-2 ${
                        isDark
                            ? "border-white bg-black text-white placeholder:text-white"
                            : "border-black bg-white text-black placeholder:text-black"
                    }`}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Enter your message"
                />
            </label>

            <button
                type="submit"
                disabled={isLoading}
                className={`rounded-md border px-4 py-2 font-semibold disabled:cursor-not-allowed disabled:opacity-60 ${
                    isDark
                        ? "border-white bg-white text-black"
                        : "border-black bg-black text-white"
                }`}
            >
                {isLoading ? "Sending..." : "Send Message"}
            </button>

            {responseMessage && (
                <p className={isError ? "text-red-500" : "text-green-500"}>
                    {responseMessage}
                </p>
            )}
        </form>
    );
}
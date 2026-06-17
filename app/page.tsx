"use client";

import AppLayout from "./components/AppLayout";
import Alert from "./components/Alert";
import Button from "./components/Button";
import Card from "./components/Card";
import ProfileCard from "./components/ProfileCard";
import Title from "./components/Title";
import ContactForm from "./components/ContactForm";
import { useTheme } from "./contexts/ThemeContext";

export default function Home() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
      <div
          style={{
            minHeight: "100vh",
            backgroundColor: isDark ? "#000000" : "#ffffff",
            color: isDark ? "#ffffff" : "#000000",
          }}
      >
        <AppLayout>
          <main className="flex flex-col gap-8">
            <section className="flex flex-col items-center gap-4 text-center">
              <Title />

              <p>
                This page demonstrates CSS Modules, global styles, inline styles,
                Tailwind CSS, and reusable React components in a Next.js project.
              </p>

              <p className="text-sm font-medium">
                Current theme: <span className="font-bold">{theme}</span>
              </p>

              <Button />

              <ContactForm />
            </section>

            <Alert />

            <section className="grid gap-4 md:grid-cols-3">
              <Card
                  title="Blue Card"
                  description="This card uses inline styles from props."
                  backgroundColor={isDark ? "#000000" : "#ffffff"}
              />

              <Card
                  title="Green Card"
                  description="The background color changes based on the prop value."
                  backgroundColor={isDark ? "#000000" : "#ffffff"}
              />

              <Card
                  title="Yellow Card"
                  description="Reusable components make your UI easier to manage."
                  backgroundColor={isDark ? "#000000" : "#ffffff"}
              />
            </section>

            <section className="grid gap-6 md:grid-cols-2">
              <ProfileCard
                  name="Roman Pappinen"
                  role="Fullstack Developer"
                  bio="Roman builds modern web applications with React, Next.js, and TypeScript."
                  avatarColor={isDark ? "#ffffff" : "#000000"}
              />

              <ProfileCard
                  name="Alex Johnson"
                  role="UI Designer"
                  bio="Alex creates clean interfaces and works closely with developers."
                  avatarColor={isDark ? "#ffffff" : "#000000"}
              />
            </section>
          </main>
        </AppLayout>
      </div>
  );
}
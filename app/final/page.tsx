export default function FinalHome() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-medium mb-2">Next.js Course — Final Project</h1>
      <p className="text-zinc-500 mb-10 leading-relaxed">
        This project demonstrates the key concepts covered throughout the course: React components,
        client-side state management, the App Router, API routes, ISR/SSR/SSG rendering strategies,
        CSS Modules, Tailwind CSS, and testing with Jest and Playwright.
      </p>

      <div className="space-y-4">
        {[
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
            desc: 'A client component ("use client") using useState to manage the display value, pending operator, and stored operand. Supports addition, subtraction, multiplication, and division.',
          },
          {
            num: 3,
            title: "Text editor",
            route: "/final/editor",
            desc: "A controlled textarea with transformation buttons (UPPERCASE, lowercase, Title Case, Reverse words, Clear). Live word, character, and line counts update on every keystroke via onChange.",
          },
          {
            num: 4,
            title: "Quiz",
            route: "/final/quiz",
            desc: "Three multiple-choice questions stored in a static array. User answers are held in state and evaluated on submit, with per-question correct/wrong feedback and a total score.",
          },
        ].map(({ num, title, route, desc }) => (
          <div key={num} className="border border-zinc-200 rounded-xl p-5">
            <div className="flex gap-4 items-start">
              <span className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-sm font-medium flex-shrink-0">
                {num}
              </span>
              <div>
                <h2 className="font-medium mb-1">
                  {title}{" "}
                  <span className="text-zinc-400 font-normal text-sm">{route}</span>
                </h2>
                <p className="text-sm text-zinc-500 leading-relaxed">{desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

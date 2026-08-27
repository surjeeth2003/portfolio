import { siteConfig } from "@/lib/site-config";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
        Portfolio foundation — under construction
      </p>
      <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
        {siteConfig.name}
      </h1>
      <p className="max-w-md text-base text-neutral-600">
        {siteConfig.role}. The project structure is set up and the design and
        content are coming next.
      </p>
    </main>
  );
}

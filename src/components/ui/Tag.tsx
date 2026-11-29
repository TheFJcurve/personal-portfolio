export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-full border border-ink-300 px-2.5 py-0.5 text-xs dark:border-ink-600">{children}</li>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="glass-panel p-8 text-center">
      <h1 className="text-3xl font-bold" style={{ color: "var(--text-strong)" }}>
        Page not found
      </h1>
      <p className="mt-2" style={{ color: "var(--text-muted)" }}>
        The page you are looking for does not exist.
      </p>
      <Link href="/" className="link mt-4 inline-block font-semibold">
        Return home
      </Link>
    </div>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w-full flex flex-col items-center gap-2 mt-16">
      <h1 className="text-5xl font-semibold">404</h1>
      <p className="h-6 text-lg text-nowrap">Page not found</p>
      <Link href={"/"} className="button-colored mt-2">Go to main</Link>
    </div>
  );
}

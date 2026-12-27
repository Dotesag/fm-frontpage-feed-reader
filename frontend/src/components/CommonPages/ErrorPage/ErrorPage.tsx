interface ErrorPageProps {
  error: string;
}

export default function ErrorPage({ error }: ErrorPageProps) {
  return (
    <div role="alert" className="w-full flex flex-col items-center gap-1 mt-16">
      <h1 className="text-xl font-semibold">Error has occurred</h1>
      <p className="h-6 text-lg text-nowrap">{error}</p>
    </div>
  );
}

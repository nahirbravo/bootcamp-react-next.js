import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center  py-32 px-16">
       
        <span className="text-5xl">Hola mundo</span>
        <Link href={'/about'}>About Page</Link>
       
      </main>
    </div>
  );
}

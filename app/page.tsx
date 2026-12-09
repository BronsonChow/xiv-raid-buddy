export default function Home() {
  return (
    <main>
      <h1 className="px-8 py-4 text-2xl font-bold">FFxiv Raid Buddy</h1>

      <iframe
        src="/unity-client/index.html"
        className="mx-auto block aspect-8/5 w-full max-w-[1080px] border-0"
        title="XIV Raid Simulation"
      />
    </main>
  );
}

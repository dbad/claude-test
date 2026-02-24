export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-red-500">Hello from Dan<span className="text-blue-500">!</span></h1>
        <ul className="mt-6 list-disc text-left text-lg space-y-2 pl-6">
          <li>Advanced reasoning and analysis capabilities</li>
          <li>Long context window for processing large documents</li>
          <li>Strong coding and debugging skills</li>
          <li>Thoughtful, nuanced, and honest responses</li>
          <li>Excellent at following complex instructions</li>
          <li>Built with a focus on safety and helpfulness</li>
        </ul>
        <p className="mt-6 text-2xl text-pink-500">This is a test</p>
      </div>
    </div>
  );
}

import Chatbot from '@/components/Chatbot';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-4">
      <main className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
            Welcome to Harry Chatbot
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Have a conversation with Harry, powered by Hugging Face AI
          </p>
        </div>
        <Chatbot />
      </main>
    </div>
  );
}

import { ChatWindow } from "@/components/chat/ChatWindow";

export default function ChatPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-navy text-3xl mb-4">
          💬
        </div>
        <h1 className="text-3xl font-bold text-navy">Talk to Our AI Advisor</h1>
        <p className="text-gray-500 mt-2 max-w-md mx-auto">
          Describe what happened with your Israir flight in plain language — our
          AI will tell you if you have a claim and what you&apos;re owed.
        </p>
      </div>
      <ChatWindow />
    </div>
  );
}

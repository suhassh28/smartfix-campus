import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";

interface Message {
  id: string;
  content: string;
  role: "user" | "assistant";
}

const initialMessages: Message[] = [
  {
    id: "1",
    content: "Hi! I'm your AI assistant. I can help you with:\n• Checking complaint status\n• Predicting resolution time\n• Understanding complaint process\n\nHow can I help you today?",
    role: "assistant",
  },
];

const botResponses: Record<string, string> = {
  status: "To check your complaint status, go to 'My Complaints' section in your dashboard. You'll see real-time updates including: Pending, In Progress, or Resolved.",
  time: "Based on current patterns:\n• Electricity issues: ~1-2 days\n• Water/Plumbing: ~2-3 days\n• WiFi: ~1 day\n• Cleanliness: ~4-6 hours\n• Maintenance: ~3-5 days",
  submit: "To submit a complaint:\n1. Click 'New Complaint'\n2. Describe your issue\n3. AI will auto-categorize it\n4. Add up to 3 photos\n5. Submit and track!",
  default: "I understand you need help. Could you please ask about:\n• Complaint status\n• Expected resolution time\n• How to submit complaints\n• Department contacts",
};

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: "user",
    };

    setMessages((prev) => [...prev, userMessage]);

    // Simple keyword matching for demo
    const lowerInput = input.toLowerCase();
    let response = botResponses.default;

    if (lowerInput.includes("status") || lowerInput.includes("track")) {
      response = botResponses.status;
    } else if (lowerInput.includes("time") || lowerInput.includes("when") || lowerInput.includes("how long")) {
      response = botResponses.time;
    } else if (lowerInput.includes("submit") || lowerInput.includes("new") || lowerInput.includes("create")) {
      response = botResponses.submit;
    }

    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: response,
        role: "assistant",
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);

    setInput("");
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full gradient-hero text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-105 flex items-center justify-center z-50 ${
          isOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 w-[360px] max-w-[calc(100vw-48px)] bg-card rounded-2xl shadow-xl border border-border overflow-hidden z-50 transition-all duration-300 ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {/* Header */}
        <div className="gradient-hero p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-primary-foreground">AI Assistant</h3>
              <p className="text-xs text-primary-foreground/80">Online</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 rounded-full hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-primary-foreground" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-2 ${
                message.role === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary"
                }`}
              >
                {message.role === "user" ? (
                  <User className="w-4 h-4" />
                ) : (
                  <Bot className="w-4 h-4" />
                )}
              </div>
              <div
                className={`max-w-[80%] rounded-xl px-4 py-2.5 text-sm whitespace-pre-line ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="h-10"
            />
            <Button onClick={handleSend} size="icon" className="shrink-0">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

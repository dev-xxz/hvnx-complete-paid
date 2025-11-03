import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ThankYouPage() {
  const [loadingStage, setLoadingStage] = useState(0);
  const [orderId, setOrderId] = useState("");
  const loadingTexts = [
    "Validating payment...",
    "Confirming details...",
    "Finalizing your order...",
  ];

  useEffect(() => {
    // Try to get orderId from URL, or create one if not present
    const params = new URLSearchParams(window.location.search);
    let id = params.get("order-confirmation");

    if (!id) {
      // Generate a random short ID
      id = Math.floor(Math.random() * 100000).toString().padStart(5, "0");
      params.set("order-confirmation", id);
      const newUrl = `${window.location.pathname}?${params.toString()}`;
      window.history.replaceState({}, "", newUrl);
    }

    setOrderId(id);

    // Simulate loading animation
    let current = 0;
    const interval = setInterval(() => {
      if (current < loadingTexts.length - 1) {
        current++;
        setLoadingStage(current);
      } else {
        clearInterval(interval);
        setTimeout(() => setLoadingStage("done"), 1000);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-purple-900 via-black to-blue-900 text-white font-sans">
      {/* Animated background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[600px] h-[600px] bg-purple-500 opacity-20 rounded-full blur-3xl animate-pulse top-10 left-10"></div>
        <div className="absolute w-[500px] h-[500px] bg-blue-500 opacity-20 rounded-full blur-3xl animate-pulse bottom-10 right-10"></div>
      </div>

      {/* Favicon (add this to your index.html head) */}
      {/* <link rel="icon" href="/heavenx-favicon.png" /> */}

      <AnimatePresence mode="wait">
        {loadingStage !== "done" ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center space-y-6"
          >
            <Loader2 className="animate-spin w-12 h-12 text-purple-300" />
            <h1 className="text-2xl font-semibold">{loadingTexts[loadingStage]}</h1>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="flex flex-col items-center space-y-6 text-center p-6"
          >
            <CheckCircle2 className="text-green-400 w-16 h-16 animate-bounce" />
            <h1 className="text-3xl font-bold">Thank you! Your order is confirmed.</h1>
            <p className="text-gray-300 text-lg max-w-md">
              Your order ID: <span className="text-purple-300 font-mono">{orderId}</span>
            </p>
            <p className="text-gray-400 text-md">
              To claim your product, please open a ticket in our Discord.
            </p>
            <Button
              size="lg"
              className="mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transition-all flex items-center gap-2"
              onClick={() => window.open("https://discord.gg/your-server", "_blank")}
            >
              Open Discord Ticket
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

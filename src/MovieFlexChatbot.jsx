
import { useEffect, useMemo, useRef, useState } from "react";
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  LoaderCircle,
  RotateCcw,
} from "lucide-react";
import "./MovieFlexChatbot.css";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;

const SUPABASE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY;

const FUNCTION_URL = SUPABASE_URL
  ? `${SUPABASE_URL.replace(/\/$/, "")}/functions/v1/movieflex-ai`
  : "";

function movieSummary(movie) {
  if (!movie) return null;

  return {
    id: movie.id,
    title: movie.title || movie.name || "Untitled",
    genres: movie.genre || movie.genres || [],
    rating: movie.rating ?? movie.voteAverage ?? null,
    year:
      movie.year ||
      (movie.releaseDate
        ? String(movie.releaseDate).slice(0, 4)
        : "Unknown"),
    overview: movie.overview || "",
  };
}

export default function MovieFlexChatbot({
  watchHistory = [],
  personalRatings = [],
  recommendations = [],
  watchlist = [],
  profileGenres = [],
  catalogue = [],
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [messages, setMessages] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("movieflexChatMessages") || "[]"
      );

      return Array.isArray(saved) && saved.length
        ? saved
        : [
            {
              role: "assistant",
              content:
                "Hi! I'm your MovieFlex AI companion. I can suggest movies using your ratings, watch history, and favourite genres. What are you in the mood for?",
            },
          ];
    } catch {
      return [
        {
          role: "assistant",
          content:
            "Hi! I'm your MovieFlex AI companion. What would you like to watch?",
        },
      ];
    }
  });

  const endRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        "movieflexChatMessages",
        JSON.stringify(messages.slice(-30))
      );
    } catch {
      // Local storage may be unavailable.
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isLoading]);

  const profileContext = useMemo(
    () => ({
      favouriteGenres: profileGenres,

      watched: watchHistory.slice(0, 15).map((entry) => ({
        ...movieSummary(entry.movie),
        watchedAt: entry.watchedAt || null,
      })),

      ratings: personalRatings.slice(0, 15).map((entry) => ({
        ...movieSummary(entry.movie),
        personalRating: entry.rating,
      })),

      watchlist: watchlist.slice(0, 15).map(movieSummary),
      recommended: recommendations.slice(0, 12).map(movieSummary),
      availableMovies: catalogue.slice(0, 100).map(movieSummary),
    }),
    [
      watchHistory,
      personalRatings,
      recommendations,
      watchlist,
      profileGenres,
      catalogue,
    ]
  );

  async function sendMessage(text = input) {
    const prompt = text.trim();

    if (!prompt || isLoading) return;

    if (!FUNCTION_URL || !SUPABASE_KEY) {
      setError(
        "Supabase frontend settings are missing. Please check VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in your .env file."
      );
      return;
    }

    const nextMessages = [
      ...messages,
      { role: "user", content: prompt },
    ];

    setMessages(nextMessages);
    setInput("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(FUNCTION_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
        body: JSON.stringify({
          message: prompt,
          history: nextMessages
            .filter(
              (item) =>
                item.role === "user" || item.role === "assistant"
            )
            .slice(-10),
          profile: profileContext,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error ||
            `MovieFlex AI request failed (${response.status}).`
        );
      }

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            data.reply ||
            "I couldn't create a reply. Please try again.",
        },
      ]);
    } catch (err) {
      setError(
        err.message ||
          "Could not connect to MovieFlex AI. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function resetChat() {
    const welcome = [
      {
        role: "assistant",
        content:
          "Chat cleared! Tell me what kind of movie you feel like watching.",
      },
    ];

    setMessages(welcome);
    setError("");
  }

  return (
    <div className="mf-chat-root">
      {isOpen && (
        <section
          className="mf-chat-panel"
          aria-label="MovieFlex AI chat"
        >
          <header className="mf-chat-header">
            <div className="mf-chat-avatar">
              <Sparkles size={20} />
            </div>

            <div className="mf-chat-heading">
              <strong>MovieFlex AI</strong>
              <span>Personal movie companion · Gemini</span>
            </div>

            <button
              type="button"
              className="mf-chat-icon-button"
              title="Clear chat"
              onClick={resetChat}
            >
              <RotateCcw size={17} />
            </button>

            <button
              type="button"
              className="mf-chat-icon-button"
              title="Close chat"
              onClick={() => setIsOpen(false)}
            >
              <X size={19} />
            </button>
          </header>

          <div className="mf-chat-messages">
            {messages.map((message, index) => (
              <div
                key={`${index}-${message.role}`}
                className={`mf-chat-message ${
                  message.role === "user"
                    ? "is-user"
                    : "is-assistant"
                }`}
              >
                <div>{message.content}</div>
              </div>
            ))}

            {isLoading && (
              <div className="mf-chat-message is-assistant mf-chat-thinking">
                <LoaderCircle size={16} className="mf-spin" />
                Thinking about your movie taste…
              </div>
            )}

            {error && (
              <div className="mf-chat-error">{error}</div>
            )}

            <div ref={endRef} />
          </div>

          <div className="mf-chat-suggestions">
            {[
              "Recommend a movie for me",
              "Something like my favourite movies",
              "Suggest a thriller",
            ].map((suggestion) => (
              <button
                type="button"
                key={suggestion}
                onClick={() => sendMessage(suggestion)}
                disabled={isLoading}
              >
                {suggestion}
              </button>
            ))}
          </div>

          <form
            className="mf-chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask for a movie recommendation…"
              aria-label="Message MovieFlex AI"
            />

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="mf-chat-launcher"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={
          isOpen ? "Close MovieFlex AI" : "Open MovieFlex AI"
        }
      >
        {isOpen ? (
          <X size={23} />
        ) : (
          <>
            <Sparkles size={20} />
            <span>MovieFlex AI</span>
            <MessageCircle size={19} />
          </>
        )}
      </button>
    </div>
  );
}

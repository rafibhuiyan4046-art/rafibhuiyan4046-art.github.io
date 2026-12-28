import { profile } from "@/lib/profile";
import type { ChatStatus } from "ai";
import { Mic, RotateCcw, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import avatar from "@/assets/rafi-avatar-full.webp.asset.json";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { MAX_CHAT_MESSAGE_LENGTH } from "@/lib/chat.schema";
import { localAnswer } from "@/lib/local-assistant";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  parts: { type: "text"; text: string }[];
};

const STORAGE_KEY = "rafi-chat";
const suggestions = [`Who is ${profile.firstName}?`, "What are his skills?", "সব social link দাও"];

/** How long the mic waits in silence before it switches itself off. */
const SILENCE_MS = 10_000;

const voiceProblems: Record<string, string> = {
  "not-allowed": "Mic-এর অনুমতি দাও (address bar-এর পাশের আইকনে)।",
  "service-not-allowed": "এই browser voice বন্ধ রেখেছে। Chrome ব্যবহার করো।",
  "audio-capture": "কোনো mic পাওয়া যাচ্ছে না।",
  network: "Browser-এর voice server-এ পৌঁছানো যাচ্ছে না (network)। Google Chrome-এ খোলো, internet দেখো, VPN বা ad blocker বন্ধ করো।",
  "language-not-supported": "এই ভাষা browser-এ নেই।",
};

/** Speak and the words appear in the box while you talk (Chrome, Edge, Safari). */
function VoiceButton() {
  const [on, setOn] = useState(false);
  const [lang, setLang] = useState("bn-BD");
  const [note, setNote] = useState("");
  const stop = useRef<() => void>(() => {});
  useEffect(() => () => stop.current(), []);

  function start(button: HTMLButtonElement) {
    const SR = (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition;
    const form = button.closest("form");
    const box = form?.querySelector("textarea");
    if (!SR || !form || !box) return setNote("এই browser-এ voice চলে না। Chrome বা Edge ব্যবহার করো।");

    let listening = true;
    let failures = 0; // network errors in a row
    let current: any;
    let silence: ReturnType<typeof setTimeout>;
    const finish = () => {
      listening = false;
      clearTimeout(silence);
      form.removeEventListener("submit", finish);
      current?.abort();
      setOn(false);
    };
    const wait = () => {
      clearTimeout(silence);
      silence = setTimeout(finish, SILENCE_MS);
    };

    // Browsers end a session after a short pause, so a new one starts until we finish.
    const listen = () => {
      const before = box.value ? box.value.trimEnd() + " " : "";
      const r = new SR();
      r.lang = lang;
      r.continuous = true;
      r.interimResults = true; // show words before the sentence is finished
      r.onresult = (ev: any) => {
        wait();
        failures = 0;
        setNote("");
        box.value = before + Array.from(ev.results, (x: any) => x[0].transcript).join("");
        box.scrollTop = box.scrollHeight;
      };
      r.onerror = (ev: any) => {
        // A network error is sometimes passing, so try a few times before giving up.
        if (ev.error === "network" && ++failures < 4) return setNote("আবার চেষ্টা করছি…");
        const problem = (navigator as any).brave && ev.error === "network"
          ? "Brave browser-এ voice চলে না। Google Chrome-এ খোলো।"
          : voiceProblems[ev.error];
        if (problem) {
          setNote(problem);
          finish();
        }
      };
      r.onend = () => {
        if (listening) setTimeout(() => listening && listen(), failures ? 1000 : 250);
      };
      current = r;
      r.start();
    };

    stop.current = finish;
    form.addEventListener("submit", finish);
    setNote("");
    setOn(true);
    wait();
    listen();
  }

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-2">
      <button type="button" onClick={(e) => (on ? stop.current() : start(e.currentTarget))} aria-pressed={on} aria-label="Voice input"
        className={`flex size-8 shrink-0 items-center justify-center rounded-full border ${on ? "animate-pulse bg-primary text-primary-foreground" : ""}`}>
        <Mic className="size-4" />
      </button>
      <button type="button" disabled={on} onClick={() => setLang(lang === "bn-BD" ? "en-US" : "bn-BD")}
        className="rounded-full border px-2 py-1 text-xs" title="যে ভাষায় বলবে সেটা বেছে নাও">
        {lang === "bn-BD" ? "বলবে: বাংলা" : "Speak: English"}
      </button>
      <span role="status" className="text-xs text-muted-foreground">{note || (on ? "শুনছি… বলো" : "")}</span>
    </div>
  );
}

const textOf = (message: ChatMessage) => message.parts.map((part) => part.text).join("");

function readSaved(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const saved: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(saved)) return [];
    return saved.filter(
      (m): m is ChatMessage =>
        typeof m === "object" &&
        m !== null &&
        typeof m.id === "string" &&
        (m.role === "user" || m.role === "assistant") &&
        Array.isArray(m.parts),
    );
  } catch {
    return [];
  }
}

function Avatar({ className }: { className: string }) {
  return (
    <img
      src={avatar.url}
      alt=""
      width={160}
      height={160}
      loading="lazy"
      className={`shrink-0 rounded-full bg-linear-to-br from-primary to-primary-glow object-cover object-top ${className}`}
    />
  );
}

/** A small chat box where visitors ask about the site owner. The chat is kept in this browser. */
export function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus>("ready");
  const loaded = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  const focusInput = useCallback(() => {
    panel.current?.querySelector("textarea")?.focus();
  }, []);

  // Restore the earlier chat once the page is running in the browser.
  useEffect(() => {
    setMessages(readSaved());
    loaded.current = true;
  }, []);

  useEffect(() => {
    if (!loaded.current || status !== "ready") return;
    try {
      if (messages.length === 0) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Storage can be full or blocked; the chat still works for this visit.
    }
  }, [messages, status]);

  useEffect(() => {
    if (open && status === "ready") focusInput();
  }, [open, status, focusInput]);

  async function send(raw: string) {
    const text = raw.trim().slice(0, MAX_CHAT_MESSAGE_LENGTH);
    if (!text || status !== "ready") return;
    const question: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      parts: [{ type: "text", text }],
    };
    const history = [...messages, question];
    const answerId = crypto.randomUUID();
    setMessages(history);
    setStatus("submitted");
    // No server or API key: the answer is worked out here in the browser.
    timer.current = setTimeout(() => {
      setMessages([
        ...history,
        { id: answerId, role: "assistant", parts: [{ type: "text", text: localAnswer(text) }] },
      ]);
      setStatus("ready");
    }, 350);
  }

  function onSubmit(message: PromptInputMessage) {
    void send(message.text ?? "");
  }

  function stopAnswer() {
    if (timer.current) clearTimeout(timer.current);
    setStatus("ready");
  }

  function startOver() {
    stopAnswer();
    setMessages([]);
    focusInput();
  }

  const busy = status === "submitted" || status === "streaming";

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3" data-no-page-switch>
      {open && (
        <div
          ref={panel}
          role="dialog"
          aria-label={`Chat with ${profile.firstName}'s assistant`}
          className="dark flex h-[min(34rem,calc(100dvh-6.5rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden overscroll-contain rounded-3xl border border-(--glass-border) bg-background text-foreground shadow-soft"
        >
          <div className="flex items-center gap-3 border-b px-4 py-3">
            <Avatar className="size-9 ring-2 ring-primary/60" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{profile.firstName}'s assistant</p>
              <p className="truncate text-xs text-muted-foreground">Ask anything about {profile.firstName}</p>
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={startOver}
                aria-label="Start a new chat"
                className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <RotateCcw className="size-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          <Conversation className="overscroll-contain">
            <ConversationContent className="gap-5">
              {messages.length === 0 && (
                <div className="flex flex-col items-center gap-3 px-2 pt-6 text-center">
                  <Avatar className="size-16 ring-2 ring-primary/60" />
                  <p className="text-sm font-medium">Hi! I'm {profile.firstName}'s assistant.</p>
                  <p className="text-sm text-muted-foreground">
                    Ask me about his studies, his skills or how to reach him.
                  </p>
                  <div className="mt-2 flex flex-wrap justify-center gap-2">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => void send(suggestion)}
                        className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-primary/20"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((message) => (
                <Message key={message.id} from={message.role}>
                  <MessageContent className="group-[.is-user]:rounded-2xl group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground">
                    {message.parts.map((part, index) =>
                      message.role === "assistant" ? (
                        <MessageResponse key={index} linkSafety={{ enabled: false }}>{part.text}</MessageResponse>
                      ) : (
                        <p key={index} className="whitespace-pre-wrap break-words">
                          {part.text}
                        </p>
                      ),
                    )}
                  </MessageContent>
                </Message>
              ))}
              {status === "submitted" && <Shimmer className="text-sm">Thinking…</Shimmer>}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>

          <div className="border-t p-3">
            <PromptInput onSubmit={onSubmit}>
              <PromptInputTextarea
                aria-label="Your question"
                placeholder={`Ask about ${profile.firstName}…`}
                maxLength={MAX_CHAT_MESSAGE_LENGTH}
                className="max-h-28 min-h-11"
              />
              <PromptInputFooter className="justify-between">
                <VoiceButton />
                <PromptInputSubmit
                  status={status}
                  {...(busy ? { onStop: stopAnswer } : {})}
                />
              </PromptInputFooter>
            </PromptInput>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? "Close chat" : `Ask about ${profile.firstName}`}
        className="group dark glass-night flex items-center rounded-full p-1.5 text-xs font-semibold text-foreground shadow-soft"
      >
        <span className="rounded-full bg-linear-to-br from-primary to-primary-glow p-0.5">
          <Avatar className="size-9" />
        </span>
        <span className="max-w-0 overflow-hidden whitespace-nowrap transition-all duration-300 group-hover:max-w-32 group-hover:px-2 group-focus-visible:max-w-32 group-focus-visible:px-2">
          {open ? "Close" : `Ask about ${profile.firstName}`}
        </span>
      </button>
    </div>
  );
}

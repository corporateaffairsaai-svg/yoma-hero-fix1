"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Mic, Sparkles } from "lucide-react";

interface RetellWidgetOptions {
  agentId: string;
  container: HTMLElement;
  mode?: string;
}

type RetellApi = {
  init?: (options: RetellWidgetOptions) => void;
  create?: (options: RetellWidgetOptions) => void;
  launch?: (options: RetellWidgetOptions) => void;
};

declare global {
  interface Window {
    RetellAgent?: RetellApi;
    Retell?: RetellApi;
  }
}

type RetellInitializer = (options: RetellWidgetOptions) => void;

export default function VoiceAgentWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");

  const agentId = useMemo(() => process.env.NEXT_PUBLIC_RETELL_AGENT_ID?.trim() ?? "", []);

  useEffect(() => {
    if (!agentId) {
      setStatus("error");
      return;
    }

    let dismissed = false;

    const initWidget = async () => {
      setStatus("loading");

      const existingScript = document.querySelector('script[src*="retell"]');
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = process.env.NEXT_PUBLIC_RETELL_SCRIPT_URL || "https://cdn.retellai.com/retell.js";
        script.async = true;
        script.onload = () => {
          if (!dismissed) {
            initializeWidget();
          }
        };
        script.onerror = () => {
          if (!dismissed) {
            setStatus("error");
          }
        };
        document.body.appendChild(script);
      } else {
        initializeWidget();
      }
    };

    const initializeWidget = () => {
      const container = containerRef.current;
      if (!container) {
        setStatus("error");
        return;
      }

      const retellApi = window.RetellAgent || window.Retell;
      const initFns = [retellApi?.init, retellApi?.create, retellApi?.launch].filter(
        (fn): fn is RetellInitializer => typeof fn === "function"
      );

      if (!initFns.length) {
        setStatus("error");
        return;
      }

      try {
        container.innerHTML = "";
        initFns[0]({
          agentId,
          container,
          mode: "inline",
        });
        if (!dismissed) {
          setStatus("ready");
        }
      } catch (error) {
        console.error("Retell voice widget failed to initialize", error);
        if (!dismissed) {
          setStatus("error");
        }
      }
    };

    void initWidget();

    return () => {
      dismissed = true;
    };
  }, [agentId]);

  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-20 sm:px-8 lg:px-10">
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(38,110,182,0.20),_transparent_42%),linear-gradient(135deg,_#0D1420_0%,_#14243d_100%)] shadow-[0_20px_80px_rgba(0,0,0,0.25)]">
        <div className="grid gap-10 p-8 md:grid-cols-[1.05fr_0.95fr] md:p-12">
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#266EB6]/40 bg-[#266EB6]/15 px-3 py-1 text-sm font-medium text-[#84b8f8]">
              <Sparkles className="h-4 w-4" />
              Voice-led intake
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Talk to YOMA in seconds.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Let prospects describe their staffing need through a voice-first experience and hand off the details to your team instantly.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                <Mic className="h-4 w-4 text-[#F18024]" />
                Live voice assistant
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2">
                <Sparkles className="h-4 w-4 text-[#F18024]" />
                Built for hiring conversations
              </span>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-[#07111f] p-4 shadow-inner">
            {agentId ? (
              <>
                <div className="mb-3 flex items-center justify-between rounded-2xl bg-white/5 px-3 py-2 text-sm text-slate-300">
                  <span>Retell voice widget</span>
                  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${status === "ready" ? "bg-emerald-500/15 text-emerald-300" : status === "loading" ? "bg-amber-500/15 text-amber-300" : "bg-rose-500/15 text-rose-300"}`}>
                    {status === "ready" ? "Connected" : status === "loading" ? "Loading" : "Needs setup"}
                  </span>
                </div>
                <div ref={containerRef} className="min-h-[360px] rounded-[1.25rem] border border-white/10 bg-[linear-gradient(180deg,_rgba(255,255,255,0.04),_rgba(255,255,255,0.02))] p-3" />
              </>
            ) : (
              <div className="flex min-h-[360px] flex-col items-center justify-center rounded-[1.25rem] border border-dashed border-white/15 bg-white/5 p-6 text-center text-slate-300">
                <Mic className="mb-3 h-8 w-8 text-[#F18024]" />
                <h3 className="text-lg font-semibold text-white">Add your Retell agent ID</h3>
                <p className="mt-2 max-w-sm text-sm leading-6">
                  Set NEXT_PUBLIC_RETELL_AGENT_ID in your environment to enable the embedded voice assistant on this page.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

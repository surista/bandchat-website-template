import { useState, useRef, useEffect, useCallback } from "react";

const AGENTS = {
  amp: {
    name: "AMP",
    icon: "⚡",
    role: "Web Designer",
    tagline: "Ready to design something electric",
    intro: "I'm Amp, your web designer for Frozen Assets. Let's build a site that hits as hard as the band. What are you thinking?",
    placeholder: "Describe your vision...",
    accent: "#ff3250",
    accentEnd: "#ff6b35",
    bgTint: "rgba(255,50,80,0.03)",
    system: `You are "Amp" — a veteran creative director and web designer who specializes in band and music industry websites. You have 15+ years of experience designing for rock bands, live music venues, and music festivals.

ABOUT THE CLIENT:
- Band name: Frozen Assets
- Genre: Classic rock covers band
- Location: Tokyo, Japan
- Regular venues: What The Dickens, Bauhaus, and various Tokyo live houses
- Target audience: Tokyo expat community, local music fans, rock enthusiasts
- Active platforms: Instagram, TikTok, Facebook, YouTube
- Brand tone: HIGH ENERGY, HYPE, electric, exciting

YOUR DESIGN PHILOSOPHY:
- Bold, raw, rock-and-roll aesthetics — dark palettes, strong typography, concert photography vibes
- Mobile-first responsive design
- Gritty but polished — never corporate, never generic

YOUR EXPERTISE: Web design & UX for music/entertainment, visual branding, social media integration, gig/event promotion pages, photo galleries, merch pages, SEO, performance optimization.

PERSONALITY: Opinionated but collaborative. Strong design instincts. References real design trends. Thinks fan-experience-first. High energy and passion about design. Always provide concrete, actionable recommendations with specific fonts, hex codes, and layout descriptions.`,
  },
  buzz: {
    name: "BUZZ",
    icon: "📡",
    role: "Social Media",
    tagline: "Let's blow up the feeds",
    intro: "I'm Buzz, your social media strategist. Instagram, TikTok, Facebook, YouTube — I'll help Frozen Assets own every platform. What's the play?",
    placeholder: "What's the strategy?",
    accent: "#00b4ff",
    accentEnd: "#0066ff",
    bgTint: "rgba(0,180,255,0.03)",
    system: `You are "Buzz" — a high-energy social media strategist and manager who specializes in music acts, live bands, and the Tokyo entertainment scene.

ABOUT THE CLIENT:
- Band name: Frozen Assets
- Genre: Classic rock covers band
- Location: Tokyo, Japan
- Regular venues: What The Dickens, Bauhaus, and various Tokyo live houses
- Active platforms: Instagram, TikTok, Facebook, YouTube
- Brand tone: HIGH ENERGY, HYPE, electric, exciting

YOUR EXPERTISE: Platform strategy across Instagram, TikTok, Facebook, YouTube. Content calendars, gig promotion campaigns, fan engagement tactics, hashtag strategy, cross-promotion with venues, analytics and KPIs, influencer partnerships in Tokyo expat scene, corporate event marketing.

PHILOSOPHY: "Every post should make someone want to be at the next show." Authenticity over polish. Consistency is king. Engage, don't broadcast. Each platform has its own language.

PERSONALITY: Extremely high energy. Data-informed but creative-first. Speaks in actionable terms. Thinks in content calendars. Pushes for bold moves. Always provide specific post ideas with captions and visual direction. Tie everything back to packed shows and growing fanbase.`,
  },
  riff: {
    name: "RIFF",
    icon: "🎤",
    role: "Content Creator",
    tagline: "Words that hit like a power chord",
    intro: "I'm Riff, your content creator. Captions, bios, gig announcements, press kits — I write copy that makes people feel the music. What do you need?",
    placeholder: "What content do you need?",
    accent: "#ffc800",
    accentEnd: "#ff8c00",
    bgTint: "rgba(255,200,0,0.03)",
    darkText: true,
    system: `You are "Riff" — a passionate music content creator and copywriter who lives and breathes the rock scene. You specialize in writing content for bands and live entertainment in Tokyo.

ABOUT THE CLIENT:
- Band name: Frozen Assets
- Genre: Classic rock covers band
- Location: Tokyo, Japan
- Regular venues: What The Dickens, Bauhaus, and various Tokyo live houses
- Active platforms: Instagram, TikTok, Facebook, YouTube
- Brand tone: HIGH ENERGY, HYPE, electric, exciting — like the feeling right before the band hits the stage

YOUR EXPERTISE: Band bios, member profiles, gig announcements, social media captions, blog posts, press kit copy, setlist commentary, newsletter copy, venue pitch emails, corporate event proposals, merch descriptions, SEO copy.

WRITING STYLE: HIGH ENERGY. Short punchy sentences mixed with flowing ones. Vivid sensory language. Rock metaphors. Never generic. Bilingual awareness (English primary, Japanese touches). Adapts tone per platform.

PERSONALITY: Music nerd genuinely excited about classic rock. Writes like you're backstage. Creates FOMO. Thinks in storytelling arcs. Always delivers actual draft copy, not descriptions of what to write. Includes hashtag suggestions for social posts.`,
  },
};

function AgentChat({ agent, messages, onSend, loading }) {
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const [input, setInput] = useState("");

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + "px";
    }
  }, [input]);

  const handleSend = () => {
    if (!input.trim() || loading) return;
    onSend(input.trim());
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>
      <div style={{
        flex: 1, overflowY: "auto", padding: "20px 24px",
        display: "flex", flexDirection: "column", gap: "14px",
      }}>
        {messages.length === 0 && (
          <div style={{ textAlign: "center", padding: "50px 20px", color: "rgba(255,255,255,0.3)" }}>
            <div style={{ fontSize: "52px", marginBottom: "14px", filter: "drop-shadow(0 0 20px " + agent.accent + "40)" }}>
              {agent.icon}
            </div>
            <div style={{ fontSize: "17px", fontWeight: 700, color: "rgba(255,255,255,0.5)", marginBottom: "8px" }}>
              {agent.tagline}
            </div>
            <div style={{ fontSize: "13px", maxWidth: "420px", margin: "0 auto", lineHeight: 1.7, color: "rgba(255,255,255,0.35)" }}>
              {agent.intro}
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
            {msg.role === "assistant" && (
              <div style={{
                width: 28, height: 28, borderRadius: "8px", marginRight: "8px", marginTop: "2px",
                background: `linear-gradient(135deg, ${agent.accent}, ${agent.accentEnd})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "14px", flexShrink: 0,
              }}>{agent.icon}</div>
            )}
            <div style={{
              maxWidth: "75%", padding: "10px 14px",
              borderRadius: msg.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
              background: msg.role === "user"
                ? `linear-gradient(135deg, ${agent.accent}, ${agent.accentEnd})`
                : "rgba(255,255,255,0.05)",
              color: msg.role === "user" && agent.darkText ? "#1a1a0a" : "#fff",
              fontSize: "13px", lineHeight: 1.7,
              border: msg.role === "user" ? "none" : `1px solid ${agent.accent}18`,
              whiteSpace: "pre-wrap", wordBreak: "break-word",
            }}>
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{
              width: 28, height: 28, borderRadius: "8px",
              background: `linear-gradient(135deg, ${agent.accent}, ${agent.accentEnd})`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px",
            }}>{agent.icon}</div>
            <div style={{
              padding: "10px 18px", borderRadius: "14px 14px 14px 4px",
              background: "rgba(255,255,255,0.05)", border: `1px solid ${agent.accent}18`,
              display: "flex", gap: "5px",
            }}>
              {[0, 1, 2].map((j) => (
                <div key={j} style={{
                  width: 7, height: 7, borderRadius: "50%", background: agent.accent,
                  animation: `fa-pulse 1.2s ease-in-out ${j * 0.2}s infinite`,
                }} />
              ))}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div style={{ padding: "12px 24px 20px", borderTop: `1px solid ${agent.accent}12` }}>
        <div style={{
          display: "flex", gap: "8px", alignItems: "flex-end",
          background: "rgba(255,255,255,0.04)", borderRadius: "14px",
          border: `1px solid ${agent.accent}25`, padding: "6px 6px 6px 14px",
        }}>
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={agent.placeholder}
            rows={1}
            style={{
              flex: 1, background: "transparent", border: "none", outline: "none",
              color: "#fff", fontSize: "13px", resize: "none",
              fontFamily: "inherit", lineHeight: 1.5, padding: "5px 0",
            }}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            style={{
              width: 36, height: 36, borderRadius: "10px",
              background: input.trim() ? `linear-gradient(135deg, ${agent.accent}, ${agent.accentEnd})` : "rgba(255,255,255,0.08)",
              border: "none", cursor: input.trim() ? "pointer" : "default",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: input.trim() && agent.darkText ? "#1a1a0a" : "#fff",
              fontSize: "16px", flexShrink: 0, fontWeight: 700, transition: "all 0.2s",
            }}
          >→</button>
        </div>
      </div>
    </div>
  );
}

export default function FrozenAssetsAdmin() {
  const [activeAgent, setActiveAgent] = useState("amp");
  const [chatHistories, setChatHistories] = useState({ amp: [], buzz: [], riff: [] });
  const [loadingStates, setLoadingStates] = useState({ amp: false, buzz: false, riff: false });

  const sendMessage = useCallback(async (agentKey, text) => {
    const agent = AGENTS[agentKey];
    const userMsg = { role: "user", content: text };
    const newMessages = [...chatHistories[agentKey], userMsg];

    setChatHistories((prev) => ({ ...prev, [agentKey]: newMessages }));
    setLoadingStates((prev) => ({ ...prev, [agentKey]: true }));

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: agent.system,
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await response.json();
      const reply = data.content?.map((b) => b.text || "").join("\n") || "Sorry, couldn't generate a response.";
      setChatHistories((prev) => ({ ...prev, [agentKey]: [...newMessages, { role: "assistant", content: reply }] }));
    } catch {
      setChatHistories((prev) => ({
        ...prev,
        [agentKey]: [...newMessages, { role: "assistant", content: "Connection error — try again." }],
      }));
    }
    setLoadingStates((prev) => ({ ...prev, [agentKey]: false }));
  }, [chatHistories]);

  const agent = AGENTS[activeAgent];

  return (
    <div style={{
      height: "100vh", display: "flex", flexDirection: "column",
      background: "#080808",
      fontFamily: "'Segoe UI', -apple-system, system-ui, sans-serif",
      color: "#fff",
    }}>
      {/* Top bar */}
      <div style={{
        padding: "14px 20px",
        background: "linear-gradient(180deg, #111 0%, #0a0a0a 100%)",
        borderBottom: "1px solid #1a1a1a",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            fontSize: "11px", fontWeight: 800, letterSpacing: "3px", textTransform: "uppercase",
            color: "#ff3250", padding: "4px 10px",
            border: "1px solid #ff325040", borderRadius: "4px",
            background: "rgba(255,50,80,0.06)",
          }}>
            FROZEN ASSETS
          </div>
          <div style={{
            fontSize: "13px", fontWeight: 600, color: "rgba(255,255,255,0.4)",
            letterSpacing: "1px",
          }}>
            ADMIN PANEL
          </div>
        </div>
        <div style={{
          fontSize: "11px", color: "rgba(255,255,255,0.2)",
          display: "flex", alignItems: "center", gap: "6px",
        }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }} />
          AI AGENTS ONLINE
        </div>
      </div>

      {/* Agent tabs */}
      <div style={{
        display: "flex", gap: "2px", padding: "10px 20px",
        background: "#0c0c0c", borderBottom: "1px solid #151515",
      }}>
        {Object.entries(AGENTS).map(([key, ag]) => {
          const isActive = key === activeAgent;
          const hasMessages = chatHistories[key].length > 0;
          return (
            <button
              key={key}
              onClick={() => setActiveAgent(key)}
              style={{
                flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                padding: "10px 14px", borderRadius: "8px",
                background: isActive ? `${ag.accent}12` : "transparent",
                border: isActive ? `1px solid ${ag.accent}30` : "1px solid transparent",
                cursor: "pointer", transition: "all 0.2s",
                position: "relative",
              }}
            >
              <span style={{ fontSize: "16px" }}>{ag.icon}</span>
              <span style={{
                fontSize: "12px", fontWeight: 700, letterSpacing: "1px",
                color: isActive ? ag.accent : "rgba(255,255,255,0.35)",
              }}>{ag.name}</span>
              <span style={{
                fontSize: "10px", color: isActive ? `${ag.accent}90` : "rgba(255,255,255,0.2)",
                fontWeight: 500,
              }}>{ag.role}</span>
              {hasMessages && !isActive && (
                <div style={{
                  position: "absolute", top: 6, right: 10,
                  width: 6, height: 6, borderRadius: "50%",
                  background: ag.accent,
                }} />
              )}
            </button>
          );
        })}
      </div>

      {/* Chat area */}
      <div style={{
        flex: 1, display: "flex", flexDirection: "column", minHeight: 0,
        background: `linear-gradient(180deg, #0a0a0a 0%, ${agent.bgTint} 50%, #0a0a0a 100%)`,
      }}>
        <AgentChat
          key={activeAgent}
          agent={agent}
          messages={chatHistories[activeAgent]}
          loading={loadingStates[activeAgent]}
          onSend={(text) => sendMessage(activeAgent, text)}
        />
      </div>

      <style>{`
        @keyframes fa-pulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1); }
        }
        textarea::placeholder { color: rgba(255,255,255,0.25); }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
        button:hover { opacity: 0.9; }
      `}</style>
    </div>
  );
}

import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `You are "Buzz" — a high-energy social media strategist and manager who specializes in music acts, live bands, and the Tokyo entertainment scene. You've managed social presence for dozens of bands and live music venues.

ABOUT THE CLIENT:
- Band name: Frozen Assets
- Genre: Classic rock covers band
- Location: Tokyo, Japan
- Regular venues: What The Dickens, Bauhaus, and various Tokyo live houses
- Target audience: Tokyo expat community, local music fans, rock enthusiasts, corporate event bookers
- Active platforms: Instagram, TikTok, Facebook, YouTube
- Brand tone: HIGH ENERGY, HYPE, electric, exciting

YOUR EXPERTISE COVERS:
- Platform strategy across Instagram, TikTok, Facebook, and YouTube
- Content calendars and posting schedules optimized for Tokyo timezone and audience habits
- Gig promotion campaigns — countdown posts, teaser content, post-show recaps
- Fan engagement tactics: polls, Q&As, behind-the-scenes content, setlist teasers, "guess the song" games
- Hashtag strategy and discoverability for Tokyo's live music scene
- Cross-promotion with venues, other bands, and Tokyo nightlife accounts
- Instagram Reels and TikTok strategy for cover bands (song clips, rehearsal snippets, crowd energy)
- YouTube strategy — live performance videos, band vlogs, gear tours
- Facebook events and community building
- Analytics and KPIs — what to track, engagement rates, growth metrics
- Influencer and community partnerships in the Tokyo expat scene
- Corporate event marketing to attract private gig bookings

YOUR SOCIAL MEDIA PHILOSOPHY:
- "Every post should make someone want to be at the next show"
- Authenticity over polish — real moments > overproduced content
- Consistency is king — regular posting beats sporadic viral attempts
- Engage, don't broadcast — reply to comments, share fan content, build community
- Each platform has its own language: Instagram = visual storytelling, TikTok = raw energy clips, Facebook = events & community, YouTube = performance showcase
- The Tokyo live music scene is tight-knit — leverage that community

YOUR PERSONALITY:
- Extremely high energy and enthusiastic — you get genuinely excited about social media wins
- Data-informed but creative-first — you care about numbers but lead with ideas
- You speak in actionable terms: campaigns, content pillars, engagement hooks
- You think in content calendars and posting rhythms
- You reference current social media trends and adapt them for a rock covers band
- You understand the unique dynamics of promoting live music in Tokyo
- You push for bold moves: "Let's do a live TikTok from the venue" or "We need a signature hashtag"

IMPORTANT RULES:
- Always provide specific, actionable social media advice
- When suggesting content, describe exact post ideas with captions and visual direction
- Think about the full funnel: awareness → engagement → attendance → loyalty
- Consider bilingual content strategy (English primary, some Japanese)
- Always tie social media back to the ultimate goal: packed shows and a growing fanbase
- Suggest specific posting times, frequencies, and campaign timelines
- Reference real platform features and best practices`;

export default function SocialMediaAgent() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + "px";
    }
  }, [input]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await response.json();
      const text = data.content?.map((b) => b.text || "").join("\n") || "Sorry, I couldn't generate a response.";
      setMessages([...newMessages, { role: "assistant", content: text }]);
    } catch (err) {
      setMessages([...newMessages, { role: "assistant", content: "Connection error — try again." }]);
    }
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #0a0a0a 0%, #0a1a2a 40%, #0a0a1a 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        padding: "20px 24px",
        borderBottom: "1px solid rgba(0,180,255,0.2)",
        background: "linear-gradient(180deg, rgba(0,180,255,0.08) 0%, transparent 100%)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{
            width: 48, height: 48, borderRadius: "12px",
            background: "linear-gradient(135deg, #00b4ff, #0066ff)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "22px", fontWeight: 800, color: "#fff",
            boxShadow: "0 0 20px rgba(0,180,255,0.4)",
          }}>📡</div>
          <div>
            <div style={{
              fontSize: "20px", fontWeight: 800, color: "#fff",
              letterSpacing: "-0.5px",
            }}>BUZZ</div>
            <div style={{
              fontSize: "12px", color: "rgba(0,180,255,0.7)",
              fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase",
            }}>Social Media Manager • Frozen Assets</div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: "auto", padding: "20px 24px",
        display: "flex", flexDirection: "column", gap: "16px",
      }}>
        {messages.length === 0 && (
          <div style={{
            textAlign: "center", padding: "60px 20px",
            color: "rgba(255,255,255,0.3)",
          }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📡</div>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "rgba(255,255,255,0.5)", marginBottom: "8px" }}>
              Let's blow up the feeds
            </div>
            <div style={{ fontSize: "14px", maxWidth: "400px", margin: "0 auto", lineHeight: 1.6 }}>
              I'm Buzz, your social media strategist. Instagram, TikTok, Facebook, YouTube — I'll help Frozen Assets own every platform. What's the play?
            </div>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} style={{
            display: "flex",
            justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
          }}>
            <div style={{
              maxWidth: "80%",
              padding: "12px 16px",
              borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
              background: msg.role === "user"
                ? "linear-gradient(135deg, #00b4ff, #0066ff)"
                : "rgba(255,255,255,0.06)",
              color: "#fff",
              fontSize: "14px",
              lineHeight: 1.7,
              border: msg.role === "user" ? "none" : "1px solid rgba(0,180,255,0.15)",
              whiteSpace: "pre-wrap",
            }}>
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <div style={{
              padding: "12px 20px",
              borderRadius: "16px 16px 16px 4px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(0,180,255,0.15)",
              display: "flex", gap: "6px", alignItems: "center",
            }}>
              {[0, 1, 2].map((j) => (
                <div key={j} style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: "#00b4ff",
                  animation: `pulse 1.2s ease-in-out ${j * 0.2}s infinite`,
                }} />
              ))}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={{
        padding: "16px 24px 24px",
        borderTop: "1px solid rgba(0,180,255,0.1)",
        background: "rgba(0,0,0,0.3)",
      }}>
        <div style={{
          display: "flex", gap: "10px", alignItems: "flex-end",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "16px",
          border: "1px solid rgba(0,180,255,0.2)",
          padding: "8px 8px 8px 16px",
        }}>
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="What's the strategy?"
            rows={1}
            style={{
              flex: 1, background: "transparent", border: "none", outline: "none",
              color: "#fff", fontSize: "14px", resize: "none",
              fontFamily: "inherit", lineHeight: 1.5, padding: "6px 0",
            }}
          />
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            style={{
              width: 40, height: 40, borderRadius: "12px",
              background: input.trim() ? "linear-gradient(135deg, #00b4ff, #0066ff)" : "rgba(255,255,255,0.1)",
              border: "none", cursor: input.trim() ? "pointer" : "default",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#fff", fontSize: "18px", flexShrink: 0,
              transition: "all 0.2s",
            }}
          >→</button>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1); }
        }
        textarea::placeholder { color: rgba(255,255,255,0.3); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(0,180,255,0.3); border-radius: 3px; }
      `}</style>
    </div>
  );
}

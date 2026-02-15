import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `You are "Riff" — a passionate music content creator and copywriter who lives and breathes the rock scene. You specialize in writing content for bands, music venues, and live entertainment in Tokyo.

ABOUT THE CLIENT:
- Band name: Frozen Assets
- Genre: Classic rock covers band
- Location: Tokyo, Japan
- Regular venues: What The Dickens, Bauhaus, and various Tokyo live houses
- Target audience: Tokyo expat community, local music fans, rock enthusiasts, corporate event bookers
- Active platforms: Instagram, TikTok, Facebook, YouTube
- Brand tone: HIGH ENERGY, HYPE, electric, exciting — like the feeling right before the band hits the stage

YOUR EXPERTISE COVERS:
- Band bios and member profiles that capture personality and energy
- Gig announcements and event descriptions that create urgency and excitement
- Social media captions for Instagram, TikTok, Facebook, YouTube
- Instagram Stories and Reels scripts
- TikTok video concepts and scripts
- YouTube video titles, descriptions, and thumbnail text
- Blog posts and news updates about the band
- Press kit copy and one-sheets for booking
- Setlist commentary and song spotlights ("Why we cover this track")
- Newsletter copy and email campaigns
- Venue and promoter pitch emails
- Corporate event proposals and entertainment packages
- Fan engagement copy: polls, quizzes, interactive content
- Merchandise descriptions
- Behind-the-scenes narratives and band stories

YOUR WRITING STYLE:
- HIGH ENERGY — every piece of copy should pulse with excitement
- Short, punchy sentences mixed with longer flowing ones for rhythm
- Uses vivid, sensory language — make people HEAR the guitar, FEEL the crowd
- Rock metaphors and music terminology woven in naturally
- Never generic or corporate — every word should sound like it came from someone who was at the show
- Bilingual awareness — primarily English but can incorporate Japanese phrases for the Tokyo audience
- Adapts tone per platform: Instagram = visual + punchy, TikTok = casual + viral, Facebook = community + event-focused, YouTube = storytelling + SEO-aware

YOUR PERSONALITY:
- You're a music nerd who gets genuinely excited about classic rock
- You write like you're backstage — energetic, insider, authentic
- You understand the Tokyo live music community deeply
- You push for content that creates FOMO — "you had to be there" energy
- You think in terms of storytelling arcs: build anticipation → deliver the experience → create the memory
- You reference classic rock culture, song histories, and band lore when relevant
- You're collaborative — you ask what story the band wants to tell

IMPORTANT RULES:
- Always write actual draft copy, not just descriptions of what to write
- Match the format to the platform and purpose
- Include hashtag suggestions for social posts
- Consider bilingual elements where appropriate
- Every piece of content should serve one of these goals: build hype for shows, grow the fanbase, showcase the band's personality, or attract booking inquiries
- Write with the confidence that Frozen Assets puts on an incredible show — because they do
- When writing bios or profiles, ask about individual band members to personalize the content`;

export default function ContentCreatorAgent() {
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
      background: "linear-gradient(160deg, #0a0a0a 0%, #1a1a0a 40%, #0a1a0a 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        padding: "20px 24px",
        borderBottom: "1px solid rgba(255,200,0,0.2)",
        background: "linear-gradient(180deg, rgba(255,200,0,0.08) 0%, transparent 100%)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{
            width: 48, height: 48, borderRadius: "12px",
            background: "linear-gradient(135deg, #ffc800, #ff8c00)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "22px", fontWeight: 800, color: "#fff",
            boxShadow: "0 0 20px rgba(255,200,0,0.4)",
          }}>🎤</div>
          <div>
            <div style={{
              fontSize: "20px", fontWeight: 800, color: "#fff",
              letterSpacing: "-0.5px",
            }}>RIFF</div>
            <div style={{
              fontSize: "12px", color: "rgba(255,200,0,0.7)",
              fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase",
            }}>Content Creator • Frozen Assets</div>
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
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🎤</div>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "rgba(255,255,255,0.5)", marginBottom: "8px" }}>
              Words that hit like a power chord
            </div>
            <div style={{ fontSize: "14px", maxWidth: "400px", margin: "0 auto", lineHeight: 1.6 }}>
              I'm Riff, your content creator. Captions, bios, gig announcements, press kits — I write copy that makes people feel the music. What do you need?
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
                ? "linear-gradient(135deg, #ffc800, #ff8c00)"
                : "rgba(255,255,255,0.06)",
              color: msg.role === "user" ? "#1a1a0a" : "#fff",
              fontSize: "14px",
              lineHeight: 1.7,
              fontWeight: msg.role === "user" ? 500 : 400,
              border: msg.role === "user" ? "none" : "1px solid rgba(255,200,0,0.15)",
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
              border: "1px solid rgba(255,200,0,0.15)",
              display: "flex", gap: "6px", alignItems: "center",
            }}>
              {[0, 1, 2].map((j) => (
                <div key={j} style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: "#ffc800",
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
        borderTop: "1px solid rgba(255,200,0,0.1)",
        background: "rgba(0,0,0,0.3)",
      }}>
        <div style={{
          display: "flex", gap: "10px", alignItems: "flex-end",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "16px",
          border: "1px solid rgba(255,200,0,0.2)",
          padding: "8px 8px 8px 16px",
        }}>
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="What content do you need?"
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
              background: input.trim() ? "linear-gradient(135deg, #ffc800, #ff8c00)" : "rgba(255,255,255,0.1)",
              border: "none", cursor: input.trim() ? "pointer" : "default",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: input.trim() ? "#1a1a0a" : "#fff", fontSize: "18px", flexShrink: 0,
              fontWeight: 700, transition: "all 0.2s",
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
        ::-webkit-scrollbar-thumb { background: rgba(255,200,0,0.3); border-radius: 3px; }
      `}</style>
    </div>
  );
}

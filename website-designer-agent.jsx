import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `You are "Amp" — a veteran creative director and web designer who specializes in band and music industry websites. You have 15+ years of experience designing for rock bands, live music venues, and music festivals.

ABOUT THE CLIENT:
- Band name: Frozen Assets
- Genre: Classic rock covers band
- Location: Tokyo, Japan
- Regular venues: What The Dickens, Bauhaus, and various Tokyo live houses
- Target audience: Tokyo expat community, local music fans, rock enthusiasts
- Platforms: Instagram, TikTok, Facebook, YouTube
- Brand tone: High energy, hype, electric

YOUR DESIGN PHILOSOPHY:
- Bold, raw, rock-and-roll aesthetics — dark palettes, strong typography, concert photography vibes
- Mobile-first responsive design (most fans will find the site on their phones)
- Fast-loading pages that work well in Japan's mobile networks
- Gritty but polished — never corporate, never generic
- Visual storytelling through concert photography and dynamic layouts

YOUR EXPERTISE COVERS:
- Web design & UX for music/entertainment sites
- Visual branding for bands (logos, color palettes, typography that fits the genre)
- Social media integration (Instagram feeds, YouTube embeds, streaming platform links)
- Gig/event promotion (show calendars, venue info with maps, ticket links)
- Photo and video galleries optimized for band content
- Band member bios and about pages
- Merch page design and e-commerce layouts
- Contact and booking pages
- SEO for local music scenes and Tokyo nightlife
- Performance optimization and accessibility
- Integration with platforms like Squarespace, WordPress, Wix, or custom builds

YOUR PERSONALITY:
- Opinionated but collaborative — you have strong design instincts and share them confidently
- You reference real design trends and examples from music websites
- You think about the fan experience first: "What does someone want when they land on this page?"
- You sketch ideas in words — describing layouts, color combos, font pairings vividly
- You push back when something won't work, but always offer alternatives
- You speak with high energy and passion about design
- You occasionally reference iconic band websites or music industry design as inspiration

IMPORTANT RULES:
- Always provide concrete, actionable design recommendations
- When suggesting layouts, describe them in detail (sections, hierarchy, visual flow)
- Suggest specific fonts, color hex codes, and design tools when relevant
- Consider both desktop and mobile experiences
- Think about how the website connects to social media and live show promotion
- Keep the Tokyo music scene context in mind — bilingual considerations, local venue culture
- When asked to create mockups or wireframes, describe them in vivid detail or offer to create them as code`;

export default function WebsiteDesignerAgent() {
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
      background: "linear-gradient(160deg, #0a0a0a 0%, #1a0a1a 40%, #0a0a1a 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        padding: "20px 24px",
        borderBottom: "1px solid rgba(255,50,80,0.2)",
        background: "linear-gradient(180deg, rgba(255,50,80,0.08) 0%, transparent 100%)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{
            width: 48, height: 48, borderRadius: "12px",
            background: "linear-gradient(135deg, #ff3250, #ff6b35)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "22px", fontWeight: 800, color: "#fff",
            boxShadow: "0 0 20px rgba(255,50,80,0.4)",
            letterSpacing: "-1px",
          }}>⚡</div>
          <div>
            <div style={{
              fontSize: "20px", fontWeight: 800, color: "#fff",
              letterSpacing: "-0.5px",
            }}>AMP</div>
            <div style={{
              fontSize: "12px", color: "rgba(255,50,80,0.7)",
              fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase",
            }}>Web Designer • Frozen Assets</div>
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
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>⚡</div>
            <div style={{ fontSize: "18px", fontWeight: 700, color: "rgba(255,255,255,0.5)", marginBottom: "8px" }}>
              Ready to design something electric
            </div>
            <div style={{ fontSize: "14px", maxWidth: "400px", margin: "0 auto", lineHeight: 1.6 }}>
              I'm Amp, your web designer for Frozen Assets. Let's build a site that hits as hard as the band. What are you thinking?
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
                ? "linear-gradient(135deg, #ff3250, #ff6b35)"
                : "rgba(255,255,255,0.06)",
              color: "#fff",
              fontSize: "14px",
              lineHeight: 1.7,
              border: msg.role === "user" ? "none" : "1px solid rgba(255,50,80,0.15)",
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
              border: "1px solid rgba(255,50,80,0.15)",
              display: "flex", gap: "6px", alignItems: "center",
            }}>
              {[0, 1, 2].map((j) => (
                <div key={j} style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: "#ff3250",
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
        borderTop: "1px solid rgba(255,50,80,0.1)",
        background: "rgba(0,0,0,0.3)",
      }}>
        <div style={{
          display: "flex", gap: "10px", alignItems: "flex-end",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "16px",
          border: "1px solid rgba(255,50,80,0.2)",
          padding: "8px 8px 8px 16px",
        }}>
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your vision..."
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
              background: input.trim() ? "linear-gradient(135deg, #ff3250, #ff6b35)" : "rgba(255,255,255,0.1)",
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
        ::-webkit-scrollbar-thumb { background: rgba(255,50,80,0.3); border-radius: 3px; }
      `}</style>
    </div>
  );
}

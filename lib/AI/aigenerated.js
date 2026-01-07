export async function generateAIBlog(title) {
  try {
    if (!title) {
      throw new Error("Title is required for AI generation");
    }

    const res = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",

          // REQUIRED by OpenRouter
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "Next.js Blog App"
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3.3-70b-instruct",
          messages: [
            {
              role: "system",
              content:
                "You are a professional SEO blog writer. Respond ONLY with valid JSON. No markdown, no explanations."
            },
            {
              role: "user",
              content: `Write a professional SEO blog on "${title}" strictly in this JSON format:

{
  "metaDescription": "SEO meta description (max 160 characters)",
  "sections": [
    {
      "heading": "Heading title",
      "content": "Detailed paragraph"
    }
  ],
  "images": [
   
  ]
}

Rules:
- images array MUST contain exactly 5 items
- Images must be relevant to the blog topic
- Output ONLY valid JSON`
            }
          ],
          temperature: 0.7,
          max_tokens: 1100
        })
      }
    );

    if (!res.ok) {
      const errText = await res.text();
      throw new Error("AI API failed: " + errText);
    }

    const data = await res.json();

    let content = data?.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("Empty AI response");
    }

    // 🔥 Clean markdown if AI adds it
    content = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(content);

    // ✅ Strict validation
    if (
      !parsed.metaDescription ||
      !Array.isArray(parsed.sections) ||
      parsed.sections.length === 0 ||
      !Array.isArray(parsed.images) ||
      parsed.images.length !== 5
    ) {
      throw new Error("Invalid AI JSON structure");
    }

    return parsed;

  } catch (error) {
    console.error("AI ERROR 👉", error);
    throw new Error("AI generation failed");
  }
}

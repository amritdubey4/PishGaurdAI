import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { type, content } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const systemPrompt =
      type === "url"
        ? `You are an expert cybersecurity analyst specializing in phishing URL detection. Analyze the given URL for phishing indicators.

You MUST respond using the "phishing_analysis" tool.

Consider:
- Domain similarity to known brands (typosquatting, homograph attacks)
- Suspicious URL structure (excessive subdomains, random strings, IP addresses)
- Domain TLD risk (.xyz, .tk, .ml are higher risk)
- Character substitution (0 for o, 1 for l, etc.)
- Known phishing patterns (fake login pages, credential harvesting)
- URL length and complexity
- Presence of suspicious keywords (secure, verify, login, account, update)

Provide a risk score 0-100 where 0 is completely safe and 100 is definitely phishing.`
        : `You are an expert cybersecurity analyst specializing in phishing email detection. Analyze the given email content for phishing indicators.

You MUST respond using the "phishing_analysis" tool.

Consider:
- Sender spoofing indicators
- Urgency/pressure language patterns
- Suspicious links or domains mentioned
- Grammar and formatting anomalies typical of phishing
- Social engineering tactics (impersonation, authority, scarcity)
- Requests for sensitive information
- Mismatched sender names and domains

Provide a risk score 0-100 where 0 is completely safe and 100 is definitely phishing.`;

    const userPrompt =
      type === "url"
        ? `Analyze this URL for phishing: ${content}`
        : `Analyze this email content for phishing:\n\n${content}`;

    const tools = [
      {
        type: "function",
        function: {
          name: "phishing_analysis",
          description: "Return structured phishing analysis results",
          parameters: {
            type: "object",
            properties: {
              score: {
                type: "number",
                description: "Risk score from 0-100",
              },
              status: {
                type: "string",
                enum: ["safe", "suspicious", "dangerous"],
                description: "Overall threat status",
              },
              indicators: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    label: { type: "string", description: "Indicator name" },
                    value: {
                      type: "string",
                      description: "Analysis finding",
                    },
                    status: {
                      type: "string",
                      enum: ["safe", "warning", "danger"],
                    },
                  },
                  required: ["label", "value", "status"],
                  additionalProperties: false,
                },
                description:
                  "Array of 4 security indicators analyzed. For URLs: Domain Similarity, SSL/TLD Risk, URL Structure, Threat Patterns. For emails: Sender Analysis, Suspicious Links, Language Patterns, Social Engineering.",
              },
              explanation: {
                type: "string",
                description:
                  "2-3 sentence summary explaining the analysis results",
              },
            },
            required: ["score", "status", "indicators", "explanation"],
            additionalProperties: false,
          },
        },
      },
    ];

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt },
          ],
          tools,
          tool_choice: {
            type: "function",
            function: { name: "phishing_analysis" },
          },
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({
            error: "Rate limit exceeded. Please try again in a moment.",
          }),
          {
            status: 429,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({
            error:
              "AI usage limit reached. Please add credits to your workspace.",
          }),
          {
            status: 402,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      const text = await response.text();
      console.error("AI gateway error:", response.status, text);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];

    if (!toolCall?.function?.arguments) {
      throw new Error("AI did not return structured analysis");
    }

    const analysis = JSON.parse(toolCall.function.arguments);

    return new Response(JSON.stringify(analysis), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("analyze-phishing error:", e);
    return new Response(
      JSON.stringify({
        error: e instanceof Error ? e.message : "Unknown error",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});

import { NextRequest } from "next/server";
import { FORTUNA_KNOWLEDGE_BASE, FORTUNA_SPEAKERS, FORTUNA_SCHEDULE } from "@/lib/constants";
import { GoogleGenAI } from "@google/genai";

function detectTriggers(userMessage: string, aiText: string): {
  triggerCard: "waitlist" | "escalation" | null;
  suggestedFollowUps: string[];
} {
  const combined = (userMessage + " " + aiText).toLowerCase();
  
  const isEscalation =
    combined.includes("refund") ||
    combined.includes("acl") ||
    combined.includes("companion") ||
    combined.includes("wheelchair") ||
    combined.includes("accessible") ||
    combined.includes("disability") ||
    combined.includes("medical") ||
    combined.includes("billing") ||
    combined.includes("charge") ||
    combined.includes("dispute") ||
    combined.includes("human") ||
    combined.includes("representative") ||
    combined.includes("complaint");

  const isWaitlist =
    combined.includes("waitlist") ||
    combined.includes("2027") ||
    combined.includes("diamond") ||
    combined.includes("vip") ||
    combined.includes("ticket") ||
    combined.includes("tier") ||
    combined.includes("perk") ||
    combined.includes("inner circle") ||
    combined.includes("tour dates") ||
    combined.includes("reserve") ||
    combined.includes("allocation");

  let triggerCard: "waitlist" | "escalation" | null = null;
  if (isEscalation) {
    triggerCard = "escalation";
  } else if (isWaitlist) {
    triggerCard = "waitlist";
  }

  // Dynamic suggested follow-ups
  const followUps: string[] = [];
  if (combined.includes("tony")) {
    followUps.push("What are Tony Robbins' 7 Forces of Business Mastery?");
    followUps.push("What time is Tony Robbins on stage?");
    followUps.push("How do I attend the Diamond speaker dinner?");
  } else if (combined.includes("steven") || combined.includes("bartlett") || combined.includes("diary")) {
    followUps.push("What is Steven Bartlett's session topic?");
    followUps.push("How does Steven Bartlett advise scaling with AI?");
    followUps.push("Compare VIP vs Diamond perks");
  } else if (combined.includes("brecka") || combined.includes("biohack") || combined.includes("health") || combined.includes("longevity")) {
    followUps.push("What is Gary Brecka's cellular methylation protocol?");
    followUps.push("What are Gary Brecka's tips for executive stamina?");
    followUps.push("What is the summit day timetable?");
  } else if (combined.includes("gianni") || combined.includes("paul") || combined.includes("sidcor") || combined.includes("founder")) {
    followUps.push("What are Paul Siderovski's wealth structuring frameworks?");
    followUps.push("What is the Inner Circle founder mastermind?");
    followUps.push("How can I join the 2027 Australian Tour waitlist?");
  } else if (combined.includes("schedule") || combined.includes("time") || combined.includes("agenda") || combined.includes("timetable")) {
    followUps.push("What time does Tony Robbins take the stage?");
    followUps.push("Can I bring a backpack to the arena?");
    followUps.push("Is the arena cashless for food & drinks?");
  } else if (combined.includes("backpack") || combined.includes("bag") || combined.includes("arena") || combined.includes("parking")) {
    followUps.push("Where is parking for Afterpay Arena in Sydney?");
    followUps.push("What time do doors open on summit day?");
    followUps.push("What is the summit dress code?");
  } else if (combined.includes("vip") || combined.includes("diamond") || combined.includes("tier") || combined.includes("perk")) {
    followUps.push("How can I join the 2027 Australian Tour waitlist?");
    followUps.push("What is included in the Limitless X trial?");
    followUps.push("Who is eligible for the Diamond Private Dinner?");
  } else if (combined.includes("transfer") || combined.includes("refund") || combined.includes("acl")) {
    followUps.push("What is the cutoff deadline for name changes?");
    followUps.push("Can I bring a companion card guest?");
    followUps.push("Compare VIP vs Diamond perks");
  } else if (combined.includes("wheelchair") || combined.includes("accessible") || combined.includes("companion")) {
    followUps.push("How do Companion Cards work?");
    followUps.push("What is the arena bag size limit?");
    followUps.push("When will 2027 tour dates be announced?");
  } else {
    followUps.push("Who are the headline speakers?");
    followUps.push("Compare VIP vs. Diamond perks");
    followUps.push("Can I bring a backpack to Afterpay Arena?");
  }

  return {
    triggerCard,
    suggestedFollowUps: followUps.slice(0, 3),
  };
}

function getFallbackResponse(userMessage: string): string {
  const q = userMessage.toLowerCase();

  // 1. Tony Robbins & 7 Forces
  if (q.includes("tony") || q.includes("7 forces") || q.includes("forces of business")) {
    return `### **Tony Robbins: Headline Keynote Immersion**

Tony Robbins is the world's premier life and business strategist, having empowered 50M+ people across 100 countries. At Fortuna One, Tony delivers his legendary grand finale immersion:

- **Session Time:** Summit Day • **3:45 PM – 6:00 PM+**
- **Masterclass Topic:** *"The 7 Forces of Business Mastery, Wealth Psychology & Peak Performance"*
- **Core Frameworks Unpacked:**
  1. **World-Class Optimization:** Exponential growth through marginal gains.
  2. **Strategic Innovation:** Creating irresistible competitive moats.
  3. **World-Class Marketing & Sales:** Eliminating reliance on commoditized funnels.
  4. **Anticipatory Financial Intelligence:** Protecting margins against macro volatility.
  5. **Tri-State Conditioning:** Aligning executive physiology, focus, and language for fearless decisions.

*Diamond & Inner Circle credential holders also attend the intimate Private Dinner with Tony Robbins following the keynote.*`;
  }

  // 2. Steven Bartlett
  if (q.includes("steven") || q.includes("bartlett") || q.includes("diary of a ceo")) {
    return `### **Steven Bartlett: AI Transformation & Digital Brand Moats**

Steven Bartlett is the founder of Social Chain and Flight Story, host of Europe's top business podcast *The Diary of a CEO*, and tech investor:

- **Session Time:** Summit Day • **1:00 PM – 2:30 PM**
- **Masterclass Topic:** *"Modern Business Scaling, AI Transformation & Digital Audience Moats"*
- **Core Takeaways:**
  - **Audience as the Primary Asset:** How modern enterprises build proprietary media channels that out-compete traditional paid ad spend.
  - **AI Enterprise Automation:** Deploying autonomous AI agents into executive workflows to scale output without linearly scaling headcount.
  - **Brand Defensibility:** Building hyper-loyal customer communities that cannot be commoditized by competitors.`;
  }

  // 3. Gary Brecka & Human Longevity
  if (q.includes("brecka") || q.includes("biohack") || q.includes("methylation") || q.includes("health") || q.includes("longevity")) {
    return `### **Gary Brecka: Cellular Optimization & Executive Endurance**

Gary Brecka is a renowned Human Biologist, co-founder of 10X Health System, and leading authority on human peak performance:

- **Session Time:** Summit Day • **10:15 AM – 11:45 AM**
- **Masterclass Topic:** *"Human Biology Optimization & Executive Stamina Without Burnout"*
- **Core Protocols:**
  - **Genetic Methylation Testing:** How identifying MTHFR gene variants removes chronic brain fog, sleep disruption, and afternoon energy crashes.
  - **Thermal Biohacking:** Daily deliberate cold exposure and infrared thermal protocols for cardiovascular and immune resilience.
  - **Breathwork for Neuro-Clarity:** Rapid oxygenation techniques to reset cortisol and enter high-focus states during intense 14-hour executive days.`;
  }

  // 4. Gianni Michelini & Paul Siderovski
  if (q.includes("gianni") || q.includes("paul") || q.includes("siderovski") || q.includes("sidcor") || q.includes("founder") || q.includes("ceo")) {
    return `### **Fortuna One Leadership & Summit Hosts**

Fortuna One is conceived and hosted by two of Australia's premier business visionaries:

- **Gianni Michelini (CEO, Fortuna One):**
  - International entrepreneur and mastermind architect. Partner to global icons and visionary behind bringing tier-one arena summits to Australian shores.
  - Keynote: *"The Proximity Principle: Why the Room You Are in Determines Your Valuation and International Deal Flow."*

- **Paul Siderovski (Founder, Fortuna One & SiDCOR):**
  - Founder of SiDCOR Chartered Accountants and ODIS. Trusted strategic advisor and wealth architect to Australia's leading high-net-worth founders and family offices.
  - Keynote: *"The Fortress Balance Sheet: Protecting Assets, Structuring Australian Trusts, and Scaling Legitimate Tax-Shielded Wealth."*`;
  }

  // 5. Kayla Itsines & Shelley Sullivan
  if (q.includes("kayla") || q.includes("itsines") || q.includes("sweat") || q.includes("shelley") || q.includes("mcobeauty")) {
    return `### **Kayla Itsines & Shelley Sullivan: Consumer Empire Building**

- **Kayla Itsines:** Co-founder of the global *Sweat* fitness empire ($400M+ exit to iFIT). Keynote on community-first viral loops, retention architecture, and transforming customers into passionate brand advocates.
- **Shelley Sullivan:** Founder of ModelCo and MCoBeauty, pioneering mass-prestige beauty across global retail channels. Keynote on supply chain resilience, founder grit, and international distribution dominance.`;
  }

  // 6. Agenda & Timetable
  if (q.includes("schedule") || q.includes("agenda") || q.includes("timing") || q.includes("hours") || q.includes("timetable")) {
    return `### **Official Summit Day Timetable**

- **7:00 AM – 8:15 AM:** Arena Doors Open & Fast-Track Lanyard Pickup at Gate C (arrive by 7:15 AM for swift screening).
- **8:30 AM – 10:15 AM:** Opening Vision & Macroeconomic Moats with **Gianni Michelini & Paul Siderovski**.
- **10:15 AM – 11:45 AM:** High-Performance Biohacking & Cellular Longevity with **Gary Brecka**.
- **11:45 AM – 1:00 PM:** Executive Lunch Break *(Private Gourmet Diamond Lounge Hospitality)*.
- **1:00 PM – 2:30 PM:** AI Transformation, Modern Scale & Digital Moats with **Steven Bartlett**.
- **2:30 PM – 3:30 PM:** Scaling Community-First Empires with **Kayla Itsines & Shelley Sullivan**.
- **3:45 PM – 6:00 PM+:** Main Stage Grand Finale: The 7 Forces of Business Mastery with **Tony Robbins**.
- **7:00 PM – 10:00 PM:** Exclusive Diamond & Inner Circle Private Speaker Dinner with Keynotes & Founders.`;
  }

  // 7. Arena Security & Backpack Ban
  if (q.includes("backpack") || q.includes("bag") || q.includes("security") || q.includes("cloakroom") || q.includes("laptop")) {
    return `### **Arena Bag Policy & Security Standards (Afterpay Arena)**

For delegate safety and rapid VIP admission:

- **Strictly No Backpacks:** Backpacks of any size, rucksacks, briefcases, and duffel bags are **strictly prohibited** inside the arena.
- **Approved Bag Dimensions:** Only small clutches, designer purses, or compact handbags **smaller than A4 paper size (approx. 210mm × 297mm)** are permitted.
- **No Cloakroom:** The venue does **not** provide cloakroom or locker facilities. Prohibited items cannot be held by security.
- **Laptops / Tablets:** Permitted only if they fit within an approved A4-sized sleeve or small handbag. Backpack-style laptop sleeves are rejected at security.

**Executive Tip:** Travel light with essential devices and essentials only for swift priority fast-track entry.`;
  }

  // 8. VIP vs Diamond vs Inner Circle
  if (q.includes("vip") || q.includes("diamond") || q.includes("compare") || q.includes("inner circle") || q.includes("tier")) {
    return `### **Fortuna One Ticket Tiers & Privileges**

| Privilege | VIP Credential ($1,495 AUD) | Diamond Access ($3,995 AUD) | Inner Circle ($7,995 AUD) |
| :--- | :--- | :--- | :--- |
| **Arena Seating** | Priority Arena Bowl Seating | **Front-Row Seating (Rows 1–3)** | **Front-Row VIP Reserved Table** |
| **Fast-Track Entry** | Dedicated Gate C Fast Lane | Dedicated Red-Carpet Check-In | Personal Executive Concierge Host |
| **Lounge Access** | VIP Executive Lounge | **Private Diamond Lounge** | **Backstage & Speaker Green Room** |
| **Private Dinner** | Not Included | **Private Dinner with Keynotes** | **Private Dinner & Mastermind Table** |
| **Coaching** | Webinar Trial Access | **6 Full Months Limitless X** | **12 Months Executive Advisory** |
| **Deal Network** | Lifetime Community | Lifetime Deal Flow Access | **Direct Co-Investment Syndicates** |

*All ticket tiers include physical summit workbooks, materials, and digital accountability pods.*`;
  }

  // 9. Parking & Getting to Venues
  if (q.includes("parking") || q.includes("train") || q.includes("station") || q.includes("how to get") || q.includes("location") || q.includes("venue")) {
    return `### **Venue Access, Parking & Transit Guide**

- **Sydney (Afterpay Arena / Qudos Bank Arena):**
  - **Location:** 19 Edwin Flack Ave, Sydney Olympic Park NSW 2127.
  - **Parking:** Pre-booking Sydney Olympic Park **P1 Parking** is strongly advised to guarantee a reserved space.
  - **Public Transport:** Olympic Park Railway Station is a direct 3-minute walk to Arena Gate C. Frequent direct sprint trains run from Lidcombe and Central.
- **Melbourne (Rod Laver Arena):**
  - **Location:** Olympic Blvd, Melbourne VIC 3001.
  - **Transit:** Richmond & Jolimont train stations are within 5 minutes walk. Tram 70 stops directly at Melbourne Park.
- **Brisbane (Entertainment Centre):**
  - **Location:** Melaleuca Dr, Boondall QLD 4034. Direct rail access via Boondall Station.`;
  }

  // 10. Ticket Transfers & 10-Day Lock
  if (q.includes("transfer") || q.includes("friend") || q.includes("colleague") || q.includes("name change")) {
    return `### **Ticket Name Transfer & Assignment Policy**

Yes, you may reassign your summit ticket to a colleague or business partner:

- **Free Transfers:** Attendee names can be updated **free of charge** up until **10 days prior to summit day**.
- **10-Day Cutoff Lock:** Within 10 days of the summit, attendee registrations are strictly locked for security badge engraving, lanyard manufacturing, and venue security manifests.
- **How to Transfer:** Email \`support@fortunaone.com.au\` with your booking reference, original purchaser details, and the new delegate's full name, corporate title, email, and mobile.`;
  }

  // 11. Australian Consumer Law & Refunds
  if (q.includes("refund") || q.includes("cancel") || q.includes("money back") || q.includes("acl")) {
    return `### **Refund Policy & Australian Consumer Law (ACL)**

- **General Policy:** Summit tickets are strictly **non-refundable for change of mind**, in alignment with standard executive event ticketing terms.
- **Australian Consumer Law (ACL):** Statutory consumer guarantees under the ACL apply. If an event is cancelled or significantly rescheduled, attendees are entitled to remedies provided under Australian consumer legislation.
- **Flexible Alternative:** If you are unable to attend in person, you can transfer your ticket to a colleague or partner free of charge up to 10 days prior to the event.`;
  }

  // 12. Accessibility & Companion Card
  if (q.includes("companion") || q.includes("wheelchair") || q.includes("accessible") || q.includes("disability") || q.includes("carer")) {
    return `### **Accessibility & Companion Card Program**

Fortuna One ensures seamless accessibility across all summit venues:

- **Companion Card Acceptance:** Valid national government **Companion Card** holders receive a complimentary companion ticket when attending with a paid ticket holder.
- **Accessible Seating:** Wheelchair positions, step-free access bays, and companion seating are provisioned across all tier categories.
- **How to Register:** Forward a copy of your ticket confirmation and valid Companion Card to **support@fortunaone.com.au** at least 14 days prior to summit day so venue operations can assign your designated accessible bay.`;
  }

  // 13. Limitless X Business Coaching
  if (q.includes("limitless") || q.includes("coaching") || q.includes("pod") || q.includes("accountability")) {
    return `### **Limitless X Business Execution Coaching**

Limitless X is the premier execution accelerator and sister platform to Fortuna One:

- **What It Includes:**
  - **Weekly Execution Pods:** Small-group mastermind check-ins led by certified business architects.
  - **Revenue & Margin Frameworks:** Direct blueprints for cash flow optimization, enterprise sales pipelines, and AI workflow integration.
  - **Founder Accountability:** Structured milestones ensuring summit breakthroughs translate into measurable enterprise value.
- **Tier Entitlement:** Included complimentary for **6 Full Months** for all **Diamond Access** delegates (and 12 months for Inner Circle).`;
  }

  // 14. 2027 Tour Dates & Cities
  if (q.includes("2027") || q.includes("tour") || q.includes("cities") || q.includes("dates") || q.includes("waitlist")) {
    return `### **September 2027 Australian Tour (Sydney • Melbourne • Brisbane)**

Fortuna One is currently accepting priority registrations for the **September 2027 Australian Tour**:

- **Sydney:** September 18–20, 2027 • Afterpay Arena (Qudos Bank Arena).
- **Melbourne:** September 24–26, 2027 • Rod Laver Arena.
- **Brisbane:** October 1–3, 2027 • Brisbane Entertainment Centre.
- **Pre-Sale Window:** Waitlist members gain an exclusive **24-hour priority allocation window** before tickets open to the general public.`;
  }

  // 15. Dress Code, Climate & Cashless
  if (q.includes("dress code") || q.includes("wear") || q.includes("cashless") || q.includes("payment") || q.includes("food") || q.includes("age") || q.includes("child")) {
    return `### **Attendee Essentials: Dress Code, Payments & Age Rules**

- **Dress Code:** Executive smart casual or business attire. Arena climate control is cool throughout the day; bringing a tailored jacket or blazer is strongly advised.
- **100% Cashless Venues:** All catering, cafe, and official merchandise kiosks accept EFTPOS, major credit cards, Apple Pay, and Google Pay only. No cash is accepted on site.
- **Age Policy:** Minimum age is **11 years old**. Attendees aged 11–16 must hold a valid ticket and be accompanied by a ticket-holding adult at all times.`;
  }

  // 16. Default Welcome & Overview
  return `### **Welcome to the Fortuna One VIP Concierge**

I am your dedicated 24/7 executive assistant for all logistics, ticketing privileges, and speaker masterclasses for Fortuna One summits, led by **Gianni Michelini** and **Paul Siderovski**.

**How may I assist you today? You can ask about:**
- **Keynote Faculty:** Tony Robbins (7 Forces), Steven Bartlett (AI Moats), Gary Brecka (Cellular Longevity).
- **Summit Logistics:** Doors open 7:00 AM, Afterpay Arena bag limits (no backpacks), 100% cashless.
- **Ticket Tiers:** Comparing VIP Credential vs. Diamond Access vs. Inner Circle.
- **2027 Australian Tour:** Securing pre-sale priority for Sydney, Melbourne, and Brisbane.
- **Ticketing Policies:** 10-day name transfer cutoffs, Companion Cards, and Australian Consumer Law guidelines.`;
}

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    const lastUserMessage = messages[messages.length - 1]?.content || "";

    const apiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;

    // Detect triggers and dynamic follow-ups
    const { triggerCard, suggestedFollowUps } = detectTriggers(lastUserMessage, "");

    // If no API key configured, use our ultra-realistic streaming fallback mode
    if (!apiKey) {
      const fallbackContent = getFallbackResponse(lastUserMessage);
      
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          const words = fallbackContent.split(" ");
          for (let i = 0; i < words.length; i++) {
            const chunk = words[i] + (i < words.length - 1 ? " " : "");
            const payload = JSON.stringify({
              type: "token",
              text: chunk,
            }) + "\n";
            controller.enqueue(encoder.encode(payload));
            await new Promise((resolve) => setTimeout(resolve, 15));
          }

          const metaPayload = JSON.stringify({
            type: "metadata",
            triggerCard,
            suggestedFollowUps,
          }) + "\n";
          controller.enqueue(encoder.encode(metaPayload));
          controller.close();
        },
      });

      return new Response(stream, {
        headers: {
          "Content-Type": "application/x-ndjson",
          "Cache-Control": "no-cache",
        },
      });
    }

    // If GEMINI_API_KEY is available, use Google GenAI SDK
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const systemInstruction = FORTUNA_KNOWLEDGE_BASE;
    
    const formattedContents = messages.map((m: { role: string; content: string }) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const responseStream = await ai.models.generateContentStream({
      model: "gemini-2.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.35,
      },
    });

    const encoder = new TextEncoder();
    let accumulatedText = "";

    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of responseStream) {
            const chunkText = chunk.text || "";
            if (chunkText) {
              accumulatedText += chunkText;
              const payload = JSON.stringify({
                type: "token",
                text: chunkText,
              }) + "\n";
              controller.enqueue(encoder.encode(payload));
            }
          }

          const dynamicMeta = detectTriggers(lastUserMessage, accumulatedText);
          const metaPayload = JSON.stringify({
            type: "metadata",
            triggerCard: dynamicMeta.triggerCard || triggerCard,
            suggestedFollowUps: dynamicMeta.suggestedFollowUps,
          }) + "\n";
          controller.enqueue(encoder.encode(metaPayload));
          controller.close();
        } catch (err: unknown) {
          const errorMessage = err instanceof Error ? err.message : "Error during streaming";
          controller.enqueue(
            encoder.encode(
              JSON.stringify({
                type: "error",
                message: errorMessage,
              }) + "\n"
            )
          );
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "application/x-ndjson",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error: unknown) {
    console.error("Chat API error:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to process chat request";
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

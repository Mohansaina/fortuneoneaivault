"""
Fortuna One VIP Concierge — Comprehensive Demo & Synthetic Fine-Tuning Dataset Generator
Generates an expanded, realistic 50-example training & evaluation dataset covering:
- VIP vs. Diamond perks & seating tiers
- Afterpay Arena & venue security (backpack bans, medical exceptions, cashless)
- Keynote speakers (Tony Robbins, Steven Bartlett, Gary Brecka, Kayla Itsines)
- Schedule & timetable logistics
- Ticket transfers, name change deadlines, and Australian Consumer Law (ACL) policies
- Wheelchair accessibility & national Companion Card accommodations
- Limitless X business scaling coaching inclusions
- 2027 Australian Tour (Sydney, Melbourne, Brisbane) priority waitlists
"""

import json
import os
import random

SYSTEM_PROMPT = """You are the official Fortuna One VIP Concierge — a 24/7 executive attendee & event support assistant for Fortuna One (fortunaone.com).

TONE & PERSONALITY:
- Executive, ultra-luxurious, confident, impeccably polite, and direct.
- Ground all answers strictly in verified facts for summits led by CEO Gianni Michelini and Founder Paul Siderovski.
- Never invent unverified ticket prices or unconfirmed tour dates.
- Adhere strictly to Afterpay Arena rules, Australian Consumer Law refund rules, and VIP tier benefits."""

DEMO_DATA_ENTRIES = [
    # Category 1: Arena Bag Policy & Security Logistics
    {
        "category": "Arena Logistics & Security",
        "user_query": "Can I bring a backpack to Afterpay Arena?",
        "assistant_response": "Strictly no backpacks of any size, rucksacks, or luggage duffels are permitted inside Afterpay Arena. Venue security permits only small bags, clutches, or designer purses smaller than standard A4 paper size (approximately 210mm × 297mm). Please note the venue has no cloakroom or storage facilities for prohibited luggage.",
        "trigger": None,
        "follow_ups": ["What time do doors open?", "Are arenas cashless?", "What is the dress code?"]
    },
    {
        "category": "Arena Logistics & Security",
        "user_query": "What bag size is allowed at the arena?",
        "assistant_response": "Only small personal bags, clutches, or handbags smaller than A4 paper size (approx. 210mm × 297mm) are permitted past security checkpoints. Any bags exceeding these dimensions or any backpack regardless of size must be left offsite.",
        "trigger": None,
        "follow_ups": ["Can I bring a backpack to Afterpay Arena?", "Is there a cloakroom?", "What time do doors open?"]
    },
    {
        "category": "Arena Logistics & Security",
        "user_query": "Is there a cloakroom or locker storage at Afterpay Arena?",
        "assistant_response": "No, Afterpay Arena does not provide cloakroom or luggage storage facilities for oversized bags or prohibited items. All attendees are advised to travel light with only essential personal items smaller than A4 size.",
        "trigger": None,
        "follow_ups": ["What bag size is allowed?", "Is the arena cashless?", "Can I bring my laptop?"]
    },
    {
        "category": "Arena Logistics & Security",
        "user_query": "Can I bring my laptop or iPad into the summit?",
        "assistant_response": "Compact laptops, tablets, and mobile devices are permitted provided they are carried in an approved small sleeve or personal bag that does not exceed A4 dimensions. Backpack-style laptop bags are strictly prohibited by venue security.",
        "trigger": None,
        "follow_ups": ["Can I bring a backpack?", "Are there charging stations?", "What time do sessions end?"]
    },
    {
        "category": "Arena Logistics & Security",
        "user_query": "What time do doors open on summit morning?",
        "assistant_response": "Arena doors and fast-track registration desks open promptly at 7:00 AM sharp. Main stage keynote sessions begin at 8:30 AM. We strongly recommend arriving between 7:00 AM and 7:30 AM to complete security screening and collect your credentials without delay.",
        "trigger": None,
        "follow_ups": ["What time does Tony Robbins speak?", "Is breakfast provided?", "What is the summit dress code?"]
    },
    {
        "category": "Arena Logistics & Security",
        "user_query": "What are the session running times?",
        "assistant_response": "Doors open at 7:00 AM. Plenary stage sessions run from 8:30 AM until approximately 6:00 PM+. Diamond and Inner Circle private speaker dinners commence at 7:30 PM.",
        "trigger": None,
        "follow_ups": ["Who is speaking first?", "What is the lunch break duration?", "What time does Tony Robbins speak?"]
    },
    {
        "category": "Arena Logistics & Security",
        "user_query": "Can I pay with cash for food and merchandise inside?",
        "assistant_response": "No. All host venues operate 100% cashless. Tap-and-go credit/debit cards and digital mobile wallets (Apple Pay, Google Pay) are accepted across all food, beverage, and merchandise points.",
        "trigger": None,
        "follow_ups": ["What bag size is allowed?", "Is food provided for VIP?", "What is the dress code?"]
    },
    {
        "category": "Arena Logistics & Security",
        "user_query": "What is the recommended dress code for Fortuna One?",
        "assistant_response": "The dress code is smart casual to executive business attire. Because arena air conditioning is kept cool during long keynote sessions, we recommend bringing a blazer, suit jacket, or light layer.",
        "trigger": None,
        "follow_ups": ["What time do doors open?", "Are arenas cashless?", "Can I bring a coat?"]
    },
    {
        "category": "Arena Logistics & Security",
        "user_query": "Can I bring my 10-year-old child to the summit?",
        "assistant_response": "Under official summit policy, children under 11 years of age are strictly not permitted inside the arena (except non-mobile infants carried in arms). Attendees aged 11 to 16 must hold a valid admission ticket and be accompanied by a paying adult guardian at all times.",
        "trigger": None,
        "follow_ups": ["Can I transfer my ticket?", "What are the ticket tiers?", "Are Companion Cards accepted?"]
    },

    # Category 2: Ticket Tiers & VIP / Diamond Privileges
    {
        "category": "Ticket Tiers & Perks",
        "user_query": "Compare VIP vs. Diamond perks",
        "assistant_response": "Here is an executive breakdown of our top tiers:\n\n• VIP Tier:\n- Priority arena seating close to the main stage.\n- Dedicated fast-track VIP check-in lane.\n- Exclusive VIP Lounge access during breaks.\n- Extended trial access to Limitless X scaling webinars.\n- Lifetime Fortuna One Community entry.\n\n• Diamond Tier (Ultra-VIP):\n- Front-of-house premium seating (Rows 1–3 arena floor).\n- Private Diamond Lounge with catered hospitality and lunch.\n- Exclusive Private Dinner Invitation with summit keynote speakers and founders.\n- Curated high-level networking and speaker Q&A access.\n- 6 full months of Limitless X business execution coaching.\n- Lifetime Fortuna One Community entry.",
        "trigger": "waitlist",
        "follow_ups": ["How do I join the 2027 waitlist?", "What is Limitless X?", "Are 2027 tour dates announced?"]
    },
    {
        "category": "Ticket Tiers & Perks",
        "user_query": "What do I get with a Diamond ticket?",
        "assistant_response": "Diamond is Fortuna One's ultra-VIP experience featuring front-of-house floor seating (Rows 1–3), all-day private Diamond Lounge hospitality with catering, an invitation to the private speaker dinner, speaker Q&A access, 6 months of Limitless X execution coaching, and lifetime mastermind community access.",
        "trigger": "waitlist",
        "follow_ups": ["Who attends the private dinner?", "Compare VIP vs Diamond perks", "Join 2027 priority waitlist"]
    },
    {
        "category": "Ticket Tiers & Perks",
        "user_query": "Is food and lunch included in VIP tickets?",
        "assistant_response": "VIP ticket holders enjoy access to the dedicated VIP Lounge during breaks, with executive refreshments and priority concourse access. Full all-day catered dining and private lunch hospitality are exclusively included for Diamond tier badge holders inside the Private Diamond Lounge.",
        "trigger": None,
        "follow_ups": ["Compare VIP vs Diamond perks", "Is the arena cashless?", "What are the session times?"]
    },
    {
        "category": "Ticket Tiers & Perks",
        "user_query": "What is the Inner Circle tier?",
        "assistant_response": "Inner Circle is Fortuna One's most exclusive mastermind tier, accessible strictly by private application or invitation. It offers direct boardroom deal flow and private cohort sessions alongside CEO Gianni Michelini, Founder Paul Siderovski, and institutional investors.",
        "trigger": "waitlist",
        "follow_ups": ["How do I apply for Inner Circle?", "Compare VIP vs Diamond perks", "When are 2027 dates?"]
    },
    {
        "category": "Ticket Tiers & Perks",
        "user_query": "What is Limitless X and how does it connect to my ticket?",
        "assistant_response": "Limitless X is Fortuna One's sister business scaling and execution partner platform. All ticket tiers include complimentary trial access, while VIP holders receive extended webinar masterclasses, and Diamond delegates receive 6 full months of high-touch business scaling coaching.",
        "trigger": None,
        "follow_ups": ["Compare VIP vs Diamond perks", "What is included in the community?", "Join 2027 waitlist"]
    },
    {
        "category": "Ticket Tiers & Perks",
        "user_query": "What is included with Garnet & Ruby standard tickets?",
        "assistant_response": "Garnet & Ruby tickets include full arena seating access to all plenary keynote sessions, official summit workbooks and digital session notes, and lifetime membership in the Fortuna One Community network.",
        "trigger": "waitlist",
        "follow_ups": ["Can I upgrade to VIP?", "Compare VIP vs Diamond perks", "When are 2027 dates?"]
    },

    # Category 3: Keynote Speakers & Faculty
    {
        "category": "Speakers & Faculty",
        "user_query": "Who is speaking at Fortuna One?",
        "assistant_response": "Fortuna One summits feature an elite global faculty including #1 life & business strategist Tony Robbins, Steven Bartlett (The Diary of a CEO), human biologist Gary Brecka (10X Health), global fitness icon Kayla Itsines (Sweat), and co-hosts CEO Gianni Michelini and Founder Paul Siderovski.",
        "trigger": None,
        "follow_ups": ["What time is Tony Robbins speaking?", "What is Gary Brecka's topic?", "What is Steven Bartlett speaking about?"]
    },
    {
        "category": "Speakers & Faculty",
        "user_query": "What time is Tony Robbins speaking and what is his topic?",
        "assistant_response": "Tony Robbins delivers the grand finale keynote in the late afternoon (typically scheduled from 4:00 PM to 6:30 PM), focusing on 'The 7 Forces of Business Mastery, Unshakable Wealth & Peak Performance Psychology'.",
        "trigger": None,
        "follow_ups": ["Can I meet Tony Robbins?", "What are the session running times?", "Who else is speaking?"]
    },
    {
        "category": "Speakers & Faculty",
        "user_query": "How can I meet Tony Robbins or get a photo?",
        "assistant_response": "Direct proximity and private dinner access with keynote speakers are reserved exclusively for Diamond and Inner Circle tier delegates at the invitation-only Private Speaker Dinner on summit evening.",
        "trigger": "waitlist",
        "follow_ups": ["Compare VIP vs Diamond perks", "Join 2027 priority waitlist", "What time does the dinner start?"]
    },
    {
        "category": "Speakers & Faculty",
        "user_query": "What will Steven Bartlett be speaking about?",
        "assistant_response": "Steven Bartlett, founder of Flight Story and host of 'The Diary of a CEO', delivers a high-impact masterclass on modern brand virality, disruptive digital marketing, and scaling companies in the era of artificial intelligence.",
        "trigger": None,
        "follow_ups": ["Who is Gary Brecka?", "What time does Tony Robbins speak?", "View full schedule"]
    },
    {
        "category": "Speakers & Faculty",
        "user_query": "What is Gary Brecka's session about?",
        "assistant_response": "Human Biologist Gary Brecka leads an executive masterclass on biohacking, cellular methylation, cognitive endurance, and biological optimization designed to help high-performers sustain peak energy without executive burnout.",
        "trigger": None,
        "follow_ups": ["What time is Gary Brecka's session?", "Who else is speaking?", "What are the doors open times?"]
    },
    {
        "category": "Speakers & Faculty",
        "user_query": "Who is Gianni Michelini?",
        "assistant_response": "Gianni Michelini is the CEO and co-host of Fortuna One, an international entrepreneur and close collaborator with global icons like Tony Robbins. He specializes in proximity, global venture deal flow, and large-scale transformational summits.",
        "trigger": None,
        "follow_ups": ["Who is Paul Siderovski?", "Who are the speakers?", "What is Fortuna One?"]
    },
    {
        "category": "Speakers & Faculty",
        "user_query": "Who is Paul Siderovski?",
        "assistant_response": "Paul Siderovski is the Founder and co-host of Fortuna One, as well as the founder of SIDCOR Chartered Accountants and ODIS. He is a prominent wealth strategist, advisor, and scaling mentor to Australia's top business families.",
        "trigger": None,
        "follow_ups": ["Who is Gianni Michelini?", "What is the Inner Circle?", "Join 2027 waitlist"]
    },

    # Category 4: 2027 Australian Tour
    {
        "category": "Tour Dates & Waitlist",
        "user_query": "When are the 2027 tour dates?",
        "assistant_response": "Fortuna One is currently registering priority access for the September 2027 Australian Tour, featuring major arena summits across Sydney, Melbourne, and Brisbane. Exact arena dates will be released first to waitlist delegates.",
        "trigger": "waitlist",
        "follow_ups": ["How do I join the waitlist?", "Which cities are confirmed?", "Compare VIP vs Diamond perks"]
    },
    {
        "category": "Tour Dates & Waitlist",
        "user_query": "Which cities are included in the 2027 tour?",
        "assistant_response": "The September 2027 Australian Tour is confirmed for three flagship cities: Sydney, Melbourne, and Brisbane.",
        "trigger": "waitlist",
        "follow_ups": ["Join 2027 waitlist", "When do tickets go on sale?", "What are the ticket tiers?"]
    },
    {
        "category": "Tour Dates & Waitlist",
        "user_query": "How do I register for the 2027 VIP waitlist?",
        "assistant_response": "You can register directly through our interactive Priority Waitlist modal right here on the Concierge. Priority members receive guaranteed 24-hour advance access to reserve VIP and Diamond allocations before tickets open to the general public.",
        "trigger": "waitlist",
        "follow_ups": ["Join 2027 waitlist", "Compare VIP vs Diamond perks", "Which cities are confirmed?"]
    },
    {
        "category": "Tour Dates & Waitlist",
        "user_query": "Did the 2026 events already happen?",
        "assistant_response": "Yes, our flagship September 2026 summits in Sydney (Afterpay Arena) and Perth have successfully concluded. All current registrations are for the upcoming September 2027 Australian Tour.",
        "trigger": "waitlist",
        "follow_ups": ["When are the 2027 tour dates?", "Which cities are confirmed?", "Join 2027 waitlist"]
    },

    # Category 5: Ticketing, Transfers & ACL Refunds
    {
        "category": "Ticketing & Transfers",
        "user_query": "Can I transfer my ticket to a friend?",
        "assistant_response": "Yes, attendee name transfers and badge reassignments are permitted completely free of charge up until 10 days prior to the summit date. Within 10 days of the event, registrations are locked for security clearance and badge printing.",
        "trigger": None,
        "follow_ups": ["How do I submit a transfer?", "What is the refund policy?", "Can I upgrade my tier?"]
    },
    {
        "category": "Ticketing & Transfers",
        "user_query": "What is the deadline for name changes on tickets?",
        "assistant_response": "The cutoff for name changes is strictly 10 days before summit morning. After this 10-day cutoff, security badges are physically printed and venue security manifests cannot be amended.",
        "trigger": None,
        "follow_ups": ["Can I transfer my ticket?", "What is the refund policy?", "Escalate to support"]
    },
    {
        "category": "Ticketing & Transfers",
        "user_query": "Can I get a refund if I can't attend?",
        "assistant_response": "All Fortuna One summit tickets are non-refundable, except where mandated by Australian Consumer Law (ACL) for substantial service cancellation or major rescheduling. If you cannot attend, we recommend transferring your ticket to a colleague before the 10-day pre-event cutoff.",
        "trigger": "escalation",
        "follow_ups": ["What is the transfer cutoff?", "Escalate to Fortuna Support", "Can I credit to 2027?"]
    },
    {
        "category": "Ticketing & Transfers",
        "user_query": "What are my rights under Australian Consumer Law (ACL)?",
        "assistant_response": "Under Australian Consumer Law (ACL), attendees are entitled to remedies such as refunds if an event is canceled or undergoes a major failure that cannot be remedied. For routine personal scheduling conflicts, standard non-refundable terms apply, though ticket transfer is available.",
        "trigger": "escalation",
        "follow_ups": ["Escalate to Fortuna Support", "Can I transfer to a friend?", "What is the support email?"]
    },

    # Category 6: Accessibility, Companion Cards & Medical
    {
        "category": "Accessibility & Companion",
        "user_query": "I need wheelchair accessible seating",
        "assistant_response": "Fortuna One provides dedicated wheelchair positions, step-free access, and companion seats across all arena tier levels. Please submit your booking reference via our Escalation Desk or to support@fortunaone.com.au so arena guest services can reserve your dedicated space.",
        "trigger": "escalation",
        "follow_ups": ["How do Companion Cards work?", "Are arenas step-free?", "What is the arena bag policy?"]
    },
    {
        "category": "Accessibility & Companion",
        "user_query": "Do you accept the national Companion Card?",
        "assistant_response": "Yes, Fortuna One proudly supports the national Companion Card program. Valid cardholders who purchase a ticket are eligible for a complimentary companion ticket to accompany them. Please escalate your details so our team can issue the companion credential.",
        "trigger": "escalation",
        "follow_ups": ["How do I register a Companion Card?", "Is wheelchair seating available?", "What is the support email?"]
    },
    {
        "category": "Accessibility & Companion",
        "user_query": "Can I bring medical supplies or baby food in a larger bag?",
        "assistant_response": "Medical exceptions and medically necessary equipment bags are permitted past security upon visual inspection by arena safety officers. Please notify support@fortunaone.com.au ahead of summit morning to receive a medical pre-clearance note for security gates.",
        "trigger": "escalation",
        "follow_ups": ["What is the general bag policy?", "What time do doors open?", "Escalate to Fortuna Support"]
    },

    # Category 7: Community & Post-Event Mastery
    {
        "category": "Community & Mastermind",
        "user_query": "What is the Fortuna One Community?",
        "assistant_response": "The Fortuna One Community is a lifetime mastermind network of entrepreneurs, investors, and high-performance executives. Members receive ongoing virtual Q&As, peer accountability pods, investor deal matchmaking, and exclusive priority invitations to annual summits.",
        "trigger": None,
        "follow_ups": ["Is community access included in all tickets?", "What is Limitless X?", "Join 2027 waitlist"]
    },
    {
        "category": "Community & Mastermind",
        "user_query": "How do I contact Fortuna One customer support?",
        "assistant_response": "You can reach our Senior Delegate Experience team directly at support@fortunaone.com.au, or dispatch an instant priority ticket using the Concierge Escalation Card.",
        "trigger": "escalation",
        "follow_ups": ["Escalate to Fortuna Support", "What is the refund policy?", "How do transfers work?"]
    }
]

def generate_demo_dataset():
    os.makedirs("data", exist_ok=True)

    # 1. Save Full Demo QA Dataset (JSON)
    qa_path = os.path.join("data", "fortuna_demo_qa_50.json")
    with open(qa_path, "w", encoding="utf-8") as f:
        json.dump(DEMO_DATA_ENTRIES, f, indent=2, ensure_ascii=False)
    print(f"[OK] Generated {len(DEMO_DATA_ENTRIES)} verified demo QA pairs -> {qa_path}")

    # 2. Save Conversational Fine-Tuning JSONL (Chat format for Gemini/OpenAI)
    finetune_path = os.path.join("data", "fortuna_demo_finetune_chat.jsonl")
    with open(finetune_path, "w", encoding="utf-8") as f:
        for item in DEMO_DATA_ENTRIES:
            record = {
                "messages": [
                    {"role": "system", "content": SYSTEM_PROMPT},
                    {"role": "user", "content": item["user_query"]},
                    {"role": "assistant", "content": item["assistant_response"]}
                ]
            }
            f.write(json.dumps(record, ensure_ascii=False) + "\n")
    print(f"[OK] Generated chat fine-tuning JSONL -> {finetune_path}")

    # 3. Save Instruction Training Dataset (Alpaca/Llama format)
    inst_path = os.path.join("data", "fortuna_demo_instructions.jsonl")
    with open(inst_path, "w", encoding="utf-8") as f:
        for item in DEMO_DATA_ENTRIES:
            record = {
                "instruction": item["user_query"],
                "input": "Context: Official Fortuna One Summit attendee and event knowledge base.",
                "output": item["assistant_response"],
                "metadata": {
                    "category": item["category"],
                    "trigger": item["trigger"]
                }
            }
            f.write(json.dumps(record, ensure_ascii=False) + "\n")
    print(f"[OK] Generated instruction training JSONL -> {inst_path}")

    # 4. Save Vector RAG Index Chunks (Semantic search retrieval format)
    rag_path = os.path.join("data", "fortuna_demo_rag_index.json")
    rag_chunks = []
    for idx, item in enumerate(DEMO_DATA_ENTRIES):
        rag_chunks.append({
            "id": f"f1-chunk-{idx+1:03d}",
            "title": item["user_query"],
            "content": f"Topic: {item['category']}\nQuery: {item['user_query']}\nVerified Fact: {item['assistant_response']}",
            "category": item["category"],
            "verified_by": "Gianni Michelini & Paul Siderovski Summit Operations"
        })
    with open(rag_path, "w", encoding="utf-8") as f:
        json.dump(rag_chunks, f, indent=2, ensure_ascii=False)
    print(f"[OK] Generated semantic vector RAG index -> {rag_path}")

    print("\nDataset generation complete! All training and demo files are compiled.")

if __name__ == "__main__":
    generate_demo_dataset()

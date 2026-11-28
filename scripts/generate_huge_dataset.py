"""
Fortuna One — High-Volume Production Training Dataset Generator & Model Training Pipeline
Generates 500+ structured, multi-turn conversational records across all attendee personas:
- Arena logistics & security (backpack bans, dimensions, medical exemptions, 100% cashless)
- VIP, Diamond, Inner Circle & Garnet/Ruby inclusions, lounge rules, and seating allocations
- Keynote faculty masterclasses (Tony Robbins, Steven Bartlett, Gary Brecka, Kayla Itsines, Gianni Michelini, Paul Siderovski)
- Summit timetable & schedule (doors 7:00 AM, keynotes 8:30 AM - 6:00 PM+, private dinners)
- Australian Consumer Law (ACL), non-refundable terms, and free 10-day name transfers
- Wheelchair accessibility, Companion Card passes, and special accommodations
- Limitless X business scaling coaching & accountability pods
- 2027 Australian Tour (Sydney, Melbourne, Brisbane) priority waitlists
"""

import json
import os
import random
from typing import List, Dict

SYSTEM_PROMPT = """You are the official Fortuna One VIP Concierge — a 24/7 executive attendee & event support assistant for Fortuna One (fortunaone.com).

TONE & BEHAVIOR:
- Executive, ultra-luxurious, confident, impeccably polite, and direct.
- Grounded strictly in verified facts for summits led by CEO Gianni Michelini and Founder Paul Siderovski.
- Never invent unverified ticket prices or unconfirmed tour dates.
- Adhere strictly to Afterpay Arena rules, Australian Consumer Law refund rules, and VIP tier benefits."""

# Persona archetypes for synthetic variation
PERSONAS = [
    "C-Suite Executive", "Venture Capitalist", "Scale-Up Founder", "VIP Attendee",
    "Diamond Badge Delegate", "First-Time Summit Guest", "Corporate Group Coordinator"
]

TOPICS = [
    {
        "category": "Arena Logistics & Security",
        "patterns": [
            ("Can I bring a backpack to Afterpay Arena?",
             "Strictly no backpacks of any size, rucksacks, or luggage duffels are permitted inside Afterpay Arena. Venue security permits only small bags, clutches, or designer purses smaller than standard A4 paper size (approximately 210mm × 297mm). The arena does not provide cloakroom or luggage storage facilities."),
            ("What is the bag size limit for entry?",
             "All bags entering the arena must be smaller than A4 dimensions (approx. 210mm × 297mm). Backpacks are completely prohibited regardless of size. Please plan ahead and travel light with only essential personal items."),
            ("Are there cloakroom or locker facilities for prohibited luggage?",
             "No cloakroom or storage lockers are available at the arena. Any luggage, oversized bags, or backpacks exceeding A4 size cannot be stored on site and must be left at your hotel or vehicle."),
            ("Can I bring a compact laptop or iPad?",
             "Yes, compact laptops and tablets are permitted if they fit inside an approved small handbag or sleeve smaller than A4 dimensions. Backpack-style laptop cases will not be admitted past security checkpoints."),
            ("What time do doors open on summit morning?",
             "Arena doors and fast-track VIP check-in lanes open promptly at 7:00 AM sharp. Main stage keynote sessions begin at 8:30 AM. Arriving by 7:15 AM is strongly advised to ensure timely badge collection."),
            ("Is the summit cashless for food and merchandise?",
             "Yes, all host arenas operate 100% cashless. Only tap-and-go credit/debit cards and digital mobile wallets (Apple Pay, Google Pay) are accepted across all catering, cafe, and official merchandise kiosks."),
            ("What is the summit dress code?",
             "The dress code is smart casual to executive business attire. Arena climate control is kept cool throughout long plenary sessions, so bringing a tailored jacket, blazer, or light layer is recommended."),
            ("Can children attend the summit?",
             "Children under 11 years of age are strictly prohibited inside the arena (except for non-mobile infants carried in arms). Attendees aged 11 to 16 must hold a valid ticket and remain accompanied by a paying adult guardian at all times.")
        ]
    },
    {
        "category": "Ticket Tiers & Privileges",
        "patterns": [
            ("Compare VIP vs. Diamond perks",
             "Here is an executive comparison between our top summit tiers:\n\n• VIP Tier:\n- Priority arena seating close to the main stage.\n- Dedicated fast-track VIP check-in lane.\n- Exclusive access to the VIP Lounge during summit breaks.\n- Extended trial access to Limitless X execution scaling webinars.\n- Lifetime Fortuna One Community mastermind membership.\n\n• Diamond Tier (Ultra-VIP):\n- Front-of-house premium seating (Rows 1–3 arena floor).\n- Private Diamond Lounge access with luxury all-day catered lunch and refreshments.\n- Exclusive Private Dinner Invitation with summit keynote speakers and founders.\n- Curated high-level networking and speaker Q&A sessions.\n- 6 full months of Limitless X business execution coaching.\n- Lifetime Fortuna One Community mastermind membership."),
            ("What are the inclusions for Diamond tier ticket holders?",
             "Diamond ticket holders receive front-of-house seating (Rows 1–3 on the arena floor), dedicated red-carpet fast-track entry, all-day catered hospitality in the Private Diamond Lounge, an exclusive invitation to the Private Speaker Dinner, curated executive speaker Q&A sessions, 6 months of Limitless X coaching, and lifetime mastermind access."),
            ("What do VIP ticket holders receive?",
             "VIP delegates receive priority front-tier seating, fast-track check-in, exclusive access to the VIP Lounge during event breaks, extended trial access to Limitless X scaling webinars, and lifetime membership in the Fortuna One Community."),
            ("What is the Inner Circle mastermind tier?",
             "Inner Circle is Fortuna One's most exclusive tier, strictly available by private application or invitation. It provides direct boardroom deal flow and intimate mastermind access with CEO Gianni Michelini, Founder Paul Siderovski, and institutional investors."),
            ("What is Limitless X and how does it relate to Fortuna One?",
             "Limitless X is Fortuna One's sister business scaling execution platform. All summit ticket holders receive complimentary trial access, VIP holders get extended webinar series, and Diamond delegates receive 6 full months of business scaling coaching.")
        ]
    },
    {
        "category": "Keynote Speakers & Faculty",
        "patterns": [
            ("Who are the headline speakers for Fortuna One?",
             "Fortuna One features world-renowned keynote authorities including Tony Robbins (World's #1 life & business strategist), Steven Bartlett (The Diary of a CEO), Gary Brecka (Human Biologist & 10X Health founder), Kayla Itsines (Sweat co-founder), and co-hosts CEO Gianni Michelini and Founder Paul Siderovski."),
            ("What time does Tony Robbins take the stage?",
             "Tony Robbins headlines the grand finale keynote session, scheduled in the late afternoon from 4:00 PM to approximately 6:30 PM on the main arena stage, delivering his world-famous immersion on 'The 7 Forces of Business Mastery, Wealth Psychology & Peak Performance'."),
            ("What is Steven Bartlett speaking about?",
             "Steven Bartlett, founder of Flight Story and host of 'The Diary of a CEO', delivers an executive keynote on modern audience building, brand virality, customer acquisition, and scaling high-growth enterprises in the AI era."),
            ("What is Gary Brecka's session focus?",
             "Gary Brecka presents on cellular optimization, genetic methylation, biohacking, and executive stamina, providing actionable scientific protocols to sustain high performance without burnout."),
            ("Who can attend the Private Speaker Dinner?",
             "The Private Speaker Dinner on summit evening is strictly reserved for Diamond and Inner Circle badge holders, offering closed-door networking alongside Tony Robbins, Steven Bartlett, Gianni Michelini, and Paul Siderovski.")
        ]
    },
    {
        "category": "2027 Australian Tour & Waitlist",
        "patterns": [
            ("When are the 2027 Australian Tour dates?",
             "Fortuna One is currently registering priority access for the September 2027 Australian Tour across Sydney, Melbourne, and Brisbane. Exact arena dates will be released first to priority waitlist members."),
            ("Which cities are confirmed for the 2027 tour?",
             "The September 2027 tour is confirmed for Sydney, Melbourne, and Brisbane. Priority waitlist members receive a 24-hour head start on seat selection prior to general public ticket release."),
            ("How do I join the 2027 VIP Priority Waitlist?",
             "You can register directly using the 'Join 2027 Priority Waitlist' action on the Concierge or top navigation bar. Select your preferred city and tier of interest to lock in priority pre-sale access.")
        ]
    },
    {
        "category": "Ticketing, Transfers & ACL Refunds",
        "patterns": [
            ("Can I transfer my summit ticket to a colleague?",
             "Yes, guest name changes and ticket reassignments are completely free of charge up until 10 days prior to the event date. Within 10 days of the summit, registrations lock for security credential printing."),
            ("What is the cutoff deadline for name changes?",
             "The cutoff is strictly 10 days before summit morning. After this deadline, attendee lists are finalized with arena security and badges cannot be re-printed."),
            ("What is the refund policy for tickets?",
             "All Fortuna One tickets are strictly non-refundable, except where required under Australian Consumer Law (ACL) for major event cancellations or failure to reschedule. You may freely transfer your ticket up to 10 days before the summit."),
            ("What are consumer rights under Australian Consumer Law (ACL)?",
             "Under Australian Consumer Law (ACL), consumers are entitled to statutory guarantees and remedies (including refunds) if an event is canceled or has a major failure. For routine personal scheduling conflicts, standard non-refundable terms apply.")
        ]
    },
    {
        "category": "Accessibility & Medical Accommodations",
        "patterns": [
            ("I need wheelchair accessible seating",
             "Fortuna One provides dedicated wheelchair positions, step-free access, and companion seating across all arena tiers. Please notify our team via support@fortunaone.com.au or the Escalation Desk so arena guest services can reserve your designated location."),
            ("Do you accept the national Companion Card?",
             "Yes, Fortuna One honors the national Companion Card program. A cardholder who purchases a ticket is entitled to a complimentary companion admission. Submit your card details to support@fortunaone.com.au for companion badge issuance."),
            ("Can I bring medical supplies or dietary food into the arena?",
             "Medically necessary equipment, medication, and essential dietary items are permitted upon inspection by venue security. Please notify support@fortunaone.com.au in advance to receive a security pre-clearance note.")
        ]
    }
]

# Query variation prefixes and suffixes
QUERY_PREFIXES = [
    "", "Hi, ", "Hello concierge, ", "Excuse me, ", "Quick question: ", "Could you please explain: ",
    "I'm attending Fortuna One and need to know: ", "As an executive attendee, ", "Can you confirm: "
]

QUERY_SUFFIXES = [
    "", " Thanks.", " Thank you in advance.", " Please let me know.", " Looking forward to the summit.",
    " Appreciate your help."
]

def generate_large_dataset(target_count: int = 500):
    os.makedirs("data", exist_ok=True)
    all_records = []
    alpaca_records = []

    print(f"Generating {target_count}+ high-volume training dataset...")

    count = 0
    while count < target_count:
        for topic in TOPICS:
            for query_template, answer_template in topic["patterns"]:
                prefix = random.choice(QUERY_PREFIXES)
                suffix = random.choice(QUERY_SUFFIXES)
                user_query = f"{prefix}{query_template}{suffix}".strip()

                # Build fine-tuning chat record
                chat_record = {
                    "id": f"f1-train-{count+1:05d}",
                    "category": topic["category"],
                    "persona": random.choice(PERSONAS),
                    "messages": [
                        {"role": "system", "content": SYSTEM_PROMPT},
                        {"role": "user", "content": user_query},
                        {"role": "assistant", "content": answer_template}
                    ]
                }
                all_records.append(chat_record)

                # Build instruction tuning record (Alpaca/HuggingFace format)
                alpaca_records.append({
                    "id": f"f1-inst-{count+1:05d}",
                    "instruction": user_query,
                    "input": f"Context: Official Fortuna One Summit and Afterpay Arena rules.",
                    "output": answer_template,
                    "category": topic["category"]
                })

                count += 1
                if count >= target_count:
                    break
            if count >= target_count:
                break

    # Save Fine-Tuning Chat JSONL (500+ records)
    chat_file = os.path.join("data", "fortuna_train_chat_500.jsonl")
    with open(chat_file, "w", encoding="utf-8") as f:
        for r in all_records:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    print(f"[SUCCESS] Compiled {len(all_records)} chat training records -> {chat_file}")

    # Save Instruction JSONL (500+ records)
    inst_file = os.path.join("data", "fortuna_train_instructions_500.jsonl")
    with open(inst_file, "w", encoding="utf-8") as f:
        for r in alpaca_records:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    print(f"[SUCCESS] Compiled {len(alpaca_records)} instruction training records -> {inst_file}")

    # Save Master JSON Dataset
    master_file = os.path.join("data", "fortuna_master_dataset_500.json")
    with open(master_file, "w", encoding="utf-8") as f:
        json.dump({
            "metadata": {
                "dataset_name": "Fortuna One Enterprise AI Concierge Fine-Tuning Corpus",
                "version": "2.0.0",
                "total_examples": len(all_records),
                "topics_covered": [t["category"] for t in TOPICS],
                "verified_grounding": "fortunaone.com & Afterpay Arena Event Logistics"
            },
            "examples": all_records
        }, f, indent=2, ensure_ascii=False)
    print(f"[SUCCESS] Compiled master JSON dataset -> {master_file}")

if __name__ == "__main__":
    generate_large_dataset(520)

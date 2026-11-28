"""
Fortuna One VIP Concierge — Dataset Generator & Fine-Tuning/RAG Pipeline
Builds comprehensive domain training datasets (JSONL, QA Pairs, Vector Embeddings)
grounded in verified Australian summits led by Gianni Michelini & Paul Siderovski.
"""

import json
import os
from typing import List, Dict

SYSTEM_PROMPT = """You are the official Fortuna One VIP Concierge — a 24/7 executive attendee & event support assistant for Fortuna One (fortunaone.com).

TONE & BEHAVIOR:
- Executive, ultra-luxurious, confident, impeccably polite, and direct.
- Grounded strictly in verified facts for summits led by CEO Gianni Michelini and Founder Paul Siderovski.
- Never invent unverified ticket prices or unconfirmed tour dates.
- Adhere strictly to Afterpay Arena logistics, Australian Consumer Law refund rules, and VIP tier benefits."""

RAW_KNOWLEDGE = [
    {
        "category": "About & Founders",
        "question": "What is Fortuna One and who leads it?",
        "answer": (
            "Fortuna One (fortunaone.com) is Australia's premier live business scaling, wealth mastery, and executive personal transformation summit and mastermind community. "
            "It is spearheaded by CEO Gianni Michelini and Founder Paul Siderovski (prominent founder of SIDCOR Chartered Accountants and ODIS). "
            "The platform focuses on high-caliber proximity, bringing world-class leaders to Australian arenas alongside sister scaling organization Limitless X."
        )
    },
    {
        "category": "Keynote Speakers",
        "question": "Who are the headline speakers for Fortuna One summits?",
        "answer": (
            "Fortuna One features a world-class faculty of global keynote speakers, including:\n"
            "• Tony Robbins — World's #1 life and business strategist (delivering his peak performance & business mastery immersion).\n"
            "• Steven Bartlett — Founder of Social Chain & Flight Story, host of Europe's top business podcast 'The Diary of a CEO'.\n"
            "• Gary Brecka — Renowned human biologist & biohacker optimizing executive stamina and cellular longevity.\n"
            "• Kayla Itsines — Global fitness entrepreneur and co-founder of the Sweat app.\n"
            "• Gianni Michelini & Paul Siderovski — Hosts leading closed-door mastermind sessions on capital structuring, proximity, and scale."
        )
    },
    {
        "category": "Tour Status",
        "question": "What is the status of the 2026 and 2027 Australian events?",
        "answer": (
            "The flagship September 2026 summits in Sydney (Afterpay Arena) and Perth have officially concluded. "
            "Fortuna One is currently registering delegates for the September 2027 Australian Tour across Sydney, Melbourne, and Brisbane. "
            "Priority waitlist members receive a guaranteed 24-hour pre-sale window before public ticket release."
        )
    },
    {
        "category": "Ticket Tiers & Perks",
        "question": "What is the difference between VIP and Diamond ticket tiers?",
        "answer": (
            "Here is the executive breakdown between our top summit tiers:\n\n"
            "• VIP Tier:\n"
            "  - Priority arena seating close to the main stage.\n"
            "  - Dedicated fast-track VIP check-in lane.\n"
            "  - Access to the VIP Lounge during event breaks.\n"
            "  - Extended trial access to Limitless X execution scaling webinars.\n"
            "  - Lifetime membership in the Fortuna One Community.\n\n"
            "• Diamond Tier (Ultra-VIP):\n"
            "  - Front-of-house premium seating (Rows 1–3 on the arena floor).\n"
            "  - Private Diamond Lounge access with luxury catered lunch and hospitality.\n"
            "  - Exclusive Private Dinner Invitation with summit keynote speakers and founders.\n"
            "  - Curated high-level networking and speaker Q&A sessions.\n"
            "  - 6 full months of Limitless X business execution coaching access.\n"
            "  - Lifetime membership in the Fortuna One Community."
        )
    },
    {
        "category": "Ticket Tiers & Perks",
        "question": "What is included with Garnet & Ruby (Standard) and Inner Circle tiers?",
        "answer": (
            "• Garnet & Ruby (Standard Entry): Full arena admission to all keynote sessions, official summit workbook/materials, and lifetime Fortuna One Community entry.\n"
            "• Inner Circle: Application-only executive mastermind tier with direct deal flow and private boardroom access alongside Gianni Michelini and Paul Siderovski."
        )
    },
    {
        "category": "Arena Logistics & Security",
        "question": "Can I bring a backpack or large bag into Afterpay Arena?",
        "answer": (
            "No. In accordance with strict arena security policies at Afterpay Arena and major host venues, backpacks of any kind are strictly prohibited. "
            "Only small bags, clutches, or designer purses smaller than standard A4 paper size (approx. 210mm × 297mm) are permitted inside. "
            "The venue does not offer cloakroom or luggage storage facilities for oversized items."
        )
    },
    {
        "category": "Arena Logistics & Security",
        "question": "What time do doors open on summit day and what is the schedule?",
        "answer": (
            "Arena doors open promptly at 7:00 AM for security screening and fast-track lanyard pickup. "
            "Main stage keynotes commence at 8:30 AM and run through until approximately 6:00 PM+. "
            "Attendees are strongly encouraged to arrive by 7:15 AM to ensure smooth badge collection before the opening ceremony."
        )
    },
    {
        "category": "Arena Logistics & Security",
        "question": "Are venues cashless and what is the dress code?",
        "answer": (
            "Venues operate 100% cashless — all food, beverage, and official summit merchandise vendors accept card and tap-and-go digital payments only. "
            "The dress code is smart casual to executive business attire. Because arena climate control can be cool throughout long keynote sessions, bringing a blazer or jacket is recommended."
        )
    },
    {
        "category": "Arena Logistics & Security",
        "question": "What is the age admittance policy for the summit?",
        "answer": (
            "Children under 11 years of age are strictly not permitted inside the arena (except for non-mobile infants carried in arms). "
            "Attendees aged 11 to 16 must hold a valid admission ticket and be accompanied by a paying adult guardian at all times."
        )
    },
    {
        "category": "Ticketing & Transfers",
        "question": "Can I transfer my ticket to a friend or business colleague?",
        "answer": (
            "Yes. Guest name changes and ticket reassignments are permitted free of charge up until 10 days prior to the summit date. "
            "Within 10 days of the event, all attendee registrations are strictly locked for security badge printing and arena credentials."
        )
    },
    {
        "category": "Ticketing & Refunds",
        "question": "What is the refund policy for Fortuna One tickets?",
        "answer": (
            "All Fortuna One tickets are strictly non-refundable, except where mandated under the Australian Consumer Law (ACL) "
            "for substantial service cancellations or failure to deliver rescheduled dates. Tickets can, however, be transferred to a colleague up to 10 days before the summit."
        )
    },
    {
        "category": "Accessibility & Medical",
        "question": "How do Companion Cards and wheelchair accessible seating work?",
        "answer": (
            "Fortuna One fully accommodates wheelchair positions, step-free access, and valid national Companion Card holders. "
            "Delegates requiring accessible seating or complimentary companion entry should submit their reservation request via the Concierge or directly to support@fortunaone.com.au prior to event day."
        )
    },
    {
        "category": "Support",
        "question": "What is the official support contact email for urgent inquiries?",
        "answer": (
            "The official support desk for Fortuna One is support@fortunaone.com.au. "
            "Inquiries regarding ACL ticketing reviews, medical bag exceptions, and companion card seat assignments are handled directly through this desk."
        )
    }
]

def generate_datasets():
    os.makedirs("data", exist_ok=True)

    # 1. Standard QA Reference Dataset (JSON)
    qa_path = os.path.join("data", "fortuna_qa_dataset.json")
    with open(qa_path, "w", encoding="utf-8") as f:
        json.dump(RAW_KNOWLEDGE, f, indent=2, ensure_ascii=False)
    print(f"Generated {len(RAW_KNOWLEDGE)} QA pairs at: {qa_path}")

    # 2. OpenAI / Gemini Fine-Tuning Format (Chat JSONL)
    finetune_chat_path = os.path.join("data", "fortuna_finetune_chat.jsonl")
    with open(finetune_chat_path, "w", encoding="utf-8") as f:
        for item in RAW_KNOWLEDGE:
            chat_record = {
                "messages": [
                    {"role": "system", "content": SYSTEM_PROMPT},
                    {"role": "user", "content": item["question"]},
                    {"role": "assistant", "content": item["answer"]}
                ]
            }
            f.write(json.dumps(chat_record, ensure_ascii=False) + "\n")
    print(f"Generated chat fine-tuning dataset at: {finetune_chat_path}")

    # 3. Instruction Fine-Tuning Format (Alpaca / Instruction JSONL)
    instruction_path = os.path.join("data", "fortuna_instruction_dataset.jsonl")
    with open(instruction_path, "w", encoding="utf-8") as f:
        for item in RAW_KNOWLEDGE:
            inst_record = {
                "instruction": item["question"],
                "input": "",
                "output": item["answer"],
                "category": item["category"]
            }
            f.write(json.dumps(inst_record, ensure_ascii=False) + "\n")
    print(f"Generated instruction dataset at: {instruction_path}")

    # 4. RAG Document Chunks for Semantic Search & Vector DBs
    rag_chunks_path = os.path.join("data", "fortuna_rag_chunks.json")
    rag_chunks = []
    for idx, item in enumerate(RAW_KNOWLEDGE):
        rag_chunks.append({
            "chunk_id": f"chunk_{idx+1:03d}",
            "category": item["category"],
            "title": item["question"],
            "text": f"Question: {item['question']}\nVerified Fact: {item['answer']}",
            "metadata": {
                "source": "fortunaone.com",
                "verified_by": "Gianni Michelini & Paul Siderovski Summit Desk"
            }
        })
    with open(rag_chunks_path, "w", encoding="utf-8") as f:
        json.dump(rag_chunks, f, indent=2, ensure_ascii=False)
    print(f"Generated {len(rag_chunks)} RAG chunks at: {rag_chunks_path}")

if __name__ == "__main__":
    generate_datasets()

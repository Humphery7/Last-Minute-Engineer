# Foundations • Story arc

[Chapter 1](../../CHAPTER_1.md) · **Agreed premise and three-act outline**

## Purpose of this document

This document defines the story direction and narrative structure for Chapter 1 of *The Last Minute Engineer*. It is a story and world-building reference for development, not an implementation specification.

The game should feel like an engineering career, not a collection of unrelated repair tasks. Engineering concepts should appear naturally through the work, conversations, investigations and consequences.

## Core premise

The player is a newly hired junior electrical and electronics engineer joining **Meridian Instruments**, a small engineering company that designs and manufactures industrial monitoring and protection equipment.

Meridian has recently secured a major contract with **Omiwa Regional Water Service**, a fictional utility serving districts on the outskirts of Lagos, Nigeria. [Palm Road Station 03](../../world/STATION_03.md) is the central industrial setting for Chapter 1. The contract is to supply a new generation of monitoring and protection units for the utility's pumping stations.

The product is called **StationGuard**. It monitors equipment and operating conditions at pumping stations, including electrical supply conditions, motor current, water levels and temperature. It can raise alarms and issue shutdown signals when configured unsafe conditions are detected.

The contract could be a major step forward for Meridian. However, early prototypes have experienced failures during testing, and the customer has already reported equipment downtime. Confidence in the company is beginning to decline.

Meridian must demonstrate that the redesigned product is reliable before the customer commits to full deployment. The player joins the engineering team while this work is underway.

The player is not a chosen one brought in to save the company. They are a junior engineer joining an existing team, learning how the company works and gradually earning responsibility.

## The central story

The central question is:

**How did a product designed by capable engineers, assembled by an experienced team and tested several times end up failing in the field?**

As the player works, they gradually discover that the failures are connected to a chain of engineering and organisational decisions rather than one obvious culprit.

Possible elements of that history include:

- A component was selected primarily to reduce cost, without enough consideration of its real operating conditions.
- A design change was not properly reflected in the documentation.
- Someone noticed unusual behaviour but did not formally report it.
- A test procedure passed a circuit that was not sufficiently reliable.
- Concerns raised earlier were never fully investigated.
- Workshop tests did not adequately represent actual field conditions.

These details should emerge gradually through conversations, test reports, schematics, emails, workshop observations and customer feedback. Do not reveal the whole explanation at the beginning.

There is no need for a cartoon villain or deliberate sabotage. Characters should have understandable motivations. Commercial pressure, pride, workload, poor communication and ordinary human mistakes can create believable conflict.

## Tone and storytelling principles

- Grounded workplace drama: realistic people, pressures and professional relationships.
- Engineering-led, but never lecture-like. Teach through what the player needs to do.
- The player should have reasons to care about the people, the company and the customer.
- Not every mission should be a StationGuard repair. Include training, collaboration, meetings, design reviews, site visits and investigations.
- Avoid making every problem a simple instruction to “fix this”. Give each situation context, a person who cares about the outcome and consequences.
- Let the player discover information. Use environmental details, conversations and documents rather than explaining everything in exposition.
- Characters should remember important decisions and respond to the player's conduct.
- Technical accuracy matters. Any engineering values, component ratings or test conditions used in gameplay must be checked before implementation.

## Chapter structure

Chapter 1 covers approximately twelve weeks of the player's probation at Meridian.

### Act 1 — The New Engineer (Weeks 1–3)

The player joins Meridian, meets the team and learns how the workshop operates.

The early assignments introduce ordinary engineering work: returned boards, inconsistent measurements, faulty indicators and unexpected circuit behaviour.

The player learns safe bench practice, meter use, schematics and basic circuit analysis. They begin earning the team's trust.

At the same time, they notice disagreements about the original StationGuard prototypes and how they were designed and tested.

**Narrative purpose:** Establish the workplace, characters, product and the player's position as a junior engineer. Build familiarity before increasing the stakes.

### Act 2 — Beneath the Surface (Weeks 4–8)

The assignments become more involved. The player works on different subsystems, investigates failures and participates in more important tests.

A field report arrives from the customer. The reported behaviour does not match what the team has observed in the workshop.

The team begins questioning whether its test procedures represent real operating conditions. Design, testing and project management begin to disagree about what should happen next.

The player finds pieces of the product's history in test records, design documents and conversations.

**Narrative purpose:** Connect the technical problems into a larger investigation. Increase the player's responsibility and reveal the human pressures behind earlier decisions.

### Act 3 — The Final Qualification (Weeks 9–12)

Meridian prepares for the customer's final witnessed qualification test.

Some issues remain unresolved. Management wants the product ready, but the engineering team is not completely confident.

The player helps investigate remaining failures, verify changes and document results. They must decide how to respond when schedule pressure conflicts with engineering evidence.

The final test and probation review bring the technical and personal storylines together.

**Narrative purpose:** Test the player's engineering judgement and professional integrity. Give earlier decisions consequences and provide a meaningful transition to the next chapter.

## The player's experience

The player should gradually move through these stages:

1. **New arrival:** They are unfamiliar with Meridian, the team and the product.
2. **Learner:** They follow procedures, ask questions and develop practical skills.
3. **Contributor:** Colleagues begin trusting their measurements and findings.
4. **Investigator:** They connect evidence from different failures and question assumptions.
5. **Responsible engineer:** Their work and judgement influence important project decisions.

The player should not become an expert overnight. Progress should feel earned.

## Story delivery

Use a mixture of:

- In-person conversations and dialogue.
- Work orders and task briefs.
- Schematics, datasheets and test reports.
- Emails and internal messages.
- Workshop observations and environmental storytelling.
- Customer feedback and field reports.
- Meetings, design reviews and test sessions.
- Debriefs that explain what the player learned and what a competent engineer would verify.

Documents should add information or evidence, not exist merely as decoration. Conversations should reveal character and context, not simply give instructions.

## Chapter ending — Probation review

The chapter ends with the final StationGuard qualification test. The customer representative is present, management is watching and the engineering team must demonstrate that the product is ready.

The outcome should depend on both technical progress and the player's conduct throughout the chapter.

Relevant behaviours include:

- Recording measurements honestly.
- Investigating root causes instead of hiding symptoms.
- Avoiding unsafe shortcuts and undocumented bypasses.
- Raising concerns when evidence does not support a conclusion.
- Verifying fixes rather than assuming they work.
- Communicating findings clearly.

The player does not need to get every technical decision right. The game should distinguish between an honest mistake, a failure to investigate and a deliberate attempt to conceal a problem.

After the test, Funmi conducts the player's probation review. The review reflects their technical development, reliability, teamwork and professional judgement. Different choices can lead to different assessments and consequences.

The player is then introduced to Meridian's graduate engineering rotation programme. This provides the transition into Chapter 2, where they experience short assignments across engineering specialisations before choosing a track.

## Continuity rules for future mission writing

1. All twelve missions must belong to the same larger StationGuard project and its surrounding workplace story.
2. Every assignment must have a believable reason to exist and a person who cares about its outcome.
3. Technical problems should arise naturally from the product, the workshop, the customer or the team's work.
4. Do not make every mission a repair ticket. Vary the player's activities and interactions.
5. Reveal the underlying history gradually. Avoid explaining the mystery too early.
6. Characters must have consistent goals, flaws, knowledge and relationships.
7. Player decisions should have consequences that can carry into later scenes and the probation review.
8. Avoid arbitrary villains, melodrama and implausible engineering failures.
9. Keep engineering concepts accurate and appropriate to a junior engineer's development.
10. The story must remain coherent even when the player makes mistakes or chooses different approaches.

See [decisions and open questions](DECISIONS.md), [cast](../../characters/MERIDIAN_STAFF.md) and [week 1](act_1/week_01/OVERVIEW.md).

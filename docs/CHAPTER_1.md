# The Last Minute Engineer — Chapter 1: Foundations

## Purpose of this document

This document defines the story direction and narrative structure for Chapter 1 of *The Last Minute Engineer*. It is a story and world-building reference for development, not an implementation specification.

The game should feel like an engineering career, not a collection of unrelated repair tasks. Engineering concepts should appear naturally through the work, conversations, investigations and consequences.

## Core premise

The player is a newly hired junior electrical and electronics engineer joining **Meridian Instruments**, a small engineering company that designs and manufactures industrial monitoring and protection equipment.

Meridian has recently secured a major contract with **Omiwa Regional Water Service**, a fictional utility serving districts on the outskirts of Lagos, Nigeria. [Palm Road Station 03](STATION_03.md) is the central industrial setting for Chapter 1. The contract is to supply a new generation of monitoring and protection units for the utility's pumping stations.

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

## Main characters

### Funmi Bello — Engineering Supervisor

**Role:** The player's supervisor and primary mentor.

**Goal:** Deliver a reliable product while developing the engineering team and protecting the company's engineering standards.

**Flaw:** She is stretched between managing people, satisfying management and doing engineering work herself. She sometimes takes on too much instead of confronting problems early.

**Story function:** Guides the player's development, assigns work, gives feedback and evaluates their judgement. She should be supportive without solving every problem for the player.

### Kelechi Obi — Senior Technician

**Role:** Experienced technician responsible for much of the practical workshop work.

**Goal:** Keep the workshop safe and make sure equipment is assembled, tested and repaired properly.

**Flaw:** He distrusts engineers who rely too heavily on theory and documentation. He believes practical experience should carry more weight.

**Story function:** Teaches practical bench discipline and challenges the player's assumptions. His relationship with the player should develop through respect earned at the bench.

### Dayo Adeleke — Hardware Design Engineer

**Role:** Engineer who designed much of the original StationGuard hardware.

**Goal:** Get the revised design working and demonstrate that the original engineering work was sound.

**Flaw:** He struggles to accept that some of his design decisions may have contributed to the failures.

**Story function:** Provides technical context and design history. His defensiveness creates realistic disagreements, but he should not be portrayed as incompetent or malicious.

### Tara Okafor — Project Manager

**Role:** Responsible for the contract, schedule and customer relationship.

**Goal:** Deliver the project on time and protect Meridian's relationship with its biggest customer.

**Flaw:** She can see engineering delays as threats to the whole company and sometimes underestimates why investigation and verification take time.

**Story function:** Represents commercial and schedule pressure. Her requests should create difficult but believable trade-offs.

### Emeka Nwosu — Customer Technical Representative

**Role:** Represents the regional water utility.

**Goal:** Obtain equipment that works reliably in real pumping-station conditions.

**Flaw:** He is increasingly impatient with Meridian and has little confidence in assurances that are not backed by evidence.

**Story function:** Connects the workshop to real-world consequences. He provides field reports, asks difficult questions and expects clear technical answers.

### Sade Lawal — Shift Lead, Palm Road Station 03

Sade coordinates the operators who keep water moving through the district. She wants Meridian's engineers to spend a shift beside her and see what decisions the control room can support. Emeka can explain the utility's requirements. Sade can show where an operator has to leave the console, call a colleague or wait for confirmation.

Her role does not establish who witnessed the reported stoppage. The player must distinguish her knowledge of normal operations from an eyewitness account.

## Supporting employees

**Approved cast** — The five colleagues below, their backgrounds and their recurring roles are agreed. They fit within Meridian's existing headcount. The exact dialogue can evolve as scenes are written. The StationGuard failure remains open.

### Bisola Adeyemi — Receptionist and dispatch coordinator

Bisola works in administration. She knows which customers send their own drivers and which ones expect Meridian to arrange collection. She wants a single record of what crosses the front desk. At present she keeps a handwritten book because people walk off with the dispatch sheets. Her abbreviations make perfect sense to her and occasionally bewilder the colleague covering lunch.

**Monday.** The courier is paid per delivery and has another stop to make. Bisola can acknowledge receipt of a sealed case while waiting for Kelechi to confirm the equipment inside. She welcomes the player without losing her place in the book.

> “You're here for Funmi? Good. Please give me a second. I've got two grey boxes and one gentleman who would like to leave with either of them.”

**Later.** When the team reconstructs a return, Bisola can establish when a case arrived and who collected it. If the player asks what was wrong with the unit, she turns the book round and points to the blank inspection column. A better handover between reception and the workshop could help both shifts.

### Amina Garba — HR and administration officer

Amina handles induction and probation records alongside payroll preparation. She remembers a recruit who first heard about a performance concern at the final review. This time she wants both supervisor and graduate to have an early chance to ask for changes. She tends to assume that once a meeting is in the calendar, it will happen.

**Monday.** Amina gives the player their staff ID and asks what they hope to be trusted with by the end of probation. The player can mention a skill, describe a responsibility or say they need to see the work first. She writes the answer in their own words. It carries no score and commits them to no specialization.

> “Keep your copy. In a few weeks I'll ask you whether we've actually given you a chance to do that.”

**Later.** When Funmi's workload threatens a check-in, Amina asks the player which piece of work they want reviewed. Their answer can lead to time shadowing a colleague. At probation review, Funmi can return to the original ambition and ask what changed.

### Chidi Eze — Graduate engineer, test and documentation

Chidi joined engineering six weeks before the player. He can find almost any test record in the shared folders and still gets nervous when somebody watches him use the scope. He wants Funmi to let him run part of a customer demonstration. When he's keen to help, he sometimes offers a polished old report before checking which build it describes.

**Friendship arc.** Chidi becomes the player's closest friend at work. Shared lunches turn into bench experiments and friendly bets about what a measurement will show. Give both graduates opportunities to be wrong, ask for help and teach each other. As rotation approaches, they compare career ambitions. Chidi may eventually choose a different specialization, giving them reasons to collaborate across disciplines. His track remains open.

**Monday.** Chidi makes room at a shared desk. He shows the player how to find the workshop drawings, then quietly asks which way round they read the connector view. He has the mating face on his screen and the cable end in his hand. Turning the connector together is their first small collaboration.

> “I spent my first morning looking for the printer. You're already ahead of me.”

**Later.** Chidi offers to repeat one of the player's tests using only their notes. Then they switch places. If neither can reproduce the other's result, they can compare setups and amend both reports. By the witness test, each has a reason to trust the other with a difficult question. Keep the relationship open to friendly competition without grading them against each other.

### Ebi Okoro — Assembly technician

Ebi builds short runs of cable harnesses and trains newer assemblers. She wants permission to make a second fixture so production can cross-check doubtful results. Kelechi wants to see how she would check the second one. She finds it quicker to remake a suspect cable than to wait for a bench, a habit that can destroy the best sample for investigation.

**Monday.** Ebi brings the original harness and a tray of unchecked work. She noticed the fixture lamp went dark halfway through a batch. She can show the player exactly what she touched before it happened. If asked to preserve the original, she tags it and demonstrates with a spare. Otherwise Kelechi sets it aside at intake so the investigation can still proceed.

> “Before I cut another length, can we try one that passed on Friday?”

**Later.** Ebi tries the player's revised test instructions with a new assembler. A single ambiguous phrase about connector orientation becomes obvious when two people follow it differently. If the player involved her early, she brings her fixture sketch to the review. Otherwise the player first sees it when they visit her station.

### Musa Danjuma — Stores and inventory officer

Musa works in shared support and handles component receipts, batch labels and issues to the workshop. His aim is to keep repair work moving without using stock reserved for production. Tara needs delivery dates from him. Dayo needs the exact manufacturer and part suffix. When interrupted, Musa sometimes sets aside a requested part before recording who asked for it.

**Monday.** Two similar diode packets sit in different bins. Musa can show the stock record, supplier paperwork and what is reserved. Engineering owns substitute approval. If the player arrives with only a photograph, he helps find the assembly number so they can check the parts list together.

> “I have six. I can give you two. The other four already have somewhere to be.”

**Later.** When a delivery slips, Musa asks whether an available alternative merits engineering review. The player can help compare specifications, request samples for evaluation or explain why the job must wait. A rejected substitute costs time. An accepted one needs a traceable decision. Neither outcome establishes what happened to the field units.

### How their stories overlap

On Monday, introduce people through the work already in their hands. Bisola needs Kelechi for the return. Amina needs Funmi to protect time for the graduate. Chidi needs a second opinion. Ebi needs a defensible decision on the tray. Musa needs to know which job will consume a scarce part. Leave some conversations for subsequent visits so the first morning has room to breathe.

By the final week, the player should be able to recognise contributions that would otherwise be easy to overlook. Bisola can trace a handover, Musa can identify a batch, Ebi can reproduce an assembly step and Chidi can repeat a test. Amina can ask whether the company gave the player the experience it promised. These are opportunities for colleagues to contribute within their roles. No friendship unlocks essential evidence.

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

## Still to be decided

These are open design questions, not established facts:

- Which functions of the [approved SG-2 architecture](STATIONGUARD.md) players operate and investigate during Chapter 1.
- The exact technical cause or causes behind the prototype failures.
- The final set and order of the twelve missions.
- The details of the final qualification test.
- The exact probation outcomes and how they affect later chapters.


---

# Meridian Instruments — Company Background

This section establishes Meridian as a functioning company with a history, customers, routines and internal pressures. These details are fictional and form the world-building canon for Chapter 1. They should remain consistent across dialogue, documents, props and future missions.

## Company identity

**Full name:** Meridian Instruments Limited  
**Founded:** 2009  
**Incorporated:** 2010  
**Head office and workshop:** Unit 4, Foundry Road Industrial Estate, Ikeja, Lagos, Nigeria  
**Business:** Industrial electronics, instrumentation, monitoring and control equipment  
**Company type:** Privately owned Nigerian engineering company  
**Approximate staff:** 34 employees  
**Website:** Not yet defined in the game  
**Motto used internally:** "Make it work. Prove that it works."

Meridian is an established small-to-medium engineering company. It is not a multinational corporation, a university laboratory or a startup operating out of a garage. It has paying customers, long-standing employees, suppliers, project deadlines, administrative processes and a reputation to protect.

It is large enough to run several projects at once, but small enough that people know one another and decisions made in one department can quickly affect another.

## How Meridian began

Meridian was started in 2009 by two engineers, **Engr. Bamidele Akinyemi** and **Engr. Ifeoma Nwosu**.

They had both worked on industrial electrical and instrumentation projects and saw an opportunity to build a local company that could do more than import equipment, install it and leave. They wanted to provide practical engineering support: diagnose problems, repair instruments, adapt equipment to local operating conditions and eventually design products of their own.

The company began in a modest rented workshop. Its earliest work involved repairing control boards, servicing industrial instruments, checking sensors and helping factories troubleshoot electrical and instrumentation problems.

In 2010, the business was formally incorporated as Meridian Instruments Limited.

The early years were not glamorous. The founders shared responsibilities, borrowed or rented specialist equipment when necessary, and took on small jobs that larger contractors did not consider worthwhile. Some customers paid late. Imported components could take weeks to arrive. A repair that looked simple on paper could consume several days because the original equipment documentation was missing.

Meridian built its reputation through repeat customers and practical problem-solving rather than large advertising campaigns.

## Company timeline

| Year | Milestone |
|---|---|
| 2009 | Bamidele Akinyemi and Ifeoma Nwosu begin operating Meridian as a small engineering workshop. |
| 2010 | Meridian Instruments Limited is formally incorporated. |
| 2012 | The company begins offering more structured calibration, testing and field-maintenance services. |
| 2014 | Meridian moves into a larger workshop to accommodate repair benches, test equipment and small-batch assembly. |
| 2016 | The company wins its first multi-site instrumentation maintenance contract with a local manufacturing group. |
| 2018 | Meridian begins designing and assembling simple monitoring and alarm products instead of relying entirely on third-party equipment. |
| 2020 | The company expands its work with water utilities and industrial facilities, including level monitoring and pump-protection projects. |
| 2022 | Meridian establishes a small product-development team to develop reusable monitoring hardware and firmware. |
| 2024 | The first StationGuard prototypes are assembled and evaluated internally. |
| 2026 | The StationGuard redesign and qualification programme becomes one of Meridian's most important projects. The player joins during this period. |

These dates establish the fictional history. They are not references to real companies or events.

## The founders and ownership

### Engr. Bamidele Akinyemi — Co-founder and Managing Director

Bamidele is an instrumentation engineer by training. He helped establish Meridian's early customer relationships and remains involved in major commercial and technical decisions.

He believes the company must grow beyond repair work and become known for products it designs itself. He is proud of Meridian's local roots and wants it to compete with imported solutions.

His pressure point is financial sustainability. He knows that one failed contract can affect salaries, supplier relationships and the company's ability to take on future work.

### Engr. Ifeoma Nwosu — Co-founder, former Technical Director

Ifeoma helped establish the company's technical standards and early engineering practices. She stepped away from day-to-day operations several years ago but remains a shareholder and an influential figure in Meridian's history.

Her influence can be felt in old design notes, workshop procedures and stories told by long-serving employees. Some staff still refer to the way she expected a test to be documented.

She does not need to appear frequently in Chapter 1. Her history can be discovered gradually.

## What Meridian actually does

Meridian has three connected areas of work.

### 1. Engineering services

The company supports customers who operate electrical and industrial equipment. This work includes:

- Troubleshooting electrical and electronic control boards.
- Instrument inspection and basic calibration services.
- Sensor and signal-conditioning work.
- Control-panel modification and refurbishment.
- Installation support, commissioning and fault investigation.
- Maintenance support for monitoring and protection equipment.

### 2. Product design and assembly

Meridian designs or adapts small electronic systems for industrial use. Its products are assembled in small batches rather than on a large automated production line.

Examples of its work include:

- Voltage and power-condition monitors.
- Pump and tank-level monitoring units.
- Temperature and equipment-condition alarms.
- Relay-based protection and control modules.
- Sensor-interface and signal-conditioning boards.
- Small data-logging and remote-monitoring devices.

### 3. Testing and field support

Meridian tests its own products and helps customers investigate problems after installation.

The workshop is not just where broken equipment is repaired. It is where designs are checked, prototypes are tested, production problems are investigated and field failures are reproduced where possible.

This is important to the game: the player should encounter the full path from a design idea to an assembled board, a test result and a customer using the equipment.

## The company today

Meridian has approximately 34 employees. It is organised informally compared with a large corporation, but responsibilities are clear enough for projects to move between teams.

| Team | Approximate size | Responsibility |
|---|---:|---|
| Engineering and product development | 8 | Circuit design, firmware, prototypes and technical investigation. |
| Workshop and production | 7 | Assembly, rework, inspection and small-batch production. |
| Field services | 5 | Customer-site installation, maintenance and fault investigation. |
| Projects and commercial | 5 | Contracts, procurement coordination, schedules and customer communication. |
| Administration and finance | 4 | Accounts, HR, office operations and records. |
| Management and shared support | 5 | Company leadership, quality, stores and general support. |

These are approximate world-building figures, not a rigid staffing simulation. Characters can be added later when a mission needs them.

Meridian does not have a separate department for every engineering discipline. People often work across boundaries. An electronics engineer may visit a customer site; a technician may spot a design issue; a project manager may have to chase a supplier for a component that is holding up testing.

That overlap should make the company feel small and real.

## The premises: Unit 4, Foundry Road

Meridian operates from a modest industrial unit in a fictional industrial estate in Ikeja, Lagos.

The building has been adapted over time. It is functional rather than impressive. Some areas have been renovated, while older parts still show signs of the company's earlier workshop days.

The premises should feel like a place people use every working day.

### Reception and front office

A small reception area sits near the entrance. It has:

- A reception desk and visitor log.
- A waiting bench.
- A noticeboard with safety notices and company announcements.
- A framed company registration certificate.
- A few framed photographs from older projects.
- A glass partition looking into the administrative office.

Visitors sign in before entering the workshop. Customer representatives and suppliers sometimes wait here while staff are located.

### Engineering office

This is where engineers work on schematics, firmware, calculations, reports and design reviews.

It contains:

- Shared desks and a few individual workstations.
- Whiteboards with circuit sketches and project notes.
- Printed schematics and datasheets.
- Parts catalogues and supplier quotations.
- A printer that is frequently busy.
- Old prototypes kept for reference.
- A project board showing deadlines and outstanding actions.

The office is not perfectly tidy. Engineers have different working habits. Some prefer digital notes; others print everything and mark it up by hand.

### Electronics workshop

This is one of the main gameplay spaces.

It contains:

- ESD-safe work surfaces and storage.
- Oscilloscopes, multimeters and bench power supplies.
- Soldering and rework stations.
- Component drawers and labelled storage cabinets.
- Prototype boards and returned customer equipment.
- Test leads, probes, fixtures and cables.
- A quarantine area for equipment that must not be used until inspected.

Kelechi takes workshop discipline seriously. Tools should be returned, equipment should be checked and unsafe shortcuts should be challenged.

### Assembly and inspection area

This area is used for small-batch assembly and inspection.

It contains partially assembled boards, enclosures, wiring harnesses, labels, packaging materials and completed units waiting for inspection.

It should be possible to see the difference between a prototype, a board undergoing rework and a finished product awaiting release.

### Stores and component room

The stores area holds resistors, capacitors, semiconductors, connectors, cables, relays, fuses, enclosures and other parts.

Not everything is always available. Some components are ordered from local distributors; others are imported and may have uncertain lead times.

Substitutions are sometimes necessary, but they should be reviewed rather than made casually. This is relevant to the StationGuard story.

### Meeting room

A small meeting room is used for project reviews, customer calls and internal discussions.

It has a display, a conference table, a whiteboard and a cabinet containing old project folders.

Some of the most important story scenes can happen here because engineering, management and commercial priorities meet in the same room.

### Loading and dispatch area

Completed equipment, incoming customer returns and supplier deliveries pass through this area.

It provides a natural place for the player to see how workshop work connects to the outside world.

## Workplace culture

Meridian is proud of being a practical engineering company. People value engineers and technicians who can explain what they measured, show their evidence and take responsibility for their work.

However, the culture is not perfect.

- Long-serving employees sometimes rely on informal knowledge that has never been documented.
- Engineers and technicians do not always agree on the best way to approach a problem.
- Project deadlines can make people impatient.
- Procurement delays create pressure to find substitutes.
- Some people communicate important decisions verbally instead of updating records.
- Staff are proud of successful projects but sensitive about failures.
- Safety is taken seriously, although everyday habits do not always match written procedures.

The player should encounter both good practices and weaknesses. Meridian is neither an ideal workplace nor a dysfunctional company. It is a real organisation trying to do good work with limited time and resources.

## How a normal working day feels

A typical day begins with staff arriving, checking messages and reviewing what needs to be completed.

The workshop becomes active as technicians prepare equipment and engineers collect components or review test results. People move between the engineering office, workshop, stores and meeting room.

A typical sequence might be:

1. A short morning discussion about urgent work and outstanding tasks.
2. Engineers review drawings, work orders or test results.
3. Technicians prepare benches and equipment.
4. Work is interrupted by a supplier call, a customer query or an unexpected test result.
5. Someone asks for help interpreting a measurement or locating a component.
6. Results are recorded and work is handed over or reviewed before the end of the day.

Not every day should follow this pattern. Some days are quiet and focused; others are disrupted by urgent customer returns or a project deadline.

Use ordinary workplace moments to make the world feel lived in: a printer jam, a missing probe, a delayed delivery, a technician looking for a tool, someone eating lunch at their desk or a project manager asking whether a test report is ready.

These details should support the atmosphere without becoming busywork for the player.

## Meridian's customers and reputation

Meridian's customers include manufacturing businesses, water utilities, industrial facilities and organisations that need monitoring or instrumentation support.

The company is not yet a major equipment manufacturer. Much of its revenue still comes from engineering services, maintenance and project work. Its own products are a smaller but strategically important part of the business.

Customers generally know Meridian as a responsive local engineering firm. They value being able to speak to the people who actually understand the equipment.

However, the company has limits. It cannot always match the stock availability, scale or brand recognition of large international suppliers. It competes through practical support, adaptability and the ability to modify solutions to suit local operating conditions.

This makes StationGuard important. A successful product could help Meridian move from mostly service-based work towards repeatable products and longer-term support contracts.

## The StationGuard contract in the context of the company

StationGuard is not Meridian's first project and it is not the only thing the company does.

It is, however, one of its most strategically important product projects.

The regional water utility wants a monitoring and protection unit that can be deployed across multiple pumping stations. The customer expects reliable operation, clear fault indication, maintainable hardware and documentation that its own technical staff can understand.

Meridian sees an opportunity to establish itself as a supplier of its own industrial monitoring equipment.

The project creates pressure across the company:

- Engineering wants enough time to investigate and verify the design.
- Workshop staff need stable drawings, components and assembly instructions.
- Procurement needs to source parts within the project budget.
- Project management needs to meet customer milestones.
- Management wants the contract to become a success story.

The player joins the engineering team during the redesign and qualification period. The company is still operating normally, but StationGuard has become a frequent subject of conversation.

## Details that make Meridian feel alive

Use these as recurring environmental and narrative details:

- An old framed photograph of the founders standing beside the company's first workshop bench.
- A faded project label on an older instrument that long-serving staff still recognise.
- A whiteboard with jobs from several customers, not only StationGuard.
- A shelf of returned boards waiting for investigation.
- A component drawer with handwritten labels from years ago.
- A notice about a staff member completing a professional certification.
- A delivery that has been delayed and is holding up a prototype.
- A customer report that has been printed, annotated and passed between departments.
- An old prototype that Funmi or Kelechi uses to explain how Meridian's products have evolved.
- A disagreement over whether a design change was properly recorded.
- A company anniversary photograph or small celebration that shows relationships outside the current crisis.

These details should be placed with intent. Some can foreshadow later events; others simply make the workplace believable.

## Continuity rules for Meridian

1. Meridian existed before StationGuard and has other customers and projects.
2. It is a modest, established Nigerian engineering company, not a large multinational.
3. Its strengths are practical engineering, customer support, adaptability and local knowledge.
4. Its weaknesses include limited resources, informal processes and pressure to grow.
5. The company should not be portrayed as universally incompetent or dishonest.
6. Employees should have work and relationships beyond the player's assignments.
7. The workshop, office and stores should reflect the company's history and current workload.
8. StationGuard matters because of what it could mean for Meridian's future, not because the entire company has no other business.
9. The company's history should be revealed in small pieces through the environment, documents and conversations.
10. Keep the fictional company facts consistent. If a future story decision changes a fact in this section, update this document rather than quietly contradicting it.

## Inspiration and realism reference

The fictional company structure draws on patterns visible in Nigerian engineering and instrumentation businesses: service work, calibration and testing, field support, small-batch equipment work, local customer relationships and gradual expansion into monitoring and automation products.

For broad realism references only:
- [Instrutech Limited](https://www.instrutechng.com/about.php) describes a Nigerian instrumentation and engineering-services business established in 2005.
- [Instrumentation & Calibration Services Limited](https://www.icslng.com/company/) describes a Nigerian calibration and instrumentation business with workshop and laboratory operations.
- [Flant Automations](https://flantautomations.net/about/) describes the evolution of a Nigerian electrical and instrumentation services business into automation and utility-related work.

These are real organisations and are not part of the game's fictional world. Do not copy their names, projects, clients or histories into Meridian.

---

# Working playthrough • Draft 1 for discussion

**Status** — We agreed to develop the first day together and leave the field failure open. The following scenes, dialogue, equipment choices and outcomes are proposals. The earlier company background is preserved. Nothing here authorises an implementation or changes the agreed chapter outline.

## How to play a week

**Agreed pacing** — Meaningful actions move the story forward. Players have time to explore and experiment without a running clock making them late. Particular events can introduce genuine deadlines. Evenings leave room for family, study or sleep. Skip uneventful days when the story benefits.

**Day 1 example** — Assembly wants the fixture after lunch. The player can take time to understand the drawing and repeat a measurement. At handover, assembly needs a decision. If the evidence is incomplete, the player can explain the hold and help arrange a spare. The consequence comes from what assembly can safely use that afternoon.

Keep the time inside an experiment separate from the story clock. For example, a player can spend several minutes examining a recorded one-second event. Its duration on the instrument stays one second.

Follow one piece of work until somebody else can use it. Sometimes that takes twenty minutes on Monday and ten on Thursday. Skip uneventful time by showing what changed while the player was away. A part arrives, a different shift tries the instructions, a fixture comes back with a handwritten objection. Keep the workshop open for repeat experiments before consequential handovers.

The player brings a notebook into meetings. Dragging an instrument capture into a report preserves its units, reference, operating conditions and equipment identity. The player adds an interpretation and can flag an uncertainty. A colleague can challenge that interpretation without erasing the original. Give equal credit to equivalent ways of finding out. Asking for a second pair of eyes is good practice.

## Act I • The new engineer

### Week 1 — The borrowed bench

#### Character creation

**Agreed design** — Before the bedroom scene, the player chooses their name, gender, appearance, fictional Nigerian university and final-year engineering project. The physical project sits in the bedroom alongside old textbooks, handwritten calculations and university mementos. Colleagues occasionally recall the project. It grants no skill bonuses and leaves every specialization open.

The six projects and their engineering backgrounds are agreed. The notebook details and Funmi's questions are draft dialogue prompts.

| Final-year project | Background | What the player finds in the notebook | What Funmi remembers to ask |
|---|---|---|---|
| Solar-powered battery charger | Power electronics | Two battery voltage readings. Only one says whether the charger was connected. | “How did you tell how much charge actually went in?” |
| Automatic water-level controller | Control systems | Several start and stop marks on a sketch of the same tank. | “What happened when the water sloshed around the sensor?” |
| FM radio receiver | Communications | A note from the project partner saying “Works if I stand HERE” beside a floor plan. | “Did it still pick up the station in the demonstration room?” |
| Automatic changeover system | Power systems | A timing sketch with a gap between one source disconnecting and the other connecting. | “How did you check the two sources could never connect together?” |
| Microcontroller-based temperature monitor | Embedded systems | A photo of the display showing the same temperature after the probe came loose. | “How could you tell whether the reading was fresh?” |
| Audio power amplifier | Analog electronics | A flattened waveform and the volume setting where it first appeared. | “Could you hear the distortion before you saw it on the scope?” |

**Proposed transition** — As the player browses projects, show the actual object on the bedroom desk. When they confirm, hold that view as the morning phone starts vibrating. Let the player recognise their choices through the room and the conversation that follows.

#### The family home

**Agreed design** — The player can freely explore a small family home, spend time with family and return after work. Activities around the house are optional.

**Proposed layout and daily rhythm** — The bedroom opens onto a short passage. From there, the player can see through the living room to the front door or follow the sound of the kettle into the kitchen. A small veranda faces the street.

| Space | First morning | On returning from work |
|---|---|---|
| Bedroom | Inspect the graduation project and pack a notebook. | Revisit a project detail that came up with Funmi or put the bag down and rest. |
| Kitchen | Catch the conversation about the interview folder. | If the player talked about their hopes for the day, someone asks how it went. |
| Living room | Find a graduation photo beside a stack of the sister's schoolbooks. | The sister is using the same table for homework. If the player left her message unanswered, she asks about work in person. |
| Veranda | Look out at the street before leaving. | Sit outside for a quiet moment or go straight inside. |

Treat the morning times below as scene cues. Exploring never makes the player late. The direct route from the bedroom to the front door still includes the sister's joke. The employment email stays on the phone, and the gate attendant can give directions. Only choosing to leave starts the commute.

#### Before the first shift

**Agreed background** — The player is a recent Nigerian engineering graduate who lives with family. After several months of looking for work, Meridian is their first opportunity to practise engineering professionally.

**Agreed household** — The player lives with their parents and younger sister in a modest, middle-class Nigerian household.

- Their mother is practical and supportive. She worries about the player's future.
- Their father is proud of them and expects them to start becoming financially independent.
- Their younger sister is 16–17 and still in secondary school. She is curious and playful, close to the player and occasionally takes a joke too far.

**Agreed opening** — Spend a little time with the player at home before meeting Meridian. They check their employment email, prepare for their first day and travel to work. The sister's morning phone joke is agreed. Other scene details remain proposals.

**Monday, 06:05. Bedroom.** The first thing the player sees is a phone vibrating against a wooden desk. Beside it lies the final-year project notebook, held shut with a rubber band. Give the player control here. A message from a former project partner is waiting.

> “First day! Please tell me you've retired that notebook.”

Open the phone. The pinned email is a reply in a long thread with Meridian. The player has already accepted the job. This morning they're checking the instructions again.

> **Subject — Monday at Unit 4**  
> Good morning, [name]. Please come to reception by 8 and ask for Funmi Bello. The first gate on Foundry Road is for deliveries. Walk on to the blue pedestrian gate. See you on Monday.  
> — Meridian Instruments, Administration

The player's own reply is just below it. “Thank you. I confirm I'll be there.” Above it in the inbox are other applications, some still unanswered. Leave the player a moment to take that in.

**06:12. Packing up.** Inspect the chosen project on the desk or open the notebook to the matching spread from the table above. Give each page a small personal detail in the partner's handwriting. An old university ID tucked between the pages bears the player's chosen name, portrait and university.

The player can send a photo of the battered notebook with “It's coming with me” or reply “Fresh book. Same handwriting.” Whichever book they take appears on the bench. If they leave without answering, keep the thread available at lunch. No score attaches to the choice. The old project gives the player something specific to talk about when Funmi asks about their first demonstration.

**06:20. Kitchen.** Mum is making tea. Beside the sugar tin is the folder the player took to every interview. Someone has put it out for them out of habit.

> “You've forgotten your certificates.”
>
> “They've given me the job already.”
>
> “Ah. That's true.”

They both laugh. Mum slips the folder back onto the shelf and asks, “So what will they have you doing today?” Let the player say what they're hoping for or admit they have no idea. If the player hoped to build something, a lunchtime message might read “So, what have you built?” Save the follow-up for the kitchen if they leave the message unanswered.

**06:25. At the door.** The player's younger sister is doing up the buckle on her school sandal. She looks up just as the player reaches for the door.

> Sister — “So, Engineer, when are you buying me a new phone?”
>
> Player — “I haven't even resumed work yet.”
>
> Sister — “I'm just reminding you early.”

She holds out her current phone. “Wait, let me take one.” The player can pose for a first-day photo or dodge the camera on the way out.

**The journey.** Leaving the house moves time forward. Cut from the zip closing to the same bag on the player's knees in traffic. A passenger asks to squeeze past. Through the window the player catches the name of the industrial estate. A second cut puts them on foot outside Unit 4. Keep the whole opening around three to five minutes, with room to linger over the notebook.

**07:50. Foundry Road.** A courier with a grey case turns in at the first gate. Further along, a blue gate stands open. Players who remember the email can walk straight there. Anyone who follows the courier hears “First day? Reception's round the corner.” The courier wheels the case through dispatch and comes round for a signature.

#### Arrival and onboarding • Scene draft

**07:52. Reception, Ikeja.** The courier has beaten the player to the desk. His phone keeps ringing. Bisola signs for one sealed case and draws a short line through the empty space below the entry. The courier points through the glass at a second grey case.

> Courier — “Can I take that one now? Save me coming back.”
>
> Bisola — “If you take it now, you'll be bringing it back. They're still testing what's inside.”

She agrees a collection time with him, then turns to the player. Let them introduce themselves, ask for Funmi or show the email. Bisola recognises the name from Amina's list and slides the sign-in book across.

> Bisola — “First day? You can put Meridian under ‘Company’. You work here now.”

While Bisola calls Amina, the player can look through the partition or inspect the old photograph of the founders. If they ask about it, Bisola points out a scarred workbench in the picture. “When you find that table inside, ask Kelechi what happened to the corner.” Leave the story for a quiet moment in the workshop.

**08:00. Front office.** Amina brings the player to her desk. Their staff ID is still attached to a sheet of cards from the printer. She cuts it free, asks them to check the name and shows them where to find their induction schedule. Condense routine paperwork into a brief transition.

> Amina — “In twelve weeks, what's one thing you'd like Funmi to trust you to do on your own?”

Let the player choose a hope in ordinary language. Amina writes it down and hands them a copy. Each answer gives her a different question for their first check-in.

| Player's answer | Amina's follow-up a few weeks later |
|---|---|
| “Find out why something failed.” | “Which fault have you had time to follow all the way through?” |
| “Build something somebody actually uses.” | “Have you met the person using your work?” |
| “Explain a result to a customer.” | “When was the last time you got to speak in a meeting?” |
| “Honestly, I need to see the work first.” | “What have you caught yourself staying late to figure out?” |

The answer shapes the conversation only. If the opportunity never came up, Amina helps arrange it. As they leave, she checks Funmi's calendar and picks up a second copy of the induction schedule. “She'll say she knows what time we're coming. Watch.”

**08:15. Meeting Funmi.** Funmi is clearing a bench with one hand and holding her phone with the other. “Amina, I know. Quarter past.” Amina sets the spare copy down beside her and points to the afternoon. Funmi looks at it, then back at Amina. “Oh. Thank you.”

Funmi puts away her phone, makes space for the player's bag and asks about the graduation project she remembers from the interview. Use the matching question from the character creation table. Let the player share a memory, admit what they never checked or ask how she would have tested it. If they skipped the notebook, they can still join in. Funmi draws on their answer when she gives an example later.

#### 08:25–08:50 • The two grey cases

**Agreed direction** — Funmi introduces Meridian by following a customer repair from receipt through investigation, engineering review, parts issue, rework, verification and dispatch. The player meets the people doing the work and sees how each person knows what happened before them.

**Scene draft** — Follow the outgoing case's history through last week's records and today's final test. The new arrival lets the player see intake happening live. Both belong to a manufacturing customer's service fleet. These proposed service jobs are independent of the StationGuard incident. Until induction, the player observes from the visitor route and handles paperwork only.

**08:25. Intake window.** Kelechi opens the case that arrived this morning. Bisola has recorded the case label. Kelechi reads the serial plate on the instrument itself. The two numbers differ because the customer reuses transit cases. He records both against the new job and keeps the customer's words, “Display goes blank sometimes.” The instrument goes on the inspection shelf.

Funmi asks the player to bring the paperwork for the unit the courier wanted to collect. Both folders carry the same company name. The player can check the outgoing case tag against the dispatch list or ask Bisola how she finds a job. If they bring the new intake sheet, Bisola points to the empty release box and helps them trace the other case. Keep the selected folder in hand for the walk.

**08:30. Workshop.** The outgoing unit is a portable temperature indicator. The first page of its job sheet says “Reading jumps when we close the lid.” Last Thursday's bench record shows a steady reading for half an hour. Kelechi asks the player to unfold the attached photograph. The lid is wide open.

> Kelechi — “By lunchtime I was ready to send it back. Then I rang the woman who packed it.”

She had described how the probe lead sat in the lid clips. In the next photograph the lead follows that route. The player can line up the photographs and the two recorded traces. With a stable reference input, movement at one connector reproduced the jumps. The technician repeated the test with a known-good lead and recorded which part the symptom followed.

**08:35. Engineering desk.** The player turns to the repair request. The fault followed the detachable lead. A close-up shows a damaged termination beside its strain relief. Engineering approved a replacement lead assembly and requested that the final check reproduce the customer's arrangement. Funmi asks what the team would have missed by stopping after the first half-hour. Let the player answer by showing her the photo or asking to hear the customer's description again.

**08:38. Stores and assembly.** Musa finds Friday's parts issue against the job number. The player can follow the part number to the label Ebi kept with the repair sheet. She fitted the approved lead, checked its routing and signed for the work. The failed lead is bagged beside the job folder. Ebi is already halfway through another batch of harnesses when Funmi arrives.

> Ebi — “He'll want to see it closed. Everybody takes a picture of the inside.”

**08:42. Shared desk.** Chidi slides his chair sideways to make room.

> Chidi — “You're the new graduate engineer?”
>
> Player — “Yeah, today's my first day.”
>
> Chidi — “Thank God.”
>
> Player — “Why?”
>
> Chidi — “I've been the newest person here for six weeks.”

He's preparing a connector drawing for Ebi's next job. The player can sit beside him and compare the mating face on screen with a photograph taken from the cable side. Chidi adds a view label before printing. If the player heads straight back to Funmi, he brings the two views to lunch instead.

**08:46. Final test and dispatch window.** A tester demonstrates the repaired indicator against the reference at the points on the service sheet, with the lead routed as the customer described. The player can ask to see the trace through closing and reopening the lid. A passing check requires readings within the specified limits and no recurrence during the agreed movement test. The authorised reviewer checks the results against the instrument serial and signs the release. Bisola can now book collection.

Funmi asks the player to tell Bisola what she can say if the customer rings. Let them point to the evidence for a narrow statement such as “We reproduced the jump, changed the lead and repeated the lid test.” If they promise the unit will never fail again, Funmi asks which part of the sheet supports that promise.

**08:49. Outside the meeting room.** Ebi catches Kelechi with a tray against her hip. “Have you got a minute? One of Friday's good ones just failed.” He makes space on the intake bench. Funmi holds the meeting-room door for the player. The tray will still be there after induction.

#### 08:50–09:10 • Morning meeting

**Agreed direction** — The player attends as an observer. Tara needs a customer commitment, Dayo has a successful bench test, Funmi questions its scope and Kelechi has an observation nobody has explained. Chidi helps the player follow the discussion.

**Scene draft • “Can I book the room?”** Allow about five minutes of play, longer if the player reads the attachments. The proposed test, records and dialogue below leave the field failure open. The detailed field report still arrives in Act II.

##### 08:50 • One spare chair

Tara is on the phone, rubbing an old date off the whiteboard with her thumb. Chidi lifts a carton of sample enclosures off the chair beside him. The player can sit where they can see his laptop and the shared display.

> Tara, into the phone — “Keep Friday pencilled in for me. I'll call you back before half nine.”
>
> Funmi — “Everyone, this is [name], joining me in Test and Repair. First morning. I've already made them carry a file round the entire building.”
>
> Dayo — “Was it the grey case? Did they finally get it to misbehave?”

Let the player mention the lid, say Kelechi has the full story or simply nod. If they mention the lid, Dayo asks whether the team kept the damaged lead. He wants it for a demonstration of strain relief. Ebi's decision to keep the sample has a use beyond the repair.

> Tara — “I'll borrow you all for twenty minutes. First, the harnesses?”
>
> Kelechi — “Ebi's holding the tray. Give me till lunch to tell you whether it's the work or the tester.”
>
> Tara — “Fine. StationGuard, then.”

She turns her laptop towards the display. A short email from Emeka fills the wall.

> **Subject — Friday visit**  
> I can bring our operations lead on Friday. That means arranging cover at the station. Before I do that, what exactly will you be able to show her about the last stoppage?  
> Emeka

##### 08:54 • What passed on Friday?

Tara circles **this Friday** on the calendar. Dayo pulls up a sheet dated **last Friday**. Chidi quietly writes both dates at the top of his notes.

> Dayo — “We ran the revised unit again. Every point on that sheet passed. I'll put my name to that.”
>
> Tara — “Then can we show her the stoppage has been dealt with?”
>
> Dayo — “I can show her exactly what we changed. If she wants me to make the old unit do what happened at the station, I can't promise her that.”
>
> Funmi — “Can you put the setup on the screen? The page before this one.”

Give the player time to look. The setup photograph shows a test source connected directly to a StationGuard input. The field sensor and its cable are drawn in grey outside the test boundary. Beside it, the sheet lists a sequence of steady inputs, the expected local indications and the observed indications. The last column contains ticks. This is a proposed record of a past test, not a live instrument display.

The player can lean towards Chidi and point to either of two phrases. Keep the document available after the meeting for anyone who prefers to listen.

| Phrase | Chidi's quiet explanation |
|---|---|
| “Injected input” | “See that little box with the dial? It stands in for the sensor. Dayo can choose exactly what goes into the unit.” |
| “Local indication” | “The light you can see standing beside the unit. This sheet doesn't tell us what anyone saw in the control room.” |

> Funmi — “If I gave you the same values in a different order, would you expect the same result?”
>
> Dayo — “Depends where you start. An alarm that's already active can have a different clearing point. That's why I wrote the order down.”
>
> Funmi — “Good. Do we know the order at the station?”

Chidi scrolls back through the email. There's a time for the call to maintenance. There's no sequence of readings.

##### 08:59 • The note in the margin

Kelechi asks Dayo to leave the photograph up. He takes a folded setup sheet out of his pocket.

> Kelechi — “That's the second run. Somewhere around the changeover I asked Chidi to hold the dial where it was. I thought the panel lamp changed twice.”
>
> Chidi — “I was looking down at the source. By the time I looked up it was steady.”
>
> Dayo — “Was that before or after we changed the test lead?”
>
> Kelechi — “That's what I'm trying to remember.”

Chidi shows the player his copy. In the margin, beside the first run, he wrote *repeat with spare lead*. The final sheet records the repeat. Neither sheet establishes what caused the apparent change. Give the player the option to bookmark both pages together. There is no hidden frame that proves who remembered correctly.

> Dayo — “We changed the lead because the plug wouldn't stay seated. If we send that first sheet on its own, somebody's going to order a board redesign by lunchtime.”
>
> Tara — “And if I send the second one on its own, Emeka's going to ask me where the first one went.”

Tara pulls up a chair. For the first time since the player walked in, she sits down.

##### 09:03 • A chance to speak

Funmi asks whether anyone needs something clarified before Tara calls back. Give the player an unhurried opportunity to speak, whisper to Chidi or keep listening. No countdown or participation score. Play one exchange and let the meeting move on.

| Player action | Response in the room | Later that day |
|---|---|---|
| Ask “Could we see how it was connected at the station?” | Dayo draws the test boundary on the photograph. “This is where my evidence ends. A picture from their end would help.” | At 15:00 he brings the installation drawing and asks the player to mark which connections still need confirmation. |
| Ask “Could we keep both runs with the lead change written between them?” | Kelechi nods. “Yes, as long as we say which bit we can't put a time to.” | At the fixture handover he asks how the player kept the original condition separate from the retest. |
| Whisper “Did you see the lamp change?” | Chidi shakes his head. “I heard him say hold it. That's all I can swear to.” | At lunch he asks the player to read his revised note and check that it distinguishes what he saw from what he heard. |
| Say “Sounds like the lead caused it.” | Dayo asks, “Which one? Ours or theirs?” Let the player narrow the claim or admit they don't know. | Kelechi offers a spare lead for the practice bench and asks what else must stay the same for a useful comparison. |
| Listen and take notes, or simply listen | Funmi gives the room a moment. Chidi adds a question mark next to the lead change. | On the walk out, Chidi offers his notes and asks what the player made of the meeting. |

Everyone can consult the records and request the same experiments later. The choice changes who starts the next conversation. No branch supplies a diagnosis or assigns the graduate responsibility for release.

##### 09:06 • A decision worth a journey

> Tara — “If she gives up a shift to watch us turn a dial, I don't think we'll get her back here a second time. What could she do in this room that we can't?”
>
> Kelechi — “Walk us through the start of that shift. I'd like to know what she could actually see from her desk.”
>
> Dayo — “I'll bring the old unit as well. Same input sequence, side by side. If they behave alike, she sees that too.”
>
> Funmi — “First ask if she was on duty. If it was someone else, we need that person on the call.”
>
> Tara — “Right. I'll offer a short call first. Friday stays provisional until they tell us whether the comparison would be useful.”

Chidi strikes out *Friday demonstration confirmed* in his draft minutes. Tara dictates the replacement while he types. Leave the action list available on the player's laptop.

| Owner | Before the next discussion |
|---|---|
| Tara | Call Emeka before 09:30, explain the bench result and ask who witnessed the stoppage. Hold off on requesting shift cover. |
| Dayo | Identify both units and their revisions. Check that the same input sequence is appropriate for both before offering a comparison. |
| Kelechi and Chidi | Preserve both run sheets and the spare lead's identity. Mark the uncertain timing explicitly. |
| Funmi | Review the test boundary with Dayo and decide what evidence would justify a witnessed demonstration. |

##### 09:09 • Back to the workshop

Chidi closes his laptop. If the player chose to listen, use his offer of notes above. Otherwise, if the player mentioned the lid earlier, he taps the grey-case folder.

> Chidi — “You know the funny thing? I saw that photograph on Thursday. I was checking whether you could read the serial number.”

Otherwise he asks, “Was your first morning anything like you pictured it?” Let the player answer briefly or smile and follow Kelechi. As they reach the workshop, Ebi has set Friday's reference harness apart from the unchecked tray. Kelechi turns the fixture towards the player.

> Kelechi — “Before anybody changes anything, come and see how she left it.”

**Continuity** — The afternoon customer update follows Tara's morning call. The evening invitation confirms a conversation with operations. Friday's visit remains provisional. The lamp observation, the harness fixture and the customer's stoppage are separate pieces of information. None establishes a common cause.

#### Workshop induction and first assignment

**Agreed direction** — Kelechi leads a hands-on induction before the first assignment. The player handles equipment under supervision, can ask for demonstrations and can correct mistakes. The following scene, training equipment, settings and dialogue are proposals.

##### 09:10 • Leave it as you found it

Ebi is holding two harnesses. The player can ask her to show where each one was connected, photograph the fixture as received or reach for a plug. If the player reaches first, Kelechi puts a finger on the label.

> Kelechi — “If you move that, will she be able to show me exactly what she saw?”
>
> Ebi — “This one passed on Friday. I tried it again after the third one went dark. Same thing.”

She tags the harnesses separately. Friday's passing result makes that harness worth investigating. It does not qualify it as a known-good reference today. The independently checked reference plugs stay in their own box.

Kelechi makes the fixture safe and leaves it on hold. He takes the player one bench over. The exercise uses a separate, protected low-voltage training kit. The customer's equipment stays on the inspection shelf.

##### 09:12 • Whose bench is this?

Kelechi points out the bench power cut-off and how to call him if anything looks wrong. He demonstrates the output-off control separately. Switching off one channel does not establish that a board with another source is isolated. Today he supervises all powered work. The player can inspect labels, consult records and prepare the training kit. Mains equipment, panel work and unsupervised rework are outside the induction.

The player clears the dissipative work mat, checks the bench status and tests the fitted wrist strap at the station tester before handling a static-sensitive sample. Kelechi shows the designated common grounding point. If the strap fails, try the fit again or exchange it and retest. Keep the sample packaged until the station is ready. Explain that the strap protects sensitive parts from static discharge. It offers no protection against electric shock.

Musa has left two similar component packets on the mat. Match the training load's label to its job card and return the unused packet to its labelled bin. Keep any unmarked or damaged item separate for identification. Handle the sample board by its edges and return it to protective packaging.

If the player noticed the founders' photograph, the scarred corner is here. Ask about it while Kelechi puts the packets away.

> Kelechi — “We moved this table through that door in 2014. Bamidele said it would fit. I said it wouldn't.”
>
> Player — “Who was right?”
>
> Kelechi — “Depends whether you measure it before or after he got the saw.”

##### 09:16 • A reading they can both trust

Kelechi lays out a manual-ranging digital multimeter, a pair of leads and a labelled, independently checked DC reference. The reference has a marked positive point, return and acceptable check interval. Let the player rotate the meter to inspect its input markings, check the leads for damage and examine the equipment status label. A damaged lead goes on hold for replacement.

> Kelechi — “You can watch me do the first one, or you can talk me through yours.”

The player seats black in COM and red in VΩ, selects DC voltage and measures across the reference. Both the 20 V and 200 V ranges accommodate the proposed 5 V reference. The player can compare the displayed resolution. A finer last digit does not establish better accuracy. Check the result against the documented interval. This is a functional check, not a calibration.

If they reverse the probe tips, keep the signed reading on screen. Kelechi rotates the reference card so the player can see both labels.

> Kelechi — “Leave your hands there. Which point did you tell the meter to call zero?”

Let the player swap the tips and compare. If the meter still fails the reference check with the correct setup, stop using it, record the discrepancy and obtain a checked replacement. Never accept a disconnected probe as evidence of zero volts.

##### 09:21 • The supply says five. The meter says two.

Ebi needs the shared bench later. She asks the player to check whether the supply can run the workshop's small practice load. Kelechi shows them a single-channel bench supply with separate voltage and current controls, an output switch, preset and measured values, and constant-voltage (CV) and constant-current (CC) indicators.

With output disabled, the player connects the enclosed training load and places the meter across its test points. The kit card specifies a nominal 100 Ω, 1 W resistive load and a 5 V target. Kelechi checks the wiring and authorises the first run at a deliberately low 20 mA limit. On enabling the channel, the **preset** remains 5 V. The **actual output** and meter should both be near 2 V. The CC indicator is on.

> Ebi — “Which one do I write down?”

The player can inspect the preset, compare the two live readings, ask Kelechi about CC or switch off and inspect the load label. Let them predict the effect of changing the voltage setting while the current limit still governs. A beginner can ask Kelechi to sketch the path through the load. An experienced player can point directly to the current limit.

> Kelechi — “You set two limits. Which one did the load reach first?”

After disabling the output, check the kit card and wiring together. For this known training load only, Kelechi approves a second run with a 60 mA limit and the same 5 V setting. The player should now see CV, about 5 V and about 50 mA. Ask Ebi to read back the current. Why did it stop below 60 mA? Let the player keep the two captures side by side in the notebook.

| Ideal comparison for the writers | First run | Second run |
|---|---|---|
| Governing limit | 20 mA current limit | 5 V voltage setting |
| Voltage across 100 Ω | 0.020 A × 100 Ω = 2 V | 5 V |
| Load current | 20 mA | 5 V ÷ 100 Ω = 50 mA |
| Load dissipation | 0.04 W | 0.25 W |

These values are analytical expectations for a steady resistive load. The proposed 10 MΩ meter draws a further 0.5 µA at 5 V. Account for its loading, resistor tolerance, instrument limits and display resolution when specifying acceptance bands. The simulation must determine the readings. Do not transfer either current setting to the unknown fixture.

##### Mistakes and recovery throughout the induction

| What the player does | What happens at the bench |
|---|---|
| Selects the 200 V range | Accept the reading if it meets the check criteria. Offer a closer look at what the 20 V range resolves. |
| Puts the red lead in the current jack for a voltage measurement | Kelechi stops the connection before contact. “That socket gives current a path through the meter. Where would that path go?” Trace the potential short, then correct the setup. |
| Tries to move load wiring with the output enabled | Pause the action. Kelechi points to the output status and checks the kit is safe to change before the player continues. |
| Wants to increase the limit on an unexplained low output | Ask what load is connected and what current it should draw. Only approve the second setting after checking the training kit. An unknown fault stays under investigation. |
| Writes down the preset as the measured voltage | Ebi asks the player to show her where the number came from. Keep both values with distinct labels and let them amend the note. |

These interventions prevent hazardous actions. There is no invented spark, fuse failure, damage or reputation deduction. An unsupported control must be identified as unavailable. A solver error invalidates the run and leaves the player free to retry.

##### 09:28 • Give the bench back

The player disables the output, waits for Kelechi to confirm the kit is safe to disconnect, returns the load, rechecks the meter on the reference and leaves the bench ready for Ebi. A failed recheck flags earlier measurements for review and repeat. An experienced player can demonstrate the same competence without hearing every explanation.

> Ebi — “So if I come back and see two volts again?”
>
> Player — “Check what it's connected to. Then look at which light is on.”
>
> Kelechi — “Good. Now bring the meter. Leave those settings here.”

If the player is still working through a check, let the scene breathe. Funmi can deliver the assignment while the fixture remains on hold. The player needs a trustworthy setup before making a claim about it.

**Planning boundary** — The prototype has two DC voltage ranges and fixed plug positions. Movable plugs, reference checks, ESD equipment and supply regulation are proposed. The existing disconnected-probe display needs correction. The practice load is separate from the fixture's 12 V adapter.

**Writer references** — [ESD Association on workstation controls](https://www.esda.org/assets/Documents/Fundamentals-of-ESD-Part-3-Basic-ESD-Control-Procedures-and-Materials.pdf#page=5), [Fluke on checking a known voltage](https://assets.fluke.com/manuals/106_____umeng0000.pdf#page=7), [Fluke on current inputs](https://media.fluke.com/d6882a66-83b2-4309-9ea7-b10800c2b791_original%20file.pdf#page=27) and [Keysight on bench supply operation](https://www.keysight.com/blogs/en/tech/educ/2023/bench-power-supply). Confirm the chosen instruments' limits and workshop procedures before production.

##### 09:30 • First assignment

Tara has Emeka on the phone and asks Funmi to join them. Before leaving, Funmi gives Kelechi authority to release the fixture and the player one decision to prepare.

> Funmi — “Assembly wants this fixture back after lunch. Tell Kelechi whether you'd trust it to pass somebody else's work.”

**Approved assignment 01 • Can Ebi trust her tester?** Investigate HT-04, recommend release or hold and explain the limits of the evidence. Keep the prototype's four test points and open D1 fault. The meter-loading investigation is optional. The fault in this workshop tool says nothing about the StationGuard field failure.

##### 09:35 • What did the lamp actually tell you?

The player finds a scuffed aluminium box with rubber feet, a laminated connector drawing worn at the corners and two recessed sockets. A strip of masking tape reads **HT-04 · INDICATOR LEADS ONLY**. The POWER and PATH lamps have distinct symbols and text. A screwed cover separates the repair area from the operator's controls. Kelechi provides access to labelled low-voltage test points under supervision.

Ebi lays an unfinished panel harness beside it. On the drawing, follow one removable insulated jumper from the panel terminal to the lamp connector. Its two ends normally plug into the tester's two sockets. Other conductors are outside this check. All specimens are loose, unpowered and disconnected from the panel.

> Ebi — “Friday I put the ends in, both lights came on, I moved on. This morning I was watching the one on the right.”
>
> Player — “Was the power light on?”
>
> Ebi — “I can't tell you. That's why I brought the whole thing.”

Her tray card separates previously checked, questionable and unchecked work. If the player asks when both reference plugs were last tried, Friday's entry is the last documented check. Preserve today's specimens and their labels. Flag work since that check for review with Kelechi. Nobody orders a whole batch remade on the strength of a dark lamp.

##### 09:45 • Choose what to trust first

Kelechi reviews the fixture's own 12 V adapter, isolation procedure and approved test points. It has no connection to the induction supply. He supervises changes of configuration with power removed and confirms readiness before each powered observation. The player can lay the circuit drawing beside the board, turn it to match the connector and annotate it. The objective on the work order stays “Recommend release or hold.”

| Where the player starts | What they can establish | What remains open |
|---|---|---|
| Try the independently checked closed and open plugs | Both lamps stay dark in both tests. The tester cannot discriminate. | Whether any harness is bad. |
| Follow power from the inlet | TP1 has supply voltage, TP2 is nearly at return potential and TP3 is dead. | Whether D1, its joints or another condition accounts for the drop. |
| Work backwards from the lamps | Both branches share TP3 and the return. Confirm the reference and check the rail before replacing either lamp. | Why the shared rail is missing. |
| Ask Ebi to cross-check one tagged jumper on an independently verified spare | That specimen can be assessed even while HT-04 is on hold. | The fixture's condition and the rest of the tray. |

If the player identifies a dead rail immediately, let them proceed. If they start replacing harnesses, Ebi offers a reference plug before cutting cable. If they suspect U1, Kelechi asks what voltage was available at its input. Preserve their original hypothesis alongside the observation that changed it.

##### 10:15 • The readings disagree

The player records the points, polarity and load for each measurement. In the proposed open-D1 model, TP1 against TP4 reads 12.000 V and TP2 against TP4 reads about 0.011 V. A direct reading from TP1 to TP2 is about 10.899 V. Reversing the probes changes the sign.

> Chidi — “Wait. I subtracted yours and got nearly twelve. Did I copy one wrong?”

Let the player repeat the measurements, check the meter specification or set the question aside. If they investigate, overlay the meter's input resistance on a copy of the drawing. Moving the probes changes where the extra path goes. Each reading belongs to a different circuit configuration. Never treat the direct reading as a scoring error or require this detour for release.

**Optional bench conversation during the investigation** — The player sees almost the entire supply voltage across D1 and asks Kelechi whether that means current is flowing.

> Kelechi — “Leave the probes there. What do you think the meter would show if there were a gap between those two points?”

On the separate experimentation bench, Kelechi offers to set up a simulated DC source, series resistor and diode. The player can predict the result in their notebook, then compare a forward-biased diode, a reversed diode within its ratings and an open connection. Measure across the resistor as well as the diode position. With a known resistance, the resistor voltage gives an estimate of current through that resistor. The reversed diode and the gap can look much alike on this meter. Let the player discover where the measurement stops distinguishing them.

**Optional return visit** — Before going back to the fixture, the player can save the breadboard circuit alongside a notebook question such as “Would a different resistor make the two cases easier to tell apart?” When the bench is free again, reopen the circuit, change one component and compare the new measurements with the original capture. If the meter still cannot resolve a difference, keep that finding. The player can leave the question open without delaying the handover.

**Proposed Day 1 pages from the [engineering library](GAME_DESIGN.md#engineering-library)** — Kelechi keeps a few frequently used volumes on the workshop shelf. The player can consult these pages in any order.

| Player's question | Book and optional experiment | Decision back at the fixture |
|---|---|---|
| Why did the number turn negative? | *Electrical Measurements and Instrumentation* — Reverse the probes across a known DC reference and compare the signed readings. | Identify which point was used as the reference before recording a result. |
| Does voltage across D1 prove current is flowing? | *Fundamentals of Electrical Engineering* — Work through a measured 2 V across a 1 kΩ resistor. Compare the calculated 2 mA with the simulated resistor current. | Look for independent evidence of current in the path. |
| Could a good diode look open? | *Practical Electronics* — Compare the diode curve with the readings from the two orientations and an open connection. | Check the part's markings against the drawing before requesting an isolated component test. |
| Can assembly trust the tester again? | *Practical Troubleshooting* — Predict how a stuck indicator would respond to two reference plugs. | Demonstrate that the fixture can detect both a good connection and an open one. |

The company knowledge base supplies the actual fixture drawing, component markings and datasheet. Keep practice results separate from evidence about the fixture.

An experienced player can go straight to the drawing, inspect orientation and test the suspect path. Both routes lead to the same release decision. Consulting all five resources earns no extra credit. Asking for help never reduces it.

##### 10:50 • Evidence before rework

Kelechi isolates the fixture, checks for stored energy and confirms it is safe for inspection. Compare the diode band with the drawing. Inspect the joints and pads. Friday's check passed, there is no intervening work entry and D1 is fitted in the intended direction. Nobody witnessed its failure. The time and physical mechanism remain unknown.

The player can request that Kelechi isolate D1 from parallel circuit paths and check it with a verified diode-test instrument. Use a known-good comparison device to confirm the setup. The suspect device shows open in both directions while the comparison conducts forward. Record the result, tag the removed part and preserve it. If the setup fails its check, leave the diagnosis provisional. The prototype's voltage-only dial cannot perform this test.

> Kelechi — “I can write ‘found open’. What have we got for ‘why’?”

Leave “cause undetermined” available. If the player claims a surge, Kelechi asks which observation distinguishes a surge from other causes. No invented surge record appears.

##### 11:20 • Two packets at stores

Musa has the approved replacement and a larger rectifier from a different job. The player can bring the part number, annotated drawing or the tagged part. Match the approved list, package, lead spacing, polarity, forward drop, current and reverse-voltage limits under the intended conditions. A higher current rating alone does not establish fit or approval.

| Recommendation | What happens next |
|---|---|
| Issue the approved 1N5819 against HT-04 | Musa records the batch. Kelechi supervises replacement and inspection before power returns. |
| Propose a 1N5408 or 1N4148 | Request an engineering comparison. Neither is on HT-04's approved list. Keep it on hold pending review or take the stocked approved part. |
| Bridge the pads | Kelechi asks the player to trace a reversed supply connection on paper. The link removes polarity protection. No bridge is fitted to equipment for release. |
| Defer the repair | Record the unresolved question and arrange a checked spare. Assembly can continue within the spare's verified scope. |

##### 12:05 • Make it fail on purpose

After supervised rework, Kelechi checks orientation, joints and the work area before reconnecting the approved supply. Record TP3 with the closed reference fitted. Compare it with the fixture's controlled service limits. Until those limits and the instrument uncertainty are agreed, the writer's nominal values below are examples only.

Ask Ebi to operate the fixture using the usual panel markings. Let the player choose the order of reference tests and repeat them. Changing plugs follows the supervised power-off procedure.

| Condition | POWER | PATH | What the test demonstrates |
|---|---|---|---|
| No plug | On | Off | No indication with the sockets empty |
| Independently verified closed reference | On | On | The intended path can light the lamp |
| Independently verified open reference | On | Off | Inserting a plug does not itself produce a false pass |

If the player checks only the rail or closed plug, Kelechi slides over the open one. “What will this one tell them?” If either indication contradicts the reference, keep the fixture on hold even if TP3 is correct. A dim or intermittent lamp is inconclusive. Do not invent a second fault to punish a missed step.

##### 12:40 • Handover

The player hands Ebi the tray and Kelechi a recommendation. Build the note from actual observations. Include fixture identity, reported symptom, as-found evidence, repair and part identity, verification results, limitations and outstanding work. Kelechi retains release authority.

> **Possible note after a supported repair** — HT-04 failed to indicate with the closed reference. D1 tested open out of circuit. Approved replacement fitted and inspected. Loaded rail measurement attached. Both reference plugs produced the expected indications. Recommend release for the specified jumper path only. Failure mechanism unknown. Keep the affected tray separate for retest.

If evidence is incomplete, record the missing check, who will perform it and where the fixture is held. A justified hold can earn as much trust as a verified repair. If released, Ebi repeats the check on the first labelled jumper. The result applies to that specimen alone. Neither a glowing lamp nor this repair establishes a low-resistance crimp, insulation integrity, correct wiring of other conductors or suitability under service load.

#### Afternoon draft • What can you see from there?

**13:10. Lunch outside the workshop.** Ebi nudges an empty chair out with her foot. Chidi is halfway through a story about the day he wore a white shirt to help unpack a shipment of dusty enclosures. Ebi produces a photograph. Give the player a moment to join in, check messages from home or just eat.

> Ebi — “You know I had the cutters out this morning? I'd already measured another length before I thought to try Friday's one.”
>
> Chidi — “How many were you going to make again?”
>
> Ebi — “Depends. Can I put the reel away?”

Use the actual tray record to shape the conversation. Let the player point to a tag or explain what they still need to find out.

| Morning outcome | What Ebi does next |
|---|---|
| Kelechi released HT-04 and a jumper passed retest | She crosses that specimen off the rework list for this check and arranges a retest of the rest. She invites the player to follow that jumper to the demonstration panel if it clears the remaining checks. |
| HT-04 is still on hold | She books time on the checked spare tester and borrows a separately verified demonstration harness. “Good thing you told me before I promised them the tray.” |
| The player says the whole tray is fine without evidence | At the bench she holds out the tray sheet. “Which numbers do I put your initials against?” Let the player correct the scope and arrange the remaining checks. Unverified work stays on hold. |

If the player asked Chidi what he saw at the meeting, he shows them his revised note. “Kelechi asked me to hold the input steady. I looked up afterwards and saw a steady lamp.” He has crossed out “lamp flickered twice”. If they missed the connector comparison, he unfolds the two views now. Keep these exchanges optional. Before lunch ends, Chidi asks the player to save him a seat tomorrow.

**14:00. Ebi's station.** Funmi brings over a StationGuard demonstration unit and a small remote indicator panel. Ebi has ten minutes before she needs the table again. She shows the player the tagged jumper in the assembly drawing. Use the morning specimen only if its identity and all required checks are confirmed. Otherwise use the verified spare. Keep the lead's identity in the demonstration notes.

> Funmi — “Emeka wants to bring somebody who spends a shift looking at a panel. You take her seat. Chidi, stay here with the box.”

**First contact with the SG-2 • proposed equipment interaction.** Use the [product brief](STATIONGUARD.md) for the panel and rear connector layout. The unit wears a removable TRAINING label. Ebi flips the service card over. Someone has drawn a small arrow from X4 K3 to the lamp and written “Whose supply?” Let the player inspect the instrument or sit straight down. Kelechi has already verified the isolated training rig. Inhibit requests are disabled.

> Funmi — “Before we start, can you show me which tank this one is looking at?”

The player can open the source-level detail page, follow the AI1 tag to the training source or ask Ebi to show the drawing. The input represents the ground reservoir. The elevated tank does not appear on the monitor. Keep the full plant explanation for the afternoon map.

**Optional two-minute experiment.** With Kelechi supervising the training source, compare 12 mA with the channel detail in metres. Chidi thinks the 2 m reading means there are two metres of water left for customers. Ask which tank and where zero is measured. The training source represents a signal. It gives no evidence of today's water stock at Palm Road.

**First run.** The player sits behind the partition with a view of the panel. Chidi can see the unit's local indicator. Kelechi moves the simulated source level through the training low-level alarm condition and holds it for the configured delay. The player can call out what they see, sketch the sequence or ask Chidi to call his side first. Both indications should follow the simulated condition with the demonstration circuit intact. Establish this baseline before changing anything.

**Second run.** Swap places. Kelechi isolates the demonstrator and verifies it is safe to change. Ebi shows the player the removable link in the remote lamp branch. The player can ask her to disconnect it or do so under supervision. Kelechi restores the rig and repeats the same input sequence. The local alarm is visible. Chidi calls through the partition.

> Chidi — “Still dark here. Have you started?”
>
> Ebi — “That's where I'd normally lean over and look at the box. How far away is their box?”

**At the panel.** Offer EVENTS and ACK while the training alarm is active. If the player acknowledges it, record that action and keep the active condition visible. Let Chidi report whether the remote lamp changed. Restore the simulated input to normal and observe the clearing event separately. The event viewer can establish what the unit recorded and commanded. It has no sensor watching the remote lamp. The player's two sets of observations belong beside the log.

**Give the player the next move.** They can request another run, compare both observers' notes or trace the lamp circuit. Let them suggest a way to tell a normal condition from a lost indication at the operator's seat. Record ideas such as a lamp test and ask what portion of the path that test would actually exercise. No design change is authorised today.

**Restore and repeat.** Kelechi supervises isolation and reconnection. Run the original sequence again and record whether both indications return. If they do not, hold the demonstrator for investigation. Never advance by pretending the restoration passed.

**Design boundary.** The proposed demonstration uses a separate local indicator and a remote lamp driven by an independent output branch. Only the remote lamp path is interrupted. The exercise requires simulated input, output and circuit states to drive the indications. It represents neither a working pump nor the utility's confirmed installation. A dark lamp at the station could have other explanations. The rig establishes a question to take to the operator.

**14:10. Walking back to engineering.** Funmi hands the player the folded site plan. “Find the operator's seat for me.” Let the player spend the intervening time with Ebi on retests, investigate meter loading with Chidi or go directly to the drawing review.

#### 15:00 • The station drawing

**Approved setting, draft scene.** Use the [Palm Road station brief and four drawings](STATION_03.md) as the writers' reference. The player gets one folded plan first. Sade is the shift lead. The incident sequence and witnesses remain open. All numbers in this scene belong to a training example.

##### 15:00 • Find her chair

Funmi has spread the plan across two desks. One corner is still rolled up. A photo of a pump hall is clipped to the sheet. Chidi goes straight for the largest motor in the picture.

> Funmi — “That's where you would go. Where does Sade spend most of her shift?”

Let the player unfold the operations-room end of the plan. A pencil mark beside the console matches the angle of a second photograph. The player can place the photograph on the plan, trace the walls between it and the electrical room or ask Dayo to walk them through it. The local StationGuard panel is out of sight. If the player asked about field connections this morning, Dayo has already laid out the installation drawing. Mark what still needs confirming against the installed unit.

> Player — “So which light was she looking at?”
>
> Dayo — “Let's ask her. We haven't even checked who was on shift.”

Write the question down without assuming Sade was present. The player can now see why Ebi's disconnected lamp was a useful experiment and why it cannot settle the customer's complaint.

##### 15:12 • Follow the water

The folded edge of the paper hides the elevated tank. Follow the main past the site boundary and into the district map. A smaller line continues from the tank towards the clinic and the market. Ask which way water can travel with both motors stopped. Let the player trace the route, request the elevation view or ask Funmi to sketch the water surfaces.

> Chidi — “If they rang to say the pumps stopped, I'd have expected another call saying the taps were dry.”
>
> Funmi — “How much water was already up there?”

Give the player a separate practice trend, tank dimensions and a shift demand estimate. They can sketch on the tank cross-section, use a calculator or ask Chidi to take one part of the calculation. At 2.25 m, the water above the 1.50 m normal start mark occupies 90 m³. With no pumping and 45 m³/h leaving, it takes two hours to reach that mark. Let them move demand to 60 m³/h and predict what changes before recomputing.

If the player says “two hours before the clinic loses water”, Funmi points to the start mark. “Is that where the tank runs out?” Keep the estimate, relabel its endpoint and note the assumptions. A player who asks for actual pressure, demand history or usable reserve is raising a legitimate uncertainty. None of these figures belongs in the customer's incident record.

##### 15:30 • Three records for one pump

Dayo needs his plan back. He clips three items to the edge of the desk, all from a normal training run. The player can line them up, annotate them or ask which system produced each record.

| Record | What it supports | What to ask for next |
|---|---|---|
| Controller issued a start request for A | The logic requested operation. | Did the starter respond? |
| A's starter auxiliary contact changed state | The contact indicated a change. | Did the motor draw current and did water move? |
| Common flow meter registered forward flow | Water passed the shared measuring point, subject to meter validity. | Which pump was active, and did the receiving tank gain water after demand? |

Let the player lift any one record off the desk. Chidi tries to describe the run using what remains. If they remove the flow trace he hesitates at “pumped”. If they remove the request he can describe observed flow without knowing who initiated it. The player can challenge him in return. No correct sequence of clicks is required.

Dayo takes the single-line drawing to his meeting. He leaves the player a copy with the boundaries of Meridian's work marked. A separate sheet shows the proposed remote data path. The player can keep both for tomorrow.

##### 15:50 • What Tara can send

Tara has spoken to Emeka. Operations can join a call and he wants a written summary beforehand. She shows the player a draft. “If I say the unit passed testing, what do you think I'm promising him?” Let the player open last Friday's report and suggest an edit or flag a missing record for Funmi. Tara owns the customer message.

> “The revised unit produced the expected local indications for the bench input sequence we tested on Friday. We haven't reproduced the reported stoppage. Could the person on duty walk us through what they saw and when?”

Funmi checks the wording against the signed report before Tara sends anything. If the player made a wider claim, show the changed sentence and let them ask why. The jumper test and afternoon demonstration stay out of the report.

**What carries into tomorrow.** The player can bring one question to the call. Examples include “Which display were you looking at?”, “What first told you the pump had stopped?” and “Which record gave you that time?” The chosen question opens a different part of the conversation. The team can collect the remaining evidence in any order. Leave the full field report for Act II.

#### Monday handover and evening

**Scene draft.** Allow about five minutes for the handover and review, then as much time at home as the player wants. The engineering decision was made at 12:40. The afternoon tests whether somebody else can act on it.

##### 16:15 • A page for tomorrow

The label printer starts up behind the player. Ebi is making tomorrow's tray labels. She needs the shared laptop in a few minutes and asks the player to finish the handover first. There is no countdown.

> Ebi — “I'm on the other line first thing. If someone picks up this tray before I get here, how will they know where to start?”

Open the morning job on the laptop. Equipment identity, time, author and the original recommendation are already there. Keep Kelechi's actual disposition visible beside the player's recommendation. The player can attach a capture from the notebook, mark a photo, dictate a short note to Chidi or ask him to read back what is already there. Never make them retype a measurement.

The report has three sections. Populate them from the day's work.

| Section | What belongs there | What the next shift needs |
|---|---|---|
| As received | Ebi's words, the fixture ID, tagged specimens and original test conditions | Which symptom was reported and which observations were independently reproduced? |
| Work and verification | Actual intervention, component identity if fitted, loaded measurement and reference results available | What changed, what passed and what remains uncertain? |
| Next action | Fixture status, tray status, location, responsible person and next check | What can be used tomorrow and what must stay separate? |

Chidi turns the laptop towards himself. The player can watch him try to match the report to the equipment or fetch Ebi to check it with him. He reads only what the next shift would receive. Use the first genuine ambiguity. If the record is clear, let him succeed.

- If a photograph shows the red probe but crops out the return, he asks “Where was black?” Add the correct reference from the original capture or mark it for a repeat.
- If the note says “all good” after one jumper passed, he reaches for the whole tray. The player can narrow the wording before anything leaves the bench.
- If the player attached a practice circuit reading, he compares its source label with HT-04. Preserve it in the notebook and flag the missing fixture evidence.
- If the player documented a hold, he should be able to find both the affected equipment and the person who can resolve it. A clear hold is a successful handover.

**Example when evidence is still missing.** “HT-04 remains on the hold shelf. The closed reference lit PATH after D1 replacement. The open reference has yet to be checked. Kelechi to witness that check before release. Ebi has the tray list. Retest the unmarked jumpers using the checked spare.” Only offer this wording if these events happened.

Keep corrections alongside the original entry. A player who notices their own mistake can tell Ebi and record the correction. If someone knowingly signs for an unperformed test, Kelechi blocks release, preserves the discrepancy and brings it to Funmi privately. The player can still complete the missing work.

##### 16:45 • The first review

Kelechi asks the player to put the fixture where tomorrow's shift will look for it. If assembly is still using a released HT-04, record its actual location with Ebi. Otherwise return it to its place beside the reference plugs. Keep held equipment on the labelled shelf. An outstanding problem with the afternoon demonstration rig gets a separate entry.

Funmi pulls up the spare chair. She asks Chidi to show her where the next shift starts, then turns to the player.

> Funmi — “If you're off sick tomorrow, can the next person carry on from this?”

Choose one response that reflects something Funmi can actually see in the record. Give the player a chance to explain. No public score or compulsory lecture.

| Evidence | Funmi's response |
|---|---|
| A verified repair and both reference results | “You made it show a failure before you gave it back. Keep those two results together.” |
| A justified hold and a workable alternative | “You told Ebi early enough to get the spare. Ask her tomorrow how much work got through.” |
| An unsupported claim that the player corrected | “You changed your mind. Show me which result did it.” |
| A missing check with no follow-up | “Who will do it, and how will they know? Let's get them before they leave.” |
| A knowingly false entry | “Ebi was going to put her name under yours. We need to tell her exactly what was checked.” |

Kelechi adds one practical observation. If the player drew the meter-loading comparison, he asks to borrow their sketch for the next graduate. If they asked for a demonstration, he invites them to show Chidi the method next time. Otherwise he asks which tool they would want on the bench tomorrow. Leave the answer in their notebook.

Funmi takes a call halfway out of the room, comes back and says, “I forgot to ask. How was your first day?” Let the player mention a surprise, say they felt lost in the meeting or ask for another chance at something. If they mention the meeting, Funmi offers to sit beside them during the utility call. Leave Amina's formal probation check-in for later.

##### 17:05 • The other grey case

At reception the courier is back. Bisola reads the outgoing instrument serial against the signed release. If the player helped find the file this morning, she asks them to hold the book while she turns the case round. The newly arrived case remains inside. Outside, Chidi tells the player where he usually catches his ride. They can walk together or take a quiet minute alone.

On the way home, the sister sends the first-day photo if the player posed. “See how serious you were this morning 😂” Otherwise she sends “Have they paid you yet?” A second message follows.

> Sister — “How was it though? Did they let you touch anything?”

Offer replies that fit the day. “I got to tell someone she could put the cutters down” requires a confirmed retest of the affected jumper. “I put a big DO NOT USE label on something. They trusted me with the pen” suits a hold. The player can also admit they were nervous, ask about school or leave the message for later.

##### Monday evening • Same front door

The house is open again. The morning's interview folder is back on the shelf. Give the player control before anyone asks for a report on their day. Family conversations can be short, interrupted or skipped.

**Kitchen.** If the player left the lunchtime message unanswered, Mum picks up their morning hope. If they wanted to build something, she asks what they made. Let them explain the repair, describe why they kept something off the line or admit that most of the day went into looking for evidence. If they already answered, she asks whether they got a chance to eat.

**Living room.** Dad has a transport receipt and a pen beside him. He asks how much the return journey cost. Before the player can answer, he adds, “I'm trying to see if it makes sense for me to drop you at the junction tomorrow.” Let the player accept, decline or mention Chidi's route. Remember the answer for Tuesday's departure. No household budget system is implied.

If her message is still unanswered, the sister asks about work herself. Otherwise she has a school debate to practise. “Should phones be allowed in school?” She hands the player a spoon for a microphone. After one exchange she admits she has been assigned the side against phones. Let the player tease her about the morning's request, hear her opening line or wish her luck.

**Bedroom.** Set down the bag. The player can reopen the notebook they packed, bookmark a page on meter loading, revisit the graduation project or reply to the old project partner. Keep company records at Meridian. Personal study uses generic examples. Going straight to sleep carries no penalty.

##### Last notification • What the operator saw

As the player settles in, the phone lights up in the same spot where the day began. The invitation is available next morning if dismissed.

> **Tuesday, 09:00 · What the operator saw**
>
> Organiser — Tara Okafor
>
> Guests include Emeka Nwosu and Sade Lawal, Palm Road operations
>
> Please bring the local test summary. Operations will help us identify who was on duty and which records are available.

If the player saved a question at 15:50, show it in their private notes. Let them keep it, change it or listen first tomorrow. Friday's visit remains provisional. End Monday before anyone describes the incident.

**Continuity into Tuesday** — Carry forward the signed fixture disposition and actual location, outstanding tray and demonstration checks, any correction owed to Ebi, Funmi's offer of support, the transport choice and the player's question. Reopen the shift with a visible consequence of yesterday's work. Sade's invitation establishes neither attendance at the stoppage nor its cause.

### Day 1 design notes

- **Scope of the fixture.** HT-04 gives a single indication of a conducting path between the ends of one detached jumper. A separate power indication distinguishes loss of fixture power from an open test path. The reference plugs are independently characterised and marked. Passing this check cannot establish insulation quality, performance under service load or the integrity of every conductor. The existing prototype models only the supply board. HT-04 is approved for development. The afternoon demonstration remains a draft.
- **What a beginner learns by doing.** A voltage belongs between two points. A drawing identifies electrical connections even when the physical layout looks different. A working test must be able to reveal a failure. Giving a reason to withhold release can be valuable work.
- **How to avoid a guided checklist.** The first objective is to help assembly decide what to do with the tray. Give the player access to the person who saw the problem, the physical hardware and the records. Offer a demonstration on request. Let Kelechi ask about the last observation before offering the next step. Remove the prototype's blanket penalty for seeking help from the proposed assessment.
- **How mistakes feel.** A backwards voltage reading is useful. A wrong theory costs a repeat experiment. A missing test leads to a specific question from the next shift. A knowingly false release is stopped by the reviewer and calls for a conversation with Funmi. Preserve a path to correct the record.
- **Pacing.** Aim for roughly 35–50 minutes of play, subject to testing. Spend most of it at the bench. Compress waiting and routine paperwork. If the player needs more time, move the site drawing conversation to Tuesday. Keep the relationship with assembly and the end-of-day handover.

### HT-04 • Engineering notes for the writers

**Approved functional design.** The adapter is an external 12 V DC source. This drawing defines the low-voltage circuit for the story. It is not a production drawing. The supply board feeds two parallel branches. Both LED cathodes face the return path.

```text
J1+ ── TP1 ── D1 (anode → cathode) ── TP2 ── U1 IN
U1 OUT ── TP3 ──┬── R1 330 Ω ── LED1 POWER ────────────────┐
                └── R2 330 Ω ── LED2 PATH ── J2 ··· J3 ───┤
J1− ── TP4 ────────────────────────────────────────────────┘
U1 GND ── TP4
C1 between TP2 and TP4       C2 between TP3 and TP4
J2 ··· J3 = detachable jumper, reference plug or open sockets
```

| Item | Proposed selection and model boundary |
|---|---|
| D1 | Series reverse-polarity protection. The [Vishay 1N5819 datasheet](https://www.vishay.com/docs/88525/1n5817.pdf) gives a 40 V repetitive reverse rating and a conditional 1 A average rating. Check manufacturer, package and thermal conditions. The simulation uses the prototype's simplified diode model. |
| U1, C1, C2 | Candidate 5 V linear regulator from the [TI LM7805 family](https://www.ti.com/lit/ds/symlink/lm7800.pdf), with proposed 0.22 µF input and 0.1 µF output bypass capacitors. Check the selected variant and layout. The existing behavioural DC model omits quiescent current, capacitor dynamics, protection and heating. |
| R1, R2, LED1, LED2 | Proposed 330 Ω, 0.25 W series resistors with separate indicators. At 10 mA each resistor dissipates about 33 mW. Select actual LEDs and validate visibility before assigning brightness or pass thresholds. |
| J2, J3 | Keyed connections to one detached jumper. For model comparisons use 0.2 Ω closed and 1 GΩ open. These are modelling assumptions, never acceptance limits for a customer's cable. |

**Independent DC comparison.** A planning-only run used the installed eecircuit-engine with the existing netlist in memory. Remove the 20 Ω dummy load, retain the POWER branch and add a second identical LED branch with the jumper in series. Connect the 10 MΩ meter to one pair at a time. No game code changed.

| Supply state and reference | TP1–TP4 | TP2–TP4 | TP3–TP4 | TP1–TP2 directly | Source current with meter on TP3 |
|---|---:|---:|---:|---:|---:|
| D1 open, either plug | 12.000 V | 0.011 V | 0.000 V | 10.899 V | Below 0.001 mA |
| 1N5819, open plug | 12.000 V | 11.769 V | 5.000 V | 0.231 V | 9.820 mA |
| 1N5819, closed plug | 12.000 V | 11.748 V | 5.000 V | 0.252 V | 19.623 mA |

**Why 10.899 V?** The prototype represents failed D1 by 1 GΩ and includes a 1 MΩ leakage path from TP2 to return. With the meter directly across D1, the upper resistance becomes 1 GΩ in parallel with 10 MΩ, about 9.901 MΩ. The voltage across that upper leg is 12 × 9.901 / (9.901 + 1) ≈ 10.899 V. Measuring TP2 to return instead places the meter in parallel with the lower leg. These approximations hold while the modelled regulator draws no current. An actual regulator could behave differently at low input voltage.

**Consequences for later implementation.** The unchanged prototype drew about 259.82 mA after repair because its 20 Ω load alone draws 250 mA. HT-04 omits that dummy load. Retiring it changes the parts decision and invalidates the existing 1N4148 overcurrent scenario. Preserve the original as a separate analytical regression case. Do not infer instantaneous failure from a rating. Before implementing the isolated D1 check, verify the chosen instrument's test current and indication against its manual. [Fluke's diode-test example](https://media.fluke.com/adada583-5637-4a05-9def-b10800c28664_original%20file.pdf#page=28) illustrates why both directions matter.

## The rest of probation • Planning questions only

Keep twelve connected assignments across the three acts. Their order, technical causes and final outcomes remain open. Use these questions to check breadth as we write each day.

| Period | What should the player become able to do? | What should change at Meridian? |
|---|---|---|
| Weeks 1–3 | Follow energy and information through a system, use references, read a schematic, investigate a semiconductor's operating limits and explain a measurement's limitations. | Someone else starts using the player's work and has a reason to challenge it. |
| Weeks 4–8 | Relate electrical supply and motor behaviour to the water process. Experiment with feedback, sensor conversion, firmware timing and communications. Tell a physical event from what the instruments and records can establish. | The operator's account and Meridian's records can be compared. Different explanations lead to different experiments. |
| Weeks 9–12 | Compare design options, predict trade-offs, test both normal and adverse conditions, and defend a bounded release recommendation. | The utility witnesses agreed tests. Funmi evaluates the player's conduct separately from the product outcome. Rotation follows the review. |

For each discipline, give the player a chance to make a prediction, change something, observe a consequence and use that experience again in a different context. Resist assigning one compulsory fault to each discipline. Use the [approved station design](STATION_03.md) to keep the water, power and control paths consistent. Keep the initiating event, contributing factors and responsibility undecided.

## Research notes for the writing team

- [OpenStax, University Physics Volume 2, §10.3](https://openstax.org/books/university-physics-volume-2/pages/10-3-kirchhoffs-rules) grounds the signed voltage comparisons on the first bench. A voltage balance can narrow the search without establishing the physical failure mechanism.
- [Åström and Murray, Feedback Systems, second edition](https://www.cds.caltech.edu/~murray/FBS/Second_Edition.html) informs the later link between the water process, measurements, decisions and actuators. Begin with observable behaviour before introducing a mathematical model.
- [Texas Instruments, current-loop reference design](https://www.ti.com/lit/ug/tiduam6/tiduam6.pdf) illustrates the relationship between wiring, supply headroom and receiver load if we choose a current-loop sensor. [Analog Devices on ADC inputs](https://www.analog.com/en/resources/analog-dialogue/articles/wideband-adc-design-considerations-2.html) gives an example of why sampling hardware can affect the analogue signal.
- [Schneider Electric on motor starting and transformer sizing](https://www.se.com/us/en/faqs/FA102209/) gives one way to connect a motor to its supply network. Its examples must not be treated as measurements at our fictional station.
- [Modbus serial guide](https://modbus.org/docs/Modbus_over_serial_line_V1.pdf) provides examples of frame checking and response timeouts if serial communications are selected. How to present old data to an operator is a separate product decision.
- [IEC 62381:2024 public overview](https://webstore.iec.ch/en/publication/67572) distinguishes factory, integration and site testing. Define what the witness can actually accept before writing the ending. A factory demonstration alone cannot settle every question about an installation.

These references inform the proposal. No equipment selection, field procedure, numerical acceptance limit or standards compliance is implied.

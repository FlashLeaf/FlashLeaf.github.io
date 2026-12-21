# Portfolio site: rules for working here

Nayan Paleja's public portfolio, served by GitHub Pages from `main` at https://flashleaf.github.io. It is one static page, `index.html`, plus `Nayan_Paleja_CV.pdf`. There is no build step and no framework.

## Positioning

- Title: Network Engineer at Swan Solutions & Services, the official title in the appointment letter. Joined as a trainee on 16 June 2026, Network Engineer from 1 October 2026. Keep both dates. Lead with network security in the wording, but never call the title "Network and Security Engineer".
- Direction: enterprise networking, then network security, security engineering, cloud security and security architecture.
- Not SOC-first. Investigations and forensics are supporting skills from Maharashtra Cyber and DeepCytes.
- Never present cloud security or architecture as current expertise.

## Accuracy

- Never invent experience, client work, metrics, certifications, test results or publication details. Ask when something is missing.
- Keep the distinction the Skills section makes: at work, Maharashtra Cyber and DeepCytes, projects, labs and training.
- Verified figures: CGPA 9.00 overall, SGPA 10.00 in semesters 7 and 8. Fortinet NSE 1 to 3 completed. Cisco Black Belt Switching, Wireless, Catalyst Center and Meraki, stages 1 to 3 of each. CCNA in progress.
- SentinelCore's test count comes from running its suite on the main branch of FlashLeaf/sentinelcore-main. Re-run it before changing the number (176 passing, 34 in test_security.py, at commit f25c0ed).
- The fraud engine card links FlashLeaf/fraud-analysis-engine-main, which holds the FastAPI backend. Nayan has confirmed it was used on real case data at Maharashtra Cyber, so the site may say "built from problems seen in casework and used on case data at Maharashtra Cyber". Never give case details, case figures, a bank-format count or "police-grade" claims, and always say the repository ships only fictional sample data. Don't add a speed figure (such as "10,000+ transactions in under 3 seconds") unless Nayan confirms he measured it. Its test count comes from running its suite on main (17 passing, API and security only, at commit 2b85a15); re-run it before changing the number.
- Nayan's official title at Maharashtra Cyber was Cyber Security Analyst (Jun 2025 to May 2026).
- The malware internship company is DeepCytes Cyber Labs UK (Malware Forensics Analyst Intern, Jun to Dec 2025).
- The IKIGAI award is exactly "Best viaSocket Technology Used Award" (IKIGAI 2026 National Hackathon, August 2026, grand finalist).
- Swan work was team work: say what Nayan did within it (part of the team, worked on, helped) unless he confirms he led or did it alone.

## Privacy

This repository is public. Never add a phone number, salary or loan figures, GATE plans, client names beyond what the CV states, internal IP addresses, or any other private context. Keep personal context outside this repository.

## How to change the site

- Improve the existing design; don't rebuild it. Keep the hex name decode, the network canvas, the hash-chain demo and the reduced-motion handling.
- Keep content in the HTML so it reads without JavaScript; scripts only add motion and the demo.
- Make small commits, check the page at desktop and phone widths, and get Nayan's approval before pushing to `main`.
- Keep the CV PDF in step with the page. When the PDF changes, rebuild the preview images: `pdftoppm -r 130 -jpeg -jpegopt quality=78,progressive=y Nayan_Paleja_CV.pdf cv/page`.

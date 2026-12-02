# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS served directly by GitHub Pages (user/organization site at TaylorNye.github.io), with Bootstrap 5 (5.3.3, loaded from jsdelivr with SRI) for the grid, buttons and utilities. No build step. Node is used only to run the unit tests (`npm test`).

## Users

Primary: faculty hiring committees and principal investigators evaluating Taylor Nye as a candidate. They arrive from an application, a CV, or a search and want to understand quickly who Taylor is, what her research covers, and where the full CV is.

## Product Purpose

A personal academic homepage for Taylor Nye, Ph.D., Senior Research Scientist in Molecular Microbiology and Microbial Pathogenesis at Washington University School of Medicine in St. Louis. It identifies her, summarizes her research program, and links to her CV. Success means a visitor leaves with a clear picture of her research and opens the CV.

## Positioning

A bacterial geneticist and microbiologist whose work runs from DNA methylation and gene regulation in Gram-positive bacteria (Ph.D., University of Michigan) to uropathogenic E. coli virulence, catheter-associated infection, and new antibiotics against multidrug-resistant pathogens (WashU, Hultgren lab). She developed CaTNAPP, a Cas9-assisted method for identifying proteins bound to a specific bacterial locus, and is PI on a Bay Area Lyme Foundation grant.

## Operating Context

Visitors are evaluating an academic candidate, usually on a desktop next to other application materials. The CV (CV.pdf) is the canonical detailed record. A QR code (CV-qr-code.png) points to the CV and is used on printed materials.

## Capabilities and Constraints

- Single homepage: name, title and affiliation, a short research summary drawn from the CV, a CV link, and a contact email.
- Every factual claim on the site must come from CV.pdf. Do not invent research descriptions, metrics, or affiliations.
- Contact: the public email is nyet@wustl.edu (listed on the CV). Do not publish the phone number on the site.
- The README.md is kept for the GitHub repo view; index.html is the site.

## Brand Commitments

- Background motif requested by the user: an E. coli bacterium (rod-shaped, with peritrichous flagella) that floats around the page with wiggling flagella.

## Evidence on Hand

- CV.pdf: full CV (education, research experience, grants, 19 publications, presentations, awards, mentorship).
- CV-qr-code.png: QR code linking to the CV.
- No headshot, lab photos, or testimonials are on hand. Do not fabricate them.

## Product Principles

1. Credentials and research direction come first; the page is read by evaluators.
2. The motif makes the page memorable, but it never competes with the text.
3. Accurate to the CV, with nothing added.
4. Fast and dependable: no build step, Bootstrap 5 as the only framework, readable without JavaScript.

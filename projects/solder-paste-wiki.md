---
title: Solder paste wiki
description: A linked knowledge base on solder paste and SMT assembly that an AI agent builds from papers and articles found by web search.
order: 1
link: https://github.com/beseto76/solder-paste-wiki
graph: solder-paste-wiki
graphLabel: "Network picture of the solder paste wiki: 90 pages joined by 590 links"
---

## What it is

This wiki collects the outcome of web searches about solder paste and how it's used. An AI agent is given a paper, a datasheet or an article. It reads the source, writes a summary page, updates the related concept pages and links everything together.

In December 2026 it held 50 source summaries, 18 concept pages, 9 pages on companies and standards bodies, and 13 worked answers. Each dot in the picture is one page, and each line is a link between two pages.

## How it works

1. **Add a source.** The agent summarizes it and files it.
2. **Connect it.** New facts go into the existing concept pages, such as stencil printing or flux chemistry. If a source contradicts an older one, the page says so.
3. **Ask a question.** The answer is written from the wiki, with its sources, and saved as a new page.
4. **Check it.** Important answers are fact-checked against the original papers, and corrections stay visible on the page.

## Why the checking matters

An AI agent files quickly, but it can also repeat a weak claim with full confidence. One pad-to-pad volume limit was first noted as a trend. The original paper showed that it rests on a single failed resistor.

Two posts here began as pages in this wiki: [defects by process stage](/knowledge/solder-paste-defects-by-process/) and [0201 tombstoning](/knowledge/diagnosing-0201-tombstoning/).

## Credit

It runs on [llm-wiki-agent](https://github.com/SamurAIGPT/llm-wiki-agent), an open-source project by SamurAIGPT.

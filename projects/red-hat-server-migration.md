---
title: "Red Hat Server Migration"
year: 2023
date: 2023-03
type: Professional
company: "Ericsson"
role: "DevOps Engineer"
summary: "Moved 20 ageing servers and their applications to an internal cloud."
result: "Twenty servers and 25 applications moved to a supported platform, with about 300 people relying on them throughout."
languages: [Java, Python]
frameworks: []
databases: []
infrastructure: [Docker, Linux, Jenkins, Grafana, Prometheus]
tools: []
---

## The problem

A set of internal tools ran on ageing servers whose operating system was going out of support. They were costly to maintain and could not grow.

## The story

1. I listed what was running on every server, who used it and what it depended on. Much of this had never been documented.
2. I packaged 25 applications into containers, and recorded why seven others should stay as they were.
3. I retired applications nobody used any more.
4. I moved one server at a time, starting with the least critical, and took a snapshot before each move.
5. I warned users ahead of planned weekend downtime, then checked each service with the team responsible for it.

## The outcome

The migration was completed. Next time I would involve the application owners earlier, instead of piecing so much together myself.

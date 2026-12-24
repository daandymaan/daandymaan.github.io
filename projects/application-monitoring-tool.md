---
title: "Application Monitoring Tool"
year: 2024
date: 2024-04
type: Professional
company: "Ericsson"
role: "Software Engineer"
summary: "Live status and outage history for 12 services that software teams depend on."
result: "About 30 teams could see when a shared service was down, and their builds could wait and retry instead of failing."
languages: [Python]
frameworks: [Flask]
databases: [PostgreSQL]
infrastructure: [Docker, Jenkins, Uptime Kuma]
tools: [Power Automate]
---

## The problem

Teams relied on 12 shared services to build and release software. When one dropped out briefly, builds failed and had to be restarted from the beginning.

## The story

1. I set up a monitor for each of the 12 services, with a dashboard anyone could check.
2. I built an API that records every outage and recovery, and reports the current status of each service.
3. Builds check that status first. If something is down, they wait and try again, up to about three times.
4. Teams get a chat alert only after the retries run out, so short blips do not create noise.
5. Services that had never gone down had no record at all, so I gave each one a starting status.

## The outcome

Fewer builds needed a full restart, and the outage history made recurring problems possible to investigate.

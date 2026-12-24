---
title: "Application Tracker API"
year: 2026
date: 2026-08
type: Personal
company: ""
role: "Sole developer"
summary: "Reads job application emails and records which CV each one used."
result: "Job applications now log themselves from my inbox, saving me an estimated hour a day."
languages: [Go]
frameworks: [Chi]
databases: [PostgreSQL]
infrastructure: [Docker]
tools: []
---

## The problem

I was tracking job applications in a spreadsheet by hand. It was tedious, and it could not easily tell me which version of my CV was getting replies. I also wanted a real project to learn Go with.

## The story

1. Each CV version has its own tagged email address, so every reply can be traced back to the CV that earned it.
2. The service checks Gmail once a day with read-only access.
3. I chose weighted rules over AI to pull out the company, job title and seniority, so the same email always gives the same answer.
4. Each message is recorded only once, however many times the service runs.
5. An API returns applications by date or by CV version.

## The outcome

The service had processed 60 emails when I last checked, and runs on a Raspberry Pi at home. I have left a visual front end for later.

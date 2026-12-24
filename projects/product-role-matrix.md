---
title: "Product Role Matrix"
year: 2023
date: 2023-06
type: Professional
company: "Ericsson"
role: "Backend lead, in a team of two"
summary: "A single place to find out which team owns which code."
result: "Working out who owned what fell from three or four hours per sprint to about 20 minutes."
languages: [Java, TypeScript]
frameworks: [Spring Boot, Angular]
databases: [MySQL]
infrastructure: [Docker, Grafana]
tools: []
---

## The problem

With about 3,000 code repositories and 250 teams, people regularly disagreed over who owned what. The same argument used up time at the start of each sprint.

## The story

1. We settled who could decide what before writing any code. Several groups had competing claims, and software alone would not have fixed that.
2. I designed the data model and built the backend for repositories, teams, owners and history.
3. I imported every repository with a sensible default owner, so the tool was useful from its first day.
4. I connected it to Jira so that tickets go to the team that owns the code.
5. Every change is recorded with who made it and when, and that record cannot be edited.
6. My colleague led the front end. I built its nested table, which loads large ownership lists a page at a time.

## The outcome

About 125 people used it each week, mostly managers and product owners.

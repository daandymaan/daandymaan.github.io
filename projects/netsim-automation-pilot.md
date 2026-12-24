---
title: "Netsim Automation Pilot"
year: 2025
date: 2025-03
type: Professional
company: "Ericsson"
role: "Software Engineer, sole developer"
summary: "Automated setup of network simulations for telecoms engineers."
result: "Setting up a network simulation went from about three working days to 10 to 15 minutes."
languages: [Python, Bash]
frameworks: []
databases: []
infrastructure: [Jenkins]
tools: []
---

## The problem

Setting up a simulated network was a manual job that involved four to six engineers checking files and running scripts through a graphical tool. Much of the process was undocumented.

## The story

1. I pieced the process together from old notes and conversations with the engineers who knew it.
2. I found the commands behind the graphical tool, so that a script could run them instead.
3. I wrote small Python scripts that each do one job: check the request, fetch and clean the files, build the network and verify the result.
4. Everything starts from a Jira ticket. If information is missing, the ticket gets an automatic comment saying what to add.
5. I kept a manual check at the end, so engineers still approve every simulation.

## The outcome

The pilot became standard practice for a group of about 20 engineers.

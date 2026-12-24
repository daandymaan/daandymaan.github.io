---
title: "Pottery Membership Site"
year: 2026
date: 2026-11
type: Freelance
company: "Dublin Pottery Making and Belfast Pottery Making"
role: "Sole developer"
summary: "Memberships and class booking for two pottery studios, replacing Eventbrite tickets."
result: "Two pottery studios moved from Eventbrite tickets to their own membership and booking platform, which launched with about 50 members."
languages: [Java, TypeScript]
frameworks: [Spring Boot, React]
databases: [PostgreSQL]
infrastructure: [Docker, Kubernetes]
tools: []
---

## The problem

Both studios sold recurring classes as Eventbrite tickets. They wanted to keep more of their members, control bookings themselves and price memberships more flexibly.

## The story

1. I planned how memberships, bookings, subscriptions and class credits should work together.
2. I built one codebase that serves both studios, each with its own branding.
3. I connected Stripe so that a membership follows its payments, including payments that fail or change. Class credits reset every week.
4. Members sign in with Google or a one-time code sent by email, so they have no password to remember.
5. Each studio runs its own copy of the site. They share one database, so both locations can be managed together.

## The outcome

Members now book and cancel classes and update their own profiles. Managers create classes and handle day-to-day changes themselves.

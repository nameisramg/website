---
name: Thryve
description: Workout planning and daily habits in one iPhone app
date: 2026-12-23
order: 1
draft: false
---

Most people track workouts in one app and habits in another. I wanted both in one place, because training goes better when sleep, water and food are on track too.

Thryve is a personal project, designed for one person: me. I plan a week of workouts, tick off exercises as I train, log food and weight, and keep up daily habits, next to data from Apple Health.

## What it does

- **Workouts:** a weekly planner, today's exercises, and a diary of finished sessions
- **Habits:** daily check-ins with streaks and reminders
- **Diet:** the day's plan, and a log of what I ate
- **Progress:** weight over time and Apple Health stats

## Design choices

### No accounts

There is only one user, so there is no sign-up or login. The app opens straight to the day's plan.

### Reminders live on the phone

The iPhone app first used a push service for habit reminders. I moved them onto the device, so they work offline and need no server.

### Plans that bend

Real weeks don't follow the plan. Any date can have its own one-time workout, and the weekly plan stays as it was.

### Food logging in plain words

On iPhone, I type what I ate and Apple's on-device model turns it into log entries.

## How it's built

The iPhone app is native, written in Swift and SwiftUI. A web version in React covers most of the same screens in any phone browser. Both use the same backend, built with NestJS, TypeScript and MongoDB.

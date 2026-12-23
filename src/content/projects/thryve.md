---
name: Thryve
description: Thryve is a simple daily to-do list for your workouts, meals and habits, with an AI coach that plans each week around how the last one went.
date: 2026-12-23
link: https://github.com/zyrozHQ/thryve
order: 1
thumbnail: ./images/thryve-logo.png
draft: false
header:
  image: ./images/thryve-cover.png
  video: /videos/thryve.mp4
  alt: "Thryve launch video: four separate fitness apps are replaced by one checklist for workout, meals and habits, and an AI agent plans the next week"
seo:
  image: ./images/thryve-share.png
---

My fitness goal lived in four different places. So I built one app.

My goal is simple: lose weight and transform. I tried many of the apps on the market to get there, including HealthifyMe and MyFitnessPal.

None of them kept me pushing. I needed one app to log my diet and others to log my workouts. I scrolled Instagram to learn exercises and other activities to lose weight, and used yet another app to track my habits. Each one did its own job, but together they were a distraction. I was jumping between apps instead of moving towards my goal.

So I thought of building it on my own.

## It's just a to-do list

Using Thryve is as simple as using a to-do app. It has segments for my daily workout, my diet and my habits. I open it, see what today looks like, and mark whether I've done it.

![Three Thryve screens side by side: today's workout with a barbell bench press marked done, the day's meals with calories and protein, and daily habits ticked off](./images/thryve-today.png)

_Workout, diet and habits in Thryve. The numbers shown are sample data._

## The AI Coach

I don't write my plan for the day. All of it comes from AI agents like Claude and ChatGPT. I've set up my profile, my health records and my preferences, and my agents use them to prepare my activities. It follows what I did on previous days, keeps an eye on my weight, and shapes the next day or week around both.

## How next week gets planned

I plan the week ahead with the AI Coach, usually around Saturday.

1. **Look back:** It goes through my current week to see what went well and what didn't.
2. **Ask why:** When I don't do something, I leave a comment in the app. Those reasons become part of the review.
3. **Check in:** It asks whether I have any other preferences for next week.
4. **Plan:** It builds next week's plan from all of that.

## What it's made of

- An iPhone app in SwiftUI, later moved to a mobile-friendly PWA in React that installs on any phone
- A small admin app that runs only on my computer to control my AI Coach's recommendations
- A NestJS and MongoDB backend that all of them share

The coach isn't built into the app. It's a set of instructions that an AI agent follows, plus a script that reads my week and saves the new plan once I approve it.

## What's next

Thryve is mainly built for my personal use. There are no accounts, and each copy serves one person. But I want to make it open source, so that anybody with a similar problem can run their own copy to stay fit and healthy.

The code is now public on GitHub. It still needs exercise data that's free to share, a licence, and a fully tested setup guide. There's already a coach template that anyone can fill in with their own goals and limits.

# Automated AI Video Generation & Publishing System

A backend-driven automation system designed to generate, render, and publish AI-powered videos end-to-end, combining text generation, audio synthesis, visual composition, and scheduled publishing into a single modular pipeline.

Built for performance, scalability, and maintainability using Node.js, FFmpeg, OpenAI APIs, YouTube API, and Linux-based execution environments.

## ![Project cover](assets/portfolio-cover.png)

---

## Summary

This repository contains sanitized, production-inspired code samples extracted from a larger internal system that fully automates video creation and publishing workflows.

The included samples demonstrate how AI outputs (text, audio, visuals) are orchestrated, composed with FFmpeg, handled safely under failure conditions, and prepared for automated publishing without exposing real templates, prompts, assets, credentials, or business logic.

This repository is intended to showcase engineering patterns, architecture, and system design, not to replicate the production system itself.

---

## Key Features

- Automated video pipeline orchestration
- AI-powered script and voice-over generation
- FFmpeg-based video composition and clip stitching
- Modular template-based design
- Robust FFmpeg error handling and recovery patterns
- Metadata generation for publishing
- Automated publishing flow (YouTube API – sanitized)
- Job scheduling patterns for long-running media tasks
- Clear separation between pipeline stages and utilities
- Linux-friendly process execution

---

## Technology Stack

Backend

- TypeScript
- Node.js
- FFmpeg
- OpenAI API (text, speech – sanitized usage)
- YouTube Data API (upload flow example)
- Child process orchestration
- Cron / Lambda-friendly execution patterns

Infrastructure

- Linux servers optimized for video workloads
- AWS Lambda (scheduled execution patterns)
- AWS EC2
- Environment-based configuration

---

## System Architecture

```text
Pipeline-Oriented Backend
│
├── Pipelines
│   ├── Script generation
│   ├── Audio generation
│   ├── Visual preparation
│   ├── FFmpeg rendering
│   └── Publishing
│
├── FFmpeg Utilities
│   ├── Command composition
│   ├── Stream mapping
│   └── Error handling
│
├── AI Integrations
│   ├── Text generation
│   ├── Speech synthesis
│   └── Speech-to-text
│
├── Scheduler
│   └── Job orchestration patterns
│
└── Publishing
    └── Metadata + upload flow (YouTube)
```

---

## Code Samples Included

Sanitized, generic modules demonstrating core patterns used in production:

```
samples/
    ffmpeg-wrapper/
        video-utils.js
        process-ffmpeg-error.js

    openai-examples/
        text-to-speech.js
        speech-to-text.js

    youtube/
        upload-sample.js

    scheduler/
        job-scheduler.example.js
```

These samples

- Do not generate real videos
- Do not contain production prompts or templates
- Use placeholders and mock paths where needed
- Focus on structure, flow, and engineering decisions

---

## Security & Privacy

This repository intentionally excludes all sensitive or proprietary material:

- No production FFmpeg templates or compositions
- No real AI prompts or datasets
- No API keys, OAuth tokens, or credentials
- No generated videos, audio files, or thumbnails
- No business logic or automation rules
- No real YouTube publishing flow
- All code is demonstrative only.

## Engineering Notes

- Designed for CPU-heavy, long-running FFmpeg workloads
- Fail-safe patterns for external process execution
- Pipeline steps isolated for testability and reuse
- Clear boundary between orchestration logic and utilities

## About

This system was fully designed and implemented as part of a real production automation platform responsible for generating and publishing AI-based video content at scale with zero human intervention.

Only sanitized samples are published here.

For deeper architectural discussions or private walkthroughs of design decisions, feel free to reach out.

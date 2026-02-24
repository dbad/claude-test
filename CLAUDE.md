# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `bun run dev` (Next.js dev server)
- **Build:** `bun run build`
- **Start production:** `bun run start`
- **Lint:** `bun run lint` (ESLint with Next.js core-web-vitals + TypeScript rules)

## Tech Stack

- Next.js 16 with App Router (React 19)
- TypeScript (strict mode)
- Tailwind CSS v4 (via PostCSS plugin)
- Bun as the package manager (`bun.lock`)

## Project Structure

This is a standard Next.js App Router project. All routes live under `app/` using file-based routing. The `@/*` path alias maps to the project root.

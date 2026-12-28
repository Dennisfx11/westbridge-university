# Westbridge University — Information & Admissions Portal

A responsive university information and admissions web portal built with semantic HTML5, CSS3, vanilla JavaScript, and Supabase.

## Live Demo
- **Site:** https://Dennisfx11.github.io/westbridge-university/

## Features
- **Academic Programme Search:** Real-time filtering across undergraduate programmes using vanilla JavaScript.
- **Admissions Guide:** Structured entry requirements table for WASSCE, Diploma/HND, and Mature applicants.
- **Programme Application Form:** Multi-section form with client-side validation (required fields, email format check, distinct first/second choice programmes, and declaration checkbox).
- **Contact / Enquiry Form:** General enquiry form connected to a cloud database with live status feedback.
- **Responsive & Accessible:** Mobile-friendly layout, semantic landmarks, skip navigation link, and `aria-live` feedback messages.

## Tech Stack
- **Frontend:** HTML5, CSS3, JavaScript (ES6)
- **Database:** Supabase (PostgreSQL via `@supabase/supabase-js` v2 CDN)
- **Hosting:** GitHub Pages

## Database & Security
The application connects to two Supabase tables:
- `applications` — stores submitted programme applications.
- `enquiries` — stores general contact messages.

**Row Level Security (RLS)** is enabled on both tables with `INSERT`-only policies for the `anon` role. Public visitors can submit forms using the Supabase publishable key, while reading, updating, and deleting submitted records remain restricted to the database owner.

## Project Structure
- `index.html` — Page structure, semantic sections, and forms.
- `style.css` — Layout, styling, and responsive rules.
- `script.js` — Programme search, form validation, Supabase integration, and dynamic copyright year.

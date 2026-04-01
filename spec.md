# Job Alerts Platform

## Current State
New project, no existing code.

## Requested Changes (Diff)

### Add
- Admin panel to create and manage job alerts (title, company, location, category, description, salary range, apply link)
- Public job listings page where visitors can browse all active job alerts
- Filter/search by keyword, category, and location
- Job detail view
- Simple admin authentication to post/manage alerts

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend: store job alerts with fields (id, title, company, location, category, description, salary, applyLink, postedAt, isActive). CRUD operations for admins. Public query to list active jobs with optional filters.
2. Authorization component for admin access control.
3. Frontend: public jobs listing page with search/filter, job detail modal/page, admin dashboard to create/edit/delete job alerts.

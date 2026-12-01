# IQRA — Project Blueprint

## 1. Mission
A digital platform for a small institution integrating Islamic education and contemporary school education. The product combines a public institutional website, a secure school management system and a curated intellectual learning space.

## 2. Users and permissions
- Public visitor: published institutional pages, admissions information, public resources.
- Administrator: institutional settings, staff, student records, classes, fee ledger, reports and user access.
- Teacher: assigned classes, attendance, assessments, learning resources and limited student profiles.
- Student: own timetable, assignments, results and approved learning resources.
- Guardian: linked child's attendance, results, notices and fee statements.

Access must be enforced server-side and in PostgreSQL Row Level Security (RLS), not merely by hiding interface controls.

## 3. Product modules
### Public website
Home, institution profile, educational philosophy, programmes, faculty, admissions, notices, public library, contact.
### Student information
Admission application, student profile, guardian links, enrolment, previous education, status and document checklist.
### Academic structure
Academic years, terms, classes/levels, subjects, teacher assignments, timetable, assessments, marks and report cards.
### Attendance
Daily class attendance, present/absent/late/excused states, correction history, monthly summaries.
### Finance
Fee plans, invoices, payments, concessions, balances and printable receipts. Do not store bank/card credentials.
### Staff
Teacher profiles, subject/class assignments and employment status.
### Learning and development
Assignments, curated resources, student reading log, projects, essays and portfolio review. Avoid turning religious practice into a simplistic numerical score.
### Reporting
Enrolment, attendance, assessment performance, fee balances and operational summaries.

## 4. Recommended stack
Next.js App Router, React, TypeScript, Tailwind CSS, accessible component primitives, Supabase Auth, PostgreSQL, Row Level Security, server-side validation, Vercel deployment and GitHub version control.

## 5. Initial data model
- institutions(id, name, slug, address, contact, public_profile)
- profiles(id, full_name, email, role, institution_id, is_active)
- students(id, institution_id, admission_no, full_name, date_of_birth, admission_date, status, class_id)
- guardians(id, profile_id, phone)
- student_guardians(student_id, guardian_id, relationship)
- teachers(id, profile_id, staff_no)
- academic_years(id, institution_id, name, starts_on, ends_on, is_current)
- classes(id, institution_id, academic_year_id, name, level)
- subjects(id, institution_id, name, category)
- class_subjects(id, class_id, subject_id, teacher_id)
- attendance(id, student_id, class_id, attendance_date, status, recorded_by, note)
- assessments(id, class_subject_id, title, assessment_date, total_marks, term_id)
- assessment_results(id, assessment_id, student_id, marks_obtained, remarks)
- fee_plans(id, institution_id, name, amount, frequency)
- invoices(id, student_id, fee_plan_id, period, amount_due, due_date, status)
- payments(id, invoice_id, amount, paid_at, method, receipt_no, recorded_by)
- announcements(id, institution_id, title, body, audience, published_at)
- resources(id, institution_id, title, resource_type, url, visibility)
- student_portfolio_items(id, student_id, title, description, item_type, reviewed_by, visibility)

Every tenant-owned record must carry institution_id directly or through a parent relation and be protected by RLS. Keep audit logs for sensitive edits.

## 6. Delivery phases
1. Product discovery and branding.
2. Public website and dashboard shell.
3. Authentication, roles and database security.
4. Student records and admissions.
5. Attendance and academics.
6. Fees and reporting.
7. Student/guardian portals.
8. Knowledge centre and portfolios.
9. Testing, training, backup and deployment.

## 7. Non-functional requirements
Responsive mobile-first design; English and Urdu-ready layout; accessible forms; input validation; secure authentication; least-privilege access; audit trail; encrypted transport; backups; no public exposure of student data; documented retention and consent procedures.

## 8. Important scope boundary
This first dashboard is a UI prototype populated with fictional examples. It is not a live student management system. Real records must only be entered after database, authentication, access policies, backups and institutional approval are implemented and tested.

# Compass Chronicle Guide (anonymised)

How chronicle entries are written in Compass at our school. No student or staff data is stored here.

## Writing style
- Refer to staff by their 3-letter code, third person ("ABC asked the student to...").
- Factual, past tense, chronological.
- Quote what the student said directly, in quotation marks.
- Finish with the action taken and who was informed.
- Follow-ups go in as comments on the original entry.

## Two systems
- **HRRRT Points**: positive entries that reinforce school values.
- **S1-S4 Behaviour Record**: behaviour management, -1 point by default.

## S1-S4 Behaviour Record
Tick each level of support used, then fill one box per level: the behaviour plus the teacher's intervention.

| Level | Meaning | Notes |
|---|---|---|
| S1 | Verbal Warning | Reminder or redirection |
| S2 | Coconstructed Plan | Conversation or plan with the student, e.g. moving seats or removing distractions |
| S3 | Reflective Detention & Parent Contact | Tick the Reflective Detention and Parental Contact boxes once they're done; record them in Communication Notes |
| S4 | Escalation to Student Services | Removal from class or serious incident; name who was informed |

Rating shows severity (e.g. Grey, Amber, Red).

## Other common templates
- **General Observation**: Overview (1-2 line summary) + Details. Tag students as Involved, Victim or Witness. Used for yard duty and out-of-class incidents.
- **Communication Log**: Overview of contact with parents.
- **Compass Sickbay**: Comment, check-in time, check-out time, treatment.

## Entry settings
Template, Rating, Date/time occurred, Staff Visibility (e.g. Level 1, Level 3: Admin), Parent/Student Visibility, Parents Can Acknowledge, Include in Pulse, Include in Feed.

## All templates available
General Academic Observation; Unsatisfactory / Late Work Notice; Awards Ceremony Invitation; Connection - Merit Badge; HRRRT Points; Student Achievement; Exiting - Action Required; General Attendance Observation; Late to School Detention; Late to School/Class Lunchtime Detention; Modified Timetable Agreement; Modified Timetable Agreement - Extension; New student Commencing; General Attitude/Behaviour Observation (SWPB); S1-S4 Behaviour Record; Victorian Suspension Proforma Junior School Year 7 - 8; Victorian Suspension Proforma Senior/Middle school Year 9 - 12; Careers and Pathways Referral; General Career Observation; General Confiscation Observation; Consent and Agreement; Communication Log; Consent; General Observation; General Health Observation; Approved Special Provisions 7-10 NON VCE; Assisted Literacy Program; Inclusive Practices Session Checklist; MODIFIED CURRICULUM; Numeracy Support/ intervention; Student Action Plan; SWANS PROFILE; Result Statistics; 'Not Present/Late: Unexplained' Parent Letter; Flags Letter; Parent Account Information Letter; Student Support Meeting Minutes; Late to Class; Late to School (School Arrival Only); General Uniform Observation; Uniform Detention; VCE Attendance Warning; VCE Failed SAC Notice; VCE Late Work Notice; VCE Missed SAC Notice; VCE Scheduled SAC; VCE Unauthenticated work; VCE Unsatisfactory Outcome; General Wellbeing Observation; Notice for Smoking/Vaping; Wellbeing Intervention/Support/Consultation; Wellbeing Referral

## Example (fictional)
**S1-S4 Behaviour Record** - Support 1, Support 2
- S1: Student was talking over ABC during instruction. Reminder given.
- S2: Continued to distract peers. ABC moved the student's seat and discussed expectations; the student worked well afterwards.

---

# The Chronicle of Chronicles (novel)

An epistolary novel told through Compass-style chronicle entries. Every school, teacher and student in it is fictional.

- `chronicles.json`: the story. Each entry is one chronicle card, listed in reading order.
- `index.html`: shows the entries as Compass feed cards. Live at https://nmo-soc.github.io/best-of-luck-champion/

## Entry format
```json
{
  "id": "100001",
  "student": "First LAST",
  "template": "S1-S4 Behaviour Record",
  "category": "Attitude/Behaviour",
  "author": "First LAST",
  "points": -1,
  "rating": "Grey | Amber | Red | Yellow",
  "level": "Level 1",
  "recorded": "yesterday at 3:22 PM",
  "occurred": "yesterday at 3:10 PM",
  "involved": ["..."], "victim": ["..."], "witnesses": ["..."],
  "fields": [ { "label": "S1", "value": "...", "note": "optional grey small print", "inline": false } ],
  "comments": [ { "author": "First LAST", "text": "...", "time": "..." } ]
}
```
To preview locally, run `python -m http.server` and open http://localhost:8000.

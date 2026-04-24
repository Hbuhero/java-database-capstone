# User Stories

## ADMIN USER STORIES

### Title:

As an admin, I want to log into the portal, so that I can securely
manage the platform.

**Acceptance Criteria:** 1. Admin provides valid username and password.
2. System authenticates credentials before granting access. 3. Invalid
credentials return an error message.

**Priority:** High
**Story Points:** 3
**Notes:** - Consider adding multi-factor authentication later.


### Title:

As an admin, I want to log out of the portal, so that I can protect
system access.

**Acceptance Criteria:** 1. Admin can trigger logout from any page. 2.
Session is invalidated immediately. 3. Redirect to login page after
logout.

**Priority:** High
**Story Points:** 2


### Title:

As an admin, I want to add doctors to the portal, so that patients can
book appointments.

**Acceptance Criteria:** 1. Admin can input doctor details (name,
specialization, contact). 2. System validates required fields. 3. Doctor
is successfully saved and visible in the doctor list.

**Priority:** High
**Story Points:** 5

### Title:

As an admin, I want to delete a doctor's profile, so that outdated or
incorrect records are removed.

**Acceptance Criteria:** 1. Admin can select a doctor to delete. 2.
System prompts for confirmation. 3. Doctor record is removed upon
confirmation.

**Priority:** Medium
**Story Points:** 3

### Title:

As an admin, I want to run a stored procedure to view monthly
appointment statistics, so that I can track platform usage.

**Acceptance Criteria:** 1. Admin can trigger stored procedure
execution. 2. System retrieves appointment count per month. 3. Results
are displayed in a readable format.

**Priority:** Medium
**Story Points:** 5


## PATIENT USER STORIES

### Title:

As a patient, I want to view a list of doctors without logging in, so
that I can explore options before registering.

**Acceptance Criteria:** 1. Doctor list is accessible publicly. 2. Basic
details (name, specialization) are displayed. 3. No booking actions are
allowed without login.

**Priority:** High
**Story Points:** 3


### Title:

As a patient, I want to sign up using email and password, so that I can
book appointments.

**Acceptance Criteria:** 1. User provides email and password. 2. System
validates email format and password strength. 3. Account is created
successfully.

**Priority:** High
**Story Points:** 5


### Title:

As a patient, I want to log into the portal, so that I can manage my
bookings.

**Acceptance Criteria:** 1. Valid credentials allow access. 2. Invalid
credentials show error. 3. User is redirected to dashboard on success.

**Priority:** High
**Story Points:** 3


### Title:

As a patient, I want to book an appointment, so that I can consult with
a doctor.

**Acceptance Criteria:** 1. Patient selects doctor and time slot. 2.
System ensures slot availability. 3. Appointment is confirmed and saved.

**Priority:** High
**Story Points:** 8


### Title:

As a patient, I want to view my upcoming appointments, so that I can
prepare accordingly.

**Acceptance Criteria:** 1. System displays list of future appointments.
2. Each entry includes doctor, time, and date. 3. Data updates in
real-time after booking.

**Priority:** High
**Story Points:** 3


### Title:

As a patient, I want to log out of the portal, so that my account
remains secure.

**Acceptance Criteria:** 1. Logout option is visible. 2. Session is
terminated. 3. User is redirected to login page.

**Priority:** Medium
**Story Points:** 2


## DOCTOR USER STORIES

### Title:

As a doctor, I want to log into the portal, so that I can manage my
appointments.

**Acceptance Criteria:** 1. Doctor enters valid credentials. 2. System
authenticates and grants access. 3. Invalid login shows error message.

**Priority:** High
**Story Points:** 3


### Title:

As a doctor, I want to log out, so that I can protect my data.

**Acceptance Criteria:** 1. Logout option is available. 2. Session is
terminated immediately. 3. Redirect to login screen.

**Priority:** High
**Story Points:** 2


### Title:

As a doctor, I want to view my appointment calendar, so that I can stay
organized.

**Acceptance Criteria:** 1. Calendar displays all scheduled
appointments. 2. Appointments are sorted by date/time. 3. Updates
reflect new bookings instantly.

**Priority:** High
**Story Points:** 5


### Title:

As a doctor, I want to mark my unavailability, so that patients can
only book available slots.

**Acceptance Criteria:** 1. Doctor selects unavailable dates/times. 2.
System blocks those slots from booking. 3. Changes reflect immediately
to patients.

**Priority:** High
**Story Points:** 5


### Title:

As a doctor, I want to update my profile, so that patients have
accurate information.

**Acceptance Criteria:** 1. Doctor can edit specialization and contact
info. 2. System validates inputs. 3. Updated profile is visible to
patients.

**Priority:** Medium
**Story Points:** 3


### Title:

As a doctor, I want to view patient details for upcoming appointments,
so that I can be prepared.

**Acceptance Criteria:** 1. Doctor can access patient info per
appointment. 2. Relevant details are displayed clearly. 3. Data is
restricted to assigned appointments only.

**Priority:** High
**Story Points:** 5

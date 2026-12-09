# AI Log
<!--
This file is your record of how you worked with AI (Gemini, ChatGPT, or Claude).
Using AI is allowed. Hiding it is not. This log shows your instructor that YOU
reviewed, understood, and made decisions about your code.

WHEN to add an entry:
- Every time you use AI to plan, write, explain, or debug a part of your app.
- Add the entry right after that step works, BEFORE you commit. Don't write it all at the end.

HOW to write an entry:
- Copy the template below and fill it in. Newest entry at the bottom.
- Write in your own words. Short is fine, but be specific.
- "What I changed or rejected" is the most important part. Even small changes count:
  renaming a class, fixing a bug the AI made, simplifying code, or saying no to a suggestion.
- If you used the AI's code exactly as given, write why it was okay and what you checked.

TEMPLATE (copy from here):

## Entry [#]: [Date]
- **User story:** [US# and short title]
- **What I asked:** [Your prompt, or a short summary of it]
- **What the AI suggested:** [1–2 sentences summarizing the AI's answer]
- **What I changed or rejected, and why:** [Your decisions in your own words]
- **How I tested it:** [Which acceptance criteria you checked, and whether each passed]
- **What I learned:** [One new thing you now understand]

EXAMPLE:

## Entry 3: Nov 20, 2026
- **User story:** US1: View today's menu
- **What I asked:** "Show me how to display my menu array as cards on app.html."
- **What the AI suggested:** A forEach loop that builds the cards with innerHTML.
- **What I changed or rejected, and why:** Renamed `.item-card` to `.menu-card` to match
  my CSS. The AI forgot the empty menu case, so I asked for a hint and added a
  "No dishes today yet" message myself.
- **How I tested it:** AC1.1 passed (cards show name, photo, price). AC1.3 passed
  after my fix (empty message shows).
- **What I learned:** forEach runs the same code once for every item in an array.

Minimum of 5 meaningful AI logs.
-->

# AI Log

## Entry 1: Nov 18, 2026

* **User story:** US1 & US2: Guest Sign Up and Log In
* **What I asked:** "How do I create a login and registration page for both guests and hotel staff using a dark navy theme?"
* **What the AI suggested:** Provided HTML/CSS for a dual-portal login card layout with separate tabs for Guest Sign Up, Guest Log In, and Staff Log In, along with JavaScript validation.
* **What I changed or rejected, and why:** I adjusted the dark navy color shades to match the Manolo Hotel theme and simplified the registration fields to only ask for name, email, phone number, and password so guests can sign up faster.
* **How I tested it:** AC1.1, AC1.2, AC2.1, and AC2.2 passed (valid sign-up/login works, and blank or duplicate emails show an error message).
* **What I learned:** Separating guest and staff login portals keeps the interface clean and prevents unauthorized users from seeing management options.

---

## Entry 2: Nov 24, 2026

* **User story:** US4 & US5: Room Search and Visual Availability Calendar
* **What I asked:** "Show me how to filter rooms by check-in and check-out dates and show free or busy slots using colors."
* **What the AI suggested:** Suggested a date/time search filter paired with a dynamic calendar grid that highlights available dates in green and fully booked dates in red.
* **What I changed or rejected, and why:** I changed the currency symbol from `$` to Philippine Peso (`₱`) and added a clear "No rooms available" message when all rooms are occupied for a chosen schedule.
* **How I tested it:** AC4.1, AC4.2, AC4.3, AC5.1, and AC5.2 passed (green slots update the schedule, red "Okupado" slots cannot be selected, and past dates trigger an error).
* **What I learned:** Visual color indicators (green and red) make it much easier for users to spot open schedules without guessing dates.

---

## Entry 3: Nov 30, 2026

* **User story:** US6: Room Booking Summary and Confirmation
* **What I asked:** "How can I calculate the total room price automatically and generate a booking reference ID when a guest confirms?"
* **What the AI suggested:** Gave a JavaScript function that multiplies the room's nightly rate by the number of nights/hours and generates a random `BK-XXXXXX` reference code upon submission.
* **What I changed or rejected, and why:** I added an extra check to verify that the guest's phone number and email are not empty before confirming, and pre-filled their details from their logged-in account.
* **How I tested it:** AC6.1, AC6.2, and AC6.3 passed (total cost calculates accurately, a unique `BK-` ID appears on confirmation, and invalid contact info blocks submission).
* **What I learned:** Validating form inputs right before submission prevents incomplete bookings from being saved.

---

## Entry 4: Dec 5, 2026

* **User story:** US7, US8 & US9: Staff Dashboard, Room Editing, and Booking Cancellation
* **What I asked:** "Help me build a staff dashboard where admins can edit room prices and cancel reservations."
* **What the AI suggested:** Created a dashboard view with KPI summary cards (active bookings, total rooms, revenue) and tables with "Edit" and "Cancel" buttons for rooms and bookings.
* **What I changed or rejected, and why:** I rejected the option to let staff delete bookings permanently and kept only the "Cancel" status update so we still have a record of cancelled reservations. I also hid the "Cancel" button once a booking is already cancelled.
* **How I tested it:** AC7.1, AC8.1, AC8.2, AC9.1, and AC9.2 passed (edited room rates immediately update on the guest page, and cancelled rooms become available again).
* **What I learned:** Updating a booking's status to "Cancelled" instead of deleting the row preserves transaction history while freeing up the room inventory.

---

## Entry 5: Dec 9, 2026

* **User story:** US1–US9: Documentation Refinement (User Stories & Acceptance Criteria)
* **What I asked:** "Can you help simplify my User Stories and Acceptance Criteria so they match the features of my Manolo Hotel web app?"
* **What the AI suggested:** Rewrote the stories using the standard `As a [user], I want to [action] so that [benefit]` format and paired each story with testable `Given/When/Then` criteria.
* **What I changed or rejected, and why:** I trimmed down overly technical wording and combined minor sub-stories so that every user story is short, clear, and easy for anyone testing the app to verify.
* **How I tested it:** Reviewed `user-story.md` and `acceptance-criteria.md` line by line against my live app to confirm every scenario matches how the buttons and forms actually behave.
* **What I learned:** Clear and simple acceptance criteria act like a checklist that makes testing every feature faster and more reliable.

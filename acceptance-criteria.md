# Acceptance Criteria
<!--
Acceptance criteria tell you when a user story is DONE. Each one must be testable: pass or fail.
Write 2–3 criteria for every user story using this format:

Given [a situation], when [the user does something], then [this should happen].

Tips:
- Number them under their story: AC1.1 and AC1.2 belong to US1.
- Describe what the user SEES, not how the code works.
- Include at least one "what if it goes wrong" case per story (empty input, no results).
- Avoid vague words like "fast," "nice," or "easy." Could a classmate test it and agree it passed?

Example:
## US1: View today's menu
- AC1.1: Given I open the App page, when it loads, then I see each dish with its name, photo and price.
- AC1.2: Given no dishes are added yet, when I open the menu, then I see "No dishes today yet."

AC - Acceptance Criteria
-->

### Feature: 
US1:
- AC1.1:Staff can log in using a valid username and password; invalid details show a login error message.
 
- AC1.2: Once logged in, staff can update room rates and availability, and the changes immediately reflect on the user search page.
- AC3.3:  When staff cancel a booking, the booking status changes to "Cancelled" and the room becomes available again for selected dates.


### Feature: 
US2:
- AC2.1: The user can create an account by entering their full name, a unique email, and a password.
 
- AC2.2:  If the user leaves any field blank or enters an email that is already used, the system shows an error message and stops the registration.

-AC3.3: The user can log in with their registered email and password to open the room search page, while wrong details show an error message.



### Feature: 
US3:
- AC3.1: When a user searches with valid check-in and check-out dates, the system displays only available rooms for those dates along with room type, capacity, and nightly rate.

- AC3.2: If no rooms are available for the selected dates, the system displays a "No rooms available" message.

-AC3.3:  If a user selects a past date or a check-out date earlier than the check-in date, the system shows an error message and stops the search.




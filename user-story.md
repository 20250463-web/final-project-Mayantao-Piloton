# User Stories
<!--
A user story describes ONE thing a user wants to do, from their point of view.
Write 3–5 stories using this format:

As a [type of user], I want to [do something] so that [I get this benefit].

Tips:
- Give each story an ID (US1, US2...). You'll use these IDs in acceptance-criteria.md.
- One action per story. If you see "and" in the middle, split it into two stories.
- The "so that" part is the reason. If you can't think of one, you may not need that feature.
- Put your most important story first. That's the one you'll build first.

Example:
US1: As a customer, I want to see today's menu with prices so that I can decide what to order.

Feature:
US1:As a hotel staff member, I want to log in, update room rates and availability, and cancel bookings so that I can manage hotel rooms and reservations accurately.

AC1.1:Staff can log in using a valid username and password; invalid details show a login error message.

AC1.2: Once logged in, staff can update room rates and availability, and the changes immediately reflect on the user search page.

AC3.3: When staff cancel a booking, the booking status changes to "Cancelled" and the room becomes available again for selected dates.

Feature:
US2:As a guest, I want to create an account and log in with my email and password so that I can access the room search and booking portal.

AC2.1: The user can create an account by entering their full name, a unique email, and a password.

AC2.2: If the user leaves any field blank or enters an email that is already used, the system shows an error message and stops the registration.

-AC3.3: The user can log in with their registered email and password to open the room search page, while wrong details show an error message.

Feature:
US3:As a guest, I want to search for available rooms using my check-in and check-out dates so that I can see open rooms, their capacity, and nightly rates.

AC3.1: When a user searches with valid check-in and check-out dates, the system displays only available rooms for those dates along with room type, capacity, and nightly rate.

AC3.2: If no rooms are available for the selected dates, the system displays a "No rooms available" message.

-AC3.3: If a user selects a past date or a check-out date earlier than the check-in date, the system shows an error message and stops the search.

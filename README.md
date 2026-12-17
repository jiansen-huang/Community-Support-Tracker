# Community-Support-Tracker
COMP-2230 Group Project - A tool that helps Yarrow-Mullein Bank track and manage its community support initiatives for real local impact.

The project consists of three main components: Donation Tracker, Volunteer Hours Tracker, and Event Signup. These components help the bank manage charitable donations, employee volunteer activities, and participation in community events.

## Team Members and Responsibilities

### Jiansen Huang

- Group Setup: Shared CSS stylesheet and style guide.
- Component: Donation Tracker.

### Jincheng Shi

- Group Setup: README documentation.
- Component: Volunteer Hours Tracker.

### Ray Hong

- Group Setup: Shared HTML template.
- Component: Event Signup.

## Project Components

### 1. Donation Tracker

- Record charity names, donation amounts, dates, and donor comments.
- Manage and display donation records.
- Calculate the total donation amount.

### 2. Volunteer Hours Tracker

- Record charity names, volunteer hours, dates, and experience ratings.
- Manage and display volunteer records.
- Calculate the total volunteer hours.

### 3. Event Signup

- Record event names, company representatives, emails, and roles.
- Manage and display event registrations.
- Provide a summary of event signups by role.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- localStorage
- Browserify
- Jest
- Git and GitHub
- GitHub Actions

## Development Stages

### Stage One

- Create individual webpage layouts and forms.
- Implement form validation and temporary data objects.
- Write and run Jest tests.
- Submit pull requests for code review.
- Ensure all automated Jest tests pass before merging pull requests.

### Stage Two

- Display records in tables.
- Implement data persistence using localStorage.
- Implement summary and deletion functionality.
- Write and run additional Jest tests.
- Submit pull requests for code review.
- Ensure all automated Jest tests pass before merging pull requests.

## Running the Application

1. Clone the repository to your local machine:
   ```bash
   git clone https://github.com/jiansen-huang/Community-Support-Tracker.git
   cd Community-Support-Tracker
   ```
2. Open any component page directly in a web browser or with a local static server (such as VS Code Live Server):
   - Event Signup: `sign-up/eventsignup.html`
   - Donation Tracker: `donation-tracker/index.html`
   - Volunteer Hours Tracker: `volunteer-hours-tracker/index.html`
3. Use the top navigation bar to switch between the three pages.

## Running and Updating Tests

### Running Tests Locally

Each component maintains its own `package.json` and Jest (`jsdom`) setup. Ensure Node.js and npm are installed, then run `npm install` and `npm test` inside the component directory you want to test:

```bash
# Event Signup
cd sign-up
npm install
npm test

# Donation Tracker
cd donation-tracker
npm install
npm test

# Volunteer Hours Tracker
cd volunteer-hours-tracker
npm install
npm test
```

### Updating Tests and Rebuilding Browser Bundles

When adding new features or modifying existing logic in a component:

1. Update the source JavaScript file and ensure testable functions are exported via `module.exports`:
   - Event Signup: `sign-up/js/eventsignup.js`
   - Donation Tracker: `donation-tracker/script.js`
   - Volunteer Hours Tracker: `volunteer-hours-tracker/js/volunteer-hours-tracker.js`
2. Add or update unit tests in the matching Jest test file (`sign-up/js/script.test.js`, `donation-tracker/*.test.js`, or `volunteer-hours-tracker/js/volunteer-hours-tracker.test.js`), then run `npm test` to confirm all tests pass.
3. Rebuild the Browserify `bundle.js` file inside that component folder so the browser loads the latest changes:
   ```bash
   # Inside sign-up/
   npx browserify js/eventsignup.js -o js/bundle.js

   # Inside donation-tracker/
   npm run build

   # Inside volunteer-hours-tracker/
   npx browserify js/volunteer-hours-tracker.js -o js/bundle.js
   ```

### Continuous Integration

Automated GitHub Actions workflows in `.github/workflows/` (`signup-jest.yml`, `donation-jest.yml`, and `volunteer-hours-tracker-jest.yml`) run `npm ci` and `npm test` automatically when a pull request modifies files in a component folder. All automated checks must pass before merging into `main`.

## Team Collaboration

Each member will develop their assigned component in a separate
folder and branch. GitHub Issues, Milestones, and Pull Requests
will be used to manage tasks and track project progress.

All pull requests must be reviewed and approved before being
merged into the main branch.

## Shared Resources

All components will use the shared resources below to maintain
a consistent structure, appearance, and user experience.

- [Template.html](Template.html) - Provides a common HTML structure.
- [styles.css](styles.css) - Provides shared CSS styles for all components.
- [STYLE_GUIDE.md](STYLE_GUIDE.md) - Defines the design guidelines and coding conventions.
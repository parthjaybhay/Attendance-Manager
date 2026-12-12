# 🎓 Attendance Manager

A simple web application that helps students track their attendance subject-wise and meet the **75% attendance criterion**. For every subject it shows the current percentage and tells the student how many classes can still be missed, or how many must be attended to recover.

Mini project for **Web Development Laboratory (BCE31VS01)**, First Year B.Tech. (Computer Engineering), Pimpri Chinchwad College of Engineering, Pune. Academic Year 2026-27.

**Live website:** [add your hosted link here]

![Attendance Manager screenshot](screenshots/desktop.png)
<!-- Add a screenshot at screenshots/desktop.png, or delete this line. -->

## Features

- Add a subject with optional starting counts (attended and total classes)
- Mark each class as **Attended** or **Missed** with one click
- Attendance percentage and a colour-coded progress bar for every subject (green, yellow, red)
- Advice for each subject: how many classes can be missed safely, or how many must be attended to reach 75%
- Overall attendance percentage for all subjects, shown in the header
- Delete a subject (with a confirmation box)
- Input validation: attended classes cannot be greater than total classes
- Data is saved in the browser using `localStorage`, so it stays after a refresh
- No login or internet connection needed after the page loads

## Technologies Used

- **HTML5** for the page structure and the subject form
- **CSS3** (Flexbox and Grid) for layout, colours and progress bars
- **JavaScript** for DOM manipulation, events, validation, calculations and `localStorage`

## How to Run

1. Download or clone this repository.
2. Keep `index.html`, `script.js` and `style.css` in the same folder.
3. Open `index.html` in any modern browser (Chrome, Edge, Firefox).

No installation or server is required.

```bash
git clone https://github.com/<username>/<repository-name>.git
cd <repository-name>
# then open index.html in your browser
```

## How to Use

1. Type a subject name. Optionally enter the classes already attended and the total classes held, then click **+ Add Subject**.
2. After each class, click **+ Attended** or **+ Missed** on that subject's card.
3. Read the advice on the card to plan how many classes to attend.
4. Click **✖** on a card to delete a subject.

## How the Advice Is Calculated

Target attendance is 75%.

| Situation | Formula |
|---|---|
| Percentage = | attended ÷ total × 100 |
| At or above 75%: classes that can be missed | `floor(attended ÷ 0.75 − total)` |
| Below 75%: classes that must be attended | `ceil((0.75 × total − attended) ÷ 0.25)` |

**Example:** 18 attended out of 20 classes (90%) means you can miss `floor(18 ÷ 0.75 − 20) = 4` more classes. With 10 attended out of 20 (50%), you must attend `ceil((15 − 10) ÷ 0.25) = 20` classes in a row.

## Project Structure

```
├── index.html    # Page structure: header, add-subject form, subject cards area
├── style.css     # Styling and layout
├── script.js     # Logic: add, mark, delete, calculate, save to localStorage
└── README.md
```

## Hosting on GitHub Pages

1. Upload the three files to the root of the repository.
2. Go to **Settings → Pages**.
3. Under **Branch**, select `main` and the `/ (root)` folder, then click **Save**.
4. After a minute, the site is available at `https://<username>.github.io/<repository-name>/`.

## Future Scope

- Undo the last attended or missed entry
- Edit a subject's name and counts
- Record each class with its date, with a history and chart
- A Holiday / Cancelled button that does not change the counts
- Export and import data as a file
- Change the target percentage from 75% to another value
- Dark mode and better layout on small phones

## Team

| Name | PRN |
|---|---|
| Parth Pravin Jaybhay | 126B1B294 |
| Tanmay Krishnarao Chaudhari | 126B1B134 |
| Piyush Bhanudas Chavan | 126B1B123 |

**Guide:** [add guide name here]

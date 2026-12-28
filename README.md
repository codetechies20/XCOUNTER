# Counter

A small React counter that starts at zero and supports positive and negative
values.

## Run locally

```bash
npm install
npm run dev
```

Vite serves the app at `http://localhost:3000`, matching the Crio assessment
URL.

## Implementation and logic

- `src/App.jsx` stores the count in React state, initialized to `0`.
- The `Increment` and `Decrement` buttons use functional state updates to add
  or subtract one without imposing a lower bound.
- The displayed text is exactly `Count: value`; the live region also announces
  changes to assistive technology.
- `src/App.css` styles a compact, responsive counter panel.

## Validation

Run `npm run lint` and `npm run build`. The Crio assessment can be run with
`./run_assessment.sh` when the assessment script and its `assessment` folder
are available in the project.

After deployment, create `submit.txt` in this project folder with only the
deployed URL on its single line, then run the provided assessment script.

// Section 13 — the pure half of the form exercise (the DOM half is in web/)

// values: { code, title, department, credits } — all strings, as read from inputs.
// Complete when every field has non-blank text and credits is a whole number 1–6.
export function isComplete(values) {
  // Step 1: Check that every field contains non-whitespace text.
  const fields = [
    values.code,
    values.title,
    values.department,
    values.credits,
  ];

  const allFieldsFilled = fields.every(
    (field) => typeof field === "string" && field.trim() !== ""
  );

  if (!allFieldsFilled) {
    return false;
  }

  // Step 2: Convert credits into a number.
  const creditsText = values.credits.trim();
  const credits = Number(creditsText);

  // Step 3: Credits must be an integer between 1 and 6.
  return (
    /^\d+$/.test(creditsText) &&
    Number.isInteger(credits) &&
    credits >= 1 &&
    credits <= 6
  );
}

// Turn form values into a course object (the shape the API uses), with a
// fresh id from nextId. Trims text, upper-cases the code, numbers the credits.
// Call nextId() for the id; description is null; capacity and seatsLeft are both 60.
export function toCourse(values, nextId) {
  return {
    id: nextId(),
    code: values.code.trim().toUpperCase(),
    title: values.title.trim(),
    description: null,
    department: values.department.trim(),
    credits: Number(values.credits.trim()),
    capacity: 60,
    seatsLeft: 60,
  };
}

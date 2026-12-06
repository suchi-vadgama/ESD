
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { Course } from "../types/Course";
import { createCourse, updateCourse } from "../services/courseService";

interface CourseFormProps {
  initialCourse?: Course | null;
  onCourseSaved: (course: Course) => void;
  onCancel: () => void;
}

function CourseForm({
  initialCourse = null,
  onCourseSaved,
  onCancel,
}: CourseFormProps) {

  const [formData, setFormData] = useState({
    courseCode: initialCourse?.courseCode ?? "",
    name: initialCourse?.name ?? "",
    description: initialCourse?.description ?? "",
    year: initialCourse?.year ?? 2026,
    term: initialCourse?.term ?? "",
    faculty: initialCourse?.faculty ?? "",
    credits: initialCourse?.credits ?? 1,
    capacity: initialCourse?.capacity ?? 1,
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: ["year", "credits", "capacity"].includes(name)
        ? Number(value)
        : value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const savedCourse = initialCourse
        ? await updateCourse(initialCourse.courseId, formData)
        : await createCourse(formData);

      onCourseSaved(savedCourse);

    } catch (err: unknown) {
      console.error(err);
      setError("Unable to save course. Check the entered details.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{initialCourse ? "Edit Course" : "Add New Course"}</h2>

      <label>Course Code</label>
      <input
        name="courseCode"
        value={formData.courseCode}
        onChange={handleChange}
        required
      />

      <label>Course Name</label>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
      />

      <label>Year</label>
      <input
        type="number"
        name="year"
        min="1"
        value={formData.year}
        onChange={handleChange}
        required
      />

      <label>Term</label>
      <input
        name="term"
        value={formData.term}
        onChange={handleChange}
      />

      <label>Faculty</label>
      <input
        name="faculty"
        value={formData.faculty}
        onChange={handleChange}
      />

      <label>Credits</label>
      <input
        type="number"
        name="credits"
        min="1"
        value={formData.credits}
        onChange={handleChange}
        required
      />

      <label>Capacity</label>
      <input
        type="number"
        name="capacity"
        min="1"
        value={formData.capacity}
        onChange={handleChange}
        required
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button type="submit" disabled={submitting}>
        {submitting
          ? "Saving..."
          : initialCourse
            ? "Update Course"
            : "Save Course"}
      </button>

      <button type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}

export default CourseForm;

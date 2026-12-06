
import axios from "axios";
import type { Course } from "../types/Course";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
});

export const getAllCourses = async (): Promise<Course[]> => {
  const response = await api.get<Course[]>("/courses");
  return response.data;
};


interface CsrfToken {
  token: string;
  headerName: string;
}

export const createCourse = async (
  course: Omit<Course, "courseId">
): Promise<Course> => {
  // First retrieve the CSRF token
  const csrfResponse = await api.get<CsrfToken>("/csrf");
  const csrf = csrfResponse.data;

  // Then send the POST request with the token
  const response = await api.post<Course>("/courses", course, {
    headers: {
      [csrf.headerName]: csrf.token,
    },
  });

  return response.data;
};


export const updateCourse = async (
  courseId: number,
  course: Omit<Course, "courseId">
): Promise<Course> => {
  // Retrieve CSRF token
  const csrfResponse = await api.get<CsrfToken>("/csrf");
  const csrf = csrfResponse.data;

  // Send PUT request
  const response = await api.put<Course>(
    `/courses/${courseId}`,
    course,
    {
      headers: {
        [csrf.headerName]: csrf.token,
      },
    }
  );

  return response.data;
};


export const deleteCourse = async (courseId: number): Promise<void> => {
  // Retrieve CSRF token
  const csrfResponse = await api.get<CsrfToken>("/csrf");
  const csrf = csrfResponse.data;

  // Delete course
  await api.delete(`/courses/${courseId}`, {
    headers: {
      [csrf.headerName]: csrf.token,
    },
  });
};
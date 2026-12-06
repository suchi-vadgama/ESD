
import { useEffect, useState } from "react";
import Login from "./pages/Login";
import CourseForm from "./components/CourseForm";
import {
  getCurrentUser,
  logout,
} from "./services/authService";
import {
  getAllCourses,
  deleteCourse,
} from "./services/courseService";
import type { AuthUser } from "./types/Auth";
import type { Course } from "./types/Course";
import "./App.css";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [yearFilter, setYearFilter] = useState("ALL");
  const [termFilter, setTermFilter] = useState("ALL");

  const [activePage, setActivePage] = useState("Courses");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const currentUser = await getCurrentUser();
        setUser(currentUser);

        const courseData = await getAllCourses();
        setCourses(courseData);
      } catch (error) {
        console.error("Authentication check failed:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const isAdmin = user?.role === "ROLE_ADMIN";

  const filteredCourses = courses.filter((course) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      course.courseCode.toLowerCase().includes(search) ||
      course.name.toLowerCase().includes(search);

    const matchesYear =
      yearFilter === "ALL" ||
      course.year.toString() === yearFilter;

    const matchesTerm =
      termFilter === "ALL" ||
      course.term === termFilter;

    return matchesSearch && matchesYear && matchesTerm;
  });

  const handleDeleteCourse = async (courseId: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmed) return;

    try {
      await deleteCourse(courseId);

      setCourses((previous) =>
        previous.filter((course) => course.courseId !== courseId)
      );

      alert("Course deleted successfully!");
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Unable to delete course. Please try again.");
    }
  };

  const handleCourseSaved = (savedCourse: Course) => {
    setCourses((previous) => {
      const exists = previous.some(
        (course) => course.courseId === savedCourse.courseId
      );

      if (exists) {
        return previous.map((course) =>
          course.courseId === savedCourse.courseId
            ? savedCourse
            : course
        );
      }

      return [...previous, savedCourse];
    });

    setShowForm(false);
    setEditingCourse(null);
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <p>Loading Academic ERP...</p>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  const totalCourses = courses.length;

  const totalYears = new Set(
    courses.map((course) => course.year)
  ).size;

  const totalTerms = new Set(
    courses.map((course) => course.term).filter(Boolean)
  ).size;

  return (
    <div className="app-layout">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">E</div>
          <div>
            <h2>ESD ERP</h2>
            <span>Academic Management</span>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-heading">MAIN MENU</p>

          <button
            className={`nav-item ${
              activePage === "Dashboard" ? "active" : ""
            }`}
            onClick={() => setActivePage("Dashboard")}
          >
            <span>▦</span>
            Dashboard
          </button>

          <button
            className={`nav-item ${
              activePage === "Courses" ? "active" : ""
            }`}
            onClick={() => setActivePage("Courses")}
          >
            <span>▤</span>
            Course Management
          </button>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-user-icon">
            {user.email.charAt(0).toUpperCase()}
          </div>
          <div className="sidebar-user-info">
            <strong>{isAdmin ? "Administrator" : "Normal User"}</strong>
            <span>{user.role}</span>
          </div>
        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Topbar */}
        <header className="topbar">
          <div>
            <h2>{activePage}</h2>
            <p>Enterprise Software Development Project</p>
          </div>

          <div className="topbar-actions">
            <div className="user-details">
              <strong>{user.email}</strong>
              <span className={isAdmin ? "admin-role" : "user-role"}>
                {isAdmin ? "Administrator" : "Normal User"}
              </span>
            </div>

            <button className="logout-button" onClick={logout}>
              Logout
            </button>
          </div>
        </header>

        <div className="page-content">

          {activePage === "Dashboard" ? (
            <>
              <div className="page-heading">
                <div>
                  <h1>Welcome to Academic ERP</h1>
                  <p>Overview of your academic course management system.</p>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon blue">▤</div>
                  <div>
                    <p>Total Courses</p>
                    <h2>{totalCourses}</h2>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon purple">▦</div>
                  <div>
                    <p>Academic Years</p>
                    <h2>{totalYears}</h2>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon green">◷</div>
                  <div>
                    <p>Academic Terms</p>
                    <h2>{totalTerms}</h2>
                  </div>
                </div>
              </div>

              <div className="dashboard-panel">
                <h2>Quick Information</h2>
                <p>
                  You are logged in as{" "}
                  <strong>{isAdmin ? "Administrator" : "Normal User"}</strong>.
                </p>
                <button
                  className="primary-button"
                  onClick={() => setActivePage("Courses")}
                >
                  View Courses
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Course Page Heading */}
              <div className="page-heading">
                <div>
                  <h1>Course Management</h1>
                  <p>
                    View and manage academic courses from one place.
                  </p>
                </div>

                {isAdmin && (
                  <button
                    className="primary-button"
                    onClick={() => {
                      setEditingCourse(null);
                      setShowForm(true);
                    }}
                  >
                    + Add New Course
                  </button>
                )}
              </div>

              {/* Statistics */}
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon blue">▤</div>
                  <div>
                    <p>Total Courses</p>
                    <h2>{totalCourses}</h2>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon purple">▦</div>
                  <div>
                    <p>Academic Years</p>
                    <h2>{totalYears}</h2>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon green">◷</div>
                  <div>
                    <p>Academic Terms</p>
                    <h2>{totalTerms}</h2>
                  </div>
                </div>
              </div>

              {/* Course Table */}
              <section className="course-panel">

                <div className="panel-heading">
                  <div>
                    <h2>All Courses</h2>
                    <p>
                      {filteredCourses.length} of {courses.length} courses
                    </p>
                  </div>
                </div>

                {/* Filters */}
                <div className="filter-section">

                  <input
                    className="search-input"
                    type="text"
                    placeholder="Search course code or name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />

                  <select
                    value={yearFilter}
                    onChange={(e) => setYearFilter(e.target.value)}
                  >
                    <option value="ALL">All Years</option>

                    {[...new Set(courses.map((course) => course.year))]
                      .sort()
                      .map((year) => (
                        <option key={year} value={year.toString()}>
                          {year}
                        </option>
                      ))}
                  </select>

                  <select
                    value={termFilter}
                    onChange={(e) => setTermFilter(e.target.value)}
                  >
                    <option value="ALL">All Terms</option>

                    {[...new Set(
                      courses.map((course) => course.term).filter(Boolean)
                    )].map((term) => (
                      <option key={term} value={term}>
                        {term}
                      </option>
                    ))}
                  </select>

                  <button
                    className="clear-button"
                    onClick={() => {
                      setSearchTerm("");
                      setYearFilter("ALL");
                      setTermFilter("ALL");
                    }}
                  >
                    Clear Filters
                  </button>

                </div>

                {/* Table */}
                <div className="table-container">
                  <table className="course-table">
                    <thead>
                      <tr>
                        <th>COURSE CODE</th>
                        <th>COURSE NAME</th>
                        <th>YEAR</th>
                        <th>TERM</th>
                        <th>FACULTY</th>
                        <th>CREDITS</th>
                        <th>CAPACITY</th>
                        {isAdmin && <th>ACTIONS</th>}
                      </tr>
                    </thead>

                    <tbody>
                      {filteredCourses.map((course) => (
                        <tr key={course.courseId}>
                          <td>
                            <span className="course-code">
                              {course.courseCode}
                            </span>
                          </td>

                          <td>
                            <strong>{course.name}</strong>
                          </td>

                          <td>{course.year}</td>

                          <td>
                            <span className="term-badge">
                              {course.term || "N/A"}
                            </span>
                          </td>

                          <td>{course.faculty || "N/A"}</td>

                          <td>{course.credits}</td>

                          <td>{course.capacity}</td>

                          {isAdmin && (
                            <td>
                              <div className="action-buttons">
                                <button
                                  className="edit-button"
                                  onClick={() => {
                                    setEditingCourse(course);
                                    setShowForm(true);
                                  }}
                                >
                                  Edit
                                </button>

                                <button
                                  className="delete-button"
                                  onClick={() =>
                                    handleDeleteCourse(course.courseId)
                                  }
                                >
                                  Delete
                                </button>
                              </div>
                            </td>
                          )}
                        </tr>
                      ))}

                      {filteredCourses.length === 0 && (
                        <tr>
                          <td
                            colSpan={isAdmin ? 8 : 7}
                            className="empty-state"
                          >
                            No matching courses found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

              </section>
            </>
          )}

        </div>

      </main>

      {/* Add / Edit Course Modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">

            <CourseForm
              key={editingCourse?.courseId ?? "new-course"}
              initialCourse={editingCourse}
              onCourseSaved={handleCourseSaved}
              onCancel={() => {
                setShowForm(false);
                setEditingCourse(null);
              }}
            />

          </div>
        </div>
      )}

    </div>
  );
}

export default App;

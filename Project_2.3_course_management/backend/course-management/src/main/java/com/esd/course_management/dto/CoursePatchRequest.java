
package com.esd.course_management.dto;

import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Positive;

public class CoursePatchRequest {

    @Pattern(
        regexp = ".*\\S.*",
        message = "Course code cannot be blank"
    )
    private String courseCode;

    @Pattern(
        regexp = ".*\\S.*",
        message = "Course name cannot be blank"
    )
    private String name;

    private String description;

    @Positive(message = "Year must be greater than zero")
    private Integer year;

    private String term;

    private String faculty;

    @Positive(message = "Credits must be greater than zero")
    private Integer credits;

    @Positive(message = "Capacity must be greater than zero")
    private Integer capacity;

    public CoursePatchRequest() {
    }

    public String getCourseCode() { return courseCode; }
    public void setCourseCode(String courseCode) { this.courseCode = courseCode; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Integer getYear() { return year; }
    public void setYear(Integer year) { this.year = year; }

    public String getTerm() { return term; }
    public void setTerm(String term) { this.term = term; }

    public String getFaculty() { return faculty; }
    public void setFaculty(String faculty) { this.faculty = faculty; }

    public Integer getCredits() { return credits; }
    public void setCredits(Integer credits) { this.credits = credits; }

    public Integer getCapacity() { return capacity; }
    public void setCapacity(Integer capacity) { this.capacity = capacity; }
}

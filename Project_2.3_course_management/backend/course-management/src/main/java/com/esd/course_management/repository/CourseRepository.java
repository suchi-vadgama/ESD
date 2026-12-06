
package com.esd.course_management.repository;

import com.esd.course_management.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CourseRepository
        extends JpaRepository<Course, Long> {

    // Find a course using its unique course code
    Course findByCourseCode(String courseCode);

    // Check whether a course code already exists
    boolean existsByCourseCode(String courseCode);
}

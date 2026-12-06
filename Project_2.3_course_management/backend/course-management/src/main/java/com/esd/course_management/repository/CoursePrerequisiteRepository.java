
package com.esd.course_management.repository;

import com.esd.course_management.entity.CoursePrerequisite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CoursePrerequisiteRepository
        extends JpaRepository<CoursePrerequisite, Long> {

    // Find prerequisites required by a particular course
    List<CoursePrerequisite> findByCourse_CourseId(Long courseId);

    // Find courses that depend on a particular prerequisite
    List<CoursePrerequisite> findByPrerequisiteCourse_CourseId(
            Long prerequisiteId
    );

    // Delete prerequisite relationships for a course
    void deleteByCourse_CourseId(Long courseId);

    // Delete relationships where this course is the prerequisite
    void deleteByPrerequisiteCourse_CourseId(Long prerequisiteId);
}

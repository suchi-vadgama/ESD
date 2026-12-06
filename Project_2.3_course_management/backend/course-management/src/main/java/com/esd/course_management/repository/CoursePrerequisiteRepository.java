
package com.esd.course_management.repository;

import com.esd.course_management.entity.CoursePrerequisite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CoursePrerequisiteRepository
        extends JpaRepository<CoursePrerequisite, Long> {

    List<CoursePrerequisite> findByCourse_CourseId(Long courseId);

    List<CoursePrerequisite> findByPrerequisiteCourse_CourseId(Long prerequisiteId);

    void deleteByCourse_CourseId(Long courseId);

    void deleteByPrerequisiteCourse_CourseId(Long prerequisiteId);
}

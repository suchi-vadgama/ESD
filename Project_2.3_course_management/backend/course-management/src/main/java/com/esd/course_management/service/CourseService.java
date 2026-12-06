
package com.esd.course_management.service;

import com.esd.course_management.entity.Course;
import com.esd.course_management.repository.CourseRepository;
import com.esd.course_management.repository.CoursePrerequisiteRepository;
import com.esd.course_management.exception.CourseNotFoundException;
import com.esd.course_management.exception.DuplicateCourseCodeException;
import com.esd.course_management.dto.CoursePatchRequest;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;
    private final CoursePrerequisiteRepository prerequisiteRepository;

    public CourseService(
            CourseRepository courseRepository,
            CoursePrerequisiteRepository prerequisiteRepository) {

        this.courseRepository = courseRepository;
        this.prerequisiteRepository = prerequisiteRepository;
    }

    // Get all courses
    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    // Get a course by its ID
    public Course getCourseById(Long courseId) {
        return courseRepository.findById(courseId)
                .orElseThrow(() ->
                        new CourseNotFoundException("Course not found with ID: " + courseId));
    }

    // Create a new course
    @Transactional
    public Course createCourse(Course course) {

        if (courseRepository.existsByCourseCode(course.getCourseCode())) {
            throw new DuplicateCourseCodeException("Course code already exists");
        }

        return courseRepository.save(course);
    }

    // Update an existing course
    @Transactional
    public Course updateCourse(Long courseId, Course updatedCourse) {

        Course existingCourse = getCourseById(courseId);

        boolean codeBelongsToAnotherCourse =
                courseRepository.findByCourseCode(updatedCourse.getCourseCode())
                        .filter(course -> !course.getCourseId().equals(courseId))
                        .isPresent();

        if (codeBelongsToAnotherCourse) {
            throw new RuntimeException("Course code already exists");
        }

        existingCourse.setCourseCode(updatedCourse.getCourseCode());
        existingCourse.setName(updatedCourse.getName());
        existingCourse.setDescription(updatedCourse.getDescription());
        existingCourse.setYear(updatedCourse.getYear());
        existingCourse.setTerm(updatedCourse.getTerm());
        existingCourse.setFaculty(updatedCourse.getFaculty());
        existingCourse.setCredits(updatedCourse.getCredits());
        existingCourse.setCapacity(updatedCourse.getCapacity());

        return courseRepository.save(existingCourse);
    }

    // Delete a course and its prerequisite relationships
    @Transactional
    public void deleteCourse(Long courseId) {

        Course course = getCourseById(courseId);

        // Remove prerequisites belonging to this course
        prerequisiteRepository.deleteByCourse_CourseId(courseId);

        // Remove relationships where this course is a prerequisite
        prerequisiteRepository.deleteByPrerequisiteCourse_CourseId(courseId);

        // Finally, delete the course
        courseRepository.delete(course);
    }


    // Partially update an existing course
        
    @Transactional
    public Course patchCourse(Long courseId, CoursePatchRequest updates) {

        Course existingCourse = getCourseById(courseId);

        if (updates.getCourseCode() != null) {

            boolean codeBelongsToAnotherCourse =
                    courseRepository.findByCourseCode(updates.getCourseCode())
                            .filter(course ->
                                    !course.getCourseId().equals(courseId))
                            .isPresent();

            if (codeBelongsToAnotherCourse) {
                throw new DuplicateCourseCodeException(
                        "Course code already exists"
                );
            }

            existingCourse.setCourseCode(updates.getCourseCode());
        }

        if (updates.getName() != null) {
            existingCourse.setName(updates.getName());
        }

        if (updates.getDescription() != null) {
            existingCourse.setDescription(updates.getDescription());
        }

        if (updates.getYear() != null) {
            existingCourse.setYear(updates.getYear());
        }

        if (updates.getTerm() != null) {
            existingCourse.setTerm(updates.getTerm());
        }

        if (updates.getFaculty() != null) {
            existingCourse.setFaculty(updates.getFaculty());
        }

        if (updates.getCredits() != null) {
            existingCourse.setCredits(updates.getCredits());
        }

        if (updates.getCapacity() != null) {
            existingCourse.setCapacity(updates.getCapacity());
        }

        return courseRepository.save(existingCourse);
    }

}

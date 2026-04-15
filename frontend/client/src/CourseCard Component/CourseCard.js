import React from "react";
import "./CourseCard.css";

const CourseCard = ({ course, onEnroll }) => {
  return (
    <div className="course-card">
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <button onClick={() => onEnroll(course._id)}>
        Enroll
      </button>
    </div>
  );
};

export default CourseCard;
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaCheckCircle, FaArrowLeft, FaCheckSquare, FaRegSquare } from "react-icons/fa";
import { MOCK_COURSES } from "../data/courses";
import "./CourseViewer.css";

function CourseViewer() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizScore, setQuizScore] = useState(null);
  const [quizAttempts, setQuizAttempts] = useState(0);
  const [isRetaking, setIsRetaking] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  
  // progress tracks complete lessons and completed topics across lessons
  const [progress, setProgress] = useState({ 
    completedLessons: [], 
    lastLessonId: 1,
    completedTopics: [] // array of topic IDs that have been marked as read
  });

  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    const userObj = userStr ? JSON.parse(userStr) : null;
    setCurrentUser(userObj);

    let activeCourses = JSON.parse(localStorage.getItem('systemCourses'));
    if (!activeCourses) {
        activeCourses = MOCK_COURSES;
    } else {
        let hasUpdates = false;
        activeCourses = activeCourses.map(c => {
            const mock = MOCK_COURSES.find(m => m.id === c.id);
            if (mock && (!c.videoUrl || !c.quiz || !c.documentUrl)) {
                hasUpdates = true;
                return { ...c, videoUrl: mock.videoUrl || c.videoUrl, quiz: mock.quiz || c.quiz, documentUrl: mock.documentUrl || c.documentUrl };
            }
            return c;
        });
        const savedIds = activeCourses.map(c => c.id);
        const newMocks = MOCK_COURSES.filter(c => !savedIds.includes(c.id));
        if (newMocks.length > 0) {
            activeCourses = [...activeCourses, ...newMocks];
            hasUpdates = true;
        }
        if (hasUpdates) {
            localStorage.setItem('systemCourses', JSON.stringify(activeCourses));
        }
    }
    
    const foundCourse = activeCourses.find((c) => c.id === parseInt(courseId));
    if (foundCourse) {
      setCourse(foundCourse);
      setShowQuiz(false);
      setQuizAnswers({});
      setQuizScore(null);
      setQuizAttempts(0);
      setIsRetaking(false);
      setCurrentQuizIndex(0);
      
      let userProgressObj = { 
        completedLessons: [], 
        lastLessonId: foundCourse.lessons[0]?.id || 1,
        completedTopics: []
      };

      if (userObj && userObj.email) {
          const allTracking = JSON.parse(localStorage.getItem("userProgressTracker")) || {};
          const myTracking = allTracking[userObj.email] || {};
          if(myTracking[courseId]) userProgressObj = myTracking[courseId];
          
          const allScores = JSON.parse(localStorage.getItem("userQuizScores")) || {};
          if (allScores[userObj.email] && allScores[userObj.email][courseId] !== undefined) {
             setQuizScore(allScores[userObj.email][courseId]);
          }
          const allAttempts = JSON.parse(localStorage.getItem("userQuizAttempts")) || {};
          if (allAttempts[userObj.email] && allAttempts[userObj.email][courseId] !== undefined) {
             setQuizAttempts(allAttempts[userObj.email][courseId]);
          }
      }
      
      setProgress(userProgressObj);
      setActiveLessonId(userProgressObj.lastLessonId);
    } else {
      navigate("/student/courses");
    }
  }, [courseId, navigate]);

  const saveProgress = (newProgress) => {
    setProgress(newProgress);
    if (currentUser && currentUser.email) {
       const allTracking = JSON.parse(localStorage.getItem("userProgressTracker")) || {};
       if (!allTracking[currentUser.email]) allTracking[currentUser.email] = {};
       
       allTracking[currentUser.email][courseId] = newProgress;
       localStorage.setItem("userProgressTracker", JSON.stringify(allTracking));
       // Trigger real-time update event so other components can know
       window.dispatchEvent(new Event("progressUpdate"));
    }
  };

  const saveQuizScore = (score) => {
    const previousScore = quizScore || 0;
    const finalScore = Math.max(previousScore, score);
    setQuizScore(finalScore);
    setIsRetaking(false);
    
    const newAttempts = quizAttempts + 1;
    setQuizAttempts(newAttempts);

    if (currentUser && currentUser.email) {
       const allScores = JSON.parse(localStorage.getItem("userQuizScores")) || {};
       if (!allScores[currentUser.email]) allScores[currentUser.email] = {};
       allScores[currentUser.email][courseId] = finalScore;
       localStorage.setItem("userQuizScores", JSON.stringify(allScores));

       const allAttempts = JSON.parse(localStorage.getItem("userQuizAttempts")) || {};
       if (!allAttempts[currentUser.email]) allAttempts[currentUser.email] = {};
       allAttempts[currentUser.email][courseId] = newAttempts;
       localStorage.setItem("userQuizAttempts", JSON.stringify(allAttempts));
       
       window.dispatchEvent(new Event("progressUpdate"));
    }
  };

  const handleQuizSubmit = () => {
    if (!course.quiz) return;
    let score = 0;
    course.quiz.forEach((q, idx) => {
      if (quizAnswers[idx] === q.correctAnswer) score += 1;
    });
    const percentage = Math.round((score / course.quiz.length) * 100);
    saveQuizScore(percentage);
  };

  const handleLessonSelect = (lessonId) => {
    setActiveLessonId(lessonId);
    saveProgress({ ...progress, lastLessonId: lessonId });
  };

  const toggleTopic = (topicId) => {
    const isTopicCompleted = progress.completedTopics?.includes(topicId);
    let newCompletedTopics = progress.completedTopics || [];

    if (isTopicCompleted) {
       newCompletedTopics = newCompletedTopics.filter(id => id !== topicId);
    } else {
       newCompletedTopics = [...newCompletedTopics, topicId];
    }

    saveProgress({
       ...progress,
       completedTopics: newCompletedTopics
    });
  };

  const markAsComplete = () => {
    if (!progress.completedLessons.includes(activeLessonId)) {
      const newCompleted = [...progress.completedLessons, activeLessonId];
      
      const currentIndex = course.lessons.findIndex(l => l.id === activeLessonId);
      const nextLesson = course.lessons[currentIndex + 1];
      
      saveProgress({
        ...progress,
        completedLessons: newCompleted,
        lastLessonId: nextLesson ? nextLesson.id : activeLessonId
      });
      
      if (nextLesson) setActiveLessonId(nextLesson.id);
    }
  };

  // Real-time Total Course Progress calculation
  let percentComplete = 0;
  if (course) {
    let totalTopics = 0;
    let finishedTopics = 0;
    let totalLessonsWithoutTopics = 0;
    let finishedLessonsWithoutTopics = 0;

    course.lessons.forEach(l => {
       if (l.topics && l.topics.length > 0) {
          totalTopics += l.topics.length;
          finishedTopics += l.topics.filter(t => (progress.completedTopics || []).includes(t.id)).length;
       } else {
          totalLessonsWithoutTopics++;
          if (progress.completedLessons.includes(l.id)) {
              finishedLessonsWithoutTopics++;
          }
       }
    });

    const overallTotal = totalTopics + totalLessonsWithoutTopics;
    const overallFinished = finishedTopics + finishedLessonsWithoutTopics;
    percentComplete = overallTotal === 0 ? 0 : Math.floor((overallFinished / overallTotal) * 100);
  }

  useEffect(() => {
    if (percentComplete === 100 && course?.quiz && quizScore === null) {
      setShowQuiz(true);
    }
  }, [percentComplete, course, quizScore]);

  if (!course) return <div style={{color:'white'}}>Loading...</div>;

  const activeLesson = course.lessons.find((l) => l.id === activeLessonId);
  const isLessonFinishedLocally = progress.completedLessons.includes(activeLessonId);

  // Check if all topics in active lesson are complete
  const allTopicsCompleted = activeLesson?.topics?.length > 0 
    ? activeLesson.topics.every(t => (progress.completedTopics || []).includes(t.id))
    : true; // If no topics, they can just finish it

  return (
    <div className="course-viewer">
      <div className="viewer-header">
        <button className="back-btn" onClick={() => navigate("/student/dashboard")}><FaArrowLeft /> Dashboard</button>
        <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
            <h2 style={{margin: '0 0 0.5rem 0'}}>{course.title}</h2>
            {/* Real-time progress bar rendering */}
            <div className="realtime-progress-container">
               <div className="realtime-progress-bar">
                 <div className="realtime-progress-fill" style={{width: `${percentComplete}%`}}></div>
               </div>
               <span className="realtime-progress-text">{percentComplete}% Course Completed</span>
            </div>
        </div>
      </div>
      
      <div className="viewer-container">
        <div className="sidebar glass-card">
          <h3>Course Contents</h3>
          <ul className="lesson-list">
            {course.lessons.map((lesson, index) => {
              const isFinished = progress.completedLessons.includes(lesson.id);
              const isActive = lesson.id === activeLessonId;
              
              // Local topic completion logic for sidebar checkmarks
              const localLessonTopicsComplete = lesson.topics?.length > 0 
                && lesson.topics.every(t => (progress.completedTopics || []).includes(t.id));
              
              const isFullyDone = isFinished || localLessonTopicsComplete;

              return (
                <li 
                  key={lesson.id} 
                  className={`lesson-item ${isActive && !showQuiz ? "active" : ""} ${isFullyDone ? "finished" : ""}`}
                  onClick={() => { setShowQuiz(false); handleLessonSelect(lesson.id); }}
                >
                  <div className="lesson-icon">
                    {isFullyDone ? <FaCheckCircle /> : <span>{index + 1}</span>}
                  </div>
                  <span className="lesson-title">{lesson.title}</span>
                </li>
              );
            })}
          </ul>
          {percentComplete === 100 && course.quiz && (
             <div style={{marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem'}}>
               <button 
                 className={`lesson-item ${showQuiz ? "active" : ""}`} 
                 onClick={() => { setActiveLessonId(null); setShowQuiz(true); }} 
                 style={{width: '100%', textAlign: 'left', borderRadius: '8px', cursor: 'pointer', border: 'none', background: showQuiz ? 'rgba(255, 255, 255, 0.1)' : 'transparent', color: 'white', padding: '0.8rem 1rem'}}
               >
                 <FaCheckSquare style={{marginRight: '0.5rem'}} /> Take Quiz
               </button>
             </div>
          )}
        </div>
        
        <div className="main-lesson glass-card">
          {showQuiz && course.quiz ? (
             <div className="lesson-content-area quiz-area">
                <h2 style={{color: 'var(--primary-color)'}}>Course Quiz</h2>
                {quizScore !== null && !isRetaking ? (
                   <div className="quiz-results glass-card" style={{padding: '2rem', textAlign: 'center'}}>
                     <h3 style={{fontSize: '2rem', marginBottom: '1rem'}}>You scored {quizScore}%</h3>
                     <p style={{opacity: 0.8, marginBottom: '1rem'}}>Attempts: {quizAttempts} / 2</p>
                     <p style={{opacity: 0.8, marginBottom: '2rem'}}>Thanks for completing the course and the quiz!</p>
                     <div style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
                       <button className="mark-complete-btn" onClick={() => setShowQuiz(false)}>Review Lessons</button>
                       {quizAttempts < 2 && (
                         <button className="mark-complete-btn" onClick={() => { setIsRetaking(true); setCurrentQuizIndex(0); setQuizAnswers({}); }}>Retake Quiz</button>
                       )}
                     </div>
                   </div>
                ) : (
                   <div className="quiz-questions">
                     <div className="quiz-question-card glass-card" style={{padding: '1.5rem', marginBottom: '1.5rem'}}>
                       <h4 style={{marginBottom: '1rem'}}>{currentQuizIndex + 1}. {course.quiz[currentQuizIndex].question}</h4>
                       <div className="quiz-options" style={{display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
                         {course.quiz[currentQuizIndex].options.map(opt => (
                            <label key={opt} className="quiz-option-label" style={{display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer'}}>
                              <input 
                                type="radio" 
                                name={`quiz-${currentQuizIndex}`} 
                                value={opt} 
                                onChange={(e) => setQuizAnswers({...quizAnswers, [currentQuizIndex]: e.target.value})}
                                checked={quizAnswers[currentQuizIndex] === opt}
                              />
                              {opt}
                            </label>
                         ))}
                       </div>
                     </div>
                     
                     <div style={{display: 'flex', justifyContent: 'space-between', gap: '1rem', marginTop: '1rem'}}>
                       <button 
                          className="mark-complete-btn" 
                          onClick={() => setCurrentQuizIndex(prev => prev - 1)}
                          disabled={currentQuizIndex === 0}
                          style={{flex: 1, background: 'transparent', border: '1px solid var(--primary-color)'}}
                       >
                         Previous
                       </button>

                       {currentQuizIndex < course.quiz.length - 1 ? (
                         <button 
                            className="mark-complete-btn" 
                            onClick={() => setCurrentQuizIndex(prev => prev + 1)}
                            disabled={!quizAnswers[currentQuizIndex]}
                            style={{flex: 1}}
                         >
                           Next
                         </button>
                       ) : (
                         <button 
                            className="mark-complete-btn" 
                            onClick={handleQuizSubmit}
                            disabled={Object.keys(quizAnswers).length !== course.quiz.length}
                            style={{flex: 1}}
                         >
                           Submit Quiz
                         </button>
                       )}
                     </div>
                   </div>
                )}
             </div>
          ) : activeLesson ? (
            <div className="lesson-content-area">
              <h3>{activeLesson.title}</h3>
              
              {course.videoUrl && (
                  <div className="course-media" style={{marginBottom: '1.5rem', borderRadius: '12px', overflow: 'hidden'}}>
                     <iframe width="100%" height="400" src={course.videoUrl} title="Course Video" frameBorder="0" allowFullScreen></iframe>
                  </div>
              )}
              {course.documentUrl && (
                  <div className="course-media" style={{marginBottom: '1.5rem'}}>
                     <a href={course.documentUrl} target="_blank" rel="noreferrer" className="doc-link glass-card" style={{display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.8rem 1.5rem', color: 'var(--primary-color)', textDecoration: 'none', fontWeight: 'bold'}}>
                        📄 View Related Document
                     </a>
                  </div>
              )}
              <div className="text-content">
                {activeLesson.content.split('\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {activeLesson.topics && activeLesson.topics.length > 0 && (
                 <div className="topics-section">
                    <h4>Topics in this Lesson:</h4>
                    <p className="topics-subtitle">Mark as read to update your progress</p>
                    <ul className="topics-list">
                       {activeLesson.topics.map(topic => {
                          const isTopicDone = (progress.completedTopics || []).includes(topic.id);
                          return (
                             <li 
                               key={topic.id} 
                               className={`topic-item ${isTopicDone ? 'topic-done' : ''}`}
                               onClick={() => toggleTopic(topic.id)}
                             >
                               <span className="topic-checkbox">
                                  {isTopicDone ? <FaCheckSquare color="var(--success-color)" /> : <FaRegSquare />}
                               </span>
                               <span className="topic-text">{topic.title}</span>
                             </li>
                          )
                       })}
                    </ul>
                 </div>
              )}
              
              <div className="lesson-actions">
                {isLessonFinishedLocally ? (
                  <button className="completed-btn" disabled>
                    <FaCheckCircle /> Lesson Completed
                  </button>
                ) : (
                  <button 
                     className="mark-complete-btn" 
                     onClick={markAsComplete}
                     disabled={!allTopicsCompleted} 
                     title={!allTopicsCompleted ? "Please mark all topics as read first" : ""}
                  >
                    {!allTopicsCompleted ? "Finish topics to complete" : "Mark Lesson as Complete"}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="no-lesson">Select a lesson from the sidebar.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseViewer;

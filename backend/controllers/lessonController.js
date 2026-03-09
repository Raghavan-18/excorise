import db from '../config/db.js';

export const getLessons = async (req, res) => {
  try {
    const lessons = db.prepare('SELECT * FROM lessons').all();
    lessons.forEach(l => {
      l._id = l.id;
      l.quiz = JSON.parse(l.quizData);
    });
    res.json(lessons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLessonById = async (req, res) => {
  try {
    const lesson = db.prepare('SELECT * FROM lessons WHERE id = ?').get(req.params.id);
    if (lesson) {
      lesson._id = lesson.id;
      lesson.quiz = JSON.parse(lesson.quizData);
      res.json(lesson);
    } else {
      res.status(404).json({ message: 'Lesson not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const submitQuiz = async (req, res) => {
  const { lessonId, score, totalQuestions } = req.body;
  try {
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
    const lesson = db.prepare('SELECT * FROM lessons WHERE id = ?').get(lessonId);

    if (!user || !lesson) return res.status(404).json({ message: 'Not found' });

    const quiz = JSON.parse(lesson.quizData);
    const passThreshold = 0.7;
    
    if (score / totalQuestions >= passThreshold) {
      const xpGained = lesson.rewardXP;
      let newXp = user.xp + xpGained;
      let newEcoPoints = user.ecoPoints + xpGained;
      
      let completedLessons = JSON.parse(user.completedLessons || '[]');
      if (!completedLessons.includes(lessonId)) {
        completedLessons.push(lessonId);
        newXp += lesson.rewardPoints;
      }

      // Update Level
      let newLevel = user.level;
      if (newXp > 1000) newLevel = 'Earth Guardian';
      else if (newXp > 500) newLevel = 'Sustainability Champion';
      else if (newXp > 200) newLevel = 'Climate Warrior';

      db.prepare(`
        UPDATE users 
        SET xp = ?, ecoPoints = ?, level = ?, completedLessons = ? 
        WHERE id = ?
      `).run(newXp, newEcoPoints, newLevel, JSON.stringify(completedLessons), user.id);

      const updatedUser = db.prepare('SELECT id as _id, name, email, role, school, xp, ecoPoints, level, badges, completedLessons FROM users WHERE id = ?').get(user.id);
      updatedUser.badges = JSON.parse(updatedUser.badges || '[]');
      updatedUser.completedLessons = JSON.parse(updatedUser.completedLessons || '[]');

      res.json({ message: 'Quiz passed!', xpGained, user: updatedUser });
    } else {
      res.json({ message: 'Quiz failed. Try again!', score });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

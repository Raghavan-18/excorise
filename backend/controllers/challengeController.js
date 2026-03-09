import db from '../config/db.js';

export const getChallenges = async (req, res) => {
  try {
    const challenges = db.prepare('SELECT * FROM challenges').all();
    challenges.forEach(c => c._id = c.id);
    res.json(challenges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const submitChallenge = async (req, res) => {
  const { challengeId, proofImageUrl } = req.body;
  try {
    const info = db.prepare(`
      INSERT INTO submissions (studentId, challengeId, proofImageUrl)
      VALUES (?, ?, ?)
    `).run(req.user.id, challengeId, proofImageUrl);

    res.status(201).json({ id: info.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSubmissions = async (req, res) => {
  try {
    let submissions;
    if (req.user.role === 'student') {
      submissions = db.prepare(`
        SELECT s.*, c.title as challengeTitle, c.rewardXP as challengeXP
        FROM submissions s
        JOIN challenges c ON s.challengeId = c.id
        WHERE s.studentId = ?
      `).all(req.user.id);
    } else {
      submissions = db.prepare(`
        SELECT s.*, c.title as challengeTitle, c.rewardXP as challengeXP, u.name as studentName, u.email as studentEmail
        FROM submissions s
        JOIN challenges c ON s.challengeId = c.id
        JOIN users u ON s.studentId = u.id
      `).all();
    }

    // Format to match frontend expectations
    const formatted = submissions.map(s => ({
      _id: s.id,
      status: s.status,
      proofImageUrl: s.proofImageUrl,
      feedback: s.feedback,
      challenge: { _id: s.challengeId, title: s.challengeTitle, rewardXP: s.challengeXP },
      student: { name: s.studentName, email: s.studentEmail }
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const reviewSubmission = async (req, res) => {
  const { submissionId, status, feedback } = req.body;
  try {
    const submission = db.prepare('SELECT * FROM submissions WHERE id = ?').get(submissionId);
    if (!submission) return res.status(404).json({ message: 'Submission not found' });

    db.prepare(`
      UPDATE submissions 
      SET status = ?, feedback = ?, teacherId = ?, reviewedAt = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(status, feedback, req.user.id, submissionId);

    if (status === 'approved') {
      const challenge = db.prepare('SELECT * FROM challenges WHERE id = ?').get(submission.challengeId);
      const student = db.prepare('SELECT * FROM users WHERE id = ?').get(submission.studentId);
      
      let newXp = student.xp + challenge.rewardXP;
      let newEcoPoints = student.ecoPoints + challenge.rewardXP;
      
      // Update Level
      let newLevel = student.level;
      if (newXp > 1000) newLevel = 'Earth Guardian';
      else if (newXp > 500) newLevel = 'Sustainability Champion';
      else if (newXp > 200) newLevel = 'Climate Warrior';

      // Badge logic
      let badges = JSON.parse(student.badges || '[]');
      if (challenge.title.toLowerCase().includes('tree') && !badges.includes('Tree Planter')) {
        badges.push('Tree Planter');
      }

      db.prepare(`
        UPDATE users 
        SET xp = ?, ecoPoints = ?, level = ?, badges = ?
        WHERE id = ?
      `).run(newXp, newEcoPoints, newLevel, JSON.stringify(badges), student.id);
    }

    res.json({ message: 'Review submitted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

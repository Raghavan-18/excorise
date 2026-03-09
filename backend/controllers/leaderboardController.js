import db from '../config/db.js';

export const getLeaderboard = async (req, res) => {
  try {
    const leaderboard = db.prepare(`
      SELECT id as _id, name, ecoPoints, level, badges, school 
      FROM users 
      WHERE role = 'student' 
      ORDER BY ecoPoints DESC 
      LIMIT 10
    `).all();
    
    leaderboard.forEach(u => {
      u.badges = JSON.parse(u.badges || '[]');
    });
    
    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

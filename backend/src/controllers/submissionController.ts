import { Request, Response } from 'express';
import pool from '../config/database';
import { submissionSchema } from '../validation/schemas';

export const createSubmission = async (req: Request, res: Response) => {
  try {
    const { error, value } = submissionSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: { message: error.details[0].message }
      });
    }

    const { projectId } = value;
    const studentId = req.user?.userId;

    const result = await pool.query(
      `INSERT INTO submissions (student_id, project_id, status)
       VALUES ($1, $2, 'pending')
       RETURNING *`,
      [studentId, projectId]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Create submission error:', error);
    res.status(500).json({ error: { message: 'Internal server error' } });
  }
};

export const submitProject = async (req: Request, res: Response) => {
  try {
    const { submissionId } = req.params;
    const studentId = req.user?.userId;

    const result = await pool.query(
      `UPDATE submissions 
       SET status = 'submitted', submission_date = CURRENT_TIMESTAMP
       WHERE id = $1 AND student_id = $2
       RETURNING *`,
      [submissionId, studentId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: { message: 'Submission not found' } });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Submit project error:', error);
    res.status(500).json({ error: { message: 'Internal server error' } });
  }
};

export const getStudentSubmissions = async (req: Request, res: Response) => {
  try {
    const studentId = req.user?.userId;
    const result = await pool.query(
      `SELECT s.*, p.title as project_title, p.subject 
       FROM submissions s
       JOIN projects p ON s.project_id = p.id
       WHERE s.student_id = $1
       ORDER BY s.created_at DESC`,
      [studentId]
    );

    res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Get submissions error:', error);
    res.status(500).json({ error: { message: 'Internal server error' } });
  }
};
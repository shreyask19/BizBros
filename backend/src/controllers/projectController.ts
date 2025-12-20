import { Request, Response } from 'express';
import pool from '../config/database';
import { projectSchema } from '../validation/schemas';

export const createProject = async (req: Request, res: Response) => {
  try {
    const { error, value } = projectSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: { message: error.details[0].message }
      });
    }

    const { title, subject, description, requirements, dueDate } = value;
    const teacherId = req.user?.userId;

    const result = await pool.query(
      `INSERT INTO projects (title, subject, description, requirements, teacher_id, due_date)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [title, subject, description, requirements, teacherId, dueDate]
    );

    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({ error: { message: 'Internal server error' } });
  }
};

export const getProjects = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM projects ORDER BY created_at DESC');
    res.json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({ error: { message: 'Internal server error' } });
  }
};

export const getProjectById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM projects WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: { message: 'Project not found' } });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Get project error:', error);
    res.status(500).json({ error: { message: 'Internal server error' } });
  }
};
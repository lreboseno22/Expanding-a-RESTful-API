import express from 'express';
import { comments } from '../data/comments.mjs';

const router = express.Router();

// GET all comments
router.get('/', (req, res) => {
  res.json(comments);
});

router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const comment = comments.find((c) => c.id === id);

  if (comment) {
    res.json(comment);
  } else {
    res.status(404).json({ msg: `Comment with id ${id} not found` });
  }
});

// POST a new comment
router.post('/', (req, res) => {
  const { postId, userId, content } = req.body;

  if (postId && userId && content) {
    const newComment = {
      id: comments.length + 1,
      postId: parseInt(postId),
      userId: parseInt(userId),
      content,
    };
    comments.push(newComment);
    res.json(newComment);
  } else {
    res.status(400).json({ msg: "Insufficient Data" });
  }
});

// PATCH (update) a comment's body
router.patch('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { body } = req.body;

  const comment = comments.find((c) => c.id === id);

  if (comment) {
    if (body) {
      comment.body = body;
    }
    res.json(comment);
  } else {
    res.status(404).json({ msg: `Comment with id ${id} not found` });
  }
});

// DELETE a comment
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = comments.findIndex((c) => c.id === id);

  if (index !== -1) {
    const deleted = comments.splice(index, 1);
    res.json(deleted[0]);
  } else {
    res.status(404).json({ msg: `Comment with id ${id} not found` });
  }
});

export default router;
import express from 'express';
import { users } from '../data/users.mjs';
import { posts } from '../data/posts.mjs';

const router = express.Router();

// Get all users Route
router
.route('/')
.get((req, res) => {
    res.json(users)
})
.post((req, res) => {
    const {name, username, email} = req.body;

    if(name && username && email){
        if(users.find((user) => user.username == username)){
            res.json({err: "Username taken"})
        }

        const user = {
            id: users[users.length - 1].id + 1,
            name,
            username,
            email
        }

        users.push(user);
        res.json(user);
    } else res.status(400).json({msg: `Insuffcient Data`})
});

router
    .route("/:id")
    .get((req, res) => {
        const user = users.find((user) => user.id == req.params.id);

        if(user) res.json(user);
        else next();
    })
    .patch((req, res) => {
        const id = req.params.id;
        const data = req.body;

        const user = users.find((user, i) => {
            if(user.id == id){
                for(const item in data){
                    users[i][item] = data[item];
                }
                return true;
            }
        });

        if(user){
            res.json(users);
        } else next();
    })
    .delete((req, res) => {
        const id = req.params.id;
        const user = users.find((user, i) => {
            if(user.id == id){
                users.splice(i, 1);
                return true;
            }
        });
        if(user){
            res.json(users);
        } else next();
    });

router.get('/:id/posts', (req, res) => {
    const userId = parseInt(req.params.id);
    const userPosts = posts[posts.length - 1].id + 1;

    if (userId && title && content) {
      const post = {
        id,
        userId,
        title,
        content,
      };
      posts.push(post);
      res.json(posts[posts.length - 1]);
    } else {
      res.json({ error: "Insufficient Data" });
    }
});

export default router;
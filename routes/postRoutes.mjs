import express from 'express';
import { posts } from '../data/posts.mjs';

const router = express.Router();

router
    .route("/")
    .get((req, res) => {
        res.json(posts);
    })
    .post((req, res) => {
        const { userId, title, content } = req.body;
        let id = posts[posts.length - 1].id + 1;

        if(userId && title && content){
            const post = {
                id: id,
                userId: userId,
                title: title,
                content: content,
            };
            posts.push(post);
            res.json(posts[posts.length - 1]);
        } else {
            res.json({ error: "Insufficient Data" });
        }
    });


router
    .route("/:id")
    .get((req, res, next) => {
        const post = posts.find((post) => post.id == req.params.id);

        if(post) res.json(post);
        else next();
    })
    .patch((req, res, next) => {
        const id = req.params.id;
        const data = req.body;
        const post = posts.find((post, i) => {
            if(post.id == id){
                for (const item in data){
                    posts[i][item] = data[item];
                }
                return true;
            }
        });
        if(post){
            res.json(posts);
        } else next();
    })
    .delete((req, res, next) => {
        const id = req.params.id;
        const post = posts.find((post, i) => {
            if(post.id == id){
                posts.splice(i, 1);
                return true;
            }
        });
        if(post){
            res.json(posts);
        } else next();
    });

export default router;
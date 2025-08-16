const mongoose = require('mongoose');
const articleSchema = require('./schemas/articleSchema');
const userSchema = require('./schemas/userSchema');
require('dotenv').config();
const Article = mongoose.model('article', articleSchema);
const User = mongoose.model('user', userSchema);
const multer = require('multer');
const stream = require('stream');
const cloudinary = require('cloudinary').v2;

const upload = multer({ storage: multer.memoryStorage() });
cloudinary.config({ cloud_name: process.env.CLOUD_NAME, api_key: process.env.API_KEY, api_secret: process.env.API_SECRET});

// Function to get articles.
const getArticle = async(req, res) => {
    const allArticles = await Article.find({});

    if (!req.params.id) {
        const user = await User.findOne({ username: req.username });
        res.send({ articles: allArticles.filter(article => article.author === req.username || user.following.includes(article.author)) });
    } else {
        const postId = parseInt(req.params.id, 10);
        const article = allArticles.find(article => article.postId == postId);
        if (!isNaN(postId)) {
            if (article) {
                res.send({ articles: [article] });
            } else {
                res.status(404).send({ error: 'fail to find article' });
            }
        } else {
            res.send({ articles: allArticles.filter(article => article.author === req.params.id) });
        }
    }
}

// Function to put articles.
const putArticle = async (req, res) => {
    const commentId = parseInt(req.body.commentId, 10);
    const allArticles = await Article.find({});
    const article = allArticles.find(article => article.id === parseInt(req.params.id, 10));
    if (!article) {
        res.status(404).send({ error: 'fail to find article' });
    } else {
        if (commentId === -1) {
            article.comments.push({ 
                id: article.comments.length + 1, 
                author: req.username, 
                content: req.body.text 
            });
            await article.save();
        } else if (commentId) {
            
            const comment = article.comments.find(comment => comment.id === parseInt(commentId, 10));
            if (comment) {
                comment.content = req.body.text;
            } else {
                res.status(404).send({ error: 'fail to find comment' });
            }
        } else {
            console.log("qq")
            if (article.author === req.username) {
                article.text = req.body.text;
                await article.save();
            } else {
                res.status(401).send({ error: 'fail to modify post content' });
            }
        }
        res.send({ articles: allArticles });
    }
}

async function uploadImageToCloudinary(file) {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream({ resource_type: 'auto' }, (error, result) => {
            console.log('error', error);
            if (error) {
                reject(error);
            } else {
                resolve(result.url);
            }
        }).end(file.buffer);
    });
}

// Function to post articles.
const postArticle = async (req, res) => {
    try {
        const allArticles = await Article.find({});
        const user = await User.findOne({ username: req.username });
        let imageUrl;

        if(req.file) {
            imageUrl = await uploadImageToCloudinary(req.file);
        } else {
            imageUrl = null;
        }
        const newArticle = new Article({
            id: allArticles.length + 1,
            userid: user.userid,
            text: req.body.text, 
            title: req.body.title,
            author: req.username,
            comments: [],
            date: new Date(),
            image: imageUrl,
        });
        await newArticle.save();
        res.status(201).json({ article: newArticle });
    } catch (error) {
        console.log(error);
        res.status(500).send('Internal Server Error');
    }
}

module.exports = (app) => {
    app.get('/articles/:id?', getArticle);
    app.put('/articles/:id', putArticle);
    app.post('/article', upload.single('image'), postArticle);
}
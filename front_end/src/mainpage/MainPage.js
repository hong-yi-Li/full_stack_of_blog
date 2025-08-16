import React, { useState, useRef, useEffect } from 'react';
import { connect } from 'react-redux';
import NaviBar from './naviBar';
import '../App.css'
import { logout, setPosts, addComments, changePost, setMeta } from '../redux/actions';
import { jwtDecode } from "jwt-decode";


const MainPage = ({ posts, jsonusers, metaData, setPosts, addComments, changePost, setMeta }) => {
    const fileInput = useRef(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [newArticle, setNewArticle] = useState('');
    const [image, setNewImage] = useState(null);
    const [newStatus, setNewStatus] = useState('')
    const [users, setUsers] = useState([]);
    const [followName, setFollowName] = useState('');
    const [status, setStatus] = useState('');
    const [followedUsers, setFollowedUsers] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [visibleCommentsForPost, setVisibleCommentsForPost] = useState(null);
    const [editingPostId, setEditingPostId] = useState(null);
    const [editText, setEditText] = useState('');
    const [newcomment, setNewComment] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [postsPerPage, setPostsPerPage] = useState(10);
    const [firstPost, setFirstPost] = useState(1);
    const [lastPost, setLastPost] = useState(null);
    const [slicedPosts, setSlicedPosts] = useState([]);

    useEffect(() => {
        const firstPost = (currentPage - 1) * postsPerPage;
        const lastPost = currentPage * postsPerPage;
        setSlicedPosts(posts.slice(firstPost, lastPost));
    }, [currentPage, postsPerPage, posts]);

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
    }

    const findFollow = async () => {
        try {
            const response = await fetch(`https://comp431hl93server-dcac52a5a693.herokuapp.com/following`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
            });
            const responseData = await response.json();
            const followingList = responseData.following;

            const profileDataPromises = followingList.map(followedUserName =>
                getProfileData(followedUserName)
            );
            const followingUsersData = await Promise.all(profileDataPromises);
            setFollowedUsers(followingUsersData);
        } catch (err) {
        }
    }

    const userLogin = async (username, password) => {
        try {
            console.log(username);
            console.log(password);
            const response = await fetch('https://comp431hl93server-dcac52a5a693.herokuapp.com/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password }),
                credentials: 'include',
            });

            if (response.ok) {
                // Return a resolved promise when the login is successful
                return Promise.resolve();
            } else {
                // Handle login failure
                console.log('Login failed:', response.status);
                return Promise.reject();
            }
        } catch (err) {
            console.error(err);
            return Promise.reject();
        }
    };

    useEffect(() => {
        async function initialize() {
            console.log(metaData);
            if (Object.keys(metaData).length === 0) {
                const token = new URLSearchParams(window.location.search).get('token');
                const userData = jwtDecode(token);
                setMeta({
                    curUser: userData.user.userId,
                    accountName: userData.user.accountName,
                    displayName: userData.user.username,
                    email: userData.user.email,
                    phone: userData.user.phone,
                    dob: userData.user.dob,
                    zipcode: userData.user.zipcode,
                    password: userData.user.password,
                    image: userData.user.image,
                });
                console.log(userData.user.username, userData.user.email);

                // Wait for the login to complete
                await userLogin(userData.user.username, userData.user.email);
            }
            console.log("KJAKAK")
            // Now fetch articles and status, and find follow
            const requiredArticles = await fetchArticles();
            setPosts(searchTerm, requiredArticles);

            const headline = await fetchStatus();
            setStatus(headline);

            findFollow();
        }

        initialize();
    }, [searchTerm]);


    // Update Search result.
    const updateSearch = (i) => {
        setSearchTerm(i.target.value);
    }

    // Functions to modify articles:
    const updateNewArticle = (i) => {
        setNewArticle(i.target.value);
    }

    const handleEditClick = (post) => {
        setEditingPostId(post.id);
        setEditText(post.text);
    };

    const postNewArticle = async () => {
        try {
            // Create FormData
            const formData = new FormData();

            if (image) {
                formData.append('image', image);
            }
            // Append article text to FormData
            formData.append('text', newArticle);

            // Send the request to the server
            const response = await fetch('https://comp431hl93server-dcac52a5a693.herokuapp.com/article', {
                method: 'POST',
                body: formData,
                credentials: 'include',
            });

            const requiredArticles = await fetchArticles();
            setPosts(searchTerm, requiredArticles);
            setNewArticle('');
        } catch (err) {
        }
    };

    const handleSaveClick = async () => {
        changePost(editingPostId, editText);
        try {
            const response = await fetch(`https://comp431hl93server-dcac52a5a693.herokuapp.com/articles/${editingPostId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({
                    text: editText,
                }),
            });
            const responseData = await response.json();
        } catch (err) {
        }
        setEditingPostId(null);
    };

    const clearArticle = () => {
        setNewArticle('');
    };

    // Functions to modify images:
    const updateImage = (e) => {
        if (e.target.files && e.target.files[0]) {
            setNewImage(e.target.files[0]);
        }
    };

    const chooseImage = () => {
        fileInput.current.click();
    }

    // Update status.
    const updateStatus = async () => {
        setStatus(newStatus);
        try {
            const response = await fetch(`https://comp431hl93server-dcac52a5a693.herokuapp.com/headline`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({
                    headline: newStatus,
                }),
            });
        } catch (err) {
        }
        setNewStatus('');
    }

    const updateFollowName = (i) => {
        setFollowName(i.target.value)
    }

    const removeFollow = async (followId) => {
        setErrorMessage('');
        try {
            const response = await fetch(`https://comp431hl93server-dcac52a5a693.herokuapp.com/following/${followId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
            });
            const responseData = await response.json();
            const followingList = responseData.following;

            const profileDataPromises = followingList.map(followedUserName =>
                getProfileData(followedUserName)
            );
            const followingUsersData = await Promise.all(profileDataPromises);
            setFollowedUsers(followingUsersData);

            fetchArticles().then((requiredArticles) => {
                setPosts(searchTerm, requiredArticles);
            });
        } catch (err) {
        }
    };

    const followClick = async () => {
        setErrorMessage('');
        try {
            const response = await fetch(`https://comp431hl93server-dcac52a5a693.herokuapp.com/following/${followName}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
            });
            const responseData = await response.json();
            if (!response.ok) {
                setErrorMessage("cannot find user");
                return;
            }
            const followingList = responseData.following;

            const profileDataPromises = followingList.map(followedUserName =>
                getProfileData(followedUserName)
            );
            const followingUsersData = await Promise.all(profileDataPromises);
            setFollowedUsers(followingUsersData);

            fetchArticles().then((requiredArticles) => {
                setPosts(searchTerm, requiredArticles);
            });
        } catch (error) {
        }
        setFollowName('');
    };

    async function fetchArticles() {
        try {
            const response = await fetch(`https://comp431hl93server-dcac52a5a693.herokuapp.com/articles`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
            });
            const data = await response.json();
            return data.articles;
        } catch (error) {
            console.error("Error fetching articles:", error);
        }
    };

    async function fetchStatus() {
        try {
            const response = await fetch(`https://comp431hl93server-dcac52a5a693.herokuapp.com/headline`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
            });
            const responseData = await response.json();
            const headline = responseData.headline;
            return headline;
        } catch (error) {
            console.error("Error fetching status:", error);
        }
    };

    async function getProfileData(username) {
        try {
            const response = await fetch(`https://comp431hl93server-dcac52a5a693.herokuapp.com/profile/${username}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
            });
            const responseData = await response.json();
            return responseData;
        } catch (error) {

            console.error("Error fetching profile data:", error);
        }
    }

    async function handleWriteComment(id, commentid) {
        console.log("id" + id);
        addComments(id, commentid, newcomment);
        console.log("id" + id);
        console.log("commentid" + commentid)
        try {
            const response = await fetch(`https://comp431hl93server-dcac52a5a693.herokuapp.com/articles/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({
                    commentId: -1,
                    text: newcomment,
                }),
            });
            const responseData = await response.json();
            setNewComment('');
        } catch (err) {

        }
    }

    return (
        <div className="big div">
            <header>
                <NaviBar />
                <div>Status: {status}</div>
                <textarea
                    className="text"
                    placeholder="Change Status"
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                />
                <button className="btn1" onClick={updateStatus}> Update </button>
            </header>
            <div className="sidebar">
                <h3>Users</h3>
                <div className="followed-user">
                    <img src={metaData.img} alt="post" className="img" />
                    <p>Name: {metaData.displayName}</p>
                    <p>Status: {status}</p>
                    <div>
                        <strong>Following:</strong>
                        {followedUsers.map(followedUser => {
                            return (
                                <div key={followedUser.username}>
                                    <img src={followedUser.image} alt="post" className="img" />
                                    <div>
                                        <strong>Name:</strong> {followedUser.username}
                                    </div>
                                    <div>
                                        <strong>Status:</strong> {followedUser.headline}
                                    </div>
                                    <div>
                                        <button className="btn1" onClick={() => removeFollow(followedUser.username)}>removeFollow</button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div>
                    <textarea
                        className="text"
                        placeholder="User name to follow"
                        value={followName}
                        onChange={updateFollowName}
                    />
                    <button className="btn2" onClick={() => followClick()}>Follow</button>
                    {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
                </div>
            </div>
            <div className="mainContent">
                <h2>Main Page</h2>
                <div className='search'>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="author id/ article content"
                        value={searchTerm}
                        onChange={updateSearch}
                    />
                </div>
                <div className='postArticle'>
                    <textarea
                        className="text"
                        placeholder="Enter article content:"
                        value={newArticle}
                        onChange={updateNewArticle}
                    />
                    <input type="file" accept="image/*" onChange={updateImage} style={{ display: 'none' }} ref={fileInput} />
                    <div className='btns'>
                        <button className="btn2" onClick={postNewArticle}>Submit Post</button>
                        <button className="btn1" onClick={clearArticle}>Clear Article</button>
                        <button className="btn1" onClick={chooseImage}>Pick Image</button>
                    </div>
                </div>
                <table className="posts">
                    <tbody>
                        {slicedPosts.map(post => (
                            <React.Fragment key={post.id}>
                                <tr>
                                    <td style={{ maxWidth: "700px" }}>{editingPostId === post.id ? (
                                        <textarea
                                            id="editInput"
                                            type="text"
                                            value={editText}
                                            onChange={(e) => setEditText(e.target.value)}
                                        />
                                    ) : (
                                        post.text
                                    )}</td>
                                    <td>
                                        {post.image && <img src={post.image} alt="post" className="img" />}
                                    </td>
                                    <td>
                                        {editingPostId === post.id ? (
                                            <button className="btn1" onClick={handleSaveClick}>Save</button>
                                        ) : (
                                            <button className="btn1" onClick={() => handleEditClick(post)}>Edit Article</button>
                                        )}
                                    </td>
                                </tr>
                                <tr>
                                    <td >
                                        <div >
                                            <div >
                                                <button className="btn1" onClick={() => {
                                                    if (visibleCommentsForPost === post.id) {
                                                        setVisibleCommentsForPost(null);
                                                    } else {
                                                        setVisibleCommentsForPost(post.id);
                                                    }
                                                }}>
                                                    {visibleCommentsForPost === post.id ? "↑" : "↓"}
                                                </button>
                                            </div>
                                            <div >
                                                {visibleCommentsForPost === post.id && (
                                                    <ul>
                                                        {post.comments.map(comment => (
                                                            <li key={comment.id}>{comment.content}</li>
                                                        ))}
                                                        <textarea id="commentInput" type="text" placeholder="Write a comment" value={newcomment} onChange={(e) => {
                                                            setNewComment(e.target.value);
                                                        }} />
                                                        <button className="write-comment-button" onClick={() => handleWriteComment(post.id,
                                                            post.comments.length + 1)}>
                                                            Post Comments</button>
                                                    </ul>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            </React.Fragment>
                        ))}
                    </tbody>
                </table>
                <nav>
                    <ul >
                        {Array.from({ length: Math.ceil(posts.length / postsPerPage) }, (_, i) => (
                            <li key={i} >
                                <a onClick={() => paginate(i + 1)} style={{ paddingLeft: '10px' }}>
                                    {i + 1}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </div>
    );
};

const mapStateToProps = (state) => ({
    posts: state.all.posts,
    jsonusers: state.all.users,
    metaData: state.all.metaData
});

export default connect(mapStateToProps, { logout, setPosts, addComments, changePost, setMeta })(MainPage);

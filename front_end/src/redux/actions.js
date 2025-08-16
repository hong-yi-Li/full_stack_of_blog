function login(metaData) {
  return ({
    type: 'LOGIN',
    payload: {
      isAuthenticated: true,
      metaData: metaData,
    },
  });
}

function logout() {
  return ({
    type: 'LOGOUT',
  });
}

function setMeta(metaData) {
  console.log("set meta called");
  return ({
    type: 'SET_METADATA',
    payload: metaData,
  });
}

function setPosts(filterWord, posts) {
  let newPosts = [];
  for (let i = 0; i < posts.length; i++) {
    if (filterWord === '' || posts[i].text.includes(filterWord.toLowerCase()) || posts[i].userid == filterWord) {
      newPosts.push(posts[i]);
    }
  }
  newPosts.sort((a, b) => new Date(b.date) - new Date(a.date))
  return ({
    type: 'SET_POSTS',
    payload: newPosts,
  });
}

const changePost = (postId, postBody) => {
  return {
    type: 'CHANGE_POST',
    payload: {
      postId: postId, 
      postBody: postBody
    },
  };
}

const addComments = (postId, commentid, commentBody) => {
  return {
    type: 'ADD_COMMENTS',
    payload: {
      postId: postId, 
      commentid: commentid, 
      commentBody: commentBody
    },
}};


export {login};
export {logout};
export {setMeta};
export {setPosts};
export {changePost};
export {addComments};
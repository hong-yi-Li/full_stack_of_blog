const initialAll = {
  isAuthenticated: false,
  users: [],
  posts: [],
  metaData: {
    curUser: null,
    accountName: null,
    displayName: null,
    email: null,
    phone: null,
    dob: null,
    zipcode: null,
    password: null,
    img: null,
  },
};

const allReducer = (state = initialAll, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        isAuthenticated: action.payload.isAuthenticated,
        metaData: action.payload.metaData,
      };
    case 'NEWLOGIN':
      return {
        ...state,
        isAuthenticated: true,
      };
    case 'LOGOUT':
      return {
        ...state,
        isAuthenticated: false,
      };
    case 'SET_POSTS':
      return {
        ...state,
        posts: action.payload,
      };
    case 'SET_METADATA':

      if (Object.keys(action.payload).length === 0) {
        console.log("don't have action payload");
        return {
          ...state,
          metaData: {
          }
        }
      }
      return {
        ...state,
        metaData: {
          ...state.metaData,
          curUser: action.payload.curUser !== undefined ? action.payload.curUser : state.metaData.curUser,
          accountName: action.payload.accountName !== undefined ? action.payload.accountName : state.metaData.accountName,
          displayName: action.payload.displayName !== undefined ? action.payload.displayName : state.metaData.displayName,
          email: action.payload.email !== undefined ? action.payload.email : state.metaData.email,
          phone: action.payload.phone !== undefined ? action.payload.phone : state.metaData.phone,
          dob: action.payload.dob !== undefined ? action.payload.dob : state.metaData.dob,
          zipcode: action.payload.zipcode !== undefined ? action.payload.zipcode : state.metaData.zipcode,
          password: action.payload.password !== undefined ? action.payload.password : state.metaData.password,
          img: action.payload.img !== undefined ? action.payload.img : state.metaData.img,
        }
      };
    case 'ADD_COMMENTS':
      return {
        ...state,
        posts: state.posts.map((post) => {
          if (post.id === action.payload.postId) {
            return {
              ...post,
              comments: [
                ...post.comments,
                {id: action.payload.commentid, content: action.payload.commentBody}
              ],
            };
          }
          return post;
        }),
      };
    case 'CHANGE_POST':
      return {
        ...state,
        posts: state.posts.map((post) => {
          if (post.id === action.payload.postId) {
            return {...post, text: action.payload.postBody};
          }
          return post;
        }),
      };
    default:
      return state;
  }
};

export default allReducer;


import { useState, useRef } from 'react';
import { connect } from 'react-redux';
import { setMeta } from '../redux/actions';

const ProfilePic = ({metaData, setMeta}) => {
    const [image, setNewImage] = useState(null);
    const fileInput = useRef(null);

    function handleImageUpload(event) {
        fileInput.current.click();
    }

    const updateImage = (event) => {
        if (event.target.files && event.target.files[0]) {
            setNewImage(event.target.files[0]);
        }
    }

    const uploadImage = async () => {
      if (!image) return;
      const formData = new FormData();
      formData.append('image', image);
      try{
        const response = await fetch("https://comp431hl93server-dcac52a5a693.herokuapp.com/avatar", {
          method: 'PUT',
          body: formData,
          credentials: 'include',
        })
        if (!response.ok) {
        }
        const responseData = await response.json();
        setMeta({img: responseData.avatar});
      } catch (err) {
      }
    }

    return (
        <div className="profilePic"> 
            <div className='pic'>
            <img src={metaData.img} alt="post" className="img" style={{width: '200px', height: '180px'}}/>
            <input type="file" accept="image/*" onChange={updateImage} style={{ display: 'none' }} ref={fileInput}/>
            <button className="btn1" onClick={handleImageUpload}>Change Image</button>
            <button className="btn1" onClick={uploadImage}>Submit Image</button>
            </div>                
        </div>

    );
}

const mapStateToProps = (state) => ({
    metaData: state.all.metaData,
})

export default connect(mapStateToProps, {setMeta})(ProfilePic);
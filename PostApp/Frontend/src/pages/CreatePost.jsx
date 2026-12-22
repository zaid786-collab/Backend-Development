import React from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {

  const navigate = useNavigate();

  const handleSubmit = async (e) =>{
    e.preventDefault();

    const formData = new FormData(e.target);
    console.log([...formData.entries()]);


    try{
      const response = await axios.post(
        "http://localhost:3000/",
        formData
      );

      console.log(response.data);

      // Navigating to feed page : 
      navigate("/feed");

    } catch(error) {
      console.log(error);
    }
  }

  return (
    <>
    <h1>EmmaHub</h1>
        <section className='create-post-section'>
            <h1>Create Post</h1>

            <form onSubmit={handleSubmit}>
                <input type="file" name="image" accept='image/*'></input>
                <input type="text" name="caption" required placeholder='enter caption here'></input>
                <button>Post</button>
            </form>

        </section>
    </>
  )
}

export default CreatePost

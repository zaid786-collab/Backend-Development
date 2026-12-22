import React, {useEffect, useState} from 'react';

// /To call backend from frontend : ->
import axios from 'axios'; 


const Feed = () => {

    const [posts,setposts] = useState([
        {
            _id: "1",
            image: "https://imgs.search.brave.com/02NbOwp_AMo2xv0xY8bQ7PYa1xdjHaV-bC9U3ZXX0IU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/YWNpZGNvdy5jb20v/cGljcy8yMDEzMDQw/NC9lbW1hX3dhdHNv/bnNfMDkuanBn",
            caption: "emma watson",
        },
        {
            _id: "2",
            image: "https://imgs.search.brave.com/PGrWdwJesRUBxYU7t7ADCZLRTBAHgv3KHp13fQYthQM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS52b2d1ZS5jby51/ay9waG90b3MvNWRi/YjEwYTAxMThhNzkw/MDA4ZWZkYzg3L21h/c3Rlci93XzEwMjQs/Y19saW1pdC9HZXR0/eUltYWdlcy0xMTQ5/NTg4NzQuanBn",
            caption: "emma watson",
        }
    ])

    useEffect(() => {

        axios.get("http://localhost:3000/posts")
        .then((res) => {
            setposts(res.data.post);
        })
    },[])

    const handleDelete = async(id) => {
        try{
            await axios.delete(`http://localhost:3000/posts/${id}`);

            setposts(posts.filter(post => post._id !== id));
            console.log("Post deleted");
        } catch (error) {
            consol.log(error);
        }
    }

  return (

    <>
        <h1>EmmaHub</h1>
      
        <section className='feed-section'>

            {
                posts.length > 0 ? (posts.map( (post) => (
                    <div key={post._id} className='post-card'>
                        <img src={post.image} alt={post.caption}></img>
                        <p>{post.caption}</p>
                        <button onClick={() => handleDelete(post._id)}>Delete
                        </button>
                    </div>
                ))
            ) : (
                <h1>No posts avilable</h1>
            )
            }


        </section>

    </>

  )
}

export default Feed


// CORS = Cross-Origin Resource Sharing
// CORS is a browser security mechanism controlled through server-provided HTTP headers.

// It is a mechanism that allows a backend to tell the browser:

// "I allow requests coming from this particular origin."

// For example, your backend can say:

// I allow http://localhost:5173

// Then the browser allows your React application to access the backend response.

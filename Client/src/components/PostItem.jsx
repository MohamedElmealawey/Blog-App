import React from 'react'
import { Link } from 'react-router-dom'
import PostAuthor from './PostAuthor'

const PostItem = ({ post }) => {
  const shortDesc = post?.description?.length > 145
    ? post.description.substr(0, 145) + '...'
    : post?.description || 'No description available'

  const title = post?.title?.length > 100
    ? post.title.substr(0, 100) + '...'
    : post?.title || 'No title available'

  return (
    <article className='post'>
      <div className="post__thumbnail">
        <img
          src={post.thumbnail || 'https://via.placeholder.com/400x300'}
          alt={post.title}
        />
      </div>
      <div className="post__content">
        <Link to={`/post/${post._id}`}>
          <h3>{title}</h3>
        </Link>
        <p>{shortDesc}</p>
        <div className="post__footer">
          <PostAuthor authorId={post.creator?._id} createdAt={post.createdAt} authorName={post.creator?.name} authorImage={post.creator?.image} />
          <Link to={`/posts/categories/${post.category}`} className='btn category'>
            {post.category}
          </Link>
        </div>
      </div>
    </article>
  )
}

export default PostItem

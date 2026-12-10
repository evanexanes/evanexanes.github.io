/*
Program name : PostCards.jsx
Description  : List blog notes as picture cards.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { Link } from 'react-router-dom'
import { posts } from '../data/blogPosts'
import { assetUrl } from '../utils/assetUrl'

// Home shows every note; the blog page passes a filtered list.
export default function PostCards({ items = posts }) {
  return <ul className="cards cards--3">
    {items.map(post => <li className="card" key={post.slug}>
      <img src={assetUrl(post.image)} alt={post.alt} loading="lazy" />
      <div>
        <small>{post.topic} · {post.minutes} min read</small>
        <h3>{post.title}</h3>
        <p>{post.summary}</p>
        <Link className="arrow-link" to={'/blog/' + post.slug}>Read the article</Link>
      </div>
    </li>)}
  </ul>
}

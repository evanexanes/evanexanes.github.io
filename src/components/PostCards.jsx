/*
Program name : PostCards.jsx
Description  : List blog notes as picture cards.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Drop pictures that add nothing    EPPE
2026-12-12    Share one card, lead layout       EPPE
2026-12-12    Prioritise the first picture      EPPE
2026-12-13    Add the author line to cards      EPPE
2026-12-13    Even article cards and byline     EPPE
*/

import { Link } from 'react-router-dom'
import { posts, longDate } from '../data/blogPosts'
import { assetUrl } from '../utils/assetUrl'

// One note as a card: picture, topic, date, title, summary and the link.
function PostCard({ post, priority }) {
  return <li className="card card--post">
    <img src={assetUrl(post.image)} alt={post.alt} width={post.size[0]} height={post.size[1]} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
    <div>
      <p className="card__meta"><span className="topic-chip">{post.topic}</span><time dateTime={post.published}>{longDate(post.published)}</time><span>{post.minutes} min read</span></p>
      <h3>{post.title}</h3>
      <p>{post.summary}</p>
      <p className="card__byline">Written by Evan Exanes</p>
      <Link className="arrow-link" to={'/blog/' + post.slug}>Read the article</Link>
    </div>
  </li>
}

// Home shows the first three articles; the blog page passes a filtered list and loads its first picture early.
export default function PostCards({ items = posts.slice(0, 3), priority = false, columns = 3 }) {
  return <ul className={'cards cards--' + columns}>
    {items.map((post, index) => <PostCard key={post.slug} post={post} priority={priority && index === 0} />)}
  </ul>
}

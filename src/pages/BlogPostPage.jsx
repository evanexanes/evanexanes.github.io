/*
Program name : BlogPostPage.jsx
Description  : Show one blog note chosen by its address.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { Link, useParams } from 'react-router-dom'
import Block from '../components/Block'
import FinalCta from '../components/FinalCta'
import NotFoundPage from './NotFoundPage'
import { posts } from '../data/blogPosts'
import { assetUrl } from '../utils/assetUrl'

// An unknown address shows the same not-found page as the rest of the site.
export default function BlogPostPage() {
  const { slug } = useParams()
  const post = posts.find(item => item.slug === slug)
  if (!post) return <div className="wrap section"><NotFoundPage /></div>
  return <>
    <Block white>
      <article className="article">
        <Link className="arrow-link" to="/blog">All articles</Link>
        <p className="kicker">{post.topic} · {post.minutes} min read</p>
        <h1>{post.title}</h1>
        <p className="lead">{post.summary}</p>
        <img src={assetUrl(post.image)} alt={post.alt} />
        {post.sections.map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
      </article>
    </Block>
    <FinalCta />
  </>
}

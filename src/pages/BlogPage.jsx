/*
Program name : BlogPage.jsx
Description  : Blog index with topic chips.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
*/

import { useState } from 'react'
import Block from '../components/Block'
import PostCards from '../components/PostCards'
import Faq from '../components/Faq'
import FinalCta from '../components/FinalCta'
import { posts, topics } from '../data/blogPosts'
import { faqs } from '../data/faqs'

// One pressed chip filters the list.
export default function BlogPage() {
  const [topic, setTopic] = useState('All')
  const shown = topic === 'All' ? posts : posts.filter(post => post.topic === topic)
  return <>
    <Block>
      <div className="stack">
        <p className="kicker">Blog</p>
        <h1>Questions about your website, answered</h1>
        <p className="lead">Short notes from my own measured builds and site fixes.</p>
        <div className="filters" role="group" aria-label="Topics">
          {topics.map(name => <button type="button" key={name} aria-pressed={topic === name} onClick={() => setTopic(name)}>{name}</button>)}
        </div>
        <h2 className="sr-only">Articles</h2>
        <PostCards items={shown} />
      </div>
    </Block>
    <Block white><Faq items={faqs['/blog']} /></Block>
    <FinalCta />
  </>
}

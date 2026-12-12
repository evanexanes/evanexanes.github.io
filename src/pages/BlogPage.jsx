/*
Program name : BlogPage.jsx
Description  : Blog index with topic chips.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Remove the questions block        EPPE
2026-12-12    Keep the topic in the address     EPPE
*/

import { useSearchParams } from 'react-router-dom'
import Block from '../components/Block'
import PostCards from '../components/PostCards'
import FinalCta from '../components/FinalCta'
import { posts, topics, sectionId } from '../data/blogPosts'

// The chosen topic lives in the address, so a filtered list can be shared.
export default function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const topic = topics.find(name => name !== 'All' && sectionId(name) === searchParams.get('topic')) ?? 'All'
  const shown = topic === 'All' ? posts : posts.filter(post => post.topic === topic)
  const choose = name => setSearchParams(name === 'All' ? {} : { topic: sectionId(name) }, { replace: true })
  return <>
    <Block>
      <div className="stack">
        <p className="kicker">Blog</p>
        <h1>Questions about your website, answered</h1>
        <p className="lead">Short notes from my own measured builds and site fixes.</p>
        <div className="filters" role="group" aria-label="Topics">
          {topics.map(name => <button type="button" key={name} aria-pressed={topic === name} onClick={() => choose(name)}>{name}</button>)}
        </div>
        <h2 className="sr-only">Articles</h2>
        <PostCards items={shown} lead columns={2} />
      </div>
    </Block>
    <FinalCta />
  </>
}

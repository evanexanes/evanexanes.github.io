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
2026-12-13    Explain what each article does    EPPE
2026-12-13    Rewrite the blog heading          EPPE
2026-12-13    Even article cards and byline     EPPE
2026-12-13    Rewrite the blog heading         EPPE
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
        <h1 className="hook-title">One problem, one free check, one reading to act on.</h1>
        <p className="lead">Each article starts with one problem: a slow page, a wrong search description, a risky fix or a layout that fails on a phone. I show how to check for it, using readings from my own practice site and linked public sources.</p>
        <div className="filters" role="group" aria-label="Topics">
          {topics.map(name => <button type="button" key={name} aria-pressed={topic === name} onClick={() => choose(name)}>{name}</button>)}
        </div>
        <h2 className="sr-only">Articles</h2>
        <PostCards items={shown} priority columns={2} />
      </div>
    </Block>
    <FinalCta />
  </>
}

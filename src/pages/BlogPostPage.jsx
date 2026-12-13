/*
Program name : BlogPostPage.jsx
Description  : Show one blog note chosen by its address.
Author       : Exanes, Evan Prens
Date Compiled: 2026-12-10

History
Date          Description                       Programmer name
2026-12-10    Initial Implementation            EPPE
2026-12-10    Drop pictures that add nothing    EPPE
2026-12-12    Build the full article template   EPPE
2026-12-12    Put headings in the article       EPPE
2026-12-12    Open the picture at full size     EPPE
2026-12-13    Show lists, links, three cards    EPPE
2026-12-13    Even article cards and byline     EPPE
*/

import { Link, useParams } from 'react-router-dom'
import Block from '../components/Block'
import Contents from '../components/Contents'
import FinalCta from '../components/FinalCta'
import PostCards from '../components/PostCards'
import RichText from '../components/RichText'
import { useViewer, ZoomPicture } from '../components/PictureViewer'
import NotFoundPage from './NotFoundPage'
import Icon from '../components/Icon'
import { posts, relatedPosts, sectionId, longDate } from '../data/blogPosts'
import { assetUrl } from '../utils/assetUrl'

// Name, role and the portrait that sit above the article and in the author box.
function Author() {
  return <p className="byline">
    <img src={assetUrl('portrait/evan-exanes-720.webp')} alt="" width="720" height="900" />
    <span><strong>Written by Evan Exanes</strong><span>Web developer and SEO specialist</span></span>
  </p>
}

// An unknown address shows the same not-found page as the rest of the site.
export default function BlogPostPage() {
  const { slug } = useParams()
  const post = posts.find(item => item.slug === slug)
  const { open, viewer } = useViewer(post ? [{ src: post.image, alt: post.alt, width: post.size[0], height: post.size[1] }] : [])
  if (!post) return <div className="wrap section"><NotFoundPage /></div>
  return <>
    <Block>
      <div className="stack article-head">
        <Link className="arrow-link arrow-link--back" to="/blog">All articles</Link>
        <p className="kicker"><span>Article</span><span className="topic-chip">{post.topic}</span></p>
        <h1>{post.title}</h1>
        <p className="lead">{post.summary}</p>
        <div className="article-meta">
          <Author />
          <ul className="article-meta__facts">
            <li><Icon name="calendar" /><span><span>Published</span><time dateTime={post.published}>{longDate(post.published)}</time></span></li>
            <li><Icon name="time" /><span><span>Reading time</span><strong>{post.minutes} min read</strong></span></li>
          </ul>
        </div>
        <figure className="article-figure"><ZoomPicture onOpen={() => open(0)} src={post.image} alt={post.alt} width={post.size[0]} height={post.size[1]} fetchPriority="high" /></figure>
      </div>
    </Block>
    <div className="with-contents">
      <Contents items={post.sections.map(([heading]) => [sectionId(heading), heading])} />
      <div className="with-contents__body">
        <Block white>
          <div className="wrap">
            <article className="article">
              {post.sections.map(([heading, ...blocks]) => <div className="article__section" key={heading}>
                <h2 id={sectionId(heading)}>{heading}</h2>
                {blocks.map((block, index) => Array.isArray(block)
                  ? <ul key={index}>{block.map(item => <li key={item}><RichText text={item} /></li>)}</ul>
                  : <p key={index}><RichText text={block} /></p>)}
              </div>)}
            </article>
            <aside className="help-row" aria-labelledby="help-title">
              <h2 id="help-title">How I help with this</h2>
              <p>The Website Fix repairs speed, phone layout and search basics on a copy of your site, and you approve it before anything goes live.</p>
              <Link className="arrow-link" to="/services">See how the Website Fix works</Link>
            </aside>
            <aside className="author-box" aria-labelledby="author-title">
              <img src={assetUrl('portrait/evan-exanes-720.webp')} alt="Evan Exanes in a dark jacket and white shirt" width="720" height="900" loading="lazy" />
              <div>
                <h2 id="author-title">About the author</h2>
                <p>Evan Exanes is a web developer and SEO specialist in Metro Manila. He fixes slow, fragile WordPress, Wix and template websites on a copy first.</p>
                <Link className="arrow-link" to="/about">More about Evan</Link>
              </div>
            </aside>
          </div>
        </Block>
      </div>
    </div>
    <Block>
      <section aria-labelledby="related-title" className="stack">
        <h2 id="related-title">Related articles</h2>
        <PostCards items={relatedPosts(post.slug)} columns={3} />
      </section>
    </Block>
    <FinalCta />
    {viewer}
  </>
}

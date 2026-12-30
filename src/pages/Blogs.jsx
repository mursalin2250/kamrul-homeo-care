import PageHero from '../components/shared/PageHero'
import content from '../content/site'
import BlogCard from '../components/shared/BlogCard'
import { asset } from '../data/assets'
import { Link } from 'react-router'

export default function Blogs() {

  return (
    <div>
<PageHero {...content.heroes.blogs} />
<section className="section">
<div className="w-layout-blockcontainer container-big w-container">
<div className="blog-page">
<div className="blog-list w-dyn-list">
<div role="list" className="blog-list-item w-dyn-items">
{content.posts.map((post) => (
<BlogCard key={post.slug} post={post} variant="page" />
))}
</div>
</div>
</div>
</div>
</section>
    </div>
  )
}

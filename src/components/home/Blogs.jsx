import SectionHeading from '../shared/SectionHeading'
import content from '../../content/site'
import BlogCard from '../shared/BlogCard'
import { asset } from '../../data/assets'

export default function Blogs() {
  return (
    <section className="section">
                <div className="w-layout-blockcontainer container-big w-container">
                    <SectionHeading {...content.headings.blogs} textVariant="blog" titleClassName="center" />
                    <div className="blog-home-itam-container">
                        <div className="blog-list w-dyn-list">
                            <div role="list" className="blog-list-item w-dyn-items">
                                {content.homePosts.map((slug) => content.posts.find((p) => p.slug === slug)).map((post) => (
<BlogCard key={post.slug} post={post} />
))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
  )
}

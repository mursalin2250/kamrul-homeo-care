import { Link } from 'react-router'
import { asset } from '../../data/assets'

export default function BlogCard({ post, variant = 'home' }) {
  const page = variant === 'page'
  return (
    <div role="listitem" className={`blog-cms-list ${page ? 'page ' : ''}w-dyn-item`}>
      <Link to={`/blogs/${post.slug}`} className="blog-link w-inline-block">
        <div className="blog-image-wrap" data-reveal={page ? '' : undefined}>
          <img src={asset(post.image)} loading="lazy" alt="" className="blog-image" />
        </div>
        <div className="blog-title-wrap" data-reveal={page ? '' : undefined}>
          {page ? (
            <div className="blog-date">{post.date}</div>
          ) : (
            <div className="date-wraper">
              <img src={asset('69b2648ae06f80ce2d66f62e_Calendar.svg')} loading="lazy" alt="" className="date-image" />
              <p className="blog-date">{post.date}</p>
            </div>
          )}
          <div className="blog-heading">{post.title}</div>
        </div>
      </Link>
    </div>
  )
}
